import { useEffect, useState } from "react";
import "./App.css";
import PricingSection11 from "./components/PricingSection11";
import BlogPage from "./components/BlogPage";

const APP_BASE_PATH = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
const CONTACT_EMAIL = "Business@theglammodel.com";
const CONTACT_FORMSPREE_ENDPOINT = "https://formspree.io/f/xeevadbw";
const CUSTOMER_CARE_SUBJECT = "[WI Thinkers] New Contact Request";
const CUSTOMER_CARE_TAG = "WI-CARE-WEBSITE";
const DIRECT_GMAIL_TAG = "WI-CARE-DIRECT";
const COMPANY_TYPE = "Advertising / Marketing";
const COMPANY_LOCATION = "Gurgaon, India";
const COMPANY_TEAM_SIZE = "20+ professionals";

const pageDefinitions = [
  { id: "home", label: "Home", path: "/" },
  { id: "marketing", label: "Services", path: "/marketing" },
  {
    id: "performance-marketing",
    label: "Performance Marketing",
    path: "/performance-marketing",
  },
  {
    id: "influencer-marketing",
    label: "Influencer Marketing",
    path: "/influencer-marketing",
  },
  {
    id: "creator-management",
    label: "Creator Management",
    path: "/creator-management",
  },
  { id: "team", label: "Team", path: "/team" },
  { id: "blog", label: "Blog", path: "/blog" },
  { id: "contact", label: "Contact", path: "/contact" },
];

const navPages = ["home", "marketing", "team", "blog", "contact"];
const marketingFamily = new Set([
  "marketing",
  "performance-marketing",
  "influencer-marketing",
  "creator-management",
]);

const pagePathMap = Object.fromEntries(
  pageDefinitions.map((page) => [page.id, page.path])
);

const pageTitleMap = {
  home: "WI Thinkers",
  marketing: "Marketing",
  "performance-marketing": "Performance Marketing",
  "influencer-marketing": "Influencer Marketing",
  "creator-management": "Creator Management",
  team: "Team",
  blog: "Blog",
  contact: "Contact",
};

const serviceCards = [
  {
    page: "performance-marketing",
    eyebrow: "Visibility",
    title: "Performance Marketing",
    copy: "Digital amplification across Google, Facebook, and Instagram to strengthen brand visibility and reach.",
  },
  {
    page: "influencer-marketing",
    eyebrow: "Exposure",
    title: "Influencer Marketing",
    copy: "Creator collaborations and editorial-style partnerships designed to connect talent with stronger exposure.",
  },
  {
    page: "creator-management",
    eyebrow: "Positioning",
    title: "Creator Management",
    copy: "Support for emerging talent, established faces, and campaign-driven creators building a stronger presence.",
  },
];

const heroTopics = [
  "Magazine Services",
  "Performance Marketing",
  "Influencer Marketing",
];

const heroDetails = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
  },
  {
    label: "Location",
    value: COMPANY_LOCATION,
  },
  {
    label: "Company Type",
    value: COMPANY_TYPE,
  },
];

const trustStats = [
  {
    value: COMPANY_TEAM_SIZE,
    label: "Creative professionals",
  },
  {
    value: "03",
    label: "Core growth services",
  },
  {
    value: "24/7",
    label: "Brand visibility mindset",
  },
];

const aboutFeatureCards = [
  {
    eyebrow: "Your success, our mission",
    title: "Crafted visibility",
    copy: "Every feature, every cover, and every story is shaped with purpose, not published by accident.",
  },
  {
    eyebrow: "Creators of presence",
    title: "Editorial excellence",
    copy: "We curate narratives that capture individuality while aligning with a refined editorial standard.",
  },
  {
    eyebrow: "Digital amplification",
    title: "Reach that grows",
    copy: "Magazine presence is supported by smarter online visibility across Google, Facebook, and Instagram.",
  },
  {
    eyebrow: "Clarity over clutter",
    title: "Simple next steps",
    copy: "The experience stays focused so brands, creators, and professionals can move forward clearly.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    copy: "We begin by understanding the creator, brand, campaign objective, and the kind of presence that needs to be built.",
  },
  {
    step: "02",
    title: "Position",
    copy: "We shape the right editorial angle, the right service path, and the right marketing support around it.",
  },
  {
    step: "03",
    title: "Amplify",
    copy: "We publish, promote, and strengthen visibility so the outcome feels memorable instead of temporary.",
  },
];

const servicePageContent = {
  "performance-marketing": {
    eyebrow: "Performance Marketing",
    title: "Digital growth that helps the right people discover your presence.",
    intro:
      "We use clear digital marketing strategies across Google, Facebook, and Instagram to help brands and creators reach more people with less confusion.",
    cards: [
      {
        title: "Platform visibility",
        copy: "Campaigns shaped for search, social reach, and stronger discovery across the right channels.",
      },
      {
        title: "Smarter optimization",
        copy: "Constant refinement of message, targeting, and creative so visibility turns into real movement.",
      },
      {
        title: "Simple reporting",
        copy: "No confusing stuff, just a clearer view of what is working and how to keep growing.",
      },
    ],
    cta: "Discuss Digital Growth",
  },
  "influencer-marketing": {
    eyebrow: "Influencer Marketing",
    title: "Bridging talent with exposure through curated creator partnerships.",
    intro:
      "Our ecosystem is designed to connect creators, brands, and audiences through partnerships that feel aligned, visible, and memorable.",
    cards: [
      {
        title: "Curated selection",
        copy: "Creators are chosen with purpose, not volume, so the collaboration feels right from the start.",
      },
      {
        title: "Campaign coordination",
        copy: "Briefing, approvals, timelines, and posting flow handled with clarity and control.",
      },
      {
        title: "Digital amplification",
        copy: "Partnerships are supported by stronger online reach so creators are not just seen, but remembered.",
      },
    ],
    cta: "Start a Creator Partnership",
  },
  "creator-management": {
    eyebrow: "Creator Management",
    title: "More than a feature. It's positioning.",
    intro:
      "From emerging talent to established faces, we help creators shape a stronger presence through visibility, presentation, and long-term support.",
    cards: [
      {
        title: "Editorial positioning",
        copy: "Every feature, cover, and story is approached as a crafted expression of identity, aesthetic, and intent.",
      },
      {
        title: "Professional readiness",
        copy: "Support for creators who want to present themselves with more clarity to brands, readers, and campaigns.",
      },
      {
        title: "Sustainable presence",
        copy: "A stronger long-term structure for visibility so growth feels intentional, not accidental.",
      },
    ],
    cta: "Talk About Creator Positioning",
  },
};

const teamMembers = [
  {
    role: "Strategy",
    name: "Brand & Operations",
    copy: "Shapes direction, delivery, and the refined brand experience behind WI Thinkers.",
  },
  {
    role: "Marketing",
    name: "Performance Team",
    copy: "Builds digital marketing strategies that help businesses grow their online presence.",
  },
  {
    role: "Partnerships",
    name: "Influencer Team",
    copy: "Bridges creators, brands, and campaigns through well-managed collaboration flow.",
  },
  {
    role: "Support",
    name: "Creator Relations",
    copy: "Supports creators with positioning, visibility, and long-term growth guidance.",
  },
];

const initialContactValues = {
  name: "",
  email: "",
  companyType: COMPANY_TYPE,
  serviceInterest: "Magazine Services",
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
    const trimmedPath = normalizedPath.slice(APP_BASE_PATH.length) || "/";
    return trimmedPath.startsWith("/") ? trimmedPath : `/${trimmedPath}`;
  }

  return normalizedPath;
}

function getRouteState() {
  if (typeof window === "undefined") {
    return { page: "home", section: "" };
  }

  const params = new URLSearchParams(window.location.search);
  const legacyPage = params.get("page");
  const legacySection = params.get("section") || "";

  if (legacyPage === "contact") {
    return { page: "contact", section: "" };
  }

  if (legacyPage === "about") {
    return { page: "home", section: "" };
  }

  if (legacyPage === "home" && legacySection === "plans") {
    return { page: "marketing", section: "plans" };
  }

  const currentPath = stripBasePath(window.location.pathname);
  const matchedPage =
    pageDefinitions.find((item) => item.path === currentPath)?.id || "home";

  return {
    page: matchedPage,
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
    su: "[WI Thinkers] Direct Inquiry",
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

function getActiveNavPage(page) {
  if (marketingFamily.has(page)) {
    return "marketing";
  }

  return page;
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

function ServiceCard({ eyebrow, title, copy, page, onNavigate }) {
  return (
    <article className="service-card">
      <div className="service-card-header">
        <span className="service-card-dot" aria-hidden="true" />
        <span className="service-card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <p className="card-eyebrow">{eyebrow}</p>
      <h2 className="card-title">{title}</h2>
      <p className="card-copy">{copy}</p>
      <a className="text-link" href={buildUrl(page)} onClick={onNavigate(page)}>
        View page
      </a>
    </article>
  );
}

function HomePage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="page-card page-hero hero-grid">
        <div className="hero-copy">
          <div className="hero-topics">
            {heroTopics.map((topic) => (
              <span className="hero-topic" key={topic}>
                {topic}
              </span>
            ))}
          </div>

          <p className="eyebrow">WI Thinkers Magazine Services</p>
          <h1 className="page-title">
            We don’t just publish magazines. We build presence.
          </h1>
          <p className="page-copy">
            This platform was created for those who understand that visibility
            is not accidental, it is crafted. Every feature, every cover, every
            story is a deliberate composition of identity, aesthetic, and
            intent.
          </p>

          <div className="badge-row">
            <span className="info-badge">Company Type: {COMPANY_TYPE}</span>
            <span className="info-badge">{COMPANY_LOCATION}</span>
          </div>

          <div className="page-actions">
            <a
              className="button button-primary"
              href={buildUrl("marketing")}
              onClick={onNavigate("marketing")}
            >
              Get Started
            </a>
            <a
              className="button button-secondary"
              href={buildUrl("contact")}
              onClick={onNavigate("contact")}
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="hero-side-card">
          <p className="eyebrow">Quick Details</p>
          <div className="hero-detail-grid">
            {heroDetails.map((item) => (
              <article className="hero-detail-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>

          <div className="hero-quote-card">
            <p className="hero-quote">
              We don’t follow trends. We refine them, frame them, and publish
              them.
            </p>
          </div>
        </div>
      </section>

      <section className="stat-strip page-section" aria-label="WI Thinkers highlights">
        {trustStats.map((item) => (
          <article className="stat-strip-card" key={item.label}>
            <h2>{item.value}</h2>
            <p>{item.label}</p>
          </article>
        ))}
      </section>

      <section className="split-panel page-section">
        <article className="page-card page-panel">
          <p className="eyebrow">About WI Thinkers</p>
          <h2 className="section-title">Editorial presence with purpose</h2>
          <div className="copy-stack">
            <p>
              Our work goes beyond surface-level content. We curate narratives
              that capture individuality while aligning with a global standard
              of editorial excellence.
            </p>
            <p>
              Through curated submissions, editorial placements, and digital
              amplification, we position creators where they are not just seen,
              but remembered.
            </p>
            <p>
              For contributors, this is more than a feature. It is
              positioning. For readers, it is a window into what defines
              relevance today and what shapes it tomorrow.
            </p>
          </div>
        </article>

        <article className="page-card page-panel">
          <p className="eyebrow">Helping Brands Thrive Online</p>
          <h2 className="section-title">Magazine presence with digital momentum</h2>
          <div className="mini-stack">
            <div className="mini-point">
              Tailored marketing strategies built for stronger online visibility.
            </div>
            <div className="mini-point">
              Support for brands that are just starting out or already growing.
            </div>
            <div className="mini-point">
              Closer collaboration, simpler solutions, and a clearer path to
              audience growth.
            </div>
          </div>
        </article>
      </section>

      <section className="page-section">
        <div className="section-intro">
          <p className="eyebrow">About WI Thinkers</p>
          <h2 className="section-title">Crafting unique digital and editorial experiences</h2>
          <p className="section-copy">
            Rooted in fashion, beauty, and visual culture, WI Thinkers bridges
            talent with exposure through editorial placements and digital
            marketing support.
          </p>
        </div>

        <div className="feature-grid">
          {aboutFeatureCards.map((item) => (
            <article className="feature-card" key={item.title}>
              <p className="card-eyebrow">{item.eyebrow}</p>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-copy">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="service-ticker" aria-label="Core WI Thinkers services">
          <span>Display Visibility</span>
          <span>Social Media Marketing</span>
          <span>Creator Exposure</span>
          <span>Editorial Placement</span>
          <span>Influencer Marketing</span>
          <span>Brand Positioning</span>
        </div>
      </section>

      <section className="page-section">
        <div className="section-intro">
          <p className="eyebrow">Our Services</p>
          <h2 className="section-title">Our digital services to grow your brand</h2>
          <p className="section-copy">
            No confusing stuff, just simple solutions that help creators,
            brands, and campaign-driven projects grow their online presence.
          </p>
        </div>

        <div className="service-grid">
          {serviceCards.map((item) => (
            <ServiceCard key={item.page} {...item} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <section className="page-card page-panel page-section">
        <div className="section-intro">
          <p className="eyebrow">Why Us</p>
          <h2 className="section-title">Our proven process for building visibility</h2>
          <p className="section-copy">
            We combine editorial thinking, strategic positioning, and digital
            execution to create presence that feels intentional.
          </p>
        </div>

        <div className="process-grid">
          {processSteps.map((item) => (
            <article className="process-card" key={item.step}>
              <span className="process-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="page-actions">
          <a
            className="button button-primary"
            href={buildUrl("contact")}
            onClick={onNavigate("contact")}
          >
            Get in Touch
          </a>
          <a
            className="button button-secondary"
            href={buildUrl("marketing")}
            onClick={onNavigate("marketing")}
          >
            All Services
          </a>
        </div>
      </section>

      <section className="page-card page-panel page-section cta-panel">
        <p className="eyebrow">Let’s Collaborate</p>
        <h2 className="section-title">Let’s make something great work together.</h2>
        <p className="section-copy">
          Whether you are building a brand, growing a creator profile, or
          planning your next campaign, WI Thinkers is ready to help shape the
          next move.
        </p>
        <div className="page-actions">
          <a
            className="button button-primary"
            href={buildUrl("contact")}
            onClick={onNavigate("contact")}
          >
            Contact Us
          </a>
          <a
            className="button button-secondary"
            href={buildUrl("team")}
            onClick={onNavigate("team")}
          >
            Meet the Team
          </a>
        </div>
      </section>
    </div>
  );
}

function MarketingPage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="page-card page-panel">
        <p className="eyebrow">Services</p>
        <h1 className="page-title">Our digital and magazine services to grow your brand.</h1>
        <p className="page-copy">
          Welcome to WI Thinkers. We help creators, professionals, and brands
          build stronger visibility through editorial placements, digital
          amplification, and curated campaign support.
        </p>
      </section>

      <section className="split-panel page-section">
        <article className="page-card page-panel">
          <p className="eyebrow">About WI Thinkers</p>
          <h2 className="section-title">A digital marketing company with editorial clarity</h2>
          <div className="copy-stack">
            <p>
              Wi Thinkers Digital Marketing Co. is a leading digital marketing
              agency based in {COMPANY_LOCATION}.
            </p>
            <p>
              With a dynamic team of over {COMPANY_TEAM_SIZE}, we craft
              effective digital marketing strategies that help businesses grow
              their online presence and achieve their marketing goals.
            </p>
          </div>
        </article>

        <article className="page-card page-panel">
          <p className="eyebrow">How We Help</p>
          <h2 className="section-title">Simple solutions that work</h2>
          <div className="mini-stack">
            <div className="mini-point">Google, Facebook, and Instagram visibility</div>
            <div className="mini-point">Editorial placements and digital amplification</div>
            <div className="mini-point">Support for brands that are starting out or scaling up</div>
          </div>
        </article>
      </section>

      <section className="page-section">
        <div className="section-intro">
          <p className="eyebrow">All Services</p>
          <h2 className="section-title">Choose the service path that fits best</h2>
          <p className="section-copy">
            The detailed subpages stay grouped here, just like a proper
            services section, while each one keeps its own page.
          </p>
        </div>

        <div className="service-grid">
          {serviceCards.map((item) => (
            <ServiceCard key={item.page} {...item} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <section className="page-section" id="plans" aria-labelledby="plans-title">
        <div className="section-intro">
          <p className="eyebrow">Services</p>
          <h2 className="section-title" id="plans-title">
            Magazine service plans
          </h2>
          <p className="section-copy">
            The existing service plans stay here as part of the WI Thinkers
            marketing and magazine-services experience.
          </p>
        </div>

        <div className="pricing-wrap">
          <PricingSection11 />
        </div>
      </section>
    </div>
  );
}

function ServiceDetailPage({ page, onNavigate }) {
  const pageData = servicePageContent[page];

  if (!pageData) {
    return null;
  }

  return (
    <div className="page-stack">
      <section className="page-card page-panel">
        <p className="eyebrow">{pageData.eyebrow}</p>
        <h1 className="page-title">{pageData.title}</h1>
        <p className="page-copy">{pageData.intro}</p>
        <div className="page-actions">
          <a
            className="button button-secondary"
            href={buildUrl("marketing")}
            onClick={onNavigate("marketing")}
          >
            Back to Marketing
          </a>
        </div>
      </section>

      <section className="service-grid page-section">
        {pageData.cards.map((item) => (
          <article className="service-card" key={item.title}>
            <p className="card-eyebrow">Focus</p>
            <h2 className="card-title">{item.title}</h2>
            <p className="card-copy">{item.copy}</p>
          </article>
        ))}
      </section>

      <section className="page-card page-panel page-section">
        <p className="eyebrow">Next Step</p>
        <h2 className="section-title">Position the next move with clarity</h2>
        <p className="section-copy">
          Whether the goal is stronger visibility, creator exposure, or better
          digital reach, the next step starts with a clear conversation.
        </p>
        <div className="page-actions">
          <a
            className="button button-primary"
            href={buildUrl("contact")}
            onClick={onNavigate("contact")}
          >
            {pageData.cta}
          </a>
        </div>
      </section>
    </div>
  );
}

function TeamPage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="page-card page-panel">
        <p className="eyebrow">Team</p>
        <h1 className="page-title">The people shaping WI Thinkers.</h1>
        <p className="page-copy">
          WI Thinkers is powered by a dynamic team of over {COMPANY_TEAM_SIZE}
          based in {COMPANY_LOCATION}, bringing together editorial awareness and
          digital marketing execution.
        </p>
      </section>

      <section className="team-grid page-section">
        {teamMembers.map((member) => (
          <article className="team-card" key={member.name}>
            <p className="team-role">{member.role}</p>
            <h2>{member.name}</h2>
            <p>{member.copy}</p>
          </article>
        ))}
      </section>

      <section className="page-card page-panel page-section">
        <p className="eyebrow">Company Snapshot</p>
        <h2 className="section-title">{COMPANY_TYPE}</h2>
        <p className="section-copy">
          Fashion, beauty, and visual culture remain at the core of our
          magazine-services identity, while digital marketing helps that
          presence grow further online.
        </p>
        <div className="page-actions">
          <a
            className="button button-primary"
            href={buildUrl("contact")}
            onClick={onNavigate("contact")}
          >
            Contact the Team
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
    payload.append("message_type", "WI Thinkers Inquiry");
    payload.append("destination_email", CONTACT_EMAIL);
    payload.append("source_page", "WI Thinkers Contact Page");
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
        success: `Your message was sent with the fixed customer care tag ${CUSTOMER_CARE_TAG}.`,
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
        <h1 className="page-title">Let’s build stronger visibility together.</h1>
        <p className="page-copy">
          If you are ready to take your business, brand, or creator presence to
          the next level, send us a message and let’s make it happen.
        </p>
      </section>

      <section className="contact-layout page-section">
        <div className="contact-panel contact-panel-accent">
          <h2>Contact details</h2>
          <div className="detail-stack">
            <div className="detail-row">
              <span>Company Type</span>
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
                  placeholder="Company type"
                  required
                />
              </label>

              <label className="form-field">
                <span className="form-label">Service Interest</span>
                <select
                  name="serviceInterest"
                  value={formValues.serviceInterest}
                  onChange={handleFieldChange}
                  required
                >
                  <option value="Magazine Services">Magazine Services</option>
                  <option value="Performance Marketing">
                    Performance Marketing
                  </option>
                  <option value="Influencer Marketing">
                    Influencer Marketing
                  </option>
                  <option value="Creator Management">Creator Management</option>
                  <option value="General Inquiry">General Inquiry</option>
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
                href={buildUrl("marketing", "plans")}
                onClick={onNavigate("marketing", "plans")}
              >
                View Plans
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
    document.title = `${pageTitleMap[page] || "WI Thinkers"} | WI Thinkers`;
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

  if (page === "marketing") {
    pageContent = <MarketingPage onNavigate={navigateTo} />;
  }

  if (marketingFamily.has(page) && page !== "marketing") {
    pageContent = <ServiceDetailPage page={page} onNavigate={navigateTo} />;
  }

  if (page === "team") {
    pageContent = <TeamPage onNavigate={navigateTo} />;
  }

  if (page === "blog") {
    pageContent = <BlogPage />;
  }

  if (page === "contact") {
    pageContent = <ContactPage onNavigate={navigateTo} />;
  }

  const activeNavPage = getActiveNavPage(page);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand-link"
            href={buildUrl("home")}
            onClick={navigateTo("home")}
          >
            <span className="brand-kicker">WI Thinkers</span>
            <span className="brand-title">Magazine Services & Digital Marketing</span>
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
                  currentPage={activeNavPage}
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
            Get In Touch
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
              <p className="eyebrow">WI Thinkers</p>
              <p className="footer-title">Magazine services, digital growth, and creator visibility.</p>
              <p className="footer-text">
                We refine trends, frame them, and publish them while helping
                brands and creators grow their presence online.
              </p>
            </div>

            <div className="footer-columns">
              <div className="footer-column">
                <p className="eyebrow">Quick Link</p>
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
                <p className="eyebrow">Services</p>
                <div className="footer-links">
                  {serviceCards.map((item) => (
                    <FooterItem
                      key={item.page}
                      label={item.title}
                      page={item.page}
                      onNavigate={navigateTo}
                    />
                  ))}
                </div>
              </div>

              <div className="footer-column">
                <p className="eyebrow">Connect With Us</p>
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
