const chatForm = document.querySelector(".chat-form");
const messageInput = document.querySelector("#message-input");
const messageList = document.querySelector(".messages");
const chatStatus = document.querySelector("#chat-status");
const sendButton = chatForm.querySelector('button[type="submit"]');
const conversation = [];

function addMessage(role, text) {
  conversation.push({ role, text });

  const bubble = document.createElement("p");
  bubble.classList.add("message", `message--${role}`);

  const author = document.createElement("strong");
  author.textContent = role === "user" ? "Tú: " : "Jade: ";

  bubble.append(author, text);
  messageList.append(bubble);
  messageList.scrollTop = messageList.scrollHeight;

  return bubble;
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (text === "" || sendButton.disabled) {
    return;
  }

  const userBubble = addMessage("user", text);
  chatForm.reset();

  sendButton.disabled = true;
  messageInput.readOnly = true;
  chatStatus.textContent = "Jade está escribiendo…";

  try {
    const response = await fetch("/api/functions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation }),
    });

    const data = await response.json();

    if (!response.ok || typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error("La respuesta del chat no es válida.");
    }

    addMessage("jade", data.reply);
    chatStatus.textContent = "";
  } catch {
    conversation.pop();
    userBubble.remove();
    messageInput.value = text;
    chatStatus.textContent =
      "Jade no pudo responder. Puedes volver a enviar tu mensaje.";
  } finally {
    sendButton.disabled = false;
    messageInput.readOnly = false;
    messageInput.focus();
  }
});