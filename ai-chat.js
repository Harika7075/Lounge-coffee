// ===== Lounge Coffee — Free "Smart Assistant" (no API, no cost) =====
// This works entirely in the browser using simple keyword matching.
// No backend, no API key, no cost — just pre-written smart replies.

const FLAVOURS = {
  "Espresso Blend": { price: 349, emoji: "☕", tags: ["strong", "bold", "bitter", "intense", "espresso", "black"] },
  "Mocha Cream": { price: 399, emoji: "🍫", tags: ["sweet", "chocolate", "mocha", "dessert"] },
  "Hazelnut Roast": { price: 379, emoji: "🌰", tags: ["nutty", "smooth", "mild", "hazelnut"] },
  "Cold Brew Lounge": { price: 329, emoji: "❄️", tags: ["cold", "iced", "refreshing", "summer", "light"] },
  "Coconut Latte": { price: 359, emoji: "🥥", tags: ["coconut", "creamy", "tropical", "latte"] },
  "Caramel Brulee": { price: 389, emoji: "🍮", tags: ["caramel", "sweet", "rich", "dessert"] }
};

function toggleChat() {
  const panel = document.getElementById("ai-chat-panel");
  panel.classList.toggle("open");
  if (panel.classList.contains("open") && document.getElementById("ai-chat-log").children.length === 0) {
    addMessage("assistant", "Hi! I'm your coffee assistant ☕ Tell me what you like — sweet, strong, cold, nutty — and I'll suggest a flavour!");
  }
}

function addMessage(role, text) {
  const log = document.getElementById("ai-chat-log");
  const bubble = document.createElement("div");
  bubble.className = "ai-bubble " + role;
  bubble.textContent = text;
  log.appendChild(bubble);
  log.scrollTop = log.scrollHeight;
}

function getSmartReply(message) {
  const text = message.toLowerCase();

  if (/^(hi|hello|hey)\b/.test(text)) {
    return "Hey there! 👋 Tell me what kind of coffee mood you're in — sweet, strong, cold, or nutty?";
  }

  if (text.includes("price") || text.includes("cost") || text.includes("₹") || text.includes("how much")) {
    return "Our flavours range from ₹329 to ₹399. Want a recommendation based on taste?";
  }

  if (text.includes("ship") || text.includes("delivery")) {
    return "We pack within 24 hours of roasting and ship fast, straight to your door!";
  }

  let bestMatch = null;
  let bestScore = 0;
  for (const [name, info] of Object.entries(FLAVOURS)) {
    const score = info.tags.filter(tag => text.includes(tag)).length;
    if (score > bestScore) {
      bestScore = score;
      bestMatch = name;
    }
  }

  if (bestMatch) {
    const info = FLAVOURS[bestMatch];
    return `Based on that, I'd recommend our ${info.emoji} ${bestMatch} — ₹${info.price}. Want me to add it to your cart? Just say "add it"!`;
  }

  if (text.includes("add it") || text.includes("yes add")) {
    if (window.lastSuggested) {
      const info = FLAVOURS[window.lastSuggested];
      addToCart(window.lastSuggested, info.price, info.emoji);
      return `Added ${window.lastSuggested} to your cart! ☕`;
    }
    return "Tell me a flavour preference first, and I'll suggest one!";
  }

  return "I can help you pick a flavour! Try telling me if you like it sweet, strong, nutty, or cold ☕";
}

async function sendAiMessage() {
  const input = document.getElementById("ai-chat-input");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMessage("user", text);

  setTimeout(() => {
    const reply = getSmartReply(text);
    for (const name of Object.keys(FLAVOURS)) {
      if (reply.includes(name)) window.lastSuggested = name;
    }
    addMessage("assistant", reply);
  }, 400);
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("ai-chat-input");
  if (input) {
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") sendAiMessage();
    });
  }
});
