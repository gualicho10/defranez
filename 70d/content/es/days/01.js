export default {
  n: 1, part: 1,
  title: 'Conocé tu cámara',
  subtitle: 'Prenderla, sostenerla y sacar las primeras fotos sin pensar en nada técnico.',
  minutes: { read: 15, out: 40 },
  learn: [
    'Cómo se sostiene la 70D para que las fotos salgan firmes.',
    'El modo automático (A+), el zoom y cómo ver lo que sacaste.',
    'Dejar la calidad al máximo y pasar las fotos al iPhone.',
  ],
  sections: [
    {
      h: 'Antes de salir: batería y tarjeta',
      body: `La batería va en la empuñadura, por abajo: abrí la tapita, entra con los contactos para adentro hasta que hace clic. La tarjeta de memoria va en la tapa del costado derecho, también en la empuñadura.

Cargá la batería la noche anterior: con una carga completa salen unas 900 fotos usando el visor, y bastantes menos si usás mucho la pantalla. **En el frío de la Patagonia las baterías duran menos**: llevá la de repuesto en un bolsillo interno, cerca del cuerpo.`,
      diagram: { view: 'front', highlight: ['ctl-grip'] },
    },
    {
      h: 'Cómo sostenerla',
      body: `La mano derecha abraza la empuñadura, con el índice apoyado suave sobre el disparador. La mano izquierda **va abajo del lente**, con la palma hacia arriba, como si sostuvieras una taza: ahí descansa el peso y desde ahí girás el zoom.

Los codos pegados al cuerpo y el ojo en el visor. Cuando mirás por el visor, la cámara se apoya en tu cara: ese tercer punto de apoyo es lo que hace que las fotos salgan nítidas.`,
    },
    {
      h: 'Prender y elegir el modo automático',
      body: `Arriba a la izquierda está el interruptor: **ON**. El dial de modos tiene un botón en el centro que hay que mantener apretado para girarlo. Para hoy, dejalo en **A+**: la cámara decide todo (luz, enfoque, colores) y vos te ocupás solo de mirar.

Arriba a la derecha está el disparador. Tiene dos tiempos: **apretalo hasta la mitad** y la cámara enfoca (escuchás un bip y ves cuadraditos rojos en el visor). Recién ahí **apretalo hasta el fondo**. Ese gesto de "mitad y después fondo" es el más importante de todo el curso.`,
      diagram: { view: 'top', highlight: ['ctl-mode-dial', 'ctl-power', 'ctl-shutter'] },
      lcd: { mode: 'auto' },
    },
    {
      h: 'El zoom: 18 a 135',
      body: `El anillo ancho del lente es el zoom. En **18 mm** entra muchísimo: paisajes, un grupo de gente, el lugar entero. En **135 mm** te acercás sin moverte: una cara, un detalle, un pájaro.

Un truco: **el zoom no solo acerca, también cambia el carácter de la foto**. A 18 mm las cosas cercanas se ven grandes y el fondo lejos; a 135 mm el fondo se "acerca" y se ve más grande detrás del sujeto. Para retratos, el sobrino va a lucir mejor entre 50 y 135 que a 18.`,
      diagram: { view: 'lens', highlight: ['ctl-zoom-ring', 'ctl-focal-scale', 'ctl-af-mf', 'ctl-is-switch'] },
      steps: [
        'Fijate que el selector del lente diga AF (enfoque automático).',
        'Y que el estabilizador esté en ON. Así queda todo el viaje.',
      ],
    },
    {
      h: 'Ver lo que sacaste',
      body: `El botón de **reproducir** (el triangulito, atrás a la derecha) muestra tus fotos. Pasás de una a otra con el dial grande de atrás. Con los botones de lupa (arriba a la derecha) ampliás: **ampliá siempre una foto importante** para ver si los ojos salieron nítidos.

No borres nada en la cámara durante el viaje. Lo que hoy parece mala, en casa puede ser tu favorita.`,
      diagram: { view: 'back', highlight: ['ctl-play', 'ctl-quick-dial'] },
    },
    {
      h: 'Una sola vez: calidad máxima',
      body: `Esto se hace hoy y no se toca más. Como al final del viaje vas a imprimir fotos en grande, conviene que **todas** salgan con la mejor calidad posible.`,
      steps: [
        'Apretá MENU. Con el dial principal (el de arriba) andá a la primera pestaña roja (Disparo 1).',
        'Elegí "Calidad imagen" y apretá SET.',
        'Elegí RAW + el ícono de JPG grande y fino (L con el cuartito de círculo liso). SET para confirmar.',
        'Listo: cada foto se guarda dos veces. El JPG es para mirar y compartir; el RAW queda como "negativo" para imprimir.',
      ],
      diagram: { view: 'back', highlight: ['ctl-menu', 'ctl-set'] },
    },
    {
      h: 'Pasar las fotos al iPhone',
      body: `Para subir tus ejercicios a este curso, las fotos tienen que llegar al iPhone. La 70D tiene wifi propio: instalá **Canon Camera Connect** (gratis, en la App Store).

La primera vez lleva unos minutos; después es tocar y listo. La app pasa el JPG con todos sus datos (apertura, velocidad, ISO), que es justo lo que este curso lee para darte feedback.`,
      steps: [
        'En la cámara: MENU → pestaña de la llave amarilla número 3 → Wi-Fi → Activar.',
        'Después, en la misma pestaña: Función Wi-Fi → el ícono del teléfono → poné un apodo y seguí los pasos.',
        'En el iPhone: Ajustes → Wi-Fi → elegí la red que muestra la cámara (empieza con EOS70D).',
        'Abrí Camera Connect → "Imágenes en cámara" → elegí las fotos → guardar. Quedan en Fotos.',
        'Desde acá, "Subir foto" en cada ejercicio y elegilas de tu galería.',
      ],
    },
  ],
  videos: [
    { id: 'EFt5MWC4KVE', title: 'Cómo conectar tu Canon al teléfono con Camera Connect', lang: 'es', minutes: 8 },
    { id: 'g00zFoUFFcI', title: 'Recorrido por los menús de la Canon EOS 70D', lang: 'es', minutes: 20 },
  ],
  exercises: [
    {
      id: 'd1e1', title: 'Diez del sobrino, en automático',
      brief: 'Sacale diez fotos al sobrino en A+, sin pensar demasiado. Acercate, alejate, agachate. Lo único que importa: medio disparo, bip, y recién ahí a fondo.',
      tip: 'Si se mueve mucho, esperá un momento de calma (cuando mira algo, cuando come). Los chicos regalan gestos cuando se olvidan de la cámara.',
      target: { mode: ['auto'], kind: 'portrait' },
    },
    {
      id: 'd1e2', title: 'Del 18 al 135',
      brief: 'Elegí algo lindo (un árbol, una casa, una montaña) y sacá la misma foto sin moverte del lugar, en 18, 35, 85 y 135 mm.',
      tip: 'Mirá los números del anillo del zoom para saber dónde estás. Compará las cuatro: ¿cuál cuenta mejor lo que viste?',
      target: { mode: ['auto'], kind: 'free' },
    },
  ],
  quiz: [
    { q: '¿Qué pasa cuando apretás el disparador hasta la mitad?', options: ['Saca la foto', 'Enfoca y mide la luz', 'Prende el flash'], answer: 1, why: 'A mitad de camino la cámara enfoca (bip) y mide la luz. Recién a fondo saca la foto.' },
    { q: '¿Dónde va la mano izquierda?', options: ['En la empuñadura', 'Abajo del lente, sosteniendo el peso', 'Arriba de la cámara'], answer: 1, why: 'La palma abajo del lente sostiene el peso y gira el zoom: la cámara queda mucho más firme.' },
    { q: '¿Para qué dejamos la calidad en RAW + JPG grande?', options: ['Para que entren más fotos', 'Para que salgan más rápido', 'Para poder imprimir en grande con la mejor calidad'], answer: 2, why: 'El JPG es para mirar y compartir; el RAW es el "negativo" con toda la información, ideal para los cuadros del final.' },
  ],
  badge: { name: 'Primer clic', glyph: 'I', icon: 'shutter' },
};
