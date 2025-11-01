const WEBHOOK = "https://discord.com/api/webhooks/1434127768655892592/xjmsrqRlz_285aVCv7Gj7bvT1AbPZH7QJafG13EWtLBX-qmPap8sSltWA-KpqMjF8HVp";
const TRC20 = "TC8tE3S2fjdfQif7pnroViDPi7o8DKkvix";
const PAYPAL = "nirabbix23@gmail.com";
const IBAN = "LT513500010018410685";
const NAME = "Lahcene Bensalem";
const ADMIN_PASS = "de9awi123";

// Webhook
function sendWebhook(title, desc) {
  fetch(WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds: [{ title, description: desc, color: 0xff6b6b }] })
  }).catch(() => {});
}

// On load
window.onload = () => {
  sendWebhook("New Visitor", `Time: ${new Date()}`);
  animatePage();
};

// GSAP Animations
function animatePage() {
  gsap.from(".hero h1", { y: -100, opacity: 0, duration: 1, ease: "bounce.out" });
  gsap.from(".hero p", { y: 50, opacity: 0, duration: 1, delay: 0.5 });
  gsap.from(".product", { y: 100, opacity: 0, stagger: 0.2, duration: 0.8, scrollTrigger: { trigger: ".products", start: "top 80%" } });
  document.querySelectorAll(".buy-btn").forEach(btn => {
    btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.1, boxShadow: "0 0 25px #ff6b6b", duration: 0.3 }));
    btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1, boxShadow: "0 5px 15px rgba(0,0,0,0.3)", duration: 0.3 }));
  });
}

// Language
function setLang(lang) {
  document.querySelectorAll(".flag").forEach(f => f.classList.remove("active"));
  event.target.classList.add("active");
  // Add translation logic later
}

// Modal
function openModal(type) {
  const body = document.getElementById("modal-body");
  body.innerHTML = type === 'signup' ?
    `<h3>Sign Up</h3><input placeholder="Email"/><input type="password" placeholder="Password"/><button>Register</button>` :
    `<h3>Sign In</h3><input placeholder="Email"/><input type="password" placeholder="Password"/><button>Login</button>`;
  document.getElementById("modal").style.display = "flex";
}
function closeModal() { document.getElementById("modal").style.display = "none"; }

// Go to payment
function goToPayment(btn) {
  const product = btn.parentElement;
  const name = product.dataset.name;
  const price = product.dataset.price;
  window.location.href = `payment.html?name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}`;
}

// Admin Login
function login() {
  if (document.getElementById("pass").value === ADMIN_PASS) {
    document.querySelector(".login").classList.add("hidden");
    document.querySelector(".panel").classList.remove("hidden");
  } else alert("Wrong password");
}