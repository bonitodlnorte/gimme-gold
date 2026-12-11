// Partner view copy (D10). Draft from docs/textos-pareja.md: Alex calibrates the tone.

import type { Audience, PartnerState } from '../domain/partner'

export interface PartnerCopy {
  headline: string
  billy: string
  /** What is going on in her body, in a plain voice: this is not Billy. Never names ovulation (D10). */
  pasa: string
  goodPlan: string[]
  avoid: string[]
}

export const PARA_PAREJA: Record<PartnerState, PartnerCopy> = {
  regla: {
    headline: 'Día de recarga',
    billy:
      'Empieza un ciclo nuevo y su cuerpo está en modo recarga. Hoy necesita espacio, calma y cero explicaciones. Tú haz lo que yo: hazte el muerto, pero un muerto útil que trae la manta, el ibuprofeno y la cena.',
    pasa: 'Ha empezado la regla. Sus hormonas están en el punto más bajo de todo el mes, así que tiene menos energía, y puede que dolor. Necesitar descanso estos días es lo normal.',
    goodPlan: ['Cena en casa', 'Tú cocinas', 'Manta y series'],
    avoid: ['Planes con mucha gente', 'Temas pendientes', 'Preguntar «¿estás bien?» cada hora'],
  },
  poder1: {
    headline: 'Vuelve la energía',
    billy:
      '¡Buenas noticias, superviviente! Se abre la ventana de las conversaciones pendientes: hoy tiene la cabeza despejada y ganas de dejar las cosas resueltas. Si tienes algo que hablar, es ahora o dentro de tres semanas. Yo que tú, ahora.',
    pasa: 'El estrógeno vuelve a subir, y con él la serotonina, que tiene que ver con el ánimo. Por eso estos días es habitual que tenga la cabeza más despejada, más energía y más ganas de hablar y de ver gente.',
    goodPlan: ['Hablar eso que tenéis pendiente', 'Hacer deporte juntos', 'Planes con amigos'],
    avoid: ['Dejar las conversaciones para la semana de Mimos (créeme)'],
  },
  manifestacion: {
    headline: 'Está en su mejor momento',
    billy:
      'Ojo, que esto se anima. Está con energía, con ganas de hablar y con ganas de todo. Hoy sí: reserva para cenar fuera. Y quítate el chándal, que te he visto.',
    pasa: 'El estrógeno está en lo más alto del mes. Muchas mujeres notan estos días más energía y más ganas de hacer planes y de estar con gente.',
    goodPlan: ['Cena fuera', 'Escapada', 'Un plan que nunca habéis hecho'],
    avoid: ['Proponer otra vez el sofá. Ya habrá tiempo de sofá'],
  },
  poder2: {
    headline: 'Bajón hormonal a la vista',
    billy:
      'Las hormonas se han ido de vacaciones sin avisar. Hoy no saques el tema del verano, ni el de tu madre, ni el de quién plancha. Yo hoy hablo bajito y traigo merienda.',
    pasa: 'El estrógeno cae de golpe y la progesterona empieza a subir. El cambio puede traer un bajón de ánimo o más irritabilidad, aunque siga con fuerza para trabajar y entrenar. No tiene que ver contigo.',
    goodPlan: ['Deporte juntos', 'Plan tranquilo', 'Cocinar algo rico'],
    avoid: ['Decisiones gordas', 'Discusiones', 'Visita sorpresa de tu madre'],
  },
  mimos: {
    headline: 'Semana de mimos',
    billy:
      'Entramos en territorio Mimos. Necesita calma, hidratos y menos frentes abiertos. No es capricho: esta semana todo le pesa el doble.',
    pasa: 'La progesterona está en lo más alto. Es una hormona que calma y pide descanso, así que su cuerpo le pide bajar el ritmo: más casera, más sueño y más hambre. Los antojos no son falta de voluntad.',
    goodPlan: ['Manta y series', 'Pedir algo de cenar', 'Masaje de pies, sin que te lo pida'],
    avoid: ['Planes con mucha gente', 'Sacar temas pendientes', 'Comentar lo que come'],
  },
  'codigo-rojo': {
    headline: 'Código rojo',
    billy:
      'Activa el protocolo zarigüeya: patas arriba, lengua fuera y ni un movimiento hasta nuevo aviso. Si te ve con vida, que sea trayendo chocolate. Plan de hoy: manta, series y lo que ella elija. Masaje de pies: si te lo pide, sí; si no te lo pide, también.',
    pasa: 'Estrógeno y progesterona caen a la vez, y eso es lo que hace llegar la regla. Con ellas se va parte de lo que sostiene el ánimo y la calma, y por eso estos días hay menos aguante. Unas lo notan mucho y otras casi nada.',
    goodPlan: ['Lo que ella elija', 'Chocolate en casa', 'Dormir pronto'],
    avoid: ['Cualquier cosa que empiece por «tenemos que hablar»'],
  },
}

/** A real photo under the headline: what he should do today, not how she is. Files live in public/images. */
export interface FotoPareja {
  src: string
  alt: string
  pie: string
  /** Pixel size of a small file (a gif): it is shown at this size, centred, never stretched. */
  size?: { width: number; height: number }
}

export const FOTOS_PAREJA: Partial<Record<PartnerState, FotoPareja>> = {
  manifestacion: {
    src: '/images/manifestacion-bond.gif',
    alt: 'James Bond de esmoquin, ajustándose el puño de la camisa',
    pie: 'Tú, hoy. Sin chándal.',
    size: { width: 245, height: 300 },
  },
  poder2: {
    src: '/images/bomb-squad.jpeg',
    alt: 'Un artificiero con traje de protección, arrodillado ante una mochila',
    pie: 'Aproximarse con máxima precaución.',
  },
  mimos: {
    src: '/images/mimos-gatos.gif',
    alt: 'Un gatito dándole un masaje a otro',
    pie: 'Tu trabajo de esta semana.',
    size: { width: 208, height: 219 },
  },
  'codigo-rojo': {
    src: '/images/play-dead-animal.jpeg',
    alt: 'Una zarigüeya haciéndose la muerta',
    pie: 'Tú, hoy. Así.',
  },
}

/** What to plan in each stretch ahead (Lo que viene). Concrete, bookable ideas. */
export const PLANES_PAREJA: Record<PartnerState, { titulo: string; ideas: string[] }> = {
  regla: { titulo: 'Día de recarga', ideas: ['Dale espacio', 'Cena en casa y cocinas tú', 'Ibuprofeno y chocolate a mano'] },
  poder1: { titulo: 'Vuelve la energía', ideas: ['Esa conversación pendiente', 'Deporte juntos', 'Plan con amigos'] },
  manifestacion: { titulo: 'Su mejor momento', ideas: ['Reserva una cena romántica', 'Escapada o plan nuevo', 'Fiesta con amigos'] },
  poder2: { titulo: 'Las hormonas bajan', ideas: ['Planes tranquilos', 'Cocinar algo rico juntos', 'Nada de decisiones gordas'] },
  mimos: { titulo: 'Semana de mimos', ideas: ['Noche de sofá y series', 'Flores o su capricho favorito', 'Masaje de pies'] },
  'codigo-rojo': { titulo: 'Código rojo', ideas: ['Llena la nevera de lo que le gusta', 'Plan en casa', 'Cero «tenemos que hablar»'] },
}

type Upcoming = 'regla' | 'manifestacion' | 'poder2' | 'mimos'

function avisoProximoPareja(to: Upcoming, inDays: number): string {
  const en = inDays === 1 ? 'Mañana' : `En ${inDays} días`
  switch (to) {
    case 'manifestacion':
      return `${en} empieza su mejor momento. Ve mirando restaurante.`
    case 'poder2':
      return `${en} bajan las hormonas. Si tenéis algo importante que hablar, mejor antes.`
    case 'mimos':
      return `${en} empieza la semana de mimos. Ve llenando la nevera.`
    case 'regla':
      return inDays === 1
        ? 'La regla llega mañana, más o menos. Revisa que haya ibuprofeno en casa. Y chocolate.'
        : `La regla llega en unos ${inDays} días. Revisa que haya ibuprofeno en casa. Y chocolate.`
  }
}

// For her circle (a mentor, a colleague, a friend): the same Billy and the same explanation, with work
// and friends where the partner has dinners and foot rubs. Draft: Alex calibrates the tone.
export const PARA_ENTORNO: Record<PartnerState, PartnerCopy> = {
  regla: {
    ...PARA_PAREJA.regla,
    billy:
      'Empieza un ciclo nuevo y su cuerpo está en modo recarga. Hoy necesita espacio, calma y cero explicaciones. Tú haz lo que yo: hazte el muerto, pero un muerto útil que le quita una reunión de encima y le trae un café.',
    goodPlan: ['Darle margen', 'Lo urgente, por escrito', 'Un café sin preguntar'],
    avoid: ['Reuniones maratonianas', 'Temas pendientes', 'Preguntar «¿estás bien?» cada hora'],
  },
  poder1: {
    ...PARA_PAREJA.poder1,
    billy:
      '¡Buenas noticias, superviviente! Se abre la ventana de las conversaciones pendientes: hoy tiene la cabeza despejada y ganas de dejar las cosas resueltas. Si tienes algo que plantearle, es ahora o dentro de tres semanas. Yo que tú, ahora.',
    goodPlan: ['Hablar eso que tenéis pendiente', 'Planificar', 'Tareas que piden cabeza'],
    avoid: ['Dejar lo difícil para la semana de Mimos (créeme)'],
  },
  manifestacion: {
    ...PARA_PAREJA.manifestacion,
    billy:
      'Ojo, que esto se anima. Está con energía, con labia y con ganas de todo. Hoy sí: dale la presentación, la negociación o el cliente difícil. Y espabila, que te adelanta por la derecha.',
    goodPlan: ['Presentaciones', 'Lanzar algo nuevo', 'Planes con gente'],
    avoid: ['Tenerla rellenando hojas de cálculo. Ya habrá tiempo'],
  },
  poder2: {
    ...PARA_PAREJA.poder2,
    billy:
      'Las hormonas se han ido de vacaciones sin avisar. Hoy no saques el tema del presupuesto, ni el de los plazos, ni el de quién se dejó el táper en la nevera. Yo hoy hablo bajito y traigo merienda.',
    goodPlan: ['Cerrar cosas empezadas', 'Trabajo de foco', 'Plan tranquilo'],
    avoid: ['Decisiones gordas', 'Discusiones', 'Reunión sorpresa a última hora'],
  },
  mimos: {
    ...PARA_PAREJA.mimos,
    goodPlan: ['Agenda ligera', 'Avisar con tiempo', 'Algo rico en la merienda'],
    avoid: ['Marrones de última hora', 'Sacar temas pendientes', 'Comentar lo que come'],
  },
  'codigo-rojo': {
    ...PARA_PAREJA['codigo-rojo'],
    billy:
      'Activa el protocolo zarigüeya: patas arriba, lengua fuera y ni un movimiento hasta nuevo aviso. Si te ve con vida, que sea trayendo chocolate. Plan de hoy: lo justo, sin prisas y lo que ella diga.',
    goodPlan: ['Lo que ella elija', 'Chocolate a mano', 'Dejarlo para la semana que viene'],
    avoid: ['Cualquier cosa que empiece por «tenemos que hablar»'],
  },
}

export const PLANES_ENTORNO: Record<PartnerState, { titulo: string; ideas: string[] }> = {
  regla: { titulo: 'Día de recarga', ideas: ['Dale espacio', 'Nada de reuniones largas', 'Chocolate a mano'] },
  poder1: { titulo: 'Vuelve la energía', ideas: ['Esa conversación pendiente', 'Planificar el mes', 'Plan con gente'] },
  manifestacion: { titulo: 'Su mejor momento', ideas: ['Presentaciones y negociaciones', 'Lanzar algo nuevo', 'Comida de equipo o plan con amigos'] },
  poder2: { titulo: 'Las hormonas bajan', ideas: ['Cerrar lo empezado', 'Planes tranquilos', 'Nada de decisiones gordas'] },
  mimos: { titulo: 'Semana de mimos', ideas: ['Agenda ligera', 'Avisar con tiempo', 'Su capricho favorito'] },
  'codigo-rojo': { titulo: 'Código rojo', ideas: ['Lo imprescindible y poco más', 'Sin sorpresas', 'Cero «tenemos que hablar»'] },
}

function avisoProximoEntorno(to: Upcoming, inDays: number): string {
  const en = inDays === 1 ? 'Mañana' : `En ${inDays} días`
  switch (to) {
    case 'manifestacion':
      return `${en} empieza su mejor momento. Guárdale lo importante.`
    case 'poder2':
      return `${en} bajan las hormonas. Si tenéis algo importante que hablar, mejor antes.`
    case 'mimos':
      return `${en} empieza la semana de mimos. Ve aligerando la agenda.`
    case 'regla':
      return inDays === 1 ? 'La regla llega mañana, más o menos. Que no falte chocolate.' : `La regla llega en unos ${inDays} días. Que no falte chocolate.`
  }
}

/** Everything that changes with who reads the page. Photos, the explanation and the notices are shared. */
export const TEXTOS: Record<
  Audience,
  {
    estados: Record<PartnerState, PartnerCopy>
    planes: Record<PartnerState, { titulo: string; ideas: string[] }>
    avisoProximo: (to: Upcoming, inDays: number) => string
    /** How she calls this reader on her own screens. */
    quien: string
  }
> = {
  pareja: { estados: PARA_PAREJA, planes: PLANES_PAREJA, avisoProximo: avisoProximoPareja, quien: 'tu pareja' },
  entorno: { estados: PARA_ENTORNO, planes: PLANES_ENTORNO, avisoProximo: avisoProximoEntorno, quien: 'tu entorno' },
}

/** Closes "Qué le está pasando", the same every day. */
export const NO_ES_CUENTO = 'No es carácter ni es cuento: es química. Sus hormonas cambian a lo largo del mes, y con ellas la energía y el ánimo.'

/** FICHA_POR_QUE (src/content/aprender.ts) for him: third person, and a closing line of his own. */
export const POR_QUE_PAREJA = {
  titulo: 'Por qué pasa esto',
  parrafos: [
    'Las hormonas del ciclo no se quedan en el útero: también actúan en el cerebro.',
    'El estrógeno favorece la serotonina, que tiene mucho que ver con el ánimo. Por eso, cuando sube, es habitual que ella note más claridad y más energía.',
    'La progesterona no es la mala de la película. Prepara el útero cada mes, y el cuerpo la transforma en una sustancia que calma y da sueño: actúa sobre el mismo freno del cerebro que los ansiolíticos.',
    'Antes de la regla caen las dos a la vez. Se va parte de ese apoyo de golpe, y por eso esos días hay menos aguante. También se come algo más: no es falta de voluntad.',
    'Cuánto se nota depende de cada mujer. Casi todas notan algo. A una de cada cinco, más o menos, le afecta de verdad en el día a día. No es que tengan las hormonas mal: sus niveles son normales, y lo que cambia es cuánto reacciona su cerebro a las subidas y bajadas.',
    'Y no es cosa solo de mujeres: en los hombres, la testosterona también influye en el ánimo y la energía. La diferencia es que a ella le cambia cada mes.',
  ],
}

export const AVISO_ORIENTATIVO_PAREJA =
  'Estas fases son una orientación: no todos los ciclos van como en el libro. Si dudas, pregúntale. Hablar sigue funcionando.'

export const ENLACE_NO_VALIDO = {
  headline: 'Este enlace ya no funciona',
  billy: 'Te lo han retirado o ha sido sustituido por otro. Yo no sé nada, yo solo pasaba por aquí. Pídele uno nuevo, con cariño.',
}
