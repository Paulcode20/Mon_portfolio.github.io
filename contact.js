(function () {
  emailjs.init("TA_PUBLIC_KEY"); // Remplace par ta Public Key
})();

const form = document.getElementById("contact-form");
const status = document.getElementById("status");
const button = document.getElementById("send-btn");

// ===== Scroll Animation =====
const animateElements = document.querySelectorAll(".animate");

function checkAnimations() {
  const triggerBottom = window.innerHeight * 0.85;

  animateElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < triggerBottom){
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", checkAnimations);
window.addEventListener("load", checkAnimations); // pour la page déjà visible

// ===== Envoi EmailJS =====
form.addEventListener("submit", function (e) {
  e.preventDefault();

  button.classList.add("loading");
  button.disabled = true;
  status.textContent = "Envoi du message...";
  status.style.color = "#555";
  status.classList.add("show"); // montre le status

  emailjs.sendForm(
    "service_ux6obip",      // ton Service ID
    "TEMPLATE_ID_ICI",      // ton Template ID
    this
  ).then(
    () => {
      status.textContent = "Message envoyé avec succès ✅";
      status.style.color = "green";
      form.reset();
    },
    () => {
      status.textContent = "Erreur lors de l’envoi ❌";
      status.style.color = "red";
    }
  ).finally(() => {
    button.classList.remove("loading");
    button.disabled = false;
  });
});