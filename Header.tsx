import { navLinks } from "./nav-links";

export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#top">Ledger<b>Bridge</b></a>
        <nav aria-label="Main">
          <ul>{navLinks.map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}</ul>
        </nav>
        <a className="btn btn-gold hd" href="#contact">Book a Demo Call</a>
        <details className="mm">
          <summary>Menu</summary>
          <ul>
            {navLinks.map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
            <li><a href="#contact">Book a Demo Call</a></li>
          </ul>
        </details>
      </div>
    </header>
  );
}
