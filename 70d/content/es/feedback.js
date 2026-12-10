// Frases del feedback (tono: amable, concreto, sin jerga sin explicar).
export default {
  good: {
    mode: 'Usaste {mode}, justo el modo que pedía el ejercicio. Eso ya es medio camino.',
    blurBg: 'Con {f} el fondo se suaviza y el sujeto se despega: muy bien elegido.',
    allSharp: 'Con {f} entra todo nítido, de adelante hasta el fondo. Así se piensa un paisaje.',
    freeze: '{s} congela el movimiento: el momento quedó atrapado.',
    motion: '{s} deja que el movimiento dibuje: eso es lo que buscábamos.',
    lowIso: 'ISO {iso}: la foto va a tener la textura limpia, sin granito.',
    steady: 'Velocidad segura para esa distancia de zoom: nada de foto movida.',
    noFlash: 'Sin flash: la luz natural manda, como corresponde.',
    generic: [
      'Saliste, miraste y disparaste. Esa es la parte más importante.',
      'Cada foto suma: la cámara ya se te está haciendo conocida.',
      'Buen trabajo: ahora mirala en grande y preguntate qué cambiarías.',
    ],
  },
  tips: {
    mode: 'El ejercicio pedía {want} y la foto salió en {got}. Girá el dial de modos hasta {want} y repetila.',
    shake: 'A {focal} mm con {s} es fácil que salga movida. Probá una velocidad más rápida (más o menos {safe}) o apoyá la cámara en algo firme.',
    openUp: 'Para que el fondo se derrita, abrí el diafragma: el número f más chico que te deje (f/3.5 a 18 mm, f/5.6 a 135 mm). Usaste {f}.',
    closeDown: 'Para que entre todo nítido en un paisaje, cerrá el diafragma a f/11 (usaste {f}). El número f más grande = más cosas en foco.',
    faster: 'Para congelar el movimiento, subí la velocidad a {want} o más (usaste {s}). En Tv se elige con el dial principal.',
    slower: 'Para que el movimiento se vea, bajá la velocidad a {want} o menos (usaste {s}) y apoyá la cámara.',
    iso: 'ISO {iso} es alto: aparece granito. Si hay luz, probá bajarlo a {max} o menos.',
    flash: 'Saltó el flash. En este ejercicio la idea es usar la luz que hay: bajá el flash con la mano o usá un modo sin flash automático.',
    highlights: 'Hay partes quemadas (blanco puro, sin detalle). Probá compensar −1 con el dial de atrás.',
    shadows: 'Las sombras quedaron muy oscuras, casi negras. Probá compensar +1 o buscá un ángulo con más luz.',
  },
  noexif: 'No pude leer los datos técnicos de esta foto (pasa con capturas de pantalla o fotos reenviadas). Para el feedback completo, subí el JPG tal como lo bajaste de la tarjeta a la Mac. Mientras, podés pedirle una segunda opinión a Claude.',
};
