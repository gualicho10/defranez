export default {
  n: 7, part: 1,
  title: 'El color',
  subtitle: 'Balance de blancos y estilos de imagen: que los colores se parezcan a lo que sentiste.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Qué es el balance de blancos y cuándo cambiarlo.',
    'Los estilos de imagen: Estándar, Retrato, Paisaje.',
    'Pieles naturales y frutos con su color real.',
  ],
  sections: [
    {
      h: 'La luz tiene color',
      body: `Nuestros ojos se acomodan solos, pero la luz cambia de color todo el día: azulada a la sombra y en días nublados, anaranjada al atardecer y con lamparitas. La cámara intenta "neutralizarla" con el **balance de blancos (WB)**: que lo blanco salga blanco.

En **AWB** (automático) acierta casi siempre. Pero a veces conviene elegir vos.`,
    },
    {
      h: 'Los ajustes que te importan',
      body: `- **AWB**: automático. El punto de partida.
- **Luz de día** (el solcito): colores fieles a pleno sol, y **atardeceres más cálidos** que en AWB (AWB a veces "le saca" el naranja al atardecer).
- **Sombra** (la casita): calienta la imagen. Ideal para retratos a la sombra, que en AWB salen azulados.
- **Nublado** (la nube): calienta un poco. Lindo para días grises patagónicos.
- **Tungsteno** (la lamparita): enfría. Para interiores con luz amarilla.`,
      steps: [
        'Apretá Q (atrás, al lado de la pantalla).',
        'Con las flechas del dial de atrás o tocando, andá al ícono de WB.',
        'Elegí con el dial principal y SET.',
      ],
      diagram: { view: 'back', highlight: ['ctl-q', 'ctl-set'] },
    },
    {
      h: 'Estilos de imagen',
      body: `El estilo de imagen decide cómo la cámara "revela" el JPG: cuánto contraste, saturación y nitidez. También está en la pantalla Q:

- **Estándar**: equilibrado. Bien para todo.
- **Retrato**: pieles más suaves y cálidas.
- **Paisaje**: verdes y azules más intensos, más nitidez. Para lagos y bosques.
- **Auto**: la cámara elige según la escena.

Como sacás en RAW + JPG, el estilo solo afecta al JPG: el RAW guarda todo igual. Así que jugá sin miedo.`,
    },
    {
      h: 'Frutos y flores con su color',
      body: `Los rojos intensos (frutillas, rosa mosqueta, notros) engañan a la cámara: se "empastan" y pierden textura. Si te pasa, compensá **−1/3 o −2/3** y probá el estilo **Estándar** en vez de Paisaje. Fijate en la pantalla si se ven los detalles dentro del rojo.`,
    },
  ],
  videos: [
    { id: 'WowZIIe7niU', title: 'Balance de blancos, entendelo en 3 minutos', lang: 'es', minutes: 3 },
    { id: 'IdDXGien1MQ', title: '¿Qué es el balance de blancos en fotografía?', lang: 'es', minutes: 8 },
  ],
  exercises: [
    {
      id: 'd7e1', title: 'Tres blancos',
      brief: 'Una misma escena con WB en AWB, Luz de día y Sombra. Subí la que más se parezca a lo que sentiste.',
      tip: 'Sirve cualquier escena con algo blanco o gris (una pared, una nube): ahí se nota el cambio.',
      target: { mode: ['P', 'Av'], kind: 'free' },
    },
    {
      id: 'd7e2', title: 'Piel natural',
      brief: 'Un retrato del sobrino a la sombra con WB en Sombra y estilo Retrato.',
      tip: 'Compará con uno en AWB: la piel debería verse más viva, menos azulada.',
      target: { mode: ['Av'], fMax: 6.3, kind: 'portrait', noFlash: true },
    },
    {
      id: 'd7e3', title: 'Rojo con textura',
      brief: 'Un fruto o flor roja de cerca, cuidando que se vean los detalles del rojo (compensá −1/3 si hace falta).',
      tip: 'Mirá la foto ampliada: si el rojo es una mancha plana, bajá un poco la exposición y repetí.',
      target: { mode: ['Av'], fMax: 6.3, kind: 'blurBg' },
    },
  ],
  quiz: [
    { q: 'Retrato a la sombra que sale azulado. ¿Qué WB probás?', options: ['Tungsteno', 'Sombra', 'Fluorescente'], answer: 1, why: 'El ajuste Sombra calienta la imagen y compensa el azul de la sombra.' },
    { q: 'AWB "apaga" el naranja del atardecer. ¿Qué hacés?', options: ['Paso a Luz de día', 'Paso a Tungsteno', 'Subo el ISO'], answer: 0, why: 'Con Luz de día la cámara no corrige el tono cálido y el atardecer conserva su color.' },
    { q: 'Si sacás en RAW + JPG, ¿qué cambia el estilo de imagen?', options: ['Los dos archivos', 'Solo el JPG', 'Solo el RAW'], answer: 1, why: 'El estilo afecta al JPG; el RAW guarda toda la información para revelar después.' },
  ],
  badge: { name: 'Paleta propia', glyph: '◒', icon: 'palette' },
};
