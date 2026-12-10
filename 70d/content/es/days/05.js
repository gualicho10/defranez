export default {
  n: 5, part: 1,
  title: 'La velocidad',
  subtitle: 'Congelar un salto o dejar que el agua se vuelva seda: el modo Tv.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Qué es 1/500 y por qué congela.',
    'El enfoque que persigue (AI SERVO) y la ráfaga.',
    'Movimiento a propósito: agua y barridos.',
  ],
  sections: [
    {
      h: 'Fracciones de segundo',
      body: `La velocidad es cuánto tiempo queda abierto el obturador. Se escribe como fracción de segundo: **1/1000** es rapidísimo, **1/60** es lento, **1/4** ya es muy lento.

- **Rápida (1/500 o más)**: congela. Un salto, una ola, un perro corriendo, quietos en el aire.
- **Lenta (1/30 o menos)**: lo que se mueve se borronea. Puede ser un error (foto movida) o un recurso hermoso (agua como seda).`,
    },
    {
      h: 'Modo Tv: vos elegís la velocidad',
      body: `**Tv** (prioridad a la velocidad) funciona igual que Av pero al revés: con el **dial principal** elegís la velocidad y la cámara calcula la apertura.

En el visor y en el panel la velocidad se muestra sin el "1/": **500** quiere decir 1/500. Si ves **0"5** es medio segundo.`,
      lcd: { mode: 'Tv', shutter: 1 / 500, iso: 400 },
      diagram: { view: 'top', highlight: ['ctl-mode-dial', 'ctl-main-dial'] },
    },
    {
      h: 'Para el sobrino corriendo: AI SERVO + ráfaga',
      body: `Si el sobrino corre hacia vos, entre que enfocás y disparás ya se movió. La solución tiene dos partes:

**AI SERVO**: un modo de enfoque que lo **persigue** mientras mantenés el disparador a la mitad. No hace bip: enfoca todo el tiempo.

**Ráfaga**: la 70D saca hasta 7 fotos por segundo. Entre siete, una tiene el gesto perfecto.`,
      diagram: { view: 'top', highlight: ['ctl-af', 'ctl-drive'] },
      steps: [
        'Apretá AF (arriba) y con el dial principal elegí AI SERVO.',
        'Apretá DRIVE y elegí la ráfaga rápida (el ícono de fotos apiladas con una H).',
        'Seguilo con el punto central sobre su torso, disparador a la mitad, y cuando llega el momento, a fondo y sostené un segundo.',
        'Al terminar, volvé a ONE SHOT y disparo único para los paisajes.',
      ],
    },
    {
      h: 'El agua de río, sedosa',
      body: `Con velocidad lenta, el agua que corre se transforma en algo suave, como humo. Pero ojo: la cámara también tiene que estar quieta, o sale todo movido.

Sin trípode: **apoyá la cámara** en una piedra, un tronco, una baranda, o en tu mochila. Usá el temporizador de 2 segundos (en DRIVE) para no moverla al apretar.

Probá 1/15, 1/8 y 1/4. Si hay mucho sol, la cámara no va a poder bajar tanto: usá ISO 100 y buscá agua a la sombra.`,
    },
    {
      h: 'Barrido: seguir al que se mueve',
      body: `Un truco para impresionar: con 1/30 o 1/60, **seguí** al sobrino en bici (o a un auto) girando con él mientras disparás. Él sale bastante nítido y el fondo como rayas de velocidad. Sale una de cada diez: es parte del juego.`,
    },
  ],
  videos: [
    { id: 'TYjzkKrbdTk', title: 'Qué es la velocidad de obturación', lang: 'es', minutes: 8 },
    { id: 'jCufVUVJOvk', title: 'Efecto barrido en fotografía', lang: 'es', minutes: 7 },
  ],
  exercises: [
    {
      id: 'd5e1', title: 'Congelar el salto',
      brief: 'En Tv a 1/500 o más, AI SERVO y ráfaga: el sobrino saltando o corriendo hacia vos.',
      tip: 'Si la foto sale oscura es que falta luz para tanta velocidad: subí el ISO a 800.',
      target: { mode: ['Tv'], shutterMax: 1 / 500, kind: 'freeze' },
    },
    {
      id: 'd5e2', title: 'Agua de seda',
      brief: 'Un arroyo, un río o una cascadita, a 1/15 o más lento, con la cámara apoyada y temporizador de 2 segundos.',
      tip: 'Incluí algo quieto (una piedra, una rama): el contraste entre lo quieto y lo que fluye es lo que hace la foto.',
      target: { mode: ['Tv'], shutterMin: 1 / 15, kind: 'motion' },
    },
    {
      id: 'd5e3', title: 'Barrido (bonus)',
      brief: 'A 1/30, seguí con la cámara a alguien que pasa en bici, corriendo o a caballo.',
      tip: 'Girá desde la cintura, no desde los brazos, y seguí moviéndote después del clic.',
      target: { mode: ['Tv'], shutterMin: 1 / 60, kind: 'motion' },
    },
  ],
  quiz: [
    { q: '¿Qué velocidad congela mejor a un chico saltando?', options: ['1/30', '1/500', '1/4'], answer: 1, why: 'A 1/500 o más rápido el movimiento queda congelado.' },
    { q: '¿Para qué sirve AI SERVO?', options: ['Para que la cámara siga enfocando algo que se mueve', 'Para sacar fotos de noche', 'Para que el flash no salte'], answer: 0, why: 'AI SERVO persigue al sujeto mientras mantenés el disparador a la mitad.' },
    { q: 'Querés el agua sedosa pero sale todo movido. ¿Qué falta?', options: ['Más ISO', 'Apoyar la cámara en algo firme', 'Zoom largo'], answer: 1, why: 'Con velocidades lentas la cámara tiene que estar quieta: apoyala y usá el temporizador de 2 segundos.' },
  ],
  badge: { name: 'Tiempo atrapado', glyph: '⅟', icon: 'time' },
};
