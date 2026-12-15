import { navLinks } from "./nav-links";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <a className="brand" href="#top">Ledger<b style={{ color: "var(--gold-soft)" }}>Bridge</b></a>
          <nav aria-label="Footer">
            <ul>{navLinks.map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}</ul>
          </nav>
        </div>
        <p className="fine">© 2026 LedgerBridge. Services delivered remotely from India. [Registered business details to be provided]</p>
      </div>
    </footer>
  );
}
