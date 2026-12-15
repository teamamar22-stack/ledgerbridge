import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkylineArt from "@/components/SkylineArt";
import { services, contact } from "@/components/nav-links";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <div className="hero">
          <div className="hero-copy">
            <p className="label">OUTSOURCED PROFESSIONAL SERVICES</p>
            <h1>Extra Capacity for Singapore Accounting Firms.</h1>
            <p className="sub">Reliable bookkeeping and accounting support, delivered remotely, so your team can focus on clients and advisory.</p>
            <div><a className="btn btn-navy" href="#services">Our Services</a></div>
          </div>
          <SkylineArt />
        </div>

        <div className="strip">
          <div className="wrap">
            <ul aria-label="Credentials">
              <li><strong>5+</strong>Years of Experience</li>
              <li><strong>300+</strong>Clients Served</li>
              <li><strong>AI</strong>Enabled Workflows</li>
            </ul>
          </div>
        </div>

        <section id="about">
          <div className="wrap intro">
            <h2>A back-office partner for your firm.</h2>
            <p>LedgerBridge provides outsourced bookkeeping and accounting support to small Singapore accounting firms. Our team works remotely from India, taking on routine accounting work so your firm has more time for client relationships and advisory.</p>
            <p>We work as an extension of your team, under your direction and within your review process. AI-enabled tools help us handle routine tasks efficiently, and our accountants review the work before it reaches you.</p>
          </div>
        </section>

        <section id="why" className="why">
          <div className="wrap">
            <h2>Why firms choose LedgerBridge</h2>
            <div className="why-grid">
              <div><h3>Practical experience</h3><p>Over five years of corporate accounting experience, and more than 300 clients served.</p></div>
              <div><h3>Outsourced capacity</h3><p>Add support when workload grows, without the cost and effort of hiring and training in-house.</p></div>
              <div><h3>Focused services</h3><p>Bookkeeping, GST, tax computation and XBRL support, done carefully and handed back ready for your review.</p></div>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="wrap">
            <h2>Services</h2>
            <p>A dedicated Services page is coming in the next milestone. LedgerBridge currently supports Singapore accounting firms with:</p>
            <ul>{services.map((s) => (<li key={s}>{s}</li>))}</ul>
          </div>
        </section>

        <section className="quote">
          <div className="wrap">
            <h2>Quotations built around your firm.</h2>
            <p>Every firm works differently. We provide personalised quotations based on the scope of work and the support you need.</p>
            <a className="btn" href="#contact">Discuss Your Requirements</a>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Contact</h2>
            <p>To discuss your requirements or arrange a call, reach us directly:</p>
            <p style={{ marginTop: 16 }}>
              Email: <a href={`mailto:${contact.email}`}>{contact.email}</a><br />
              Phone: <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
