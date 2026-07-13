// === Asistente IA para MathAI ===
const input = document.getElementById("ia-input");
const sendBtn = document.getElementById("ia-send");
const chatBox = document.getElementById("ia-chat-box");

// 🔑 Pon tu API key de OpenAI aquí (solo para pruebas locales)
const API_KEY = "TU_API_KEY_AQUI";

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const userText = input.value.trim();
  if (!userText) return;

  appendMessage("user", userText);
  input.value = "";
  appendMessage("bot", "💭 Pensando...");

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // o "gpt-4-turbo" si lo tienes habilitado
        messages: [
          { role: "system", content: "Eres un asistente amable y explicativo experto en precálculo. Ayudas a resolver dudas paso a paso." },
          { role: "user", content: userText }
        ]
      })
    });

    const data = await response.json();
    document.querySelector(".message.bot:last-child").remove();
    appendMessage("bot", data.choices[0].message.content);

  } catch (error) {
    document.querySelector(".message.bot:last-child").remove();
    appendMessage("bot", "⚠️ Error al conectar con la IA. Verifica tu conexión o clave API.");
    console.error(error);
  }
}

function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.innerHTML = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
