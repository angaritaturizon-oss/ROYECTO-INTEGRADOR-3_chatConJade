const chatForm = document.querySelector(".chat-form");
const messageInput = document.querySelector("#message-input");
const messageList = document.querySelector(".messages");
const conversation = [];
const chatStatus = document.querySelector("#chat-status");
const sendButton = chatForm.querySelector('button[type="submit"]');

function addMessage(role, text) {
  conversation.push({ role, text });

  const bubble = document.createElement("p");
  bubble.classList.add("message", `message--${role}`);

  const author = document.createElement("strong");
  author.textContent = role === "user" ? "Tú: " : "Jade: ";

  bubble.append(author, text);
  messageList.append(bubble);
  messageList.scrollTop = messageList.scrollHeight;
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (text === "" || sendButton.disabled) {
    return;
  }

  addMessage("user", text);
  chatForm.reset();

  sendButton.disabled = true;
  chatStatus.textContent = "Jade está escribiendo…";
  messageInput.focus();

  setTimeout(() => {
    addMessage("jade", "Interesante. Sigue hablando. A ver si mejora.");
    chatStatus.textContent = "";
    sendButton.disabled = false;
  }, 1000);
});