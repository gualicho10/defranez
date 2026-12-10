export default {
  n: 2, part: 1,
  title: 'Enfoque y composición',
  subtitle: 'Decidir qué queda nítido y dónde va cada cosa dentro del cuadro.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Elegir vos dónde enfoca la cámara.',
    'La regla de los tercios y el horizonte derecho.',
    'Fotografiar a un chico a su altura.',
  ],
  sections: [
    {
      h: 'La cámara enfoca donde vos le decís',
      body: `En automático, la cámara elige sola qué enfocar, y a veces se equivoca: enfoca la pared de atrás y no al sobrino. Hoy tomamos el control.

Vamos a pasar al modo **P** (programa): la cámara sigue calculando la luz, pero te deja decidir otras cosas, como el punto de enfoque. Girá el dial de modos hasta P.`,
      lcd: { mode: 'P' },
      diagram: { view: 'top', highlight: ['ctl-mode-dial'] },
    },
    {
      h: 'Elegir el punto de enfoque',
      body: `En el visor hay 19 puntitos: son los lugares donde la cámara puede enfocar. Vamos a usar **uno solo**, el del centro, y apuntarlo a lo que importa.`,
      steps: [
        'Apretá el botón de selección del punto AF (arriba a la derecha, atrás, el último de los tres).',
        'Apretá el botón chiquito al lado del dial principal hasta que en el visor quede un solo cuadradito.',
        'Con el dial de atrás o tocando la ruedita, llevalo al centro. SET lo vuelve al centro rápido.',
      ],
      diagram: { view: 'back', highlight: ['ctl-af-point'] },
    },
    {
      h: 'Enfocar y recomponer',
      body: `El truco más útil de la fotografía: **poné el punto central sobre los ojos**, apretá a la mitad (bip), y **sin soltar** mové la cámara para armar el cuadro que quieras. Recién ahí, a fondo.

El enfoque queda "trabado" mientras mantengas el dedo a la mitad. Así podés tener al sobrino a un costado de la foto y con los ojos perfectamente nítidos.`,
    },
    {
      h: 'La regla de los tercios',
      body: `Imaginá la foto dividida en tres partes iguales a lo ancho y a lo alto, como un ta-te-ti. **Las cosas importantes quedan mejor sobre esas líneas o en sus cruces** que en el centro exacto.

- Un retrato: los ojos en la línea de arriba.
- Un paisaje: el horizonte en la línea de abajo (si el cielo es lindo) o en la de arriba (si la tierra es lo interesante). Casi nunca en el medio.
- Si alguien mira hacia un costado, dejale aire del lado hacia donde mira.

La cámara puede mostrarte esa grilla en el visor:`,
      steps: [
        'MENU → pestaña de la llave amarilla 2 → Visualización del visor.',
        'Retícula: activar. (De paso, activá también el nivel electrónico: te ayuda con el horizonte).',
      ],
    },
    {
      h: 'El horizonte, derecho',
      body: `Nada arruina tan rápido un paisaje como un horizonte torcido: el lago parece que se derrama. Usá la línea de la retícula como guía, o apretá **INFO** varias veces hasta ver el nivel electrónico en la pantalla.`,
      diagram: { view: 'back', highlight: ['ctl-info'] },
    },
    {
      h: 'A la altura del sobrino',
      body: `Las fotos de chicos sacadas desde arriba los achican y los muestran como los ve un adulto. **Agachate a la altura de sus ojos**: de pronto la foto entra en su mundo.

Arrodillate, sentate en el piso, apoyá un codo en la rodilla. Más bajo todavía, desde el pasto, los vuelve gigantes y heroicos.`,
    },
  ],
  videos: [
    { id: 'Ebd-P77YcVQ', title: 'Regla de los tercios en fotografía', lang: 'es', minutes: 6 },
    { id: 'A7Yn9udefPg', title: 'Canon 70D: el autofoco explicado (en inglés)', lang: 'en', minutes: 12 },
  ],
  exercises: [
    {
      id: 'd2e1', title: 'Sobrino a su altura',
      brief: 'En P, con el punto de enfoque central: agachate a la altura de sus ojos, enfocá los ojos, recomponé para que queden en el tercio de arriba, y disparo.',
      tip: 'Si hace mucho sol de frente, va a fruncir los ojos. Ponelo de costado al sol o a la sombra de un árbol.',
      target: { mode: ['P'], kind: 'portrait' },
    },
    {
      id: 'd2e2', title: 'Un sujeto, tres encuadres',
      brief: 'Elegí un mismo sujeto (una flor, una tranquera, un perro) y sacale tres fotos: centrado, en un tercio a la izquierda y en un tercio a la derecha.',
      tip: 'Compará las tres. Casi siempre la que respira (con aire hacia donde "mira" el sujeto) gana.',
      target: { mode: ['P'], kind: 'free' },
    },
    {
      id: 'd2e3', title: 'Horizonte en su lugar',
      brief: 'Un paisaje con horizonte: una foto con el horizonte en el tercio de abajo y otra con el horizonte en el tercio de arriba. Las dos derechas.',
      tip: 'Mirá qué es más lindo ese día, el cielo o la tierra, y dale los dos tercios a eso.',
      target: { mode: ['P'], kind: 'landscape' },
    },
  ],
  quiz: [
    { q: 'Querés que el sobrino quede a un costado pero con los ojos nítidos. ¿Qué hacés?', options: ['Enfoco los ojos con el punto central, mantengo a la mitad, recompongo y disparo', 'Disparo directo con él a un costado', 'Uso el zoom al máximo'], answer: 0, why: 'Enfocar y recomponer: el enfoque queda trabado mientras sostenés el disparador a la mitad.' },
    { q: 'En un paisaje con un cielo espectacular, ¿dónde ponés el horizonte?', options: ['Justo en el medio', 'En el tercio de abajo', 'En el tercio de arriba'], answer: 1, why: 'Si el cielo es la estrella, dale dos tercios del cuadro: horizonte abajo.' },
    { q: '¿Desde qué altura conviene fotografiar a un chico?', options: ['Desde arriba, parado', 'A la altura de sus ojos', 'Da igual'], answer: 1, why: 'A su altura la foto entra en su mundo; desde arriba lo achica.' },
  ],
  badge: { name: 'Ojo atento', glyph: 'II', icon: 'focus' },
};
