import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "../api/functions.js";

const { generateContent } = vi.hoisted(() => ({
  generateContent: vi.fn(),
}));

vi.mock("@google/genai", () => ({
  GoogleGenAI: class {
    models = { generateContent };
  },
}));

const url = "http://localhost/api/functions";

function postMessages(messages) {
  return handler.fetch(
    new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    })
  );
}

afterEach(() => {
  vi.unstubAllEnvs();
  generateContent.mockReset();
});

describe("Función del chat con Jade", () => {
  it("rechaza una petición GET con 405", async () => {
    const response = await handler.fetch(new Request(url));

    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("POST");
  });

  it("rechaza un historial vacío con 400", async () => {
    const response = await postMessages([]);

    expect(response.status).toBe(400);
    expect(generateContent).not.toHaveBeenCalled();
  });

  it("devuelve 500 si falta la clave del servidor", async () => {
    vi.stubEnv("GEMINI_API_KEY", undefined);

    const response = await postMessages([{ role: "user", text: "Hola" }]);

    expect(response.status).toBe(500);
    expect(generateContent).not.toHaveBeenCalled();
  });

  it("envía el historial completo y devuelve la respuesta de Jade", async () => {
    vi.stubEnv("GEMINI_API_KEY", "clave-ficticia");
    generateContent.mockResolvedValue({ text: "  Te llamas Natalia.  " });

    const response = await postMessages([
      { role: "user", text: "Me llamo Natalia." },
      { role: "jade", text: "Bien. ¿Y ahora qué?" },
      { role: "user", text: "¿Recuerdas mi nombre?" },
    ]);

    expect(generateContent).toHaveBeenCalledWith(
      expect.objectContaining({
        contents: [
          { role: "user", parts: [{ text: "Me llamo Natalia." }] },
          { role: "model", parts: [{ text: "Bien. ¿Y ahora qué?" }] },
          { role: "user", parts: [{ text: "¿Recuerdas mi nombre?" }] },
        ],
      })
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ reply: "Te llamas Natalia." });
  });
});