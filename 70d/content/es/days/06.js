export default {
  n: 6, part: 1,
  title: 'Retrato',
  subtitle: 'Juntar todo lo aprendido para fotografiar a una persona: luz, ojos y momento.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Los ojos siempre nítidos: el punto de enfoque sobre el ojo más cercano.',
    'Tres luces que favorecen: sombra abierta, ventana y hora dorada.',
    'Cómo conseguir momentos espontáneos en vez de "sonreí".',
  ],
  sections: [
    {
      h: 'La receta base',
      body: `Para un retrato lindo con tu equipo, esta es la configuración de partida. Anotala, porque la vas a usar mil veces:

- Modo **Av**, **f/5.6**.
- Zoom entre **85 y 135 mm**, a dos o tres metros.
- Enfoque **ONE SHOT**, un solo punto, **sobre el ojo más cercano a la cámara**.
- ISO en **Auto** (la cámara lo sube solo si hace falta).`,
      lcd: { mode: 'Av', f: 5.6, iso: 'AUTO' },
      diagram: { view: 'back', highlight: ['ctl-af-point'] },
    },
    {
      h: 'Los ojos mandan',
      body: `En un retrato podés perdonar casi todo menos los ojos fuera de foco. Con f/5.6 y zoom largo la zona nítida es finita: si enfocás la nariz, los ojos ya pueden salir blandos.

Mové el punto de enfoque hasta que caiga sobre un ojo (con el botón de selección del punto AF y el dial), o enfocá con el centro y recomponé rápido. **Revisá ampliando** en la pantalla las primeras fotos.`,
    },
    {
      h: 'Tres luces que favorecen',
      body: `**Sombra abierta**: a la sombra de un árbol o un alero, pero mirando hacia donde hay cielo abierto. Luz suave y pareja, ojos brillantes.

**Ventana**: adentro, al lado de una ventana sin sol directo. Media cara iluminada, media en sombra suave. Clásica y hermosa.

**Hora dorada**: la primera hora después del amanecer y la última antes del atardecer. La luz es baja, cálida y de costado. En la Patagonia en verano el sol se pone tardísimo (pasadas las 21): aprovechalo.`,
    },
    {
      h: 'Momentos, no poses',
      body: `A los chicos les cuesta posar, y está bien: las mejores fotos son las que no se dan cuenta. Algunas ideas:

- Dale algo que hacer: tirar piedras al lago, buscar la piedra más linda, soplar un diente de león.
- Fotografiá **antes y después** de "la foto": el gesto de risa después del "ya está" suele ser el bueno.
- Usá la **ráfaga** en momentos de acción y elegí después.
- Contale algo gracioso justo antes de disparar.`,
    },
    {
      h: 'El fondo también habla',
      body: `Antes de disparar, mirá **detrás** del sobrino: ¿hay un poste que le sale de la cabeza? ¿Un auto rojo que roba la atención? Moverte un paso al costado o agacharte suele limpiar el fondo. Un fondo prolijo vale tanto como la luz.`,
    },
  ],
  videos: [
    { id: 'LyZSg3yXjgg', title: 'Luz natural para retratos: 3 trucos sin flash', lang: 'es', minutes: 10 },
  ],
  exercises: [
    {
      id: 'd6e1', title: 'Serie de cinco retratos',
      brief: 'Con la receta base: cinco retratos distintos del sobrino (cerca, de cuerpo entero, de perfil, mirando a cámara, mirando lejos). Subí tu favorito.',
      tip: 'Variá vos la posición: agachate, ponete al costado, subite a una piedra. Cinco puntos de vista, cinco fotos distintas.',
      target: { mode: ['Av'], fMax: 6.3, kind: 'portrait', noFlash: true },
    },
    {
      id: 'd6e2', title: 'El momento',
      brief: 'Proponele un juego y fotografiá mientras juega. Buscá un gesto espontáneo: risa, concentración, sorpresa.',
      tip: 'Ráfaga + AI SERVO si se mueve mucho; ONE SHOT si está concentrado en algo.',
      target: { mode: ['Av', 'Tv'], kind: 'portrait' },
    },
    {
      id: 'd6e3', title: 'Retrato con lugar',
      brief: 'Un retrato más abierto (24 a 35 mm, f/8) donde se vea dónde están: el sobrino chiquito frente al lago, al bosque o a la montaña.',
      tip: 'Ponelo en un tercio y dejá que el paisaje ocupe el resto. La escala lo vuelve una aventura.',
      target: { mode: ['Av'], fMin: 7.1, kind: 'portrait' },
    },
  ],
  quiz: [
    { q: 'En un retrato, ¿dónde ponés el punto de enfoque?', options: ['En la nariz', 'En el ojo más cercano a la cámara', 'En el fondo'], answer: 1, why: 'Los ojos tienen que estar nítidos; el más cercano es la referencia.' },
    { q: '¿Qué es la "sombra abierta"?', options: ['Una sombra donde el sujeto mira hacia el cielo abierto', 'Fotografiar de noche', 'Usar flash a la sombra'], answer: 0, why: 'A la sombra, pero de cara a la claridad: luz suave con brillo en los ojos.' },
    { q: 'Hay un poste que "sale" de la cabeza del sobrino. ¿Qué hacés?', options: ['Nada, se arregla después', 'Me muevo un paso al costado o cambio de altura', 'Subo el ISO'], answer: 1, why: 'Un paso o un cambio de altura limpia el fondo. Siempre mirá detrás antes de disparar.' },
  ],
  badge: { name: 'Retratista', glyph: '◐', icon: 'portrait' },
};
