const articles = [
  {
    id: "brillare-rosemary-oil-shots",
    category: "Scalp Wellness",
    title:
      "Brillare Rosemary Oil Shots are quietly becoming the go-to for anyone serious about slowing hair fall",
    dek:
      "Eight pre-measured oil shots built around rosemary extract. No heavy residue, no guesswork — just a clean, focused treatment for people who want results without overhauling their routine.",
    author: "Glam Model Editorial",
    readTime: "4 min read",
    updated: "Updated May 15, 2026",
    image: "/blog/brillare-rosemary-oil-shots-portrait.jpg",
    topPick: false,
    sections: [
      {
        heading: "Breaking down what you actually get",
        paragraphs: [
          <>
            Brillare&apos;s 20% Rosemary Oil Shots come as a compact pack of 8
            shots totalling 48 ml — a format that&apos;s unusually practical
            for a hair oil. Each shot is a pre-portioned dose, which takes the
            guesswork out of application and stops the common problem of
            overloading the scalp with product.
          </>,
          <>
            At its core, it&apos;s a rosemary-first formulation that stays
            lightweight on the scalp. For those who&apos;ve given up on
            traditional hair oils because of the greasy aftermath, this one
            sits in a different category entirely. You can find the full
            product listing on the{" "}
            <a
              className="blog-inline-link"
              href="https://amzn.to/43dBGAG"
              target="_blank"
              rel="noreferrer"
            >
              Brillare Rosemary Oil Shots Amazon page
            </a>
            .
          </>,
        ],
      },
      {
        heading: "Where the real value sits",
        paragraphs: [
          <>
            The product does several things that matter in a hair fall routine
            — improving scalp blood flow, strengthening follicles at the root,
            locking in moisture, and reducing the kind of daily breakage that
            adds up over weeks.
          </>,
          <>
            Being alcohol-free is a meaningful detail too. The shot format also
            reinforces consistency — instead of a large bottle that gets used
            twice and forgotten, this feels more like a treatment course.
          </>,
        ],
      },
    ],
    notes: [
      "Pre-measured shots remove the mess and inconsistency of traditional oiling",
      "Alcohol-free and non-greasy",
      "Targets blood circulation, follicle strength, and breakage reduction",
    ],
    shopLinks: [
      {
        label: "Amazon Source Link",
        href: "https://amzn.to/43dBGAG",
      },
    ],
  },
  {
    id: "brillare-rosemary-redensyl-scalp-serum",
    category: "Scalp Serum",
    title:
      "Brillare Rosemary & Redensyl Scalp Serum is worth paying attention to if thinning is what you&apos;re actually dealing with",
    dek:
      "A 30 ml serum that pairs rosemary with redensyl and keeps the texture light enough that people actually use it.",
    author: "Glam Model Editorial",
    readTime: "4 min read",
    updated: "Updated May 15, 2026",
    image: "/blog/brillare-rosemary-redensyl-scalp-serum-portrait.jpg",
    topPick: true,
    sections: [
      {
        heading: "What redensyl actually brings to the formula",
        paragraphs: [
          <>
            Redensyl has been getting quiet attention in professional hair care
            circles as an alternative to minoxidil. Pairing it with rosemary,
            which supports circulation and reduces inflammation at the scalp
            level, makes this more than a standard leave-in treatment.
          </>,
          <>
            Brillare&apos;s 30 ml Rosemary &amp; Redensyl Scalp Serum puts both
            to work in a 97% natural formula that covers adult users of all
            hair types. You can view the current listing on the{" "}
            <a
              className="blog-inline-link"
              href="https://amzn.to/439Um4j"
              target="_blank"
              rel="noreferrer"
            >
              Brillare Rosemary &amp; Redensyl Scalp Serum Amazon page
            </a>
            .
          </>,
        ],
      },
      {
        heading: "Why the texture makes a difference in real use",
        paragraphs: [
          <>
            One of the most consistent complaints about scalp serums is that
            they feel sticky, heavy, or too present throughout the day. This
            one avoids all three.
          </>,
          <>
            Buyers describe it as quick to absorb, non-greasy, and soothing,
            which matters when something is meant to stay close to the scalp.
          </>,
        ],
      },
    ],
    notes: [
      "Redensyl targets follicle stem cells",
      "97% natural and fast-absorbing",
      "Strong feedback around lightweight texture",
    ],
    shopLinks: [
      {
        label: "Amazon Source Link",
        href: "https://amzn.to/439Um4j",
      },
    ],
  },
  {
    id: "brillare-rosemary-shampoo",
    category: "Daily Wash",
    title:
      "Brillare Rosemary Shampoo earns its place in a hair fall routine by doing the everyday work most treatment shampoos skip",
    dek:
      "200 ml of a vegan, sulphate-free wash that uses rosemary oil, 2% caffeine, and aloe vera to clean without stripping.",
    author: "Glam Model Editorial",
    readTime: "4 min read",
    updated: "Updated May 15, 2026",
    image: "/blog/brillare-rosemary-shampoo-portrait.jpg",
    topPick: false,
    sections: [
      {
        heading: "The case for starting with your shampoo",
        paragraphs: [
          <>
            Most hair fall conversations jump straight to serums or oils, but
            the shampoo is what touches the scalp most often.
          </>,
          <>
            Brillare Rosemary Shampoo approaches this from a different angle.
            The full product page is available on the{" "}
            <a
              className="blog-inline-link"
              href="https://amzn.to/4ds7FSx"
              target="_blank"
              rel="noreferrer"
            >
              Brillare Rosemary Shampoo Amazon listing
            </a>
            .
          </>,
        ],
      },
      {
        heading: "How the formula works in practice",
        paragraphs: [
          <>
            Rosemary oil provides circulation support; 2% caffeine adds a more
            treatment-level feel; and aloe vera keeps the wash gentler for
            frequent use.
          </>,
          <>
            It&apos;s sulphate-free and paraben-free, which matters especially
            for reactive or sensitised scalps.
          </>,
        ],
      },
    ],
    notes: [
      "2% caffeine is stronger than most shampoos include",
      "Sulphate-free and paraben-free",
      "Works as an everyday support product, not just a one-off treatment",
    ],
    shopLinks: [
      {
        label: "Amazon Source Link",
        href: "https://amzn.to/4ds7FSx",
      },
    ],
  },
];

function ArticleSection({ article }) {
  const primaryLink = article.shopLinks[0]?.href;

  return (
    <article className="blog-article page-card page-panel">
      <div className="blog-article-media">
        {primaryLink ? (
          <a
            className="blog-article-media-link"
            href={primaryLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${article.title} on Amazon`}
          >
            <img
              src={article.image}
              alt={article.title}
              className="blog-article-image"
            />
            {article.topPick && <span className="blog-badge">Top Pick</span>}
          </a>
        ) : (
          <>
            <img
              src={article.image}
              alt={article.title}
              className="blog-article-image"
            />
            {article.topPick && <span className="blog-badge">Top Pick</span>}
          </>
        )}
      </div>

      <div className="blog-article-content">
        <div className="blog-meta-row">
          <p className="eyebrow">{article.category}</p>
          <span className="blog-meta-sep">•</span>
          <span className="blog-meta-text">{article.readTime}</span>
          <span className="blog-meta-sep">•</span>
          <span className="blog-meta-text">{article.updated}</span>
        </div>

        <h2 className="section-title">{article.title}</h2>
        <p className="blog-dek">{article.dek}</p>
        <p className="blog-byline">By {article.author}</p>

        <div className="blog-article-copy">
          {article.sections.map((section) => (
            <section key={section.heading} className="blog-copy-section">
              <h3>{section.heading}</h3>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="blog-quick-take">
          <h3>Quick take</h3>
          <ul>
            {article.notes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="blog-source-box">
          <h3>Where to shop</h3>
          <div className="blog-source-links">
            {article.shopLinks.map((link) => (
              <a
                key={link.label}
                className="blog-source-chip"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BlogPage() {
  return (
    <div className="page-stack">
      <section className="page-card page-panel blog-hero">
        <p className="eyebrow">Blog</p>
        <h1 className="page-title">Hair Care That Actually Works</h1>
        <p className="page-copy">Honest picks for real routines</p>
        <div className="blog-hero-note">
          Ingredient-led reviews, routine context, and affiliate links
          disclosed clearly so you always know what you&apos;re clicking.
        </div>
      </section>

      <section className="page-card page-panel blog-intro-card">
        <p className="blog-intro-text">
          Every product here gets the same treatment: we look at what&apos;s in
          it, who it&apos;s actually for, and whether the customer feedback
          matches what the label promises.
        </p>
      </section>

      <section className="blog-editorial-list page-section">
        {articles.map((article) => (
          <ArticleSection key={article.id} article={article} />
        ))}
      </section>

      <section className="page-card page-panel blog-disclaimer-card">
        <p className="blog-disclaimer">
          This page includes affiliate links. We may receive a small commission
          on purchases made through these links, at no additional cost to you.
        </p>
      </section>
    </div>
  );
}
