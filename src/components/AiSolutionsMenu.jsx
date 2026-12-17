import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./AiSolutionsMenu.css";

const AI_ITEMS = [
  { label: "AI Infrastructure", to: "/ai-solutions/ai-infrastructure", icon: "chip" },
  { label: "AI Cloud", to: "/ai-solutions/ai-cloud", icon: "cloud" },
  { label: "AI Security", to: "/ai-solutions/ai-security", icon: "shield" },
  { label: "AI Labs", to: "/ai-solutions/ai-labs", icon: "flask" },
];

const ICONS = {
  chip: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" /></>,
  cloud: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z" />,
  shield: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  flask: <><path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" /><path d="M7.5 14h9" /></>,
  chevron: <path d="M6 9l6 6 6-6" />,
};

const Icon = ({ name, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

export default function AiSolutionsMenu() {
  const [open, setOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const root = useRef(null);
  const menuId = useId();

  // Handle sticky state on scroll
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsSticky(window.scrollY > 90);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (root.current && !root.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className={`ai-menu${open ? " is-open" : ""}${isSticky ? " is-sticky" : ""}`}
      ref={root}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="ai-menu__btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <span>AI Solutions</span>
        <Icon name="chevron" className="ai-menu__chev" />
      </button>

      <ul className="ai-menu__list" id={menuId} hidden={!open}>
        {AI_ITEMS.map((item, i) => (
          <li key={item.label} style={{ "--i": i }}>
            <Link to={item.to} className="ai-menu__item" onClick={() => setOpen(false)}>
              <span className="ai-menu__icon"><Icon name={item.icon} /></span>
              {item.label}
              <svg className="ai-menu__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
