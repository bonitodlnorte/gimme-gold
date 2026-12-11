import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Billy } from '../components/Billy'
import { TEXTOS } from '../content/pareja'
import { createPartnerLink, loadPartnerLinks, revokePartnerLink, type PartnerLink } from '../data/store'
import type { Audience } from '../domain/partner'
import './Alta.css'
import './Historial.css'
import './Compartir.css'

// G-Compartir: one link per person, with no expiry. Each says who it is for (her partner, or someone in
// her circle: that picks what the page says) and can carry a name. She can copy an active link again or
// revoke it; the others keep working. Links created before the token was stored can only be revoked.

const longDate = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long' })

async function share(url: string): Promise<'shared' | 'copied' | 'cancelled'> {
  const data = { title: 'Gimme Gold', text: 'Billy tiene algo que contarte.', url }
  if (navigator.share && navigator.canShare?.(data)) {
    try {
      await navigator.share(data)
      return 'shared'
    } catch {
      return 'cancelled'
    }
  }
  await navigator.clipboard.writeText(url)
  return 'copied'
}

const urlOf = (audience: Audience, token: string) => `${window.location.origin}/${audience}/${token}`

const PARA: Record<Audience, { opcion: string; nombre: string; pista: string; vista: string }> = {
  pareja: { opcion: 'Mi pareja', nombre: 'Tu pareja', pista: 'Con planes de pareja: cenas, sofá y masajes de pies.', vista: '/compartir/vista' },
  entorno: {
    opcion: 'Mi entorno',
    nombre: 'Tu entorno',
    pista: 'Para un tutor, una compañera o una amiga: reuniones, plazos y cafés en vez de cenas.',
    vista: '/compartir/vista/entorno',
  },
}

export function CompartirScreen({ userId }: { userId: string }) {
  const [links, setLinks] = useState<PartnerLink[] | undefined>(undefined)
  const [audience, setAudience] = useState<Audience>('pareja')
  const [label, setLabel] = useState('')
  /** The link just copied to the clipboard, to say so next to it. */
  const [copied, setCopied] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    loadPartnerLinks(userId).then(setLinks, () => setFailed(true))
  }, [userId])

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setFailed(false)
    try {
      await action()
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  const create = () =>
    run(async () => {
      const token = await createPartnerLink(userId, audience, label)
      const all = await loadPartnerLinks(userId)
      setLinks(all)
      setLabel('')
      const created = all.find((l) => l.token === token)
      setCopied((await share(urlOf(audience, token))) === 'copied' ? (created?.id ?? null) : null)
    })

  const shareAgain = (link: PartnerLink) =>
    run(async () => setCopied((await share(urlOf(link.audience, link.token!))) === 'copied' ? link.id : null))

  const revoke = (link: PartnerLink) =>
    run(async () => {
      await revokePartnerLink(link.id)
      setLinks((all) => all?.filter((l) => l.id !== link.id))
    })

  return (
    <main className="screen compartir">
      <header className="historial__head">
        <Link to="/" className="historial__back" aria-label="Volver a Ciclo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <h1>Compartir</h1>
      </header>

      <div className="compartir__billy">
        <Billy mood="alerta" size={110} />
        <p className="alta__bubble">Mándales un enlace y yo me encargo de entrenarles. Sin cuenta, sin contraseñas, sin excusas.</p>
      </div>

      <dl className="compartir__what">
        <dt>Qué verán</dt>
        <dd>Cómo estás hoy, por qué, qué te viene bien y lo que viene estos días.</dd>
        <dt>Qué no verán</dt>
        <dd>Tu ventana fértil, tus notas, tu historial ni si se te retrasa la regla.</dd>
      </dl>

      {failed && <p className="alta__error">Algo ha fallado. Prueba otra vez.</p>}

      {links && links.length > 0 && (
        <section className="compartir__links" aria-labelledby="compartir-activos">
          <h2 id="compartir-activos" className="eyebrow">
            Enlaces activos
          </h2>
          <ul>
            {links.map((link) => (
              <li key={link.id} className="compartir__link">
                <div className="compartir__active">
                  <span>
                    <strong>{link.label ?? PARA[link.audience].nombre}</strong>
                    <span>
                      {link.label && `Para ${TEXTOS[link.audience].quien} · `}Desde el {longDate.format(new Date(link.createdAt))}
                    </span>
                  </span>
                  <span className="compartir__dot" aria-hidden="true" />
                </div>
                {copied === link.id && <p className="compartir__copied">¡Copiado! Pégaselo por donde habléis.</p>}
                {!link.token && <p className="alta__hint">Este enlace es de antes de que pudiera guardártelo, así que no te lo puedo enseñar. Sigue funcionando.</p>}
                <div className="compartir__row">
                  {link.token && (
                    <button type="button" className="btn btn--go" disabled={busy} onClick={() => shareAgain(link)}>
                      Compartir
                    </button>
                  )}
                  <button type="button" className="btn btn--ghost" disabled={busy} onClick={() => revoke(link)}>
                    Revocar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {links && (
        <section className="compartir__new" aria-labelledby="compartir-nuevo">
          <h2 id="compartir-nuevo" className="eyebrow">
            {links.length > 0 ? 'Otro enlace' : 'Nuevo enlace'}
          </h2>
          <div className="compartir__para" role="radiogroup" aria-label="Para quién es">
            {(Object.keys(PARA) as Audience[]).map((a) => (
              <button key={a} type="button" role="radio" aria-checked={audience === a} className="chip chip--button" onClick={() => setAudience(a)}>
                {PARA[a].opcion}
              </button>
            ))}
          </div>
          <p className="alta__hint">{PARA[audience].pista}</p>
          <input
            className="compartir__name"
            value={label}
            maxLength={40}
            onChange={(e) => setLabel(e.currentTarget.value)}
            placeholder="¿Para quién es? (opcional)"
            aria-label="Nombre del enlace, para distinguirlo"
          />
          <Link to={PARA[audience].vista} className="btn btn--ghost compartir__preview">
            Ver lo que verá
          </Link>
          <button type="button" className="btn btn--go" disabled={busy} onClick={create}>
            Crear y compartir
          </button>
          <p className="alta__hint">No caduca: lo cortas tú cuando quieras. Cada enlace se revoca por separado.</p>
        </section>
      )}
    </main>
  )
}
