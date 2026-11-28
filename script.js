const copyButton = document.getElementById("copy-address");
const address = document.getElementById("server-address");
const feedback = document.getElementById("copy-feedback");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    copyButton.innerHTML = 'Copied <span>✓</span>';
    feedback.textContent = "Address copied. The server address is provisional until Aternos DNS is configured.";
    setTimeout(() => copyButton.innerHTML = 'Copy <span>▢</span>', 1800);
  } catch {
    feedback.textContent = "Copy is unavailable in this browser. Select the address to copy it manually.";
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
