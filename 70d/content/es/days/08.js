export default {
  n: 8, part: 2,
  title: 'Poca luz',
  subtitle: 'Atardeceres, hora azul e interiores sin flash: ISO y estabilizador.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Cuándo subir el ISO y hasta dónde.',
    'La velocidad más lenta que podés usar a mano.',
    'Atardeceres con color y siluetas.',
  ],
  sections: [
    {
      h: 'Empieza el paisaje',
      body: `Desde hoy, la Patagonia es la protagonista. Los atardeceres allá son largos y cambiantes: el cielo pasa por dorado, rosa y violeta en una hora. Hoy aprendés a no perderte ninguno.`,
    },
    {
      h: 'El ISO, sin miedo',
      body: `Cuando baja la luz, la cámara necesita velocidades más lentas, y aparece la foto movida. Subir el ISO te devuelve velocidad a cambio de un poco de granito.

En la 70D: **ISO 100–400** impecable, **800–1600** muy bien, **3200** se nota pero sirve, **6400+** solo si no queda otra. Una foto con granito vale más que una foto movida.`,
      lcd: { mode: 'Av', f: 5.6, shutter: 1 / 60, iso: 1600 },
      diagram: { view: 'top', highlight: ['ctl-iso'] },
    },
    {
      h: '¿Hasta qué velocidad a mano?',
      body: `Regla práctica: sin estabilizador, la velocidad mínima es **1 sobre los milímetros del zoom × 1,6**. A 50 mm, 1/80. A 135 mm, 1/200.

Con el **estabilizador del lente en ON** ganás unos 3 o 4 pasos: a 18 mm podés bajar hasta 1/8 si respirás tranquila y apoyás los codos. Probá cuál es tu límite.

Trucos: exhalá y disparar al final del aire, apoyate en un árbol o una pared, usá ráfaga (la segunda foto suele salir más quieta que la primera).`,
      diagram: { view: 'lens', highlight: ['ctl-is-switch'] },
    },
    {
      h: 'Atardeceres',
      body: `- Poné el WB en **Luz de día** (o Nublado si querés más calidez). Nada de AWB.
- **Compensá −2/3 o −1**: los colores del cielo se saturan.
- No mires solo el sol: **date vuelta**. La luz del atardecer pinta montañas y árboles a tu espalda.
- Seguí sacando 20 minutos después de que se fue el sol: la **hora azul** es mágica.
- **Nunca mires el sol directo por el visor** con zoom largo.`,
    },
    {
      h: 'Siluetas',
      body: `Con el cielo brillante detrás, cualquier figura con forma clara (un árbol, el sobrino saltando, una persona con mochila) se vuelve una silueta negra. Medí sobre el cielo (no sobre la figura) y compensá −1.`,
    },
    {
      h: 'ISO automático con límite',
      body: `Un ajuste cómodo para todo el viaje: ISO Auto, pero que no pase de 3200.`,
      steps: [
        'MENU → pestaña roja 3 (Disparo 3) → Ajustes de sensibilidad ISO.',
        'Rango para ISO auto: máximo 3200.',
      ],
    },
  ],
  videos: [
    { id: 'EkrpZ60JeDw', title: '¿Cómo hacer fotos al atardecer?', lang: 'es', minutes: 9 },
    { id: 'BGOsX68U6iI', title: 'Fotos de noche sin trípode', lang: 'es', minutes: 10 },
  ],
  exercises: [
    {
      id: 'd8e1', title: 'Atardecer con color',
      brief: 'Un atardecer en Av, WB Luz de día y compensación −2/3. Sin flash.',
      tip: 'Buscá algo en primer plano (un árbol, el muelle, una roca) para que no sea solo cielo.',
      target: { mode: ['Av', 'P'], kind: 'lowLight', noFlash: true },
    },
    {
      id: 'd8e2', title: 'Hora azul a mano',
      brief: 'Veinte minutos después de la puesta: una foto a mano alzada, ISO 1600–3200, estabilizador en ON.',
      tip: 'Abrí el zoom (18–24 mm): es más fácil que salga firme. Apoyá los codos.',
      target: { mode: ['Av'], kind: 'lowLight', noFlash: true, isoMax: 3200 },
    },
    {
      id: 'd8e3', title: 'Silueta',
      brief: 'Una silueta contra el cielo del atardecer: un árbol, una persona o el sobrino si todavía está.',
      tip: 'La forma tiene que entenderse sola: perfiles, brazos separados del cuerpo, nada encimado.',
      target: { mode: ['Av', 'P'], kind: 'free', noFlash: true },
    },
  ],
  quiz: [
    { q: 'A 135 mm, sin estabilizador, ¿qué velocidad mínima conviene?', options: ['1/30', '1/200', '1/8'], answer: 1, why: '1 / (135 × 1,6) ≈ 1/200. Con el estabilizador podés bajar bastante más.' },
    { q: '¿Qué es peor: una foto con granito o una movida?', options: ['Con granito', 'Movida', 'Son iguales'], answer: 1, why: 'El granito se tolera; una foto movida no tiene arreglo. Ante la duda, subí el ISO.' },
    { q: 'Para que el atardecer conserve sus colores:', options: ['WB en AWB y +1', 'WB Luz de día y −2/3', 'Flash'], answer: 1, why: 'Luz de día no neutraliza el naranja y −2/3 satura el cielo.' },
  ],
  badge: { name: 'Hora dorada', glyph: '☾', icon: 'golden' },
};
