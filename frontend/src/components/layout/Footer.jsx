// components/layout/Footer.jsx
//
// Kenzo Footer — exact clone. No enhancements.
//
// Structure (top → bottom):
//   ┌────────────────────────────────────────────────────────┐
//   │  Logo (left)       Email form + Social icons (right)   │
//   ├────────────────────────────────────────────────────────┤
//   │  Navigation      Company        Resources  (3 columns) │
//   ├────────────────────────────────────────────────────────┤
//   │  © 2025 Kenzo    Design by... | License | Webflow  [↑] │
//   └────────────────────────────────────────────────────────┘
//
// Logic:
//   • Newsletter form — controlled input, submit handler,
//     success / error state (matches Webflow's toast messages)
//   • Social icons — hover: white → dark swap via opacity
//   • Back to top — smooth scroll to window top
//   • Responsive — stacks on mobile, grid on desktop

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { ArrowUp, ArrowRight } from "lucide-react";
import { BackToTop } from "../common/BackToTop";
import { UseInViewWrapper } from "../UI/UseInViewWrapper";

const NAV_COLUMNS = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Blogs", href: "/blogs" },
      { label: "Projects", href: "/projects" },
      { label: "Services", href: "/services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/career" },
      { label: "Contact", href: "/contact" },
      { label: "404", href: "/404" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Style Guide", href: "/style-guide" },
      { label: "Licenses", href: "/licenses" },
      { label: "Changelog", href: "/changelog" },
      { label: "401", href: "/401" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/", Icon: FaFacebookF },
  { label: "Twitter", href: "https://x.com/", Icon: FaTwitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: FaInstagram },
];

// ─── SocialIcon ───────────────────────────────────────────────────────────────
// White icon default → dark bg white icon on hover
// Matches Kenzo's dual-SVG swap pattern
const SocialIcon = ({ href, label, Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="
      flex items-center
      gap-4 mx-4
      text-text-muted
      transition-all duration-300
       hover:text-text-primary
    "
  >
    <Icon size={24} />
  </a>
);

// ─── NewsletterForm ───────────────────────────────────────────────────────────
// Controlled form with success / error states.
// Matches Kenzo's "Thank you!" / "Oops!" messages exactly.
const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "success" | "error"
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic email validation
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setStatus("error");
      return;
    }

    setLoading(true);

    try {
      // ── Replace this with your actual API call ──
      // e.g. await axios.post("/api/newsletter", { email });
      await new Promise((res) => setTimeout(res, 800)); // simulate request
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl flex gap-0 rounded-md p-2">
      {/* Success message — exact Kenzo copy */}
      {status === "success" && (
        <p className="text-text-primary text-sm mb-3">
          Thank you! Your submission has been received!
        </p>
      )}

      {/* Error message — exact Kenzo copy */}
      {/* Note: add --color-error to your @theme in index.css for a true error red */}
      {status === "error" && (
        <p className="text-accent text-sm mb-3">
          Oops! Something went wrong while submitting the form.
        </p>
      )}

      {/* Form row: input + button */}
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden"
        noValidate
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            // Reset status when user starts typing again
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Subscribe Our NewsLetter"
          className="
            flex-1 bg-transparent px-2 py-4 border-b-gray-600
            text-text-primary placeholder:text-text-label
            outline-none
          "
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="
            bg-secondary text-text-dark
            p-4
            text-sm font-medium mr-10
            transition-colors duration-200
            hover:bg-text-dark
            hover:text-white
            disabled:opacity-60 disabled:cursor-not-allowed
            rounded-full
          "
        >
          {loading ? "..." : <ArrowRight size={18} />}
        </button>
      </form>
    </div>
  );
};


// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <section className="bg-bg-card border-t border-border-dark px-0 py-4">

    <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

      <UseInViewWrapper distance={30} duration={600} delay={100} className="w-full">
        <div className="
        grid grid-cols-1 gap-8
        md:grid-cols-2 md:justify-between
        px-0 py-14 border-b border-border-dark
      ">

          {/* LEFT BLOCK */}
          <div className="space-y-6 md:space-y-0 order-1">
            {/* Logo */}
            <Link to="/" aria-label="Kenzo home" className="flex-shrink-0">
              <span className="text-text-primary font-bold text-8xl tracking-wide leading-10">
                Kenzo
              </span>
            </Link>
          </div>

          {/* NAV LINKS */}
          <div className="
        order-2
        grid grid-cols-2 gap-8
        md:grid-cols-3
        border-b border-border-dark md:text-lg
      ">
            {NAV_COLUMNS.map((col) => (
              <div key={col.heading}>

                {/* Column heading */}
                <p className="
              text-text-primary font-semibold
              mb-5
            ">
                  {col.heading}
                </p>

                {/* Links */}
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="
                      text-text-muted
                      transition-colors duration-200 font-thin
                      hover:text-text-primary
                    "
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

              </div>
            ))}
          </div>

          {/* NEWSLETTER + SOCIAL (MOVE BELOW NAV ON MOBILE) */}
          <div className="
            order-3
            md:order-2
            grid gap-5 md:w-[420px]
          ">

            {/* Newsletter form */}
            <NewsletterForm />

            {/* Social icons row */}
            <div className="flex items-center">
              {SOCIAL_LINKS.map((s) => (
                <SocialIcon key={s.label} {...s} />
              ))}
            </div>

          </div>

        </div>
      </UseInViewWrapper>


      {/* ── BOTTOM BAR ───────────────────────────────────────────────────────*/}
      <UseInViewWrapper distance={30} duration={700} delay={250} className="w-full">
        <div className="
        flex flex-col items-center gap-4 text-center
        md:flex-row md:items-center md:justify-between md:text-left
        py-6
      ">

          {/* Copyright */}
          <p className="text-text-muted text-sm">
            2025 ©Kenzo. All rights reserved.
          </p>

          {/* Attribution + Back to top */}
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-end">

            {/* Attribution links */}
            <p className="text-text-muted text-sm flex items-center gap-1 flex-wrap justify-center">
              <span>Design by</span>
              <a
                href="https://hasnainwali-official.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-primary hover:text-text-muted transition-colors duration-200"
              >
                Hasnain & Saud
              </a>
              <span className="text-text-label">|</span>
              <Link
                to="/licenses"
                className="text-text-primary hover:text-text-muted transition-colors duration-200"
              >
                License
              </Link>
              <span className="text-text-label">|</span>
              <span>Power by</span>
              <a
                href="https://webflow.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-primary hover:text-text-muted transition-colors duration-200"
              >
                Webflow
              </a>
            </p>

          </div>
        </div>
      </UseInViewWrapper>

    </div>
  </section>
);



export default Footer;