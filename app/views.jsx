import { PageStructuredData } from "./structured-data";
import { PhoneLink } from "./google-ads-tag";
import { guideSeo } from "./seo-metadata";
import { addonPriceLabel } from "./booking-menu";
import { treatmentCategories } from "./treatment-categories";
import originalGuides from "./original-guides.json";
import { SitePhoto, TeamGallery, FeaturedTeam } from "./photos";
import { services, addons, team, weeklySchedule, guides, business, faq } from "./site-data";
import { AppointmentPicker, HiringForm } from "./ui";
export function SectionTitle({ eyebrow, title, text, link, label }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {link && (
        <a className="text-link" href={link}>
          {label} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
export function PageIntro({ eyebrow, title, text, subtitle, className = "" }) {
  return (
    <div className={`page-intro container ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {subtitle && <p className="suite-experience">{subtitle}</p>}
      <p>{text}</p>
    </div>
  );
}
export function CategoryCards() {
  return <div className="service-grid category-grid">
    {treatmentCategories.map((category, index) => <article className="service-card category-card" key={category.id}>
      <SitePhoto className="service-card-photo" slot={category.photoSlot} fallback={category.image} alt={category.alt} loading="lazy" />
      <div className="card-top"><span className="eyebrow">CATEGORY {index + 1}</span></div>
      <h3>{category.title}</h3>
      <p>{category.description}</p>
      <ul className="category-rates" aria-label={category.title + " prices"}>
        {category.options.map(option => <li key={option.slug}><span>{option.duration}{option.isPackage ? " · per person" : ""}</span><span className="category-rate-price">{option.isRoomFee && <small>Room Fee:</small>}<strong>${option.price}</strong></span></li>)}
      </ul>
      {category.options[0]?.paymentNote && <p className="payment-note">{category.options[0].paymentNote}</p>}
      <div className="card-bottom"><a href={"/services#" + category.id}>View {category.title} <span aria-hidden="true">↗</span></a></div>
    </article>)}
  </div>;
}
export function WeeklyRoster() {
  return <section className="weekly-roster" aria-labelledby="weekly-roster-title">
    <div className="roster-heading"><span className="eyebrow">THE WEEK AT V SPA</span><h2 id="weekly-roster-title">Find your day.</h2><p>Meet the team on your preferred day.</p></div>
    <table><caption className="visually-hidden">Weekly staff schedule</caption>
      <thead><tr><th scope="col">Day</th><th scope="col">Scheduled team</th></tr></thead>
      <tbody>{weeklySchedule.map(({day,names}) => <tr key={day}><th scope="row">{day}</th><td><div className="roster-names">{names.map(name => <a key={name} href={"/attendants#" + name.toLowerCase()}>{name}</a>)}</div></td></tr>)}</tbody>
    </table>
    <p className="roster-note">Schedule may change. Please confirm availability when booking.</p>
    <a className="text-link" href="/attendants">Meet our team ↗</a>
  </section>;
}
export function ServiceCards({ items = services }) {
  return (
    <div className={"service-grid" + (items.length === 1 ? " single-service" : "")}>
      {items.map((s, i) => (
        <article className="service-card" key={s.slug}>
          <SitePhoto
            className="service-card-photo"
            slot={s.photoSlot}
            fallback={s.image}
            alt={s.alt}
            loading="lazy"
          />
          <div className="card-top">
            <span className="card-number">0{i + 1}</span>
            <span className="pill">{s.duration}</span>
          </div>
          <h3>{s.title}</h3>
          {s.suiteExperience && <p className="suite-experience">{s.suiteExperience}</p>}
          <p>{s.description}</p>
          <div className="card-bottom">
            <span>
              <small className="price-label">{s.isPackage ? "Per person" : "Room Fee:"}</small> <strong>${s.price}</strong>
            </span>
            <a aria-label={"Explore " + s.title} href={"/services/" + s.slug}>
              Explore <span aria-hidden="true">↗</span>
            </a>
          </div>
          {s.paymentNote && <p className="payment-note">{s.paymentNote}</p>}
        </article>
      ))}
    </div>
  );
}
export function Addons({ items = addons }) {
  return (
    <div className="addon-list addon-photo-grid">
      {items.map((s) => (
        <a href={"/services/" + s.slug} key={s.slug}>
          <SitePhoto className="addon-card-photo" slot={s.photoSlot} fallback={s.image} alt={s.alt} loading="lazy" />
          <div className="addon-copy">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            {s.bestFor && <p className="addon-best-for"><strong>Best for:</strong> {s.bestFor}</p>}
          </div>
          <span className="addon-price">
            {addonPriceLabel(s)} <span aria-hidden="true">↗</span>
          </span>
        </a>
      ))}
    </div>
  );
}
export function FAQs() {
  return (
    <section className="section container faq-section">
      <div>
        <span className="eyebrow">Before your visit</span>
        <h2>
          A few things
          <br />
          you might wonder.
        </h2>
        <a className="text-link" href="/contact">
          Talk to our team ↗
        </a>
      </div>
      <div>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="container cta">
      <div>
        <span className="eyebrow">Your next quiet moment</span>
        <h2>Leave the day at the door.</h2>
        <p>
          Tell us what you have in mind. We’ll help you find the right visit.
        </p>
      </div>
      <a className="button" href="/schedule">
        Plan your appointment <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
export function GuideCards({ limit = guides.length + originalGuides.length }) {
  return (
    <div className="guide-grid">
      {[...guides, ...originalGuides].slice(0, limit).map((g, i) => (
        <a className="guide-card" href={g.path || "/guides/" + g.slug} key={g.slug}>
          <span className="eyebrow">THE SPA JOURNAL / 0{i + 1}</span>
          <h3>{g.title}</h3>
          <p>{g.summary}</p>
          <span className="text-link">Read the guide ↗</span>
        </a>
      ))}
    </div>
  );
}
export function Home() {
  return (
    <>
      <section className="hero container original-hero">
        <SitePhoto
          className="hero-photo"
          slot="hero"
          alt="V Spa"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-original-grid">
          <div className="hero-copy">
            <span className="hero-location">
              Toronto | Peaceful massage escape
            </span>
            <h1>Massage spa in Midtown Toronto</h1>
            <p className="hero-contact">
              Call <PhoneLink /> or <a href={"sms:" + business.tel}>text us</a> for current availability.
            </p>
            <h2>Attentive massage and body care in a calm, private setting.</h2>
            <p>
              Book a private relaxation massage at V Spa on Eglinton Avenue
              West, near Avenue Road. Explore full-body oil massage, four-hand
              hot stone rituals and spa packages in a quiet, private suite.
            </p>
            <div className="actions">
              <a className="button" href="/schedule">
                Reserve a session
              </a>
              <a className="button secondary" href="/services">
                View the service menu
              </a>
            </div>
          </div>
          <aside className="hero-stats">
            <span className="eyebrow">V SPA TORONTO AT A GLANCE</span>
            <div className="hero-stats-grid">
              <div>
                <strong>Our team</strong>
                <span>Personal, attentive care</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Private suites</span>
              </div>
              <div>
                <strong>10 AM – 9 PM</strong>
                <span>Open every day</span>
              </div>
              <div>
                <strong>525 Eglinton Ave W</strong>
                <span>Midtown Toronto</span>
              </div>
            </div>
            <p>
              Private suites. Thoughtful care.
              <br />
              Call <PhoneLink /> or <a href={"sms:" + business.tel}>text us</a> to confirm your visit.
            </p>
          </aside>
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="The art of slowing down"
          title="A treatment for your kind of day."
          text="Find your ritual: botanical oil therapy, a synchronized four-hand treatment, or two and a half hours of care with our Spoil Me package."
          link="/services"
          label="All treatments"
        />
        <CategoryCards />
      </section>
      <section className="section container featured-team-section">
        <SectionTitle
          eyebrow="Featured attendants"
          title="Meet the people behind your visit."
          text="Get to know our team and find the right fit for your next spa appointment."
          link="/attendants"
          label="View all attendants"
        />
        <FeaturedTeam />
      </section>
      <section className="experience-band">
        <div className="container experience-split">
          <div>
            <span className="eyebrow">The V Spa experience</span>
            <h2>Private massage suites on Eglinton West</h2>
            <p>
              Looking for a spa in Midtown Toronto? Visit our second-floor
              massage spa at 525 Eglinton Ave W. Choose your preferred pressure
              and treatment length, then unwind in a private room prepared for
              your comfort. Open every day from 10 AM to 9 PM; walk-ins are
              welcome when available.
            </p>
            <a className="text-link" href="/experience">
              Step inside the experience ↗
            </a>
          </div>
          <div className="experience-points">
            {[
              [
                "01",
                "Your comfort comes first",
                "Share your preferred pressure, focus areas and any sensitivities before your treatment.",
              ],
              [
                "02",
                "A space to settle in",
                "Private rooms, fresh linens and a calm atmosphere help you leave the rush outside.",
              ],
              [
                "03",
                "A personal welcome",
                "Call or text our team to plan your visit. We confirm the details before you arrive.",
              ],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span>{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FAQs />
      <section className="section container">
        <SectionTitle
          eyebrow="The spa journal"
          title="Make the most of your visit."
          link="/guides"
          label="All guides"
        />
        <GuideCards limit={3} />
      </section>
      <CTA />
    </>
  );
}
export function Services() {
  return <>
    <PageIntro eyebrow="Midtown Toronto · Eglinton West" title="Private massage & spa services on Eglinton West" text="Visit our Midtown Toronto massage spa at 525 Eglinton Ave W, Second Floor, near Avenue Road. Choose a 30-, 45- or 60-minute relaxation massage in a private suite, a four-hand hot stone and oil ritual, or our 2.5-hour Spoil Me package. Compare room fees and package prices below, then add a body scrub, facial or grooming service to suit your visit." />
    <div className="container actions services-actions">
      <a className="button" href="#massage-options">Explore massage options</a>
      <a className="button secondary" href="/schedule">Check availability</a>
    </div>
    <section className="container section compact">
      <SectionTitle eyebrow="Plan your visit" title="How to book an appointment" text="Choose the service, add any skincare or body-grooming options, then confirm the appointment directly with our team." link="/pricing" label="Compare massage room fees and package prices" />
      <div className="booking-steps">
        {[
          ["01", "Choose the right amount of time", "Select a 30, 45, or 60 minute massage depending on how much time you want to relax and unwind."],
          ["02", "Add a finishing touch", "Body scrub, facials, back grooming, full-body grooming and other body-grooming options can be paired with the right appointment length."],
          ["03", "Confirm with our team", "Call, text, or send an appointment request. We will confirm staff availability, timing and add-ons before you arrive."],
        ].map(([number, title, text]) => <article key={number}><span className="eyebrow">{number}</span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
    <section id="massage-options" className="container section compact">
      <SectionTitle eyebrow="Massage options" title="Choose the massage that fits your visit" text="Whether you want focused relief or a slower full-body experience, our massage options make it easy to choose the right pace before booking." />
      <CategoryCards />
    </section>
    {treatmentCategories.map((category,index) => <section key={category.id} id={category.id} className="container section category-section">
      <SectionTitle eyebrow={"CATEGORY " + (index + 1)} title={category.title} text={category.description} />
      <ServiceCards items={category.options} />
      <p className="note">{category.id === "spoil-me" ? "$349 per person for a 2.5-hour visit. Your selected package treatments are included." : category.id === "four-hand" ? "Two therapists treating one guest. Choose 30, 45 or 60 minutes." : "Choose 30, 45 or 60 minutes of botanical oil care."}</p>
    </section>)}
    <section id="add-ons" className="container section"><SectionTitle eyebrow="Finishing touches" title="Additional Services" text="Add body care or skincare to an individual massage. The Spoil Me package already includes its selected treatments." /><Addons /></section>
    <FAQs /><CTA />
  </>;
}
export function Pricing() {
  return (
    <>
      <PageIntro
        eyebrow="Plan your visit"
        title="Massage room fees & spa package prices"
        text="Compare individual massage room fees, the Spoil Me package and body-care add-ons at V Spa on Eglinton West in Midtown Toronto. Room fees are paid to the front desk at check-in; confirm appointment details and any applicable charges before booking."
      />
      <section className="container section compact">
        <div className="price-grid">
          {services.map((s) => (
            <article className="price-card" key={s.slug}>
              <span className="eyebrow">{s.duration}</span>
              <h2>{s.title}</h2>
              {s.suiteExperience && <p className="suite-experience">{s.suiteExperience}</p>}
              <div className="price">
                <small>{s.isPackage ? "Per person" : "Room Fee:"}</small> ${s.price}
              </div>
              {s.paymentNote && <p className="payment-note">{s.paymentNote}</p>}
              <ul>
                {s.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className="button secondary full" href={"/services/" + s.slug}>
                Explore treatment ↗
              </a>
            </article>
          ))}
        </div>
        <p className="note">
          Please confirm current pricing and any applicable charges with the
          team before booking.
        </p>
      </section>
      <section className="container section">
        <SectionTitle
          eyebrow="Body care & skincare"
          title="Finishing touches."
        />
        <Addons />
      </section>
      <CTA />
    </>
  );
}
export function ServiceDetail({ service: s }) {
  return (
    <>
      <PageStructuredData item={s} kind="Service" />
      <PageIntro
        eyebrow={
          s.duration
            ? `${s.duration} · ${s.isPackage ? "Per person" : "Room Fee:"} $${s.price}`
            : `Add-on · ${addonPriceLabel(s)}`
        }
        title={s.seoTitle || s.title}
        subtitle={[s.title, s.suiteExperience].filter(Boolean).join(" · ")}
        text={s.description}
      />
      <section className="container detail-layout section compact">
        <div className="prose">
          <SitePhoto className="treatment-detail-photo" slot={s.photoSlot} fallback={s.image} alt={s.alt} />
          <h2>What to expect from {s.title}</h2>
          <p>
            {s.details ||
              "Make space for a little extra care. Share your preferences and any skin sensitivities before your treatment. Our team will confirm the details, products and appointment length with you."}
          </p>
          {s.features && (
            <ul>
              {s.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          <h2>Before your visit</h2>
          {s.bestFor && <p><strong>Best for:</strong> {s.bestFor}</p>}
          <p>
            Let us know if you would like to combine treatments. Availability
            and final pricing are confirmed directly with the spa before your
            appointment.
          </p>
          <h2>Visit our Midtown Toronto massage spa</h2>
          <p>
            Find V Spa on Eglinton West near Avenue Road, at {business.address}, {business.city}. {business.hours}.
            {" "}Choose your treatment and send a preferred day and time through our{" "}
            <a href="/schedule">appointment request form</a>. Your appointment is
            confirmed when our team replies. Walk-ins are welcome when available.
          </p>
          <p><a href="/contact">View directions and contact information</a> or <PhoneLink prefix="call " /> to check availability.</p>
          <a className="text-link" href="/services">
            ← Back to all services
          </a>
        </div>
        <aside className="booking-panel">
          <span className="eyebrow">Your next appointment</span>
          <h2>{s.title}</h2>
          {s.suiteExperience && <p className="suite-experience">{s.suiteExperience}</p>}
          <div className="price">{s.price == null ? addonPriceLabel(s) : <><small>{s.isPackage ? "Per person" : s.isRoomFee ? "Room Fee:" : "From"}</small> ${s.price}</>}</div>
          {s.paymentNote && <p className="payment-note">{s.paymentNote}</p>}
          <p>{s.duration || "Contact us to confirm treatment time"}</p>
          <a className="button full" href="/schedule">
            Check availability ↗
          </a>
          <PhoneLink className="button secondary full" prefix="Call " />
        </aside>
      </section>
      <CTA />
    </>
  );
}
export function Appointments() {
  return (
    <>
      <PageIntro
        className="appointments-intro"
        eyebrow="Appointments"
        title="Request a massage appointment in Midtown Toronto"
        text={<>
          Choose a massage, four-hand ritual or spa package at V Spa on Eglinton West. Send your preferred service and time; our team will reply to confirm availability.
          <span className="booking-intro-contact">Call <PhoneLink /> or <a href={"sms:" + business.tel}>text us</a> for current availability.</span>
          <span className="booking-hours">{business.hours}</span>
        </>}
      />
      <section className="container section compact booking-layout">
        <AppointmentPicker />
        <WeeklyRoster />
      </section>
      <FAQs />
    </>
  );
}
export function Team() {
  return (
    <>
      <PageIntro
        eyebrow="Our team"
        title="Meet our Midtown Toronto spa team"
        text="Meet the V Spa attendants at 525 Eglinton Ave W, Second Floor, Toronto. Check their scheduled days and contact us to confirm availability for massage, skincare or body-care services."
      />
      <section className="container section compact">
        <div className="team-grid">
          {team.map((t, i) => (
            <article
              id={t.name.toLowerCase()}
              className="team-card"
              key={t.name}
            >
              <TeamGallery name={t.name} nationality={t.nationality} />
              <div>
                <span className="eyebrow">SPA TEAM</span>
                <h2 className="team-name">
                  {t.name}
                  {t.nationality && <span className="team-nationality">· {t.nationality}</span>}
                </h2>
                <p>{t.specialty}</p>
                <p className="team-workdays">{weeklySchedule.filter(day => day.names.includes(t.name)).map(day => day.day.slice(0, 3)).join(" · ")}</p>
                <a
                  className="text-link"
                  href={
                    "sms:" +
                    business.tel +
                    "?body=" +
                    encodeURIComponent(
                      `Hi V Spa, is ${t.name} available for a spa appointment?`,
                    )
                  }
                >
                  Ask about availability ↗
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="note">
          The team follows our weekly roster. Please confirm current availability
          when booking.
        </p>
      </section>
      <CTA />
    </>
  );
}
export function Experience() {
  return (
    <>
      <PageIntro
        eyebrow="The V Spa experience"
        title="Your private spa experience in Midtown Toronto"
        text="Relax in a private massage suite at V Spa on Eglinton West, near Avenue Road in Midtown Toronto. Choose relaxation massage, a four-hand hot stone ritual, facials or body care planned around your comfort and preferences."
      />
      <section className="container section compact experience-photo">
        <SitePhoto slot="experience" alt="V Spa experience" />
        <div>
          <span className="eyebrow">Comfort, considered</span>
          <h2>
            Your visit.
            <br />
            Your preferences.
          </h2>
          <p>
            Let us know how you like your massage. We welcome your questions
            about pressure, products, music and lighting.
          </p>
          <a className="button" href="/schedule">
            Plan a visit ↗
          </a>
        </div>
      </section>
      <section className="container section">
        <div className="values-grid">
          {[
            [
              "A warm welcome",
              "Arrive knowing your appointment details have been confirmed. We will help you settle in and answer your questions.",
            ],
            [
              "Space to unwind",
              "Private treatment rooms, fresh linens and a calm setting create room for a little pause.",
            ],
            [
              "Care that listens",
              "Ask to adjust pressure, pacing or products at any point. Your comfort and boundaries matter.",
            ],
            [
              "A fresh start",
              "Take your time after your treatment. Ask the team about aftercare before you head back into your day.",
            ],
          ].map(([t, d]) => (
            <article key={t}>
              <h2>{t}</h2>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Find your quiet corner"
        title="Contact V Spa on Eglinton West, Toronto"
        text="Find our massage and body-care spa at 525 Eglinton Ave W, Second Floor, near Avenue Road in Midtown Toronto. Call or text before visiting to confirm your appointment."
      />
      <section className="container section compact contact-grid">
        <div className="contact-card">
          <span className="eyebrow">Visit us</span>
          <h2>525 Eglinton Ave W</h2>
          <p>
            Second Floor
            <br />
            {business.city}
          </p>
          <a
            className="button"
            href={business.map}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open directions ↗
          </a>
        </div>
        <div className="contact-card">
          <span className="eyebrow">Talk to our team</span>
          <h2>
            <PhoneLink />
          </h2>
          <p>Call or text for appointments and questions.</p>
          <a className="text-link" href={"mailto:" + business.email}>
            {business.email} ↗
          </a>
        </div>
        <div className="contact-card">
          <span className="eyebrow">Opening hours</span>
          <h2>
            Every day.
            <br />
            10 AM – 9 PM.
          </h2>
          <p>Ask about daytime offers between 10 AM and 3 PM.</p>
        </div>
      </section>
      <FAQs />
    </>
  );
}
export function About() {
  return (
    <>
      <PageIntro
        eyebrow="About V Spa"
        title="About our Midtown Toronto massage spa"
        text="Massage, skincare and body care in a private Midtown Toronto setting."
      />
      <section className="container section compact prose narrow">
        <h2>Welcome to V Spa.</h2>
        <p>
          Find us on Eglinton Avenue West, where a warm welcome and a quiet room
          offer a pause from the day. Choose a 30, 45 or 60 minute massage, or
          add a facial, body scrub or personal grooming treatment.
        </p>
        <p>
          We keep booking personal. Call or text to discuss your preferences,
          confirm your appointment and ask any questions before you arrive.
        </p>
        <h2>Care with clear boundaries.</h2>
        <p>
          Our spa services focus on nonsexual massage, skincare and grooming. We
          value respectful communication, comfort and clear treatment
          boundaries. Tell us what feels right for you, and ask to adjust or
          stop your treatment at any time.
        </p>
        <div className="actions">
          <a className="button" href="/services">
            Explore our services ↗
          </a>
          <a className="text-link" href="/contact">
            Get in touch ↗
          </a>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Hiring() {
  return (
    <>
      <PageIntro
        eyebrow="Join our team"
        title="Spa attendant jobs in Midtown Toronto"
        text="Interested in joining V Spa at 525 Eglinton Ave W, Second Floor, Toronto? Share your spa, skincare or hospitality experience and availability. Contact us to discuss current openings."
      />
      <section className="container section compact booking-layout">
        <div className="prose">
          <h2>Bring a thoughtful touch.</h2>
          <p>
            We welcome enquiries from people who care about a comfortable,
            respectful spa experience. Tell us about your skills, relevant
            qualifications and availability.
          </p>
          <p>Contact the team to discuss current openings and requirements.</p>
          <a className="text-link" href={"mailto:" + business.email}>
            {business.email} ↗
          </a>
        </div>
        <HiringForm />
      </section>
    </>
  );
}
export function Guides() {
  return (
    <>
      <PageIntro
        eyebrow="The spa journal"
        title="Massage & spa guides for your Toronto visit"
        text="Plan your visit to V Spa on Eglinton West in Midtown Toronto. Read about massage options, body-care add-ons, private rooms and appointment preparation."
      />
      <section className="container section compact">
        <GuideCards />
      </section>
      <CTA />
    </>
  );
}
export function GuideDetail({ guide: g }) {
  return (
    <>
      <PageStructuredData item={g} kind="Article" />
      <PageIntro eyebrow={g.eyebrow || "The spa journal"} title={guideSeo[g.slug]?.[0] || g.title} text={g.intro || g.summary} />
      <article className="container section compact prose narrow">
        {g.sections.map(([h, p, id]) => (
          <section key={h} id={id}>
            <h2>{h}</h2>
            {Array.isArray(p) ? <ul>{p.map(item => <li key={item}>{item}</li>)}</ul> : <p>{p}</p>}
          </section>
        ))}
        {!g.path && <section>
          <h2>Plan your visit to V Spa</h2>
          <p>Visit us at {business.address}, {business.city}. {g.relatedTreatment && <><a href={g.relatedTreatment[0]}>{g.relatedTreatment[1]}</a> or </>}<a href="/contact">get directions and contact the spa</a> to plan your visit.</p>
        </section>}
        <a className="text-link" href="/guides">
          ← All guides
        </a>
      </article>
      <CTA />
    </>
  );
}
