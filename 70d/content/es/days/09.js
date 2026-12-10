export default {
  n: 9, part: 2,
  title: 'Paisaje',
  subtitle: 'Lagos, montañas y árboles: todo nítido, con profundidad y con algo que contar.',
  minutes: { read: 15, out: 40 },
  learn: [
    'La configuración del paisaje: f/11, ISO 100.',
    'Primer plano, plano medio y fondo: la profundidad.',
    'El tele en el paisaje y los árboles como protagonistas.',
  ],
  sections: [
    {
      h: 'La receta del paisaje',
      body: `- Modo **Av**, **f/11** (todo nítido, y el lente rinde su mejor nitidez).
- **ISO 100** si hay luz.
- WB en **Luz de día** y estilo **Paisaje** para JPG con verdes y azules vivos.
- Fijate la velocidad: si baja de 1/30, apoyá la cámara o subí el ISO.`,
      lcd: { mode: 'Av', f: 11, iso: 100 },
    },
    {
      h: 'Dónde enfocar para que todo salga nítido',
      body: `Con f/11, si enfocás el horizonte lejano, lo que está cerca puede salir blando. Si enfocás lo cercano, la montaña se ablanda. **Enfocá a un tercio de la escena** (un arbusto o una piedra a media distancia): así la zona nítida cubre de adelante al fondo.`,
    },
    {
      h: 'Tres planos',
      body: `Los paisajes que te meten adentro tienen **algo cerca, algo en el medio y algo lejos**: unas flores o piedras adelante, el lago en el medio, las montañas al fondo. A 18 mm, bajá la cámara cerca de lo que tenés adelante: el primer plano crece y la foto gana profundidad.

Las **líneas** también guían la mirada: un sendero, la orilla, un alambrado que se pierde hacia el fondo.`,
    },
    {
      h: 'El tele también es para paisajes',
      body: `A 135 mm recortás la montaña, una ladera con un solo árbol, el patrón de un bosque, la luz que pega en un pico. Menos es más: **aislá un pedazo** del paisaje y queda una foto más personal que la vista "postal".`,
      diagram: { view: 'lens', highlight: ['ctl-zoom-ring', 'ctl-focal-scale'] },
    },
    {
      h: 'Árboles',
      body: `Un árbol solo en un campo es un retrato: buscale el mejor ángulo, dale aire y poné el horizonte bajo. Un bosque, en cambio, es un patrón: buscá orden (troncos paralelos, una luz que entra en diagonal). Las lengas y los coihues patagónicos tienen formas torcidas por el viento: son personajes.`,
    },
    {
      h: 'Reflejos en el lago',
      body: `Temprano a la mañana, sin viento, los lagos son espejos. Poné el horizonte **justo en el medio** (acá sí, para que el reflejo sea simétrico) y bajá la cámara cerca del agua.

Un filtro **polarizador de 67 mm** (la rosca de tu lente) oscurece el cielo y saca brillos del agua. Es opcional: si conseguís uno, giralo mirando el efecto.`,
    },
  ],
  videos: [
    { id: 'TldQ6YW55Y8', title: '7 consejos para fotografía de paisaje', lang: 'es', minutes: 11 },
    { id: 'Mcz9dYrStgQ', title: 'Composición de paisajes para principiantes', lang: 'es', minutes: 12 },
  ],
  exercises: [
    {
      id: 'd9e1', title: 'Tres planos',
      brief: 'Un paisaje a 18–24 mm, f/11, con primer plano (flores, piedras), plano medio y fondo.',
      tip: 'Agachate y acercate al primer plano: tiene que ocupar el tercio de abajo.',
      target: { mode: ['Av'], fMin: 8, isoMax: 400, kind: 'landscape' },
    },
    {
      id: 'd9e2', title: 'Un árbol',
      brief: 'Un árbol solo, tratado como un retrato: buscá su mejor lado y dale aire.',
      tip: 'Dale la vuelta antes de disparar. El fondo más limpio suele ser el cielo.',
      target: { mode: ['Av'], fMin: 8, kind: 'landscape' },
    },
    {
      id: 'd9e3', title: 'Un pedazo de montaña',
      brief: 'A 100–135 mm, aislá un detalle del paisaje: un pico con luz, una ladera, un patrón de árboles.',
      tip: 'Mirá el paisaje como si tuvieras un marco chiquito: ¿qué parte sola ya es una foto?',
      target: { mode: ['Av'], fMin: 8, kind: 'landscape' },
    },
  ],
  quiz: [
    { q: 'Para un paisaje todo nítido, ¿qué apertura?', options: ['f/3.5', 'f/11', 'f/5.6'], answer: 1, why: 'f/11 da gran profundidad de campo y la mejor nitidez del lente.' },
    { q: '¿Dónde enfocás para que salga nítido de adelante a atrás?', options: ['En el horizonte', 'A un tercio de la escena', 'En el cielo'], answer: 1, why: 'Enfocar a un tercio reparte la zona nítida entre el primer plano y el fondo.' },
    { q: '¿Cuándo va el horizonte en el medio?', options: ['Nunca', 'En reflejos simétricos', 'Siempre'], answer: 1, why: 'Con un reflejo perfecto, la simetría manda: horizonte al medio.' },
  ],
  badge: { name: 'Gran angular', glyph: '△', icon: 'wide' },
};
