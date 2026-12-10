export default {
  n: 3, part: 1,
  title: 'La luz',
  subtitle: 'Qué es exponer una foto y cómo hacerla más clara o más oscura a tu gusto.',
  minutes: { read: 15, out: 40 },
  learn: [
    'El "triángulo": apertura, velocidad e ISO, sin fórmulas.',
    'Compensar la exposición: más clara o más oscura con un dial.',
    'Fotografiar a contraluz y a la sombra.',
  ],
  sections: [
    {
      h: 'Exponer es decidir cuánta luz entra',
      body: `Una foto es luz guardada. Si entra demasiada, sale blanca y lavada (**sobreexpuesta**). Si entra poca, sale oscura (**subexpuesta**). La cámara regula la luz con tres cosas, que se ven abajo en el visor:

- **La apertura** (f/4, f/8…): qué tan grande es el agujerito del lente. Como la pupila.
- **La velocidad** (1/250…): cuánto tiempo queda abierto. Como un parpadeo.
- **El ISO** (100, 800…): qué tan sensible es el sensor. Como subir el volumen.

Las tres hacen lo mismo (más o menos luz) pero cada una deja una "firma" distinta en la foto. Esa es la gracia: los próximos días vas a aprender a elegir cuál mover.`,
      lcd: { mode: 'P', f: 5.6, shutter: 1 / 250, iso: 100 },
    },
    {
      h: 'Una imagen para recordarlo',
      body: `Pensá en llenar un balde de agua con una canilla. El ancho de la canilla es la **apertura**, cuánto tiempo la dejás abierta es la **velocidad**, y el ISO es como usar un balde más chico: se llena con menos agua, pero "salpica" (aparece granito).

Para llenar el mismo balde podés abrir mucho la canilla un ratito o poco la canilla mucho rato. Mismo resultado de luz, distinta foto.`,
    },
    {
      h: 'En P, la cámara calcula; vos corregís',
      body: `En modo P la cámara mide la luz y elige apertura y velocidad. Casi siempre acierta, pero se confunde con escenas muy claras (nieve, cielo blanco) o muy oscuras.

Para corregirla está la **compensación de exposición**: con el **dial grande de atrás** movés una rayita en la escala del visor. Hacia el **+** la foto sale más clara, hacia el **−** más oscura.`,
      diagram: { view: 'back', highlight: ['ctl-quick-dial', 'ctl-multi-lock'] },
      steps: [
        'En P, mirá por el visor y apretá el disparador a la mitad para despertar la cámara.',
        'Girá el dial grande de atrás: la marquita se mueve en la escala −3…+3.',
        'Si el dial no hace nada, la palanquita LOCK está trabada: llevala a la izquierda.',
        'Acordate de volver a 0 cuando termines.',
      ],
    },
    {
      h: 'Nieve y cielos claros: +1',
      body: `Parece al revés, pero es así: **en escenas muy claras la cámara oscurece de más**, porque "piensa" que todo debería ser gris medio. La nieve sale gris, el cielo nublado sale sucio. Solución: compensá **+1**.

Y al revés: ante un fondo muy oscuro, la cámara aclara de más. Compensá **−1** y los negros vuelven a ser negros.`,
    },
    {
      h: 'Contraluz: el sol detrás del sobrino',
      body: `Con el sol detrás, el cielo es tan brillante que la cámara oscurece todo y el sobrino sale como una sombra. Dos caminos lindos:

- **Compensá +1 o +2** para que su cara se vea bien: el fondo se va a ir a blanco y el pelo va a brillar con un borde de luz. Muy cinematográfico.
- **Compensá −1** y dejalo en silueta negra contra el cielo. Para eso, buscá un perfil limpio y reconocible.`,
    },
    {
      h: 'La sombra es tu amiga',
      body: `El sol del mediodía es duro: sombras negras bajo los ojos, ojos entrecerrados. **La sombra de un árbol o de una pared da una luz suave y pareja** que favorece muchísimo las caras. Si podés elegir, llevalo a la sombra y que mire hacia la parte iluminada.`,
    },
  ],
  videos: [
    { id: 'TvfDzNHK-C4', title: 'Triángulo de la exposición, muy fácil de entender', lang: 'es', minutes: 12 },
    { id: 'bMXsu87Ee24', title: 'ISO, apertura y velocidad en 5 minutos', lang: 'es', minutes: 5 },
  ],
  exercises: [
    {
      id: 'd3e1', title: 'Más clara, más oscura',
      brief: 'En P, una misma escena tres veces: con compensación 0, +1 y −1. Subí las tres.',
      tip: 'Elegí algo con cielo y algo de tierra: ahí se nota bien qué parte "gana" con cada ajuste.',
      target: { mode: ['P'], kind: 'free' },
    },
    {
      id: 'd3e2', title: 'El sobrino a contraluz',
      brief: 'Con el sol detrás de él: una foto con +1 o +2 (cara bien iluminada y pelo brillante) y otra con −1 en silueta.',
      tip: 'Tapá el sol con su cabeza o ponete de forma que no entre directo en el lente: evitás manchas de luz.',
      target: { mode: ['P'], kind: 'portrait' },
    },
    {
      id: 'd3e3', title: 'Luz suave',
      brief: 'Un retrato a la sombra de un árbol o de una pared, con el sobrino mirando hacia la parte con luz.',
      tip: 'Fijate en sus ojos: si ves un puntito de luz reflejado (el "brillo"), la luz está bien.',
      target: { mode: ['P'], kind: 'portrait', noFlash: true },
    },
  ],
  quiz: [
    { q: 'Fotografiás un paisaje nevado y la nieve sale gris. ¿Qué hacés?', options: ['Compenso −1', 'Compenso +1', 'Subo el zoom'], answer: 1, why: 'Ante escenas muy claras la cámara oscurece de más. +1 devuelve el blanco a la nieve.' },
    { q: '¿Cuál de estas NO regula la cantidad de luz?', options: ['La apertura', 'La velocidad', 'El zoom'], answer: 2, why: 'Apertura, velocidad e ISO forman el triángulo de exposición. El zoom cambia el encuadre.' },
    { q: 'El dial de atrás no compensa nada. ¿Qué puede ser?', options: ['La palanca LOCK está trabada', 'Se rompió', 'Hay que estar en A+'], answer: 0, why: 'LOCK traba el dial de atrás. Llevala a la izquierda. (Y en A+ no se puede compensar: usá P).' },
  ],
  badge: { name: 'Cazadora de luz', glyph: 'III', icon: 'light' },
};
