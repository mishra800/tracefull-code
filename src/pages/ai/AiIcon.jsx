// Outline icons shared by the AI Solutions pages (stroke = currentColor).
const ICONS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" /></>,
  cloudUp: <><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z" /><path d="M12 15v-5M9.8 12l2.2-2.2 2.2 2.2" /></>,
  servers: <><rect x="4" y="3" width="16" height="5" rx="1.5" /><rect x="4" y="9.5" width="16" height="5" rx="1.5" /><rect x="4" y="16" width="16" height="5" rx="1.5" /><path d="M7.5 5.5h.01M7.5 12h.01M7.5 18.5h.01" /></>,
  brainHead: <><path d="M9 21v-3.5A7 7 0 1 1 18.5 11l1.2 2.6a.6.6 0 0 1-.5.9H18V17a2 2 0 0 1-2 2h-2v2" /><path d="M10.5 8.5a1.6 1.6 0 1 1 3 .8 1.6 1.6 0 1 1-1 2.7 1.6 1.6 0 1 1-2-2.5" /></>,
  dbDown: <><ellipse cx="10" cy="5.5" rx="6" ry="2.5" /><path d="M4 5.5v11c0 1.4 2.7 2.5 6 2.5M16 5.5V10M4 11c0 1.4 2.7 2.5 6 2.5" /><path d="M18 13v7M15.5 17.5L18 20l2.5-2.5" /></>,
  chartUp: <><path d="M4 20h16" /><rect x="5" y="13" width="3" height="5" rx=".5" /><rect x="10.5" y="10" width="3" height="8" rx=".5" /><rect x="16" y="7" width="3" height="11" rx=".5" /><path d="M5 9l5-4 3 2 6-4M16 3h3v3" /></>,
  cloudGear: <><path d="M10 18H7a4.5 4.5 0 0 1-.9-8.8A6 6 0 0 1 17.6 10" /><circle cx="17" cy="17" r="2.2" /><path d="M17 13v1.6M17 19.4V21M13 17h1.6M19.4 17H21M14.2 14.2l1.1 1.1M18.7 18.7l1.1 1.1M14.2 19.8l1.1-1.1M18.7 15.3l1.1-1.1" /></>,
  gear: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5v2.6M12 18.9v2.6M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12h2.6M18.9 12h2.6M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /><circle cx="12" cy="12" r="6.6" /></>,
  gauge: <><path d="M3.5 17a9 9 0 1 1 17 0" /><path d="M12 14l4-5" /><circle cx="12" cy="14.5" r="1.4" /><path d="M6.5 13.5h1M12 7.5v1M17.5 13.5h-1" /></>,
  database: <><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>,
  shieldCheck: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  building: <><rect x="5" y="3" width="10" height="18" rx="1" /><path d="M15 9h3.5a.5.5 0 0 1 .5.5V21M3 21h18M8 7h4M8 11h4M8 15h4" /></>,
  brain: <><path d="M12 5a3 3 0 0 0-5.6-1.5A3 3 0 0 0 4 8a3 3 0 0 0 0 5 3 3 0 0 0 2.5 4.5A3 3 0 0 0 12 19z" /><path d="M12 5a3 3 0 0 1 5.6-1.5A3 3 0 0 1 20 8a3 3 0 0 1 0 5 3 3 0 0 1-2.5 4.5A3 3 0 0 1 12 19z" /><path d="M12 5v14M8 9.5h2M14 9.5h2M8 14h2M14 14h2" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5-10-5z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v6" /></>,
  people: <><circle cx="12" cy="7" r="3" /><circle cx="5.5" cy="9.5" r="2.2" /><circle cx="18.5" cy="9.5" r="2.2" /><path d="M7 20v-1.5A4.5 4.5 0 0 1 11.5 14h1A4.5 4.5 0 0 1 17 18.5V20M2.5 19v-1a3 3 0 0 1 3-3M21.5 19v-1a3 3 0 0 0-3-3" /></>,
  network: <><circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="17" r="2.2" /><circle cx="19" cy="17" r="2.2" /><circle cx="12" cy="12" r="1.6" /><path d="M12 7.2v3.2M10.7 13l-4 2.6M13.3 13l4 2.6" /></>,
  handshake: <><path d="M3 11l4-4 4 2 3-2 7 4" /><path d="M3 11l5 5 2-1 2 2 2-1 2 1 4-5" /><path d="M10 15l2-2M12 17l2-2" /></>,
};

export default function AiIcon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
