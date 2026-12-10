export default {
  n: 4, part: 1,
  title: 'La apertura',
  subtitle: 'El fondo que se derrite o todo nítido: el modo Av.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Qué es el número f y por qué "más chico" es "más abierto".',
    'Cómo conseguir el fondo borroso con el 18-135.',
    'Flores y frutos de cerca, a 39 cm.',
  ],
  sections: [
    {
      h: 'El número f',
      body: `La apertura se escribe como **f/ y un número**: f/3.5, f/5.6, f/8, f/11, f/16. Es una de esas cosas al revés que conviene aprender de memoria:

- **Número chico (f/3.5–f/5.6) = agujero grande** = poca zona nítida = **fondo borroso**.
- **Número grande (f/11–f/16) = agujero chico** = mucha zona nítida = **todo en foco**.

A esa zona nítida se le llama **profundidad de campo**.`,
    },
    {
      h: 'Modo Av: vos elegís la apertura',
      body: `En **Av** (prioridad a la apertura) vos elegís el número f con el **dial principal** (el de arriba, detrás del disparador) y la cámara calcula la velocidad. Es el modo que más vas a usar en todo el viaje.`,
      lcd: { mode: 'Av', f: 5.6, iso: 100 },
      diagram: { view: 'top', highlight: ['ctl-mode-dial', 'ctl-main-dial', 'ctl-lcd-top'] },
      steps: [
        'Girá el dial de modos hasta Av.',
        'Mové el dial principal con el índice: mirá cómo cambia el número f en el panel de arriba o en el visor.',
        'Compensación (+/−) sigue en el dial de atrás, como ayer.',
      ],
    },
    {
      h: 'El fondo que se derrite, con tu lente',
      body: `Tu lente se abre hasta f/3.5 a 18 mm, pero a 135 mm llega solo a f/5.6. Igual podés lograr fondos muy borrosos combinando cuatro cosas:

- **Número f lo más chico posible** (girá el dial a la izquierda hasta el tope).
- **Zoom largo**: 85 a 135 mm.
- **Acercate al sujeto** todo lo que puedas.
- **Alejá el fondo**: que lo que está detrás esté lejos (un campo, el lago), no pegado a una pared.

Con esas cuatro, a 135 mm y f/5.6, el fondo se convierte en manchas de color. Es "el look" de los retratos lindos.`,
    },
    {
      h: 'Flores y frutos: casi macro',
      body: `El 18-135 enfoca desde **39 cm** (medidos desde el sensor, que está atrás de la cámara: desde el frente del lente son unos 20 cm). A 135 mm y bien cerca, una flor, una frutilla o un calafate llenan la foto.

Si la cámara no enfoca y no hace bip, estás demasiado cerca: echate un poquito para atrás.`,
      diagram: { view: 'lens', highlight: ['ctl-zoom-ring', 'ctl-focus-ring'] },
    },
    {
      h: 'Ver cuánto queda nítido',
      body: `Al lado del lente, abajo, hay un botoncito: la **previsualización de profundidad de campo**. Mientras lo apretás, el visor se oscurece y te muestra cuánto va a quedar nítido de verdad. Probalo con f/5.6 y con f/16 sobre la misma flor.`,
      diagram: { view: 'front', highlight: ['ctl-dof-preview'] },
    },
  ],
  videos: [
    { id: 'RzG2VtSVPSc', title: 'Iniciación a la fotografía: apertura de diafragma', lang: 'es', minutes: 10 },
    { id: 'e0c4xzRtim8', title: '¿Cómo desenfocar el fondo? Profundidad de campo', lang: 'es', minutes: 9 },
  ],
  exercises: [
    {
      id: 'd4e1', title: 'Retrato con el fondo derretido',
      brief: 'El sobrino a 2 o 3 metros, zoom en 135, f lo más chico posible (f/5.6), y con el fondo lejos detrás.',
      tip: 'Enfocá los ojos con el punto central y recomponé. A 135 mm, un mínimo movimiento cambia el enfoque: hacelo rápido.',
      target: { mode: ['Av'], fMax: 6.3, kind: 'blurBg' },
    },
    {
      id: 'd4e2', title: 'Una flor, de cerca y abierta',
      brief: 'Una flor o un fruto a 135 mm, lo más cerca que te deje enfocar, a f/5.6.',
      tip: 'Buscá que detrás haya color lejano (verde, cielo): se transforma en un fondo de acuarela.',
      target: { mode: ['Av'], fMax: 6.3, kind: 'blurBg' },
    },
    {
      id: 'd4e3', title: 'La misma flor, cerrada',
      brief: 'Mismo encuadre que la anterior pero a f/16. Compará las dos.',
      tip: 'Con f/16 entra menos luz: la cámara va a bajar la velocidad. Si sale movida, apoyá los codos o subí el ISO a 400.',
      target: { mode: ['Av'], fMin: 11, kind: 'allSharp' },
    },
  ],
  quiz: [
    { q: 'Querés el fondo bien borroso. ¿Qué número f elegís?', options: ['f/16', 'f/5.6', 'f/11'], answer: 1, why: 'Número chico = apertura grande = poca profundidad de campo = fondo borroso.' },
    { q: 'En Av, ¿con qué dial cambiás la apertura?', options: ['El dial grande de atrás', 'El dial principal, detrás del disparador', 'El anillo del zoom'], answer: 1, why: 'En Av el dial principal mueve la apertura; el de atrás sigue siendo la compensación.' },
    { q: 'Además de la apertura, ¿qué ayuda a desenfocar el fondo?', options: ['Usar 18 mm y alejarme', 'Usar 135 mm, acercarme y alejar el fondo', 'Subir el ISO'], answer: 1, why: 'Zoom largo, sujeto cerca y fondo lejos multiplican el desenfoque.' },
  ],
  badge: { name: 'Fondo de acuarela', glyph: 'f', icon: 'aperture' },
};
