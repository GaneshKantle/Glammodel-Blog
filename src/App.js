import { useEffect, useState } from "react";
import "./App.css";
import BlogPage from "./components/BlogPage";

const APP_BASE_PATH = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
const BRAND_NAME = "Glam Model";
const BRAND_TAGLINE = "Beauty blog, affiliate edits, and direct contact";
const CONTACT_EMAIL = "Business@theglammodel.com";
const CONTACT_FORMSPREE_ENDPOINT = "https://formspree.io/f/xeevadbw";
const CUSTOMER_CARE_SUBJECT = "[Glam Model] New Contact Request";
const CUSTOMER_CARE_TAG = "GLAMMODEL-CONTACT";
const DIRECT_GMAIL_TAG = "GLAMMODEL-DIRECT";
const COMPANY_TYPE = "Beauty / Lifestyle Media";
const COMPANY_LOCATION = "Gurgaon, India";
const SERVICE_OPTIONS = [
  "Feature Inquiry",
  "Partnership",
  "Affiliate Collaboration",
  "General Inquiry",
];

const pageDefinitions = [
  { id: "blog", label: "Blog", path: "/" },
  { id: "contact", label: "Contact", path: "/contact" },
];

const navPages = ["blog", "contact"];

const pagePathMap = Object.fromEntries(
  pageDefinitions.map((page) => [page.id, page.path])
);

const pageTitleMap = {
  blog: "Blog",
  contact: "Contact",
};

const initialContactValues = {
  name: "",
  email: "",
  companyType: COMPANY_TYPE,
  serviceInterest: SERVICE_OPTIONS[0],
  content: "",
};

function stripBasePath(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  if (!APP_BASE_PATH) {
    return normalizedPath;
  }

  if (normalizedPath === APP_BASE_PATH) {
    return "/";
  }

  if (normalizedPath.startsWith(APP_BASE_PATH)) {
    const trimmedPath = pathname.slice(APP_BASE_PATH.length) || "/";
    const normalizedTrimmedPath = trimmedPath.replace(/\/+$/, "") || "/";
    return normalizedTrimmedPath.startsWith("/")
      ? normalizedTrimmedPath
      : `/${normalizedTrimmedPath}`;
  }

  return normalizedPath;
}

function resolvePage(pathname) {
  const currentPath = stripBasePath(pathname);

  if (currentPath === "/contact") {
    return "contact";
  }

  return "blog";
}

function getRouteState() {
  if (typeof window === "undefined") {
    return { page: "blog", section: "" };
  }

  const params = new URLSearchParams(window.location.search);
  const legacyPage = params.get("page");

  if (legacyPage === "contact") {
    return { page: "contact", section: "" };
  }

  return {
    page: resolvePage(window.location.pathname),
    section: window.location.hash.replace(/^#/, ""),
  };
}

function buildUrl(page, section = "") {
  const path = pagePathMap[page] || "/";
  const resolvedPath = APP_BASE_PATH
    ? path === "/"
      ? `${APP_BASE_PATH}/`
      : `${APP_BASE_PATH}${path}`
    : path;

  return `${resolvedPath}${section ? `#${section}` : ""}`;
}

function getContactErrorMessage(result) {
  if (!result || !Array.isArray(result.errors) || result.errors.length === 0) {
    return "We could not send your message right now. Please try again.";
  }

  return result.errors.map((item) => item.message).join(" ");
}

function buildGmailComposeUrl({
  name = "",
  email = "",
  companyType = COMPANY_TYPE,
  serviceInterest = "",
  content = "",
} = {}) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: "[Glam Model] Direct Inquiry",
    body: [
      `Customer care tag: ${DIRECT_GMAIL_TAG}`,
      "",
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Company Type: ${companyType || "-"}`,
      `Service Interest: ${serviceInterest || "-"}`,
      "",
      "Message:",
      content || "",
    ].join("\n"),
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

function NavItem({ currentPage, label, page, onNavigate }) {
  const isActive = currentPage === page;

  return (
    <a
      className={`nav-link ${isActive ? "nav-link-active" : ""}`.trim()}
      href={buildUrl(page)}
      onClick={onNavigate(page)}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </a>
  );
}

function FooterItem({ label, page, onNavigate }) {
  return (
    <a className="footer-link" href={buildUrl(page)} onClick={onNavigate(page)}>
      {label}
    </a>
  );
}

function ContactPage({ onNavigate }) {
  const [formValues, setFormValues] = useState(initialContactValues);
  const [submitState, setSubmitState] = useState({
    submitting: false,
    error: "",
    success: "",
  });

  const gmailComposeUrl = buildGmailComposeUrl(formValues);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitState({
      submitting: true,
      error: "",
      success: "",
    });

    const payload = new FormData();
    payload.append("_subject", CUSTOMER_CARE_SUBJECT);
    payload.append("customer_care_tag", CUSTOMER_CARE_TAG);
    payload.append("message_type", "Glam Model Inquiry");
    payload.append("destination_email", CONTACT_EMAIL);
    payload.append("source_page", "Glam Model Contact Page");
    payload.append("name", formValues.name.trim());
    payload.append("email", formValues.email.trim());
    payload.append("company_type", formValues.companyType.trim());
    payload.append("service_interest", formValues.serviceInterest.trim());
    payload.append("message", formValues.content.trim());

    try {
      const response = await fetch(CONTACT_FORMSPREE_ENDPOINT, {
        method: "POST",
        body: payload,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setSubmitState({
          submitting: false,
          error: getContactErrorMessage(result),
          success: "",
        });
        return;
      }

      setSubmitState({
        submitting: false,
        error: "",
        success: "Your Glam Model message has been sent.",
      });
      setFormValues(initialContactValues);
    } catch {
      setSubmitState({
        submitting: false,
        error: "Network error. Please try again.",
        success: "",
      });
    }
  };

  return (
    <div className="page-stack">
      <section className="page-card page-panel">
        <p className="eyebrow">Contact</p>
        <h1 className="page-title">Let’s talk beauty features and brand partnerships.</h1>
        <p className="page-copy">
          Use this page for feature requests, collaborations, affiliate
          questions, and direct brand outreach for Glam Model.
        </p>
      </section>

      <section className="contact-layout page-section">
        <div className="contact-panel contact-panel-accent">
          <h2>Contact details</h2>
          <div className="detail-stack">
            <div className="detail-row">
              <span>Brand</span>
              <strong>{BRAND_NAME}</strong>
            </div>
            <div className="detail-row">
              <span>Focus</span>
              <strong>{COMPANY_TYPE}</strong>
            </div>
            <div className="detail-row">
              <span>Location</span>
              <strong>{COMPANY_LOCATION}</strong>
            </div>
            <div className="detail-row">
              <span>Email</span>
              <strong>{CONTACT_EMAIL}</strong>
            </div>
            <div className="detail-row">
              <span>Gmail</span>
              <a
                className="inline-email-link"
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open draft
              </a>
            </div>
          </div>
        </div>

        <div className="contact-panel">
          <h2>Send a message</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-grid">
              <label className="form-field">
                <span className="form-label">Name</span>
                <input
                  type="text"
                  name="name"
                  value={formValues.name}
                  onChange={handleFieldChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="form-field">
                <span className="form-label">Email</span>
                <input
                  type="email"
                  name="email"
                  value={formValues.email}
                  onChange={handleFieldChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label className="form-field">
                <span className="form-label">Company Type</span>
                <input
                  type="text"
                  name="companyType"
                  value={formValues.companyType}
                  onChange={handleFieldChange}
                  placeholder="Brand, agency, or media company"
                  required
                />
              </label>

              <label className="form-field">
                <span className="form-label">Reason</span>
                <select
                  name="serviceInterest"
                  value={formValues.serviceInterest}
                  onChange={handleFieldChange}
                  required
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field form-field-full">
                <span className="form-label">Message</span>
                <textarea
                  name="content"
                  value={formValues.content}
                  onChange={handleFieldChange}
                  placeholder="Write your message here."
                  required
                />
              </label>
            </div>

            {submitState.error && (
              <div className="contact-status contact-status-error">
                {submitState.error}
              </div>
            )}

            {submitState.success && (
              <div className="contact-status contact-status-success">
                {submitState.success}
              </div>
            )}

            <div className="contact-form-actions">
              <button
                className="button button-primary"
                type="submit"
                disabled={submitState.submitting}
              >
                {submitState.submitting ? "Sending..." : "Send Message"}
              </button>
              <a
                className="button button-secondary"
                href={buildUrl("blog")}
                onClick={onNavigate("blog")}
              >
                Back to Blog
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [{ page, section }, setRouteState] = useState(getRouteState);

  useEffect(() => {
    const syncRoute = () => {
      setRouteState(getRouteState());
    };

    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);

    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title = `${pageTitleMap[page] || "Blog"} | ${BRAND_NAME}`;
  }, [page]);

  useEffect(() => {
    const scrollToSection = () => {
      if (section) {
        const target = document.getElementById(section);

        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }

      if (!/jsdom/i.test(window.navigator.userAgent)) {
        window.scrollTo(0, 0);
      }
    };

    if (typeof window.requestAnimationFrame === "function") {
      const frame = window.requestAnimationFrame(scrollToSection);
      return () => window.cancelAnimationFrame(frame);
    }

    scrollToSection();
    return undefined;
  }, [page, section]);

  const navigateTo =
    (nextPage, nextSection = "") =>
    (event) => {
      event.preventDefault();

      const nextState = {
        page: nextPage,
        section: nextSection,
      };

      window.history.pushState(nextState, "", buildUrl(nextPage, nextSection));
      setRouteState(nextState);
    };

  const pageContent =
    page === "contact" ? <ContactPage onNavigate={navigateTo} /> : <BlogPage />;

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand-link"
            href={buildUrl("blog")}
            onClick={navigateTo("blog")}
          >
            <span className="brand-kicker">{BRAND_NAME}</span>
            <span className="brand-title">{BRAND_TAGLINE}</span>
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            {navPages.map((pageId) => {
              const item = pageDefinitions.find((pageItem) => pageItem.id === pageId);

              if (!item) {
                return null;
              }

              return (
                <NavItem
                  key={item.id}
                  currentPage={page}
                  label={item.label}
                  page={item.id}
                  onNavigate={navigateTo}
                />
              );
            })}
          </nav>

          <a
            className="header-cta"
            href={buildUrl("contact")}
            onClick={navigateTo("contact")}
          >
            Contact Us
          </a>
        </div>
      </header>

      <main className="site-main">
        <div className="container">{pageContent}</div>
      </main>

      <footer className="site-footer">
        <div className="footer-card">
          <div className="footer-inner">
            <div className="footer-copy">
              <p className="eyebrow">{BRAND_NAME}</p>
              <p className="footer-title">
                Beauty notes, product edits, and a direct line for partnerships.
              </p>
              <p className="footer-text">
                This is the Glam Model blog hub: long-form product coverage,
                disclosed affiliate links, and one simple contact path.
              </p>
            </div>

            <div className="footer-columns">
              <div className="footer-column">
                <p className="eyebrow">Pages</p>
                <div className="footer-links">
                  {navPages.map((pageId) => {
                    const item = pageDefinitions.find((pageItem) => pageItem.id === pageId);

                    if (!item) {
                      return null;
                    }

                    return (
                      <FooterItem
                        key={item.id}
                        label={item.label}
                        page={item.id}
                        onNavigate={navigateTo}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="footer-column">
                <p className="eyebrow">Contact</p>
                <div className="footer-contact-list">
                  <a className="footer-contact-item" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  <span className="footer-contact-item">{COMPANY_LOCATION}</span>
                  <span className="footer-contact-item">{COMPANY_TYPE}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
