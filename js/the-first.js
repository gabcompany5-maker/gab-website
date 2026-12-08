const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#first-navigation");
const requestForm = document.querySelector("#first-request-form");
const requestMessage = document.querySelector("#first-form-message");
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterMessage = document.querySelector("#newsletter-message");

const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "فتح القائمة");
  navigation.classList.remove("is-open");
};

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "فتح القائمة" : "إغلاق القائمة");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  closeMenu();
  const destination = link.getAttribute("href");
  if (!destination.startsWith("#")) return;
  const target = document.querySelector(destination);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", destination);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requestForm.reportValidity()) return;
  requestMessage.textContent = "شكراً لكم، تم استلام طلبكم بنجاح. سيتواصل معكم فريق The First قريباً.";
  requestForm.reset();
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;
  newsletterMessage.textContent = "شكراً لاشتراكك، تم استلام بريدك الإلكتروني.";
  newsletterForm.reset();
});
