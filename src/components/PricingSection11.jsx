import React, { useEffect, useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeevadbw";
const verifiedBadgeIcon = "/icons/verified-badge-gold.png";
const billboardNote = "After 2 paid months";

const THEME = {
  font: "'Fustat', sans-serif",
  dark: "#000000",
  secondary: "#1b1b1b",
  surface: "rgba(20, 20, 20, 0.96)",
  surfaceSoft: "rgba(27, 27, 27, 0.96)",
  surfaceMuted: "rgba(255, 255, 255, 0.04)",
  surfaceMutedStrong: "rgba(255, 255, 255, 0.06)",
  text: "#ffffff",
  muted: "#c7c7bf",
  accent: "#bff747",
  accentText: "#091005",
  border: "rgba(255, 255, 255, 0.1)",
  borderStrong: "rgba(191, 247, 71, 0.3)",
  shadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
};

const initialFormValues = {
  fullName: "",
  email: "",
  instagram: "",
  phone: "",
  city: "",
  role: "Model",
  details: "",
};

const comparisonFeatures = [
  { id: "collaboration", label: "Collaboration" },
  { id: "promotion", label: "Promotion" },
  { id: "editorial", label: "Editorial" },
  { id: "placement", label: "Placement" },
  { id: "cover", label: "Cover" },
  { id: "billboard", label: "NYC Billboard" },
  { id: "extras", label: "Discounts" },
];

const plans = [
  {
    id: "growth",
    title: "Growth",
    price: 49,
    desc: "Build your presence",
    paypalPlanId: "P-6YE201636M3399105NHUJI4Y",
    paypalUrl:
      "https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-0P866796P0337163HNH3EXFA",
    features: {
      collaboration: "Basic",
      promotion: "1-2 posts",
      editorial: "Included",
      placement: "Priority",
      cover: null,
      billboard: null,
      extras: null,
    },
  },
  {
    id: "elite",
    title: "Elite",
    price: 99,
    desc: "Grow your brand",
    popular: true,
    paypalPlanId: "P-2GS95942VA380420FNHNTIFY",
    paypalUrl:
      "https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-3H869064TF125744RNH3ERJA",
    features: {
      collaboration: "Priority",
      promotion: "Strong push",
      editorial: "Included",
      placement: "Priority",
      cover: "Opportunity",
      billboard: null,
      extras: "25% off",
    },
  },
  {
    id: "pro",
    title: "Pro",
    price: 149,
    desc: "Scale & go premium",
    paypalPlanId: "P-9HJ82138NM274991HNHUJMKQ",
    paypalUrl:
      "https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-1YP444449L590170PNH3EPPY",
    features: {
      collaboration: "Paid access",
      promotion: "Max push",
      editorial: "Included",
      placement: "Top priority",
      cover: "Included",
      billboard: "Starts month 3",
      extras: "35% off",
    },
  },
];

function getFormspreeErrorMessage(result) {
  if (!result || !Array.isArray(result.errors) || result.errors.length === 0) {
    return "We could not save your details right now. Please try again.";
  }

  return result.errors.map((item) => item.message).join(" ");
}

export default function PremiumPricing() {
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState("form");
  const [formValues, setFormValues] = useState(initialFormValues);
  const [submitState, setSubmitState] = useState({
    submitting: false,
    error: "",
    success: "",
  });

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId) || null;

  const closeCheckout = () => {
    setSelectedPlanId(null);
    setCheckoutStep("form");
    setFormValues(initialFormValues);
    setSubmitState({
      submitting: false,
      error: "",
      success: "",
    });
  };

  useEffect(() => {
    if (!selectedPlan) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeCheckout();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedPlan]);

  const openCheckout = (planId) => {
    setSelectedPlanId(planId);
    setCheckoutStep("form");
    setFormValues(initialFormValues);
    setSubmitState({
      submitting: false,
      error: "",
      success: "",
    });
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (!selectedPlan) {
      return;
    }

    if (!selectedPlan.paypalUrl) {
      setSubmitState({
        submitting: false,
        error: `PayPal link missing for the ${selectedPlan.title} plan.`,
        success: "",
      });
      return;
    }

    setSubmitState({
      submitting: true,
      error: "",
      success: "",
    });

    const payload = new FormData();
    payload.append(
      "_subject",
      `New ${selectedPlan.title} plan lead - $${selectedPlan.price}/month`
    );
    payload.append("plan_name", selectedPlan.title);
    payload.append("plan_price", `$${selectedPlan.price}/month`);
    payload.append("paypal_plan_id", selectedPlan.paypalPlanId);
    payload.append("paypal_checkout_url", selectedPlan.paypalUrl);
    payload.append("full_name", formValues.fullName.trim());
    payload.append("email", formValues.email.trim());
    payload.append("instagram", formValues.instagram.trim());
    payload.append("phone_number", formValues.phone.trim());
    payload.append("city", formValues.city.trim());
    payload.append("role", formValues.role);
    payload.append("other_details", formValues.details.trim() || "None provided");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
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
          error: getFormspreeErrorMessage(result),
          success: "",
        });
        return;
      }

      setSubmitState({
        submitting: false,
        error: "",
        success: `Details saved for the ${selectedPlan.title} plan. Continue when you're ready.`,
      });
      setCheckoutStep("payment");
    } catch {
      setSubmitState({
        submitting: false,
        error: "Network error. Please try again.",
        success: "",
      });
    }
  };

  return (
    <>
      <style>{`
        .pricing-section-shell,
        .pricing-section-shell *,
        .checkout-overlay,
        .checkout-overlay * {
          box-sizing: border-box;
          font-family: ${THEME.font};
        }

        .pricing-surface {
          position: relative;
          max-width: 100%;
          margin: 0 auto;
          padding: 32px;
          border-radius: 30px;
          overflow: hidden;
          background: linear-gradient(180deg, ${THEME.surfaceSoft}, ${THEME.dark});
          border: 1px solid ${THEME.border};
          box-shadow: ${THEME.shadow};
          color: ${THEME.text};
        }

        .pricing-surface::before {
          content: "";
          position: absolute;
          top: -120px;
          right: -120px;
          width: 320px;
          height: 320px;
          background: radial-gradient(circle, rgba(191, 247, 71, 0.18), transparent 70%);
          pointer-events: none;
        }

        .pricing-head {
          position: relative;
          z-index: 1;
          text-align: center;
          margin-bottom: 40px;
        }

        .pricing-kicker {
          margin: 0;
          color: ${THEME.accent};
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .pricing-title {
          margin: 12px 0 0;
          font-size: clamp(2rem, 4vw, 3rem);
          line-height: 1.02;
          letter-spacing: -0.03em;
          color: ${THEME.text};
        }

        .pricing-copy {
          margin: 12px auto 0;
          max-width: 620px;
          color: ${THEME.muted};
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .pricing-note {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-top: 16px;
          min-height: 34px;
          padding: 0 14px;
          border-radius: 999px;
          background: ${THEME.surfaceMuted};
          border: 1px solid ${THEME.border};
          color: ${THEME.text};
          font-size: 0.8rem;
          font-weight: 700;
        }

        .plans-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          align-items: stretch;
        }

        .plan-card {
          position: relative;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          padding: 24px;
          border-radius: 28px;
          background: linear-gradient(180deg, ${THEME.surfaceMutedStrong}, rgba(0, 0, 0, 0.16));
          border: 1px solid ${THEME.border};
          box-shadow: 0 20px 36px rgba(0, 0, 0, 0.26);
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }

        .plan-card:hover {
          transform: translateY(-5px);
          border-color: ${THEME.borderStrong};
          box-shadow: 0 24px 42px rgba(0, 0, 0, 0.34);
        }

        .plan-card-popular {
          border-color: ${THEME.borderStrong};
          transform: translateY(-6px);
        }

        .plan-card-popular:hover {
          transform: translateY(-9px);
        }

        .plan-popular {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          min-height: 30px;
          padding: 6px 14px;
          border-radius: 999px;
          background: ${THEME.accent};
          color: ${THEME.accentText};
          font-size: 12px;
          font-weight: 800;
          box-shadow: 0 12px 24px rgba(191, 247, 71, 0.18);
        }

        .plan-name {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 700;
          color: ${THEME.text};
        }

        .plan-desc {
          margin: 8px 0 18px;
          color: ${THEME.muted};
          font-size: 0.94rem;
        }

        .plan-price {
          margin: 0 0 18px;
          font-size: 2.35rem;
          font-weight: 700;
          color: ${THEME.text};
        }

        .plan-price span {
          font-size: 0.82rem;
          color: ${THEME.muted};
          margin-left: 4px;
        }

        .plan-features {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 10px;
        }

        .plan-feature {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 13px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .plan-feature-locked {
          opacity: 0.7;
        }

        .plan-feature-spotlight {
          flex-direction: column;
          align-items: stretch;
          background: rgba(191, 247, 71, 0.09);
          border-color: ${THEME.borderStrong};
        }

        .plan-feature-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          min-width: 0;
        }

        .plan-feature-label {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .plan-feature-icon {
          width: 18px;
          height: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .plan-feature-icon img {
          width: 18px;
          height: 18px;
          display: block;
        }

        .plan-feature-lock {
          color: rgba(255, 255, 255, 0.42);
          font-size: 14px;
          font-weight: 700;
        }

        .plan-feature-text {
          font-size: 13px;
          font-weight: 600;
          color: ${THEME.text};
          line-height: 1.35;
        }

        .plan-feature-value {
          font-size: 12px;
          font-weight: 700;
          color: ${THEME.muted};
          text-align: right;
        }

        .plan-billboard-note {
          margin-left: 28px;
          width: fit-content;
          padding: 5px 10px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: ${THEME.text};
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .plan-button {
          margin-top: 22px;
          width: 100%;
          min-height: 48px;
          border-radius: 16px;
          border: 1px solid ${THEME.borderStrong};
          background: transparent;
          color: ${THEME.text};
          font-size: 0.94rem;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }

        .plan-button:hover {
          transform: translateY(-1px);
          border-color: ${THEME.accent};
        }

        .plan-button-popular {
          background: ${THEME.accent};
          color: ${THEME.accentText};
          border-color: ${THEME.accent};
        }

        .checkout-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(0, 0, 0, 0.78);
          backdrop-filter: blur(12px);
        }

        .checkout-modal {
          position: relative;
          width: min(100%, 760px);
          max-height: min(92vh, 920px);
          overflow-y: auto;
          border-radius: 28px;
          border: 1px solid ${THEME.border};
          background: linear-gradient(180deg, ${THEME.surfaceSoft}, ${THEME.dark});
          padding: 28px;
          box-shadow: ${THEME.shadow};
          color: ${THEME.text};
        }

        .checkout-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 42px;
          height: 42px;
          border: 1px solid ${THEME.border};
          border-radius: 999px;
          background: ${THEME.surfaceMuted};
          color: ${THEME.text};
          font-size: 1.2rem;
          cursor: pointer;
        }

        .checkout-kicker {
          margin: 0 0 8px;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: ${THEME.accent};
        }

        .checkout-title {
          margin: 0;
          font-size: clamp(1.6rem, 2vw, 2.15rem);
          font-weight: 700;
          color: ${THEME.text};
        }

        .checkout-subtitle {
          margin: 12px 0 0;
          max-width: 560px;
          color: ${THEME.muted};
          font-size: 0.94rem;
          line-height: 1.6;
        }

        .checkout-plan-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 16px;
        }

        .checkout-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 32px;
          padding: 0 14px;
          border-radius: 999px;
          background: ${THEME.accent};
          color: ${THEME.accentText};
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .checkout-chip-muted {
          background: ${THEME.surfaceMuted};
          border: 1px solid ${THEME.border};
          color: ${THEME.text};
        }

        .checkout-form {
          margin-top: 24px;
        }

        .checkout-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .checkout-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .checkout-field-full {
          grid-column: 1 / -1;
        }

        .checkout-label {
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${THEME.accent};
        }

        .checkout-field input,
        .checkout-field select,
        .checkout-field textarea {
          width: 100%;
          border: 1px solid ${THEME.border};
          border-radius: 16px;
          padding: 13px 14px;
          background: ${THEME.surfaceMuted};
          color: ${THEME.text};
          font-size: 0.94rem;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }

        .checkout-field input:focus,
        .checkout-field select:focus,
        .checkout-field textarea:focus {
          border-color: ${THEME.borderStrong};
          background: ${THEME.surfaceMutedStrong};
          box-shadow: 0 0 0 4px rgba(191, 247, 71, 0.1);
        }

        .checkout-field textarea {
          min-height: 120px;
          resize: vertical;
        }

        .checkout-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 20px;
        }

        .checkout-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          min-height: 48px;
          padding: 0 18px;
          min-width: 168px;
          font-size: 0.94rem;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease, opacity 0.2s ease, background 0.2s ease, border-color 0.2s ease;
          text-decoration: none;
          white-space: nowrap;
        }

        .checkout-button-primary {
          background: ${THEME.accent};
          color: ${THEME.accentText};
          border: 1px solid ${THEME.accent};
        }

        .checkout-button-secondary {
          background: transparent;
          color: ${THEME.text};
          border: 1px solid ${THEME.border};
        }

        .checkout-button:disabled {
          cursor: wait;
          opacity: 0.7;
        }

        .checkout-status {
          margin-top: 18px;
          border-radius: 18px;
          padding: 14px 16px;
          font-size: 0.92rem;
          line-height: 1.5;
        }

        .checkout-status-error {
          background: rgba(96, 16, 16, 0.4);
          color: #fecaca;
          border: 1px solid rgba(248, 113, 113, 0.24);
        }

        .checkout-status-success {
          background: rgba(191, 247, 71, 0.1);
          color: #efffc8;
          border: 1px solid rgba(191, 247, 71, 0.22);
        }

        .checkout-redirect-wrap {
          margin-top: 24px;
          display: grid;
          gap: 16px;
        }

        .checkout-redirect-panel {
          border-radius: 22px;
          padding: 18px;
          background: ${THEME.surfaceMuted};
          border: 1px solid ${THEME.border};
        }

        .checkout-redirect-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 700;
          color: ${THEME.text};
        }

        .checkout-redirect-copy {
          margin: 8px 0 0;
          color: ${THEME.muted};
          font-size: 0.92rem;
          line-height: 1.55;
        }

        @media (max-width: 720px) {
          .pricing-surface {
            padding: 24px 18px;
          }

          .checkout-overlay {
            padding: 16px;
          }

          .checkout-modal {
            padding: 22px 18px 18px;
          }

          .checkout-form-grid,
          .plans-grid {
            grid-template-columns: 1fr;
          }

          .checkout-actions {
            flex-direction: column-reverse;
          }

          .checkout-button {
            width: 100%;
          }
        }

        @media (min-width: 721px) and (max-width: 960px) {
          .plans-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="pricing-section-shell">
        <div className="pricing-surface">
          <div className="pricing-head">
            <p className="pricing-kicker">Service Plans</p>
            <h1 className="pricing-title">Plans for steady brand growth</h1>
            <p className="pricing-copy">
              Compare the options, choose the level that fits best, and continue
              with a simple intake flow.
            </p>
            <div className="pricing-note">Free trial first month</div>
          </div>

          <div className="plans-grid">
            {plans.map((plan) => (
              <article
                key={plan.id}
                className={`plan-card ${plan.popular ? "plan-card-popular" : ""}`.trim()}
              >
                {plan.popular && <div className="plan-popular">Most popular</div>}

                <h3 className="plan-name">{plan.title}</h3>
                <p className="plan-desc">{plan.desc}</p>
                <h2 className="plan-price">
                  ${plan.price}
                  <span>/month</span>
                </h2>

                <ul className="plan-features">
                  {comparisonFeatures.map((feature) => {
                    const featureValue = plan.features[feature.id];
                    const isIncluded = Boolean(featureValue);
                    const isSpotlight = feature.id === "billboard" && isIncluded;

                    return (
                      <li
                        key={feature.id}
                        className={`plan-feature ${
                          !isIncluded ? "plan-feature-locked" : ""
                        } ${isSpotlight ? "plan-feature-spotlight" : ""}`.trim()}
                      >
                        <div className="plan-feature-row">
                          <div className="plan-feature-label">
                            {isIncluded ? (
                              <span className="plan-feature-icon" aria-hidden="true">
                                <img src={verifiedBadgeIcon} alt="" />
                              </span>
                            ) : (
                              <span className="plan-feature-icon plan-feature-lock" aria-hidden="true">
                                -
                              </span>
                            )}

                            <span className="plan-feature-text">{feature.label}</span>
                          </div>

                          <span className="plan-feature-value">
                            {featureValue || "Locked"}
                          </span>
                        </div>

                        {isSpotlight && (
                          <div className="plan-billboard-note">{billboardNote}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  className={`plan-button ${plan.popular ? "plan-button-popular" : ""}`.trim()}
                  onClick={() => openCheckout(plan.id)}
                >
                  Select Plan
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPlan && (
        <div className="checkout-overlay" onClick={closeCheckout} role="presentation">
          <div
            className="checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="checkout-close"
              type="button"
              aria-label="Close checkout"
              onClick={closeCheckout}
            >
              ×
            </button>

            <p className="checkout-kicker">Secure checkout</p>
            <h2 className="checkout-title" id="checkout-title">
              {selectedPlan.title} plan
            </h2>
            <div className="checkout-plan-row">
              <span className="checkout-chip">${selectedPlan.price}/month</span>
              <span className="checkout-chip checkout-chip-muted">
                {checkoutStep === "form" ? "Step 1 of 2" : "Step 2 of 2"}
              </span>
            </div>
            <p className="checkout-subtitle">
              {checkoutStep === "form"
                ? "Before payment, share your details so the team knows who is joining this plan."
                : "Your details are saved. Review them or open the matching PayPal subscription page when you're ready."}
            </p>

            {checkoutStep === "form" ? (
              <form className="checkout-form" onSubmit={handleFormSubmit}>
                <div className="checkout-form-grid">
                  <label className="checkout-field">
                    <span className="checkout-label">Full name</span>
                    <input
                      type="text"
                      name="fullName"
                      value={formValues.fullName}
                      onChange={handleFieldChange}
                      placeholder="Your full name"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span className="checkout-label">Email</span>
                    <input
                      type="email"
                      name="email"
                      value={formValues.email}
                      onChange={handleFieldChange}
                      placeholder="you@example.com"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span className="checkout-label">Instagram</span>
                    <input
                      type="text"
                      name="instagram"
                      value={formValues.instagram}
                      onChange={handleFieldChange}
                      placeholder="@yourhandle"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span className="checkout-label">Phone number</span>
                    <input
                      type="tel"
                      name="phone"
                      value={formValues.phone}
                      onChange={handleFieldChange}
                      placeholder="+44..."
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span className="checkout-label">City</span>
                    <input
                      type="text"
                      name="city"
                      value={formValues.city}
                      onChange={handleFieldChange}
                      placeholder="Your city"
                      required
                    />
                  </label>

                  <label className="checkout-field">
                    <span className="checkout-label">You are a</span>
                    <select
                      name="role"
                      value={formValues.role}
                      onChange={handleFieldChange}
                      required
                    >
                      <option value="Model">Model</option>
                      <option value="Photographer">Photographer</option>
                      <option value="Makeup Artist">Makeup Artist</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label className="checkout-field checkout-field-full">
                    <span className="checkout-label">Other details</span>
                    <textarea
                      name="details"
                      value={formValues.details}
                      onChange={handleFieldChange}
                      placeholder="Share a few details about your profile, goals, or anything the team should know."
                    />
                  </label>
                </div>

                {submitState.error && (
                  <div className="checkout-status checkout-status-error">
                    {submitState.error}
                  </div>
                )}

                <div className="checkout-actions">
                  <button
                    className="checkout-button checkout-button-secondary"
                    type="button"
                    onClick={closeCheckout}
                  >
                    Cancel
                  </button>
                  <button
                    className="checkout-button checkout-button-primary"
                    type="submit"
                    disabled={submitState.submitting}
                  >
                    {submitState.submitting
                      ? "Saving details..."
                      : "Continue to PayPal"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="checkout-redirect-wrap">
                {submitState.success && (
                  <div className="checkout-status checkout-status-success">
                    {submitState.success}
                  </div>
                )}

                <div className="checkout-redirect-panel">
                  <h3 className="checkout-redirect-title">
                    Ready for {selectedPlan.title} - ${selectedPlan.price}/month
                  </h3>
                  <p className="checkout-redirect-copy">
                    Use the button below to open the correct PayPal subscription
                    for this plan.
                  </p>
                </div>

                <div className="checkout-actions">
                  <button
                    className="checkout-button checkout-button-secondary"
                    type="button"
                    onClick={() => setCheckoutStep("form")}
                  >
                    Edit details
                  </button>
                  <a
                    className="checkout-button checkout-button-primary"
                    href={selectedPlan.paypalUrl}
                  >
                    Open PayPal
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
