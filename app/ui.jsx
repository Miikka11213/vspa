"use client";
import { useState, useEffect, useRef } from "react";
import { SitePhoto } from "./photos";
import { usePathname } from "next/navigation";
import { navigation, services, addons, business } from "./site-data";
import { treatmentCategories } from "./treatment-categories";

const serviceMenuGroups = [
  treatmentCategories[0],
  {
    id: "body-grooming", title: "Body Grooming", href: "/body-grooming-toronto",
    options: [
      { slug: "mens-body-grooming", title: "Men’s Body Grooming", href: "/body-grooming-toronto#mens-body-grooming" },
      { slug: "womens-body-grooming", title: "Women’s Body Grooming", href: "/body-grooming-toronto#womens-body-grooming" },
      addons.find(service => service.slug === "back-shaving"),
      { ...addons.find(service => service.slug === "full-body-shaving"), title: "Full Body Grooming" },
    ],
  },
  ...treatmentCategories.slice(1),
  { id: "add-ons", title: "Spa Add-ons", options: addons.filter(service => ["body-scrub", "facials"].includes(service.slug)) },
];

function ServiceMenuLinks({ group, path }) {
  return <ul className="service-treatment-links">
    {group.options.map(service => <li key={service.slug}>
      <a href={service.href || "/services/" + service.slug} aria-current={path === (service.href || "/services/" + service.slug) ? "page" : undefined}>
        <span>{group.id === "four-hand" ? "Four-Hand Hot Stone & Oil Ritual" : service.title}</span>
        {service.duration && <small>{service.duration}</small>}
      </a>
    </li>)}
  </ul>;
}

function ServicesNavigation({ path }) {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState(serviceMenuGroups[0].id);
  const trigger = useRef(null);
  const activeGroup = serviceMenuGroups.find(group => group.id === activeId);
  return <div className="services-nav"
    onMouseEnter={() => setExpanded(true)}
    onMouseLeave={event => {
      if (!event.currentTarget.contains(document.activeElement)) setExpanded(false);
    }}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
    }}
    onKeyDown={event => {
      if (event.key === "Escape") {
        event.preventDefault();
        trigger.current.focus();
        setExpanded(false);
      }
    }}>
    <a ref={trigger} href="/services" aria-current={path.startsWith("/services") ? "page" : undefined}
      aria-expanded={expanded} aria-controls="services-dropdown" onFocus={() => setExpanded(true)}>
      Services <span aria-hidden="true">⌄</span>
    </a>
    {expanded && <div id="services-dropdown" className="services-dropdown">
      <div className="service-categories" aria-label="Service categories">
        {serviceMenuGroups.map(group => <button key={group.id} type="button"
          aria-expanded={group.id === activeId} aria-controls="service-treatments"
          onMouseEnter={() => setActiveId(group.id)} onFocus={() => setActiveId(group.id)}
          onClick={() => setActiveId(group.id)}
          onKeyDown={event => {
            if (["ArrowRight", "Enter", " "].includes(event.key)) {
              event.preventDefault();
              document.querySelector("#service-treatments a").focus();
            }
          }}>
          {group.title}<span aria-hidden="true">›</span>
        </button>)}
      </div>
      <div id="service-treatments" className="service-treatments" onKeyDown={event => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          document.querySelector('.service-categories button[aria-expanded="true"]').focus();
        }
      }}>
        <a className="service-category-link" href={activeGroup.href || "/services#" + activeGroup.id}>View {activeGroup.title} <span aria-hidden="true">↗</span></a>
        <ServiceMenuLinks group={activeGroup} path={path} />
      </div>
    </div>}
  </div>;
}

function MobileServicesNavigation({ path }) {
  return <details className="mobile-services">
    <summary>Services</summary>
    <a href="/services">All services</a>
    {serviceMenuGroups.map(group => <details key={group.id}>
      <summary>{group.title}</summary>
      <ServiceMenuLinks group={group} path={path} />
    </details>)}
  </details>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    setOpen(false);
  }, [path]);
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="brand" aria-label="V Spa home">
          <img src="/images/logo.webp" alt="" width="45" height="45" />
          <span>V Spa</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => href === "/services" ? (
            <ServicesNavigation key={href} path={path} />
          ) : (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="button small header-book" href={path === "/schedule" ? "#appointment-form" : "/schedule#appointment-form"}>
          Reserve a visit <span aria-hidden="true">↗</span>
        </a>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          {navigation.map(([label, href]) => href === "/services" ? (
            <MobileServicesNavigation key={href} path={path} />
          ) : (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          <a href="/hiring">Join our team</a>
        </nav>
      )}
    </header>
  );
}
export function Banner() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    try {
      setVisible(sessionStorage.getItem("vspa-banner") !== "dismissed");
    } catch {}
  }, []);
  if (!visible) return null;
  return (
    <aside className="offer">
      <div className="container offer-inner">
        <span className="eyebrow">Special pricing</span>
        <p>
          Daytime discount from 10:00 AM – 3:00 PM. Ask our team for current
          offers.
        </p>
        <button
          aria-label="Dismiss offer"
          onClick={() => {
            setVisible(false);
            try {
              sessionStorage.setItem("vspa-banner", "dismissed");
            } catch {}
          }}
        >
          ✕
        </button>
      </div>
    </aside>
  );
}
export function ServiceSpotlight() {
  const [active, setActive] = useState(0);
  const item = services[active];
  return (
    <div className="spotlight">
      <div className="spotlight-image">
        <SitePhoto slot={item.photoSlot} fallback={item.image} alt={item.alt} />
        <span className="photo-label">THE V SPA COLLECTION</span>
      </div>
      <div className="spotlight-copy">
        <div className="service-meta">
          <span>{item.duration}</span>
          <span>{item.isPackage ? "Per person" : "Room Fee"} ${item.price}</span>
        </div>
        <h3>{item.title}</h3>
        {item.suiteExperience && <p className="suite-experience">{item.suiteExperience}</p>}
        {item.paymentNote && <p className="payment-note">{item.paymentNote}</p>}
        <p>{item.description}</p>
        <a className="text-link" href={"/services/" + item.slug}>
          Explore this massage <span aria-hidden="true">↗</span>
        </a>
        <div className="slide-controls" aria-label="Choose a featured massage">
          {services.map((s, i) => (
            <button
              key={s.slug}
              aria-label={"Show " + s.title}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export { AppointmentPicker } from "./appointment-picker";
export function HiringForm() {
  const [status, setStatus] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get("name")}\nContact: ${data.get("email")}\nRole: ${data.get("role")}\n\n${data.get("notes")}`;
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent("V Spa team application")}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Your email app should open with your application. Review it and send it there. Nothing has been submitted by this website.",
    );
  }
  return (
    <form className="booking-panel" onSubmit={submit}>
      <h2>Introduce yourself</h2>
      <label htmlFor="name">Full name</label>
      <input
        id="name"
        name="name"
        autoComplete="name"
        required
        maxLength={120}
      />
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <label htmlFor="role">Role you are interested in</label>
      <input id="role" name="role" required maxLength={150} />
      <label htmlFor="notes">Experience and availability</label>
      <textarea id="notes" name="notes" rows={5} maxLength={2000} required />
      <button className="button full" type="submit">
        Create application email <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        This opens a draft in your email app. You choose when to send it. You
        can also email {business.email} directly.
      </p>
      <p role="status">{status}</p>
    </form>
  );
}
