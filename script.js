// Номро ба ҳарфҳо ҷудо мекунад, то ҳар ҳарф бо таъхир пайдо шавад
const title = document.getElementById("name");
const text = title.textContent;
title.textContent = "";
[...text].forEach((ch, i) => {
  const s = document.createElement("span");
  s.textContent = ch === " " ? "\u00A0" : ch;
  s.style.animationDelay = (i * 0.05) + "s";
  title.appendChild(s);
});

// Соли ҷорӣ
document.getElementById("year").textContent = new Date().getFullYear();
