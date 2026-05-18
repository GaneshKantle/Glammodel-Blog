import { useEffect, useState } from "react";
import "./App.css";
import BlogPage from "./components/BlogPage";

const APP_BASE_PATH = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
const BRAND_NAME = "Glam Model";
const BRAND_TAGLINE = "Quiet pages. Strong presence.";
const CONTACT_EMAIL = "Business@theglammodel.com";
const CONTACT_FORMSPREE_ENDPOINT = "https://formspree.io/f/xeevadbw";
const CUSTOMER_CARE_SUBJECT = "[Glam Model] New Contact Request";
const CUSTOMER_CARE_TAG = "GLAMMODEL-MAGAZINE";
const DIRECT_GMAIL_TAG = "GLAMMODEL-EDITORIAL";
const COMPANY_TYPE = "Fashion / Beauty Magazine";
const COMPANY_LOCATION = "Gurgaon, India";
const CONTACT_OPTIONS = [
  "Editorial Feature",
  "Model Submission",
  "Beauty Story",
  "Photography Project",
  "Brand Collaboration",
];

const IMAGES = {
  hero:
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80",
  portrait:
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
  runway:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  beauty:
    "https://images.unsplash.com/photo-1758613653947-cfce6ae77b72?auto=format&fit=crop&w=1200&q=80",
  detail:
    "https://images.unsplash.com/photo-1527203561188-dae1bc1a417f?auto=format&fit=crop&w=1200&q=80",
};

const pageDefinitions = [
  { id: "home", label: "Home", path: "/" },
  { id: "editorial", label: "Editorial", path: "/editorial" },
  { id: "collective", label: "Collective", path: "/collective" },
  { id: "blog", label: "Blog", path: "/blog" },
  { id: "contact", label: "Contact", path: "/contact" },
];

const navPages = pageDefinitions.map((page) => page.id);

const pagePathMap = Object.fromEntries(
  pageDefinitions.map((page) => [page.id, page.path])
);

const pageTitleMap = {
  home: "Home",
  editorial: "Editorial",
  collective: "Collective",
  blog: "Blog",
  contact: "Contact",
};

const initialContactValues = {
  name: "",
  email: "",
  companyType: COMPANY_TYPE,
  serviceInterest: CONTACT_OPTIONS[0],
  content: "",
};

const homeCards = [
  {
    eyebrow: "Models",
    title: "Faces with room to breathe",
    copy: "Features that feel poised, clean, and editorial.",
  },
  {
    eyebrow: "Beauty",
    title: "Detail that stays visible",
    copy: "Makeup, hair, skin, and finish get real space.",
  },
  {
    eyebrow: "Photography",
    title: "Frames that feel like spreads",
    copy: "Stronger sequencing. Less clutter. Better memory.",
  },
];

const editorialCards = [
  {
    eyebrow: "Cover",
    title: "Hero stories",
    copy: "One image. One mood. One clear statement.",
  },
  {
    eyebrow: "Beauty",
    title: "Close detail",
    copy: "Skin, texture, and glam without visual noise.",
  },
  {
    eyebrow: "Talent",
    title: "New faces",
    copy: "Simple presentation for models and rising creatives.",
  },
];

const collectiveCards = [
  {
    eyebrow: "Models",
    title: "Strong first impression",
    copy: "A cleaner place to be seen.",
  },
  {
    eyebrow: "Photographers",
    title: "Better image pacing",
    copy: "Let the sequence speak before the caption does.",
  },
  {
    eyebrow: "Makeup Artists",
    title: "Beauty stays central",
    copy: "The work does not get buried under copy.",
  },
  {
    eyebrow: "Stylists",
    title: "The full team is visible",
    copy: "Credits and craft stay part of the story.",
  },
];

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

  if (currentPath === "/journal") {
    return "blog";
  }

  if (currentPath === "/about" || currentPath === "/services") {
    return "editorial";
  }

  return (
    pageDefinitions.find((page) => page.path === currentPath)?.id || "home"
  );
}

function getRouteState() {
  if (typeof window === "undefined") {
    return { page: "home", section: "" };
  }

  const params = new URLSearchParams(window.location.search);
  const legacyPage = params.get("page");
  const legacySection = params.get("section") || "";

  if (legacyPage === "journal") {
    return { page: "blog", section: legacySection };
  }

  if (legacyPage && pageDefinitions.some((page) => page.id === legacyPage)) {
    return { page: legacyPage, section: legacySection };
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

function MiniCard({ eyebrow, title, copy }) {
  return (
    <article className="mini-card">
      <p className="card-eyebrow">{eyebrow}</p>
      <h3 className="mini-card-title">{title}</h3>
      <p className="mini-card-copy">{copy}</p>
    </article>
  );
}

function HomePage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="hero-shell">
        <div className="hero-copy">
          <p className="eyebrow">Glam Model Magazine</p>
          <h1 className="page-title">
            A quieter magazine space for faces, fashion, and image-makers.
          </h1>
          <p className="page-copy">
            For models, photographers, makeup artists, and creative teams who
            want premium presentation without the noise.
          </p>

          <div className="page-actions">
            <a
              className="button button-primary"
              href={buildUrl("editorial")}
              onClick={onNavigate("editorial")}
            >
              View Editorial
            </a>
            <a
              className="button button-secondary"
              href={buildUrl("contact", "contact-form")}
              onClick={onNavigate("contact", "contact-form")}
            >
              Submit Work
            </a>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img
            src={IMAGES.hero}
            alt="Editorial fashion portrait of a model"
            className="feature-image hero-image"
          />
          <div className="image-caption">Editorial portrait</div>
        </div>
      </section>

      <section className="mini-grid page-section">
        {homeCards.map((card) => (
          <MiniCard key={card.title} {...card} />
        ))}
      </section>

      <section className="statement-band">
        <p className="eyebrow">Glam Model</p>
        <h2 className="section-title">Less noise. Better framing.</h2>
        <p className="section-copy">
          Big image. Clean credits. Strong mood.
        </p>
      </section>
    </div>
  );
}

function EditorialPage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="split-feature">
        <div className="split-feature-copy">
          <p className="eyebrow">Editorial</p>
          <h1 className="page-title">Fashion and beauty stories with a cleaner frame.</h1>
          <p className="page-copy">
            The layout is lighter now, so the work lands first.
          </p>
        </div>

        <div className="feature-panel">
          <img
            src={IMAGES.beauty}
            alt="Makeup artist working on a model in studio"
            className="feature-image"
          />
        </div>
      </section>

      <section className="mini-grid page-section">
        {editorialCards.map((card) => (
          <MiniCard key={card.title} {...card} />
        ))}
      </section>

      <section className="page-card page-panel soft-cta">
        <p className="eyebrow">Direction</p>
        <h2 className="section-title">Premium, minimal, and still loud.</h2>
        <p className="section-copy">
          That is the tone across every page now.
        </p>
        <div className="page-actions">
          <a
            className="button button-primary"
            href={buildUrl("blog")}
            onClick={onNavigate("blog")}
          >
            Read Blog
          </a>
        </div>
      </section>
    </div>
  );
}

function CollectivePage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="split-feature">
        <div className="feature-panel">
          <img
            src={IMAGES.runway}
            alt="Model in an editorial style portrait"
            className="feature-image"
          />
        </div>

        <div className="split-feature-copy">
          <p className="eyebrow">Collective</p>
          <h1 className="page-title">Built for the people behind the image.</h1>
          <p className="page-copy">
            Models, photographers, makeup artists, stylists, and beauty teams
            all belong here.
          </p>
        </div>
      </section>

      <section className="mini-grid page-section">
        {collectiveCards.map((card) => (
          <MiniCard key={card.title} {...card} />
        ))}
      </section>

      <section className="page-card page-panel submission-note">
        <p className="eyebrow">What To Send</p>
        <h2 className="section-title">Portfolio. Credits. City. Story.</h2>
        <p className="section-copy">
          Keep it short. Keep it clear.
        </p>
        <div className="page-actions">
          <a
            className="button button-primary"
            href={buildUrl("contact", "contact-form")}
            onClick={onNavigate("contact", "contact-form")}
          >
            Start Submission
          </a>
        </div>
      </section>
    </div>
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
        success: "Your message has been sent.",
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
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">Pitch the work.</h1>
          <p className="page-copy">
            Editorial features, model submissions, beauty stories, photography
            projects, and collaborations.
          </p>
        </div>

        <div className="contact-hero-image">
          <img
            src={IMAGES.portrait}
            alt="Minimal portrait of a model"
            className="feature-image"
          />
        </div>
      </section>

      <section className="contact-layout page-section" id="contact-form">
        <div className="contact-panel contact-panel-accent">
          <p className="eyebrow">Details</p>
          <div className="detail-stack">
            <div className="detail-row">
              <span>Brand</span>
              <strong>{BRAND_NAME}</strong>
            </div>
            <div className="detail-row">
              <span>Type</span>
              <strong>{COMPANY_TYPE}</strong>
            </div>
            <div className="detail-row">
              <span>Email</span>
              <strong>{CONTACT_EMAIL}</strong>
            </div>
            <div className="detail-row">
              <span>Location</span>
              <strong>{COMPANY_LOCATION}</strong>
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
          <p className="eyebrow">Form</p>
          <h2 className="contact-title">Keep it short.</h2>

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
                  placeholder="Agency, artist, or brand"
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
                  {CONTACT_OPTIONS.map((option) => (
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
                  placeholder="Tell us about the work."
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
                href={buildUrl("home")}
                onClick={onNavigate("home")}
              >
                Back Home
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
    document.title = `${pageTitleMap[page] || "Home"} | ${BRAND_NAME}`;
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

  let pageContent = <HomePage onNavigate={navigateTo} />;

  if (page === "editorial") {
    pageContent = <EditorialPage onNavigate={navigateTo} />;
  }

  if (page === "collective") {
    pageContent = <CollectivePage onNavigate={navigateTo} />;
  }

  if (page === "blog") {
    pageContent = <BlogPage />;
  }

  if (page === "contact") {
    pageContent = <ContactPage onNavigate={navigateTo} />;
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand-link"
            href={buildUrl("home")}
            onClick={navigateTo("home")}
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
            href={buildUrl("contact", "contact-form")}
            onClick={navigateTo("contact", "contact-form")}
          >
            Submit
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
                Minimal layout. Editorial mood. Real image presence.
              </p>
            </div>

            <div className="footer-links-row">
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

            <div className="footer-meta">
              <a className="footer-contact-item" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              <span className="footer-contact-item">{COMPANY_LOCATION}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
