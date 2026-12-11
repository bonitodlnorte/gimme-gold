import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AvisosAjuste, AvisosPrompt, usePush, type AvisosBackend } from '../components/Avisos'
import { Instalar } from '../components/Instalar'
import { Link, useParams } from 'react-router-dom'
import { Billy, type BillyMood } from '../components/Billy'
import { Purpurina, celebrateToday, partyFor, useThemeColor, type PartyKind } from '../components/Purpurina'
import { Flame, PHASE_HEX } from './Plan'
import { AVISO_ORIENTATIVO_PAREJA, ENLACE_NO_VALIDO, FOTOS_PAREJA, NO_ES_CUENTO, POR_QUE_PAREJA, TEXTOS } from '../content/pareja'
import { avisoPareja } from '../domain/avisos'
import { toJsDate, today } from '../domain/dates'
import { partnerStatus, type Audience, type PartnerSegment, type PartnerState } from '../domain/partner'
import { deletePartnerPushSubscription, fetchPartnerView, savePartnerPushSubscription, type PartnerView } from '../data/store'
import './Ciclo.css'
import './Pareja.css'

// The read-only page (D10) opened from a link she shares: her partner's (/pareja/) or someone else in her
// circle (/entorno/). No account needed. Both see the same data; the path picks the copy.

const dateLabel = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'short' })
const dayMonth = new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })
const dayOnly = new Intl.DateTimeFormat('es-ES', { day: 'numeric' })
const dayShortMonth = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' })

const fmt = (f: Intl.DateTimeFormat, d: string) => f.format(toJsDate(d)).replace('.', '')

/** Short ranges that scan in a list: "6–9 nov", "30 nov – 3 dic", "jue 5 nov". */
function whenText(seg: PartnerSegment): string {
  if (seg.open) return `Desde el ${fmt(dayMonth, seg.from)}`
  if (seg.from === seg.to) return fmt(dayMonth, seg.from)
  if (seg.from.slice(0, 7) === seg.to.slice(0, 7)) return `${fmt(dayOnly, seg.from)}–${fmt(dayShortMonth, seg.to)}`
  return `${fmt(dayShortMonth, seg.from)} – ${fmt(dayShortMonth, seg.to)}`
}

/** Fewer particles than on her screen: he gets the news, not the whole party. */
const PARTNER_DOSE: Record<PartyKind, number> = { purpurina: 25, pepinos: 10, rayos: 14, estrellas: 7, zarigueyas: 5 }

// What Billy suggests he does, not how she is (her avatars come from moodFor).
const MOODS: Record<PartnerState, BillyMood> = {
  regla: 'mayordomo',
  poder1: 'escucha',
  manifestacion: 'elegante',
  poder2: 'artificiero',
  mimos: 'bandera',
  // Playing dead next to the photo of the real thing.
  'codigo-rojo': 'muerto',
}

export function ParejaScreen({ audience = 'pareja' }: { audience?: Audience }) {
  const { token = '' } = useParams()
  const [view, setView] = useState<PartnerView | null | undefined>(undefined)
  const [failed, setFailed] = useState(false)

  // His device is saved against the link, by token (D10: no account). Today's key goes with it.
  const avisos = useMemo<AvisosBackend>(() => {
    const lastKey = view ? avisoPareja(view, today()).key : ''
    return {
      lastKey,
      save: (keys) => savePartnerPushSubscription(token, keys, lastKey),
      remove: (endpoint) => deletePartnerPushSubscription(token, endpoint),
    }
  }, [view, token])
  const push = usePush(avisos)

  useEffect(() => {
    fetchPartnerView(token).then(setView, () => setFailed(true))
  }, [token])

  if (failed || view === null) {
    return (
      <main className="screen waiting">
        <Billy mood="desolado" size={120} />
        <h1 className="pareja__title">{failed ? 'No consigo cargar nada' : ENLACE_NO_VALIDO.headline}</h1>
        <p>{failed ? '¿Tienes conexión? Prueba a recargar.' : ENLACE_NO_VALIDO.billy}</p>
      </main>
    )
  }
  if (view === undefined) {
    return (
      <main className="screen waiting">
        <Billy mood="muerto" size={120} />
        <p>Billy está mirando el calendario…</p>
      </main>
    )
  }

  return (
    <ParejaVista view={view} audience={audience}>
      {/* Installing and notifications are the partner's: their copy is written for him. */}
      {audience === 'pareja' && (
        <>
          <Instalar variant="pareja" />
          <AvisosAjuste variant="pareja" push={push} />
          <AvisosPrompt variant="pareja" push={push} />
        </>
      )}

      <p className="pareja__footer">Te lo ha compartido ella desde Gimme Gold, y puede retirarlo cuando quiera.</p>
    </ParejaVista>
  )
}

/**
 * What the partner, or someone in her circle, sees for a given view. With `preview` it is her looking at his page from her own
 * account (Compartir): same content, a banner on top, and none of his extras (install, notifications)
 * or parties.
 */
export function ParejaVista({
  view,
  audience = 'pareja',
  preview = false,
  children,
}: {
  view: PartnerView
  audience?: Audience
  preview?: boolean
  children?: ReactNode
}) {
  const [showAll, setShowAll] = useState(false)
  const [party, setParty] = useState<PartyKind | null>(null)
  useThemeColor(PHASE_HEX[partnerStatus(view, today()).phase])

  // She arrives from the bottom of Compartir: start at the top, like he does.
  useEffect(() => {
    if (preview) window.scrollTo(0, 0)
  }, [preview])

  // Her parties reach him too, in a smaller dose, each time he opens the page.
  useEffect(() => {
    if (preview) return
    const state = partnerStatus(view, today()).state
    const kind = partyFor(state === 'codigo-rojo' ? 'mimos' : state === 'regla' ? 'recarga' : state)
    if (celebrateToday(`${kind}-pareja`)) setParty(kind)
  }, [view, preview])

  const status = partnerStatus(view, today())
  const textos = TEXTOS[audience]
  const copy = textos.estados[status.state]
  const foto = FOTOS_PAREJA[status.state]
  // How long today's moment lasts: more useful to him than Pelz's phase name, and never "Poder 1" on period days.
  const now = status.ahead[0]?.current ? status.ahead[0] : null
  const lasts = now ? `Hasta el ${fmt(dayMonth, now.to)}` : 'Hoy es el último día'
  // The moment he is in is already at the top; the list starts with what changes next, one cycle ahead.
  const coming = status.ahead.filter((seg) => !seg.current)
  const cycleEnd = coming.findIndex((seg, i) => i > 0 && seg.state === coming[0]?.state)
  const shown = showAll || cycleEnd < 0 ? coming : coming.slice(0, cycleEnd)
  // On fire, with no legend: whoever wants to get it, gets it. Not when phases are only orientative.
  const fire = (state: string) => (state === 'manifestacion' && !status.orientative ? <Flame className="plan__flame plan__flame--inline" /> : null)

  return (
    <main className="screen ciclo pareja" data-phase={status.phase}>
      {party && <Purpurina kind={party} count={PARTNER_DOSE[party]} onDone={() => setParty(null)} />}
      {preview && (
        <p className="pareja__preview">
          <Link to="/compartir" aria-label="Volver a Compartir">
            ‹ Volver
          </Link>
          <span>Vista previa: esto es lo que ve hoy {textos.quien}</span>
        </p>
      )}
      <header className="ciclo__date">
        <p className="eyebrow">{dateLabel.format(toJsDate(today()))}</p>
        <h1>Cómo está ella hoy</h1>
      </header>

      <div className="ciclo__body">
        <div className="ciclo__col">
          <section className="ciclo__hero" aria-label={`Hoy: ${copy.headline}. ${lasts}`}>
            <div className="ciclo__hero-text">
              <span className="ciclo__phase">
                {lasts}
                {fire(status.state)}
              </span>
              <p className="ciclo__headline">{copy.headline}</p>
            </div>
            <Billy mood={MOODS[status.state]} size={96} />
          </section>

          {foto && (
            <figure className={`pareja__photo${foto.size ? ' pareja__photo--small' : ''}`}>
              <img src={foto.src} alt={foto.alt} {...foto.size} />
              <figcaption>{foto.pie}</figcaption>
            </figure>
          )}

          <p className="ciclo__billy">
            <span>Billy, tu coach de supervivencia</span>
            {copy.billy}
          </p>

          {/* The plain truth next to the joke. Not when phases are only orientative: with hormonal
              contraception it would not be true, and he must not learn why they are orientative. */}
          {!status.orientative && (
            <section className="pareja__pasa">
              <h2 className="eyebrow">Qué le está pasando</h2>
              <p>{copy.pasa}</p>
              <p className="pareja__cuento">{NO_ES_CUENTO}</p>
              <details>
                <summary>{POR_QUE_PAREJA.titulo}</summary>
                {POR_QUE_PAREJA.parrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </details>
            </section>
          )}

          {status.upcoming && <p className="ciclo__note ciclo__note--info">{textos.avisoProximo(status.upcoming.to, status.upcoming.inDays)}</p>}
          {status.orientative && <p className="ciclo__note ciclo__note--warn">{AVISO_ORIENTATIVO_PAREJA}</p>}
        </div>

        <div className="ciclo__col">
          <section>
            <h2 className="eyebrow">Buen plan</h2>
            <ul className="ciclo__chips">
              {copy.goodPlan.map((item) => (
                <li key={item} className="chip pareja__yes">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="eyebrow">Mejor no</h2>
            <ul className="ciclo__chips">
              {copy.avoid.map((item) => (
                <li key={item} className="chip pareja__no">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="eyebrow">Lo que viene</h2>
            <p className="pareja__lead">Para que lo planees con tiempo.</p>
            <ol className="pareja__ahead">
              {shown.map((seg) => (
                <li key={seg.from} data-phase={seg.phase} data-state={seg.state}>
                  <span className="pareja__when">
                    {whenText(seg)}
                    {seg.estimated && ' (aprox.)'}
                  </span>
                  <span className="pareja__what">
                    {textos.planes[seg.state].titulo}
                    {fire(seg.state)}
                  </span>
                  <span className="pareja__ideas">{textos.planes[seg.state].ideas.join(' · ')}</span>
                </li>
              ))}
            </ol>
            {shown.length < coming.length && (
              <button type="button" className="btn btn--ghost pareja__more" onClick={() => setShowAll(true)}>
                Ver las semanas siguientes
              </button>
            )}
          </section>

          {children}
        </div>
      </div>
    </main>
  )
}
