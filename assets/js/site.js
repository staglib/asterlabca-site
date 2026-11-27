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
  user: [99, 111, 114, 112],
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

/* Contact form: silent AJAX submission via Web3Forms (no server of our own).
   The access key is a public form key; the contact address itself is still
   assembled at runtime for the reveal link, so it never appears in the HTML. */
const WEB3FORMS_ACCESS_KEY = "2b2849a9-9fe7-41f3-bede-55fde4d7c37f";
const contactForm = $("[data-contact-form]");
if (contactForm) {
  const success = $("#form-success");
  const successProduct = $("#success-product");
  const status = $(".form-status", contactForm);
  const submit = contactForm.querySelector('button[type="submit"]');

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

  const showError = () => {
    if (!status) return;
    status.textContent =
      "We couldn't send that just now. Please try again in a moment, or reveal the email address on this page and write to us directly.";
  };

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const honey = contactForm.querySelector('input[name="website"]');
    if (honey && honey.value) return;
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const data = new FormData(contactForm);
    const product = String(data.get("product") || "not-sure");
    const productLabel = labels[product] || "Not sure yet";
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      company: String(data.get("company") || "").trim(),
      product: productLabel,
      message: String(data.get("message") || "").trim(),
      subject: `[Demo request] ${productLabel}`,
      from_name: "Asterlab website",
    };

    if (submit) submit.disabled = true;
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        throw new Error(result.message || `HTTP ${response.status}`);
      }
      showSuccess(productLabel);
    } catch (err) {
      showError();
    } finally {
      if (submit) submit.disabled = false;
    }
  });
}

const year = $("#year");
if (year) year.textContent = new Date().getFullYear();
