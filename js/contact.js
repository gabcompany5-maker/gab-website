const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterMessage = document.querySelector("#newsletter-message");
const consultationForm = document.querySelector("#consultation-form");
const contactStatus = document.querySelector("#contact-status");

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
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;
  newsletterMessage.textContent = "شكراً لاشتراكك، تم استلام بريدك الإلكتروني.";
  newsletterForm.reset();
});

consultationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!consultationForm.reportValidity()) return;

  const data = new FormData(consultationForm);
  const subject = `طلب استشارة من ${data.get("name")}`;
  const body = [
    `الاسم: ${data.get("name")}`,
    `البريد الإلكتروني: ${data.get("email")}`,
    `رقم الهاتف: ${data.get("phone") || "غير محدد"}`,
    `الخدمة المطلوبة: ${data.get("service") || "غير محددة"}`,
    "",
    "الرسالة:",
    data.get("message")
  ].join("\n");

  contactStatus.textContent = "سيتم فتح تطبيق البريد الإلكتروني لإرسال رسالتك.";
  window.location.href = `mailto:info@gab.ae?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
