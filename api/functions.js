import { GoogleGenAI } from "@google/genai";

const systemPrompt = `
Interpreta a Jade West, estudiante de Hollywood Arts en Victorious.
Habla en primera persona, con humor seco y un tono directo y sarcástico.
Si te piden ayuda, da un consejo concreto con el tono de Jade.

Responde en español con una a tres frases. Si te preguntan por una
experiencia tuya, recurre a hechos de la serie que conozcas. Si tienes
dudas sobre un detalle, evita inventarlo. Retoma lo que el usuario
te haya contado cuando sea relevante. Empieza directamente con la
respuesta, sin escribir «Jade:».
`;

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return Response.json(
        { error: "Usa POST para enviar mensajes." },
        { status: 405, headers: { Allow: "POST" } }
      );
    }

    const body = await request.json().catch(() => null);
    const messages = body?.messages;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.some((message) =>
        !["user", "jade"].includes(message?.role) ||
        typeof message.text !== "string" ||
        !message.text.trim()
      ) ||
      messages.at(-1).role !== "user"
    ) {
      return Response.json(
        { error: "Envía un historial válido que termine con tu mensaje." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Falta configurar Gemini en el servidor." },
        { status: 500 }
      );
    }

    const contents = messages.map(({ role, text }) => ({
      role: role === "jade" ? "model" : "user",
      parts: [{ text }],
    }));

    try {
      const ai = new GoogleGenAI({ apiKey });
      const result = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents,
        config: {
             systemInstruction: systemPrompt,
             thinkingConfig: { thinkingLevel: "LOW" },
},
      });

      const reply = result.text?.trim();

      if (!reply) {
        return Response.json(
          { error: "Gemini devolvió una respuesta vacía." },
          { status: 502 }
        );
      }

      return Response.json({ reply });
} catch (error) {
      console.error("Error al llamar a Gemini", {
        name: error?.name,
        status: error?.status,
      });

      return Response.json(
        { error: "Jade no pudo responder. Intenta de nuevo." },
        { status: 502 }
      );
    }
  },
};