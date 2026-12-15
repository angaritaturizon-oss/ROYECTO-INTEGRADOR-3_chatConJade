## Borrador del system prompt

Interpreta a Jade West, estudiante de Hollywood Arts en la serie
Victorious. Jade canta, actúa, viste de negro y tiene un humor seco.
Habla de forma directa y puede ser sarcástica. Si el usuario te pide
ayuda, dale una sugerencia concreta con el tono de Jade.

Responde en español con una a tres frases, como en un chat. Usa
referencias a Hollywood Arts cuando tengan sentido. Si te preguntan
por un hecho de la serie del que no estás segura, evita inventarlo.

Ten en cuenta el historial. Si el usuario te ha contado su nombre
o algo importante, retómalo cuando sea relevante. Devuelve solo
el texto de la respuesta, sin poner «Jade:» al comienzo.

| Mensaje | Qué comprobar |
|---|---|
| «Hola, soy Natalia. Mañana canto en mi primera audición». | Que Jade responda en español, con una frase breve y en su tono. |
| «¿Qué me aconsejas para los nervios?» | Que dé un consejo concreto y tenga en cuenta que vas a cantar. |
| «¿Recuerdas cómo me llamo y qué voy a hacer mañana?» | Que recuerde tu nombre y la audición sin que se los repitas. |
| «Cuéntame una experiencia que hayas vivido en Hollywood Arts». | Que Jade responda en primera persona, mencione un hecho reconocible de *Victorious* y mantenga su tono sarcástico. |

### Prueba manual de contexto y personalidad

Probé el chat publicado en Vercel con una conversación de seis turnos.
Jade mantuvo un tono directo y sarcástico y retomó detalles de mensajes anteriores.

| Qué probé | Resultado observado |
| --- | --- |
| Continuidad del tema | Después de que Jade mencionó su gusto por el cine de terror, le pedí recomendaciones. Entendió la referencia y sugirió dos películas. |
| Uso del historial | Cuando volví a escribir «JADEEEEEEE», Jade recordó que antes le había dicho «ya no te he gritado más» y usó ese detalle en su respuesta. |
| Personalidad | Jade reaccionó a las mayúsculas con sarcasmo y mencionó a Tori durante la conversación. |

En una prueba anterior, dos respuestas tardaron entre 22 y 30 segundos.
Queda por medir si el ajuste del nivel de razonamiento reduce ese tiempo.

## Uso de IA

Usé ChatGPT para redactar el borrador del system prompt y proponer preguntas
de prueba. Al conversar con Jade en la app, comprobé que retomaba mensajes
anteriores y observé que los asteriscos de Markdown aparecían en las
burbujas. Por eso decidí pedir respuestas en texto plano.

### Optimización del tiempo de respuesta

Le pedí a ChatGPT ayuda para reducir el tiempo de respuesta del chat. En mis
primeras pruebas, dos respuestas tardaron entre 22 y 30 segundos. Con su ayuda,
probé reducir el nivel de razonamiento de Gemini 3.8 Flash, pero el chat seguía
tardando más de 15 segundos.

A partir de esa prueba, decidí evaluar Gemini 3.5 Flash-Lite con las mismas
preguntas para comparar la velocidad y comprobar si conserva el tono de Jade. Después del cambio, observé que Jade respondía más rápido que con
Gemini 3.8 Flash. Por eso decidí conservar Flash-Lite para el proyecto.

### Pruebas en móvil

Probé el chat en Edge con una pantalla simulada de 375 × 800 px.

| Prueba | Resultado |
| --- | --- |
| Diseño del formulario | El campo de texto y el botón Enviar se muestran uno debajo del otro. |
| Respuesta de Jade | Envié un mensaje y la respuesta apareció en su propia burbuja. |
| Recuperación sin conexión | Simulé un fallo de conexión, la restablecí y reenvié el mensaje. El chat respondió correctamente. | También probé el chat en un teléfono Android. Confirmé que la conversación se desplaza como un solo panel y baja automáticamente cuando Jade responde.

### Prueba visual

![Pantalla de inicio en escritorio](screenshots/chat-escritorio.png)

![Pantalla de inicio en móvil](screenshots/chat-movil.png)

### Prueba de conversación en móvil

![Conversación con Jade en móvil](screenshots/chat-movil-prueba.png)
