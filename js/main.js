const services = [
  {
    title: "إمساك الدفاتر المحاسبية",
    englishTitle: "Book Keeping",
    description: "تسجيل وتبويب كافة المعاملات المالية اليومية بدقة، وإعداد القوائم المالية الدورية وموازين المراجعة لضمان وضوح الرؤية المالية لإدارة الشركة.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 7h28v35H10zM16 15h16M16 22h16M16 29h9M16 36h12"/><path d="M7 11v34h27"/></svg>'
  },
  {
    title: "التدقيق والمراجعة الخارجية",
    englishTitle: "Audit",
    description: "فحص مستقل وشامل للقوائم والبيانات المالية للتأكد من صحتها وعدالتها وامتثالها للمعايير المحاسبية المعتمدة والتشريعات المحلية.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="20" r="12"/><path d="m29 29 11 11M14 20l4 4 8-9M20 2v4M2 20h4M34 20h4"/></svg>'
  },
  {
    title: "الاستشارات الضريبية والمالية",
    englishTitle: "Tax & Financial Advisory",
    description: "تقديم حلول للتخطيط الضريبي السليم والامتثال القانوني، إلى جانب توجيه الإدارة في إدارة التدفقات النقدية والتمويل وهيكلة رأس المال.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 40h34M11 36V23h7v13M21 36V12h7v24M31 36V18h7v18"/><path d="m10 16 10-8 9 4 10-8"/></svg>'
  },
  {
    title: "الخبرة القضائية وتقارير المحاكم",
    englishTitle: "Court Expertise",
    description: "فحص النزاعات المالية والعقود الهندسية والتعاملات المصرفية، وصياغة تقارير فنية ومالية موثقة أمام المحاكم والنيابات.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5v37M8 13h32M12 13 5 27h14l-7-14ZM36 13l-7 14h14l-7-14ZM12 42h24"/></svg>'
  },
  {
    title: "الاستشارات الإدارية والاقتصادية",
    englishTitle: "Management Consulting",
    description: "دعم الإدارات في تطوير الأداء وتحسين كفاءة العمليات وبناء خطط عملية تتماشى مع أهداف المؤسسة ومتغيرات السوق.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M24 7v17l12 12M14 16h4M14 23h4"/></svg>'
  },
  {
    title: "دراسات الجدوى الاقتصادية",
    englishTitle: "Feasibility Studies",
    description: "تحليل الجوانب السوقية والفنية والمالية للمشروعات لتقييم فرص الاستثمار ومخاطره والمساعدة في اتخاذ قرارات مدروسة.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 40h34M11 35V23h7v12M21 35V14h7v21M31 35V8h7v27"/><path d="m10 17 10-7 8 3 11-8"/></svg>'
  },
  {
    title: "إعادة الهيكلة المالية والإدارية",
    englishTitle: "Restructuring",
    description: "تقييم الوضع المالي والتشغيلي ووضع حلول لإعادة تنظيم الموارد والالتزامات وتعزيز استقرار المنشأة واستمراريتها.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M38 18A15 15 0 0 0 11 13l-4 5M10 30a15 15 0 0 0 27 5l4-5M7 18h9v-9M41 30h-9v9"/></svg>'
  },
  {
    title: "تصفية الشركات",
    englishTitle: "Company Liquidation",
    description: "تنظيم إجراءات التصفية وحصر الأصول والالتزامات وإعداد البيانات والتقارير المالية اللازمة وفق المتطلبات النظامية.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 7h28v35H10zM16 15h16M16 22h16M16 29h9"/><path d="m29 34 4 4 8-10"/></svg>'
  },
  {
    title: "البرامج والأنظمة المحاسبية",
    englishTitle: "Accounting Systems",
    description: "اختيار وتنظيم الأنظمة المحاسبية وإعدادها بما يتناسب مع طبيعة العمل، مع دعم دقة البيانات وسهولة استخراج التقارير.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="8" width="36" height="27" rx="3"/><path d="M16 42h16M24 35v7M13 16h8v6h-8zM27 16h8M27 22h8M13 28h22"/></svg>'
  },
  {
    title: "الاستشارات المصرفية والتمويل",
    englishTitle: "Banking & Finance",
    description: "تحليل الاحتياجات التمويلية والتدفقات النقدية ومساندة الشركات في إعداد الملفات المالية ودراسة خيارات التمويل المناسبة.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m5 17 19-11 19 11H5ZM8 39h32M11 19v17M20 19v17M28 19v17M37 19v17M5 43h38"/></svg>'
  },
  {
    title: "التقييم المالي للأعمال والأصول",
    englishTitle: "Business Valuation",
    description: "إعداد تحليلات وتقديرات مالية للأعمال والأصول لدعم قرارات الاستثمار والشراكة والتخارج والتخطيط المؤسسي.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 40h34M11 35V23h7v12M21 35V13h7v22M31 35V8h7v27"/><circle cx="36" cy="12" r="7"/><path d="M36 8v8M39 10h-5"/></svg>'
  },
  {
    title: "الامتثال لضريبة الشركات والقيمة المضافة",
    englishTitle: "Tax Compliance",
    description: "مساندة المنشآت في فهم التزاماتها الضريبية وتنظيم سجلاتها وإعداد متطلبات الامتثال وفق الأنظمة المعمول بها في الإمارات.",
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 40 12v11c0 10-7 16-16 20C15 39 8 33 8 23V12l16-7Z"/><path d="m17 24 5 5 10-11"/></svg>'
  }
];

const featuredServices = document.querySelector("#featured-services");
const serviceDialog = document.querySelector(".service-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector(".dialog-description");
const dialogIcon = document.querySelector(".dialog-icon");

featuredServices.innerHTML = services.slice(0, 4).map((service, index) => `
  <article class="service-card">
    <div class="service-cover">${service.icon}<span class="service-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span></div>
    <div class="service-copy">
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <button class="service-details" type="button" data-service="${index}" aria-haspopup="dialog">تفاصيل الخدمة <span aria-hidden="true">←</span></button>
    </div>
  </article>
`).join("");

featuredServices.addEventListener("click", (event) => {
  const button = event.target.closest("[data-service]");
  if (!button) return;
  const service = services[Number(button.dataset.service)];
  if (!service) return;
  dialogTitle.textContent = service.title;
  dialogDescription.textContent = service.description;
  dialogIcon.innerHTML = service.icon;
  serviceDialog.showModal();
});

serviceDialog.querySelector(".dialog-close").addEventListener("click", () => serviceDialog.close());
serviceDialog.addEventListener("click", (event) => {
  if (event.target === serviceDialog) serviceDialog.close();
});
serviceDialog.querySelector(".dialog-contact").addEventListener("click", () => serviceDialog.close());

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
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

const newsletterForm = document.querySelector("#newsletter-form");
const newsletterMessage = document.querySelector("#newsletter-message");
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;
  newsletterMessage.textContent = "شكراً لاشتراكك، تم استلام بريدك الإلكتروني.";
  newsletterForm.reset();
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", link.getAttribute("href"));
  });
});
