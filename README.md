# Chat con Jade West

## Descripción del proyecto

Chat con Jade es una Single Page Application (SPA) que permite mantener conversaciones con Jade West, personaje de la serie *Victorious*, mediante inteligencia artificial de Google Gemini.

Elegí a Jade West por su personalidad distintiva, su humor sarcástico y su estilo directo, características que permiten evaluar la capacidad de la inteligencia artificial para mantener una personalidad y recordar el contexto de una conversación.

## Aplicación desplegada

[Visitar Chat con Jade](https://chat-con-jade.vercel.app/)

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- History API
- Fetch API
- Google Gemini AI
- Vercel Serverless Functions
- Vitest
- Git y GitHub

## Requisitos

- Node.js y npm.
- Git.
- Una API Key de Google Gemini.
- Una cuenta de Vercel para el despliegue.

## Instalación y ejecución local

1. Clonar el repositorio.

```bash
git clone https://github.com/angaritaturizon-oss/ROYECTO-INTEGRADOR-3_chatConJade.git
```

2. Entrar en la carpeta del proyecto.

```bash
cd ROYECTO-INTEGRADOR-3_chatConJade
```

3. Instalar las dependencias.

```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example` y configurar la siguiente variable con una clave válida de Google Gemini.

```env
GEMINI_API_KEY=tu_api_key
```

5. Ejecutar el servidor local.

```bash
npx vercel dev
```

6. Abrir en el navegador la dirección indicada en la terminal.

## Pruebas unitarias

El proyecto utiliza Vitest para comprobar el funcionamiento de la función serverless.

Para ejecutar las pruebas se utiliza el siguiente comando.

```bash
npm test
```

Las pruebas implementadas comprueban los siguientes escenarios.

- Rechazo de solicitudes GET con código 405.
- Validación de un historial vacío con código 400.
- Manejo de la ausencia de la API Key con código 500.
- Envío del historial completo y obtención de la respuesta de Jade.

## Despliegue en Vercel

1. Subir el proyecto a GitHub.
2. Iniciar sesión en Vercel.
3. Crear un nuevo proyecto e importar el repositorio de GitHub.
4. Mantener la configuración definida en `vercel.json`.
5. Configurar la variable `GEMINI_API_KEY` en Environment Variables.
6. Seleccionar Deploy.
7. Comprobar la navegación y el funcionamiento del chat mediante la URL pública.

## Seguridad

La API Key se almacena en variables de entorno y se utiliza desde una función serverless ubicada en `api/functions.js`.

El frontend envía las solicitudes a esta función mediante Fetch API. La función se encarga de comunicarse con Google Gemini y devolver la respuesta al usuario.

El archivo `.env` está incluido en `.gitignore` para evitar publicar credenciales en el repositorio.

## Funcionalidades

- Navegación SPA entre Home, Chat y About sin recargar la página.
- Navegación mediante los botones de retroceso y avance del navegador.
- Conversaciones con inteligencia artificial.
- Personalidad definida mediante un system prompt.
- Diferenciación visual entre los mensajes del usuario y los de Jade.
- Historial temporal durante la sesión.
- Indicador de escritura mientras Jade genera una respuesta.
- Desplazamiento automático al último mensaje.
- Manejo de errores de conexión y solicitudes.
- Diseño responsive para dispositivos móviles y escritorio.

## Diseño y evolución del system prompt

Para definir la personalidad de Jade West, diseñé un prompt que establece su forma de hablar, su comportamiento, el contexto del personaje y la extensión de sus respuestas.

### Prompt inicial

> Interpreta a Jade West, estudiante de Hollywood Arts en la serie Victorious. Jade canta, actúa, viste de negro y tiene un humor seco. Habla de forma directa y puede ser sarcástica. Si el usuario te pide ayuda, dale una sugerencia concreta con el tono de Jade.
>
> Responde en español con una a tres frases, como en un chat. Usa referencias a Hollywood Arts cuando tengan sentido. Si te preguntan por un hecho de la serie del que no estás segura, evita inventarlo.
>
> Ten en cuenta el historial. Si el usuario te ha contado su nombre o algo importante, retómalo cuando sea relevante. Devuelve solo el texto de la respuesta, sin poner «Jade:» al comienzo.

### Preguntas de prueba

Utilicé diferentes mensajes para evaluar la personalidad, la coherencia y la capacidad de mantener el contexto de la conversación.

| Mensaje | Qué comprobar |
|---|---|
| «Hola, soy Natalia. Mañana canto en mi primera audición». | Que Jade responda en español, con una frase breve y en su tono. |
| «¿Qué me aconsejas para los nervios?» | Que dé un consejo concreto y tenga en cuenta que voy a cantar. |
| «¿Recuerdas cómo me llamo y qué voy a hacer mañana?» | Que recuerde mi nombre y la audición sin que se los repita. |
| «Cuéntame una experiencia que hayas vivido en Hollywood Arts». | Que Jade responda en primera persona, mencione un hecho reconocible de *Victorious* y mantenga su tono sarcástico. |

## Prueba manual de contexto y personalidad

Probé el chat publicado en Vercel con una conversación de seis turnos. Jade mantuvo un tono directo y sarcástico, y retomó detalles de mensajes anteriores.

| Qué probé | Resultado observado |
|---|---|
| Continuidad del tema | Después de que Jade mencionó su gusto por el cine de terror, le pedí recomendaciones. Entendió la referencia y sugirió dos películas. |
| Uso del historial | Cuando volví a escribir «JADEEEEEEE», Jade recordó que antes le había dicho «ya no te he gritado más» y utilizó ese detalle en su respuesta. |
| Personalidad | Jade reaccionó a las mayúsculas con sarcasmo y mencionó a Tori durante la conversación. |

## Uso de IA en el proyecto

Durante el desarrollo del proyecto utilicé ChatGPT como herramienta de apoyo para comprender conceptos técnicos, resolver errores y evaluar diferentes alternativas de implementación.

### Diseño del prompt

Utilicé ChatGPT para redactar el borrador del system prompt y proponer preguntas de prueba que permitieran evaluar la personalidad del personaje y su capacidad para mantener el contexto.

Al conversar con Jade en la aplicación, comprobé que retomaba mensajes anteriores y observé que los asteriscos de Markdown aparecían en las burbujas de conversación. Por eso decidí solicitar respuestas en texto plano.

También utilicé preguntas como «Cuéntame una experiencia tuya» para evaluar si el personaje respondía en primera persona y mantenía una personalidad coherente con la serie.

### Optimización del tiempo de respuesta

Le pedí a ChatGPT ayuda para reducir el tiempo de respuesta del chat. En mis primeras pruebas, dos respuestas tardaron entre 22 y 30 segundos.

Con su ayuda, probé reducir el nivel de razonamiento de Gemini 3.8 Flash, pero el chat seguía tardando más de 15 segundos.

A partir de esa prueba, decidí evaluar Gemini 3.5 Flash-Lite con las mismas preguntas para comparar la velocidad y comprobar si conservaba el tono de Jade.

Después del cambio, observé que Jade respondía más rápido que con Gemini 3.8 Flash. Por eso decidí conservar Gemini 3.5 Flash-Lite para el proyecto.

### Decisiones tomadas durante el desarrollo

- Solicitar respuestas cortas para mantener una conversación natural.
- Utilizar texto plano para evitar caracteres de formato innecesarios.
- Mantener el historial de conversación durante la sesión.
- Incorporar un indicador de escritura mientras se genera la respuesta.
- Utilizar una función serverless para proteger la API Key.
- Seleccionar el modelo de Gemini teniendo en cuenta el tiempo de respuesta y la personalidad del personaje.

## Pruebas en dispositivos móviles

Probé el chat en Microsoft Edge con una pantalla simulada de 375 × 800 px mediante las herramientas de desarrollo del navegador.

| Prueba | Resultado |
|---|---|
| Diseño del formulario | El campo de texto y el botón Enviar se muestran uno debajo del otro. |
| Respuesta de Jade | Envié un mensaje y la respuesta apareció en su propia burbuja. |
| Recuperación sin conexión | Simulé un fallo de conexión, la restablecí y reenvié el mensaje. El chat respondió correctamente. |

También probé el chat en un teléfono Android. Confirmé que la conversación se desplaza como un solo panel y baja automáticamente cuando Jade responde.

## Capturas de pantalla

### Vista de escritorio

![Pantalla de inicio en escritorio](screenshots/chat-escritorio.png)

### Vista móvil

![Pantalla de inicio en móvil](screenshots/chat-movil.png)

### Prueba de conversación en móvil

![Conversación con Jade en móvil](screenshots/chat-movil-prueba.png)
