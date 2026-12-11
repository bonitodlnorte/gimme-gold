import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Billy } from '../components/Billy'
import { createPartnerLink, loadPartnerLink, revokePartnerLinks, type PartnerLink } from '../data/store'
import './Alta.css'
import './Historial.css'
import './Compartir.css'

// G-Compartir: one partner link at a time, with no expiry. While it is active she can copy it again,
// replace it with a new one (the old one stops working) or revoke it. Links created before the
// token was stored cannot be shown again: those can only be replaced or revoked.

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

const urlOf = (token: string) => `${window.location.origin}/pareja/${token}`

export function CompartirScreen({ userId }: { userId: string }) {
  const [link, setLink] = useState<PartnerLink | null | undefined>(undefined)
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    loadPartnerLink(userId).then(setLink, () => setFailed(true))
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

  const createAndShare = () =>
    run(async () => {
      const token = await createPartnerLink(userId)
      setLink(await loadPartnerLink(userId))
      setCopied((await share(urlOf(token))) === 'copied')
    })

  const revoke = () =>
    run(async () => {
      await revokePartnerLinks(userId)
      setLink(null)
      setCopied(false)
    })

  const url = link?.token ? urlOf(link.token) : null
  const shareAgain = () => run(async () => setCopied((await share(url!)) === 'copied'))

  return (
    <main className="screen compartir">
      <header className="historial__head">
        <Link to="/" className="historial__back" aria-label="Volver a Ciclo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <h1>Tu pareja</h1>
      </header>

      <div className="compartir__billy">
        <Billy mood="alerta" size={110} />
        <p className="alta__bubble">Mándale este enlace y yo me encargo de entrenarle. Sin cuenta, sin contraseñas, sin excusas.</p>
      </div>

      <dl className="compartir__what">
        <dt>Qué verá</dt>
        <dd>Cómo estás hoy, planes que te encajan y lo que viene estos días.</dd>
        <dt>Qué no verá</dt>
        <dd>Tu ventana fértil, tus notas, tu historial ni si se te retrasa la regla.</dd>
      </dl>

      <Link to="/compartir/vista" className="btn btn--ghost compartir__preview">
        Ver lo que ve tu pareja
      </Link>

      {failed && <p className="alta__error">Algo ha fallado. Prueba otra vez.</p>}

      {url && (
        <div className="compartir__fresh">
          <p>{copied ? '¡Copiado! Pégaselo por donde habléis.' : 'Este es su enlace. Puedes volver a por él cuando quieras.'}</p>
          <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label="Enlace para tu pareja" />
        </div>
      )}

      <div className="compartir__actions">
        {link === undefined ? null : link ? (
          <>
            <div className="compartir__active">
              <span>
                <strong>Enlace activo</strong>
                <span>Desde el {longDate.format(new Date(link.createdAt))}. No caduca: lo cortas tú cuando quieras.</span>
              </span>
              <span className="compartir__dot" aria-hidden="true" />
            </div>
            {url && (
              <button type="button" className="btn btn--go" disabled={busy} onClick={shareAgain}>
                Compartir enlace
              </button>
            )}
            <button type="button" className={url ? 'btn btn--ghost' : 'btn btn--go'} disabled={busy} onClick={createAndShare}>
              Crear enlace nuevo
            </button>
            <button type="button" className="btn btn--ghost" disabled={busy} onClick={revoke}>
              Revocar acceso
            </button>
            <p className="alta__hint">
              {url
                ? 'Si creas uno nuevo, el anterior deja de funcionar.'
                : 'Este enlace es de antes de que pudiera guardártelo, así que no te lo puedo enseñar. Si creas uno nuevo, el anterior deja de funcionar.'}
            </p>
          </>
        ) : (
          <button type="button" className="btn btn--go" disabled={busy} onClick={createAndShare}>
            Compartir enlace
          </button>
        )}
      </div>
    </main>
  )
}
