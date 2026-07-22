import { useDispatch, useSelector } from "react-redux";
import { toggleNav, closeNav } from "../store/slices/uiSlice";
import { useLenis, scrollToId } from "../hooks/LenisContext";

const LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Project" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const navOpen = useSelector((s) => s.ui.navOpen);
  const dispatch = useDispatch();
  const lenisRef = useLenis();

  function goTo(e, href) {
    e.preventDefault();
    dispatch(closeNav());
    scrollToId(lenisRef, href);
  }

  return (
    <header className="nav">
      <a href="#hero" className="nav__mark" onClick={(e) => goTo(e, "#hero")}>
        <span className="nav__dot" />
        ISHITA DAVE
      </a>

      <nav className={`nav__links ${navOpen ? "is-open" : ""}`}>
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav__link"
            onClick={(e) => goTo(e, link.href)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <button
        className="nav__toggle"
        aria-label={navOpen ? "Close menu" : "Open menu"}
        aria-expanded={navOpen}
        onClick={() => dispatch(toggleNav())}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
