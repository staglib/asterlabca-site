const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/* Mobile navigation */
const toggle = $(".nav-toggle");
const nav = $("#site-nav");
const navLabel = toggle ? $(".nav-toggle-label", toggle) : null;

const closeNav = () => {
  if (!nav || !toggle) return;
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  if (navLabel) navLabel.textContent = "Menu";
};

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    if (navLabel) navLabel.textContent = open ? "Close" : "Menu";
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });
}

/* Products dropdown: close on outside click or Escape. */
$$(".nav-dropdown").forEach((dropdown) => {
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) dropdown.removeAttribute("open");
  });
  dropdown.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      dropdown.removeAttribute("open");
      const summary = $("summary", dropdown);
      if (summary) summary.focus();
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

/* Email is assembled at runtime so it never appears in the HTML source. */
const CONTACT = {
  user: [105, 110, 102, 111],
  domain: [97, 115, 116, 101, 114, 108, 97, 98, 46, 99, 97],
};

const contactEmail = () =>
  String.fromCharCode(...CONTACT.user) + "@" + String.fromCharCode(...CONTACT.domain);

$$("[data-email-reveal]").forEach((button) => {
  button.addEventListener("click", () => {
    const wrap = button.closest(".email-reveal-wrap");
    const slot = wrap ? $(".email-slot", wrap) : null;
    if (!slot) return;
    const email = contactEmail();
    const link = document.createElement("a");
    link.href = "mailto:" + email;
    link.textContent = email;
    slot.replaceChildren(link);
    button.hidden = true;
  });
});

/* Contact form: compose a mailto request in the visitor's email app. */
const contactForm = $("[data-contact-form]");
if (contactForm) {
  const success = $("#form-success");
  const successProduct = $("#success-product");
  const reopen = $("#reopen-email");
  const status = $(".form-status", contactForm);
  let lastMailto = "";

  const labels = {};
  $$('input[name="product"]', contactForm).forEach((radio) => {
    const label = radio.closest("label");
    labels[radio.value] = label ? label.textContent.trim() : radio.value;
  });

  const requested = new URLSearchParams(window.location.search).get("product");
  if (requested) {
    const radio = contactForm.querySelector(`input[name="product"][value="${requested}"]`);
    if (radio) radio.checked = true;
  }

  const showSuccess = (product) => {
    if (successProduct) successProduct.textContent = product;
    if (status) status.textContent = "";
    contactForm.hidden = true;
    if (success) {
      success.hidden = false;
      success.focus();
      success.scrollIntoView({ block: "center" });
    }
  };

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const honey = contactForm.querySelector('input[name="website"]');
    if (honey && honey.value) return;
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const product = String(data.get("product") || "not-sure");
    const message = String(data.get("message") || "").trim();
    const productLabel = labels[product] || "Not sure yet";
    const subject = `[Demo request] ${productLabel}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company or household: ${company || "—"}`,
      `Interested in: ${productLabel}`,
      "",
      message || "(No message)",
    ].join("\n");

    lastMailto =
      "mailto:" + contactEmail() + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    window.location.href = lastMailto;
    showSuccess(productLabel);
  });

  if (reopen) {
    reopen.addEventListener("click", () => {
      if (lastMailto) window.location.href = lastMailto;
    });
  }
}

const year = $("#year");
if (year) year.textContent = new Date().getFullYear();
