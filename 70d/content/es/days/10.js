export default {
  n: 10, part: 2,
  title: 'Manual',
  subtitle: 'La graduación: vos decidís todo, con el histograma como brújula.',
  minutes: { read: 15, out: 40 },
  learn: [
    'El modo M: velocidad en un dial, apertura en el otro.',
    'Leer el histograma y las altas luces.',
    'Visión en directo y disparo táctil.',
  ],
  sections: [
    {
      h: 'M: vos manejás los tres',
      body: `En **M** la cámara mide la luz pero no toca nada: te muestra una rayita en la **escala de exposición** (abajo en el visor, −3…0…+3) y vos ajustás hasta dejarla donde quieras.

- **Dial principal** (arriba): velocidad.
- **Dial grande de atrás**: apertura. (Con LOCK destrabado).
- **ISO**: con su botón, o en Auto si querés ayuda.

¿Para qué, si Av y Tv andan tan bien? Porque en M la exposición **no cambia** entre una foto y la siguiente: ideal para paisajes con luz estable, panorámicas y series que tienen que verse iguales.`,
      lcd: { mode: 'M', f: 8, shutter: 1 / 250, iso: 100 },
      diagram: { view: 'top', highlight: ['ctl-mode-dial', 'ctl-main-dial', 'ctl-lcd-top'] },
    },
    {
      h: 'Cómo arrancar en M sin sufrir',
      body: `Empezá por lo que querés: ¿fondo borroso? Elegí f/5.6. ¿Todo nítido? f/11. Después girá la velocidad hasta que la rayita quede en 0. Si con la velocidad más lenta segura no llega, subí el ISO.

Es exactamente lo que venías haciendo en Av, pero con tus manos.`,
      diagram: { view: 'back', highlight: ['ctl-quick-dial', 'ctl-multi-lock'] },
    },
    {
      h: 'El histograma',
      body: `La pantalla engaña: a pleno sol todo parece oscuro, de noche todo parece brillante. El **histograma** no miente. Es un gráfico de montañitas: a la izquierda las sombras, a la derecha las luces.

- Montaña **pegada a la derecha** cortada: hay blancos quemados (sin detalle). Bajá la exposición.
- Montaña **pegada a la izquierda**: sombras empastadas. Subila, si no es a propósito.
- No hay un histograma "correcto": una escena de nieve vive a la derecha, una noche a la izquierda.`,
      steps: [
        'Reproducí una foto y apretá INFO hasta ver el histograma.',
        'Activá el aviso de altas luces: MENU → pestaña azul 3 (Reproducción 3) → Aviso altas luces → Activar. Las zonas quemadas van a parpadear.',
      ],
      diagram: { view: 'back', highlight: ['ctl-info', 'ctl-play'] },
    },
    {
      h: 'Visión en directo',
      body: `Apretá **START/STOP** (con la palanquita en el ícono de la cámara de fotos) y la imagen aparece en la pantalla. Útil para fotos desde muy abajo o muy arriba: **abrí y girá la pantalla**.

La pantalla es táctil: tocá donde querés enfocar y, si activás el disparo táctil (el ícono abajo a la izquierda), al tocar también saca la foto. Con la cámara apoyada en una piedra es perfecto para el agua de seda o la hora azul.`,
      diagram: { view: 'back', highlight: ['ctl-liveview', 'ctl-screen'] },
    },
    {
      h: 'Lo que ya sabés',
      body: `Hace diez días la cámara decidía todo. Hoy sabés elegir dónde enfocar, cuánto fondo borrar, cómo congelar un salto, qué color tiene la luz y cuándo subir el ISO. **Eso es fotografía.** Lo que sigue es mirar mucho y sacar más.

Desde mañana empieza la **Expedición**: sin lecciones, solo retos cortos para salir a buscar fotos. Y al final, los dos cuadros.`,
    },
  ],
  videos: [
    { id: '2sYoidQYOr0', title: 'Modo manual: explicación completa', lang: 'es', minutes: 14 },
    { id: 'awE0SRnz5R4', title: 'Entender el histograma en 3 minutos', lang: 'es', minutes: 3 },
  ],
  exercises: [
    {
      id: 'd10e1', title: 'Una escena en M',
      brief: 'En M, elegí apertura según lo que quieras y ajustá la velocidad hasta que la escala quede en 0. Revisá el histograma.',
      tip: 'Si parpadean zonas blancas en la reproducción, bajá un poquito la exposición y repetí.',
      target: { mode: ['M'], kind: 'manual' },
    },
    {
      id: 'd10e2', title: 'Desde un ángulo raro',
      brief: 'Con Visión en directo y la pantalla girada, una foto desde el ras del suelo (o por encima de tu cabeza). En M.',
      tip: 'Tocá la pantalla donde querés el foco. Las flores vistas desde abajo, contra el cielo, son otra cosa.',
      target: { mode: ['M'], kind: 'manual' },
    },
    {
      id: 'd10e3', title: 'Tu graduación',
      brief: 'La foto que más te represente después de diez días, totalmente en manual.',
      tip: 'No hay consigna: lo que te haga detenerte. Esa es tu mirada.',
      target: { mode: ['M'], kind: 'free' },
    },
  ],
  quiz: [
    { q: 'En M, ¿qué cambia el dial principal?', options: ['La apertura', 'La velocidad', 'El ISO'], answer: 1, why: 'En M el dial principal es la velocidad y el dial de atrás la apertura.' },
    { q: 'El histograma está cortado contra el borde derecho. ¿Qué significa?', options: ['Sombras empastadas', 'Altas luces quemadas', 'Foto perfecta'], answer: 1, why: 'Pegado a la derecha = blancos sin detalle. Bajá la exposición.' },
    { q: '¿Por qué usar M en un paisaje con luz estable?', options: ['Porque la exposición no cambia entre fotos', 'Porque enfoca mejor', 'Porque tiene menos ruido'], answer: 0, why: 'En M la exposición queda fija: ideal para series y panorámicas parejas.' },
  ],
  badge: { name: 'Graduada', glyph: 'M', icon: 'grad' },
};
