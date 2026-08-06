import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="footer__logo">
          vignesh<span className="footer__logo-ext">.portfolio</span>
        </a>
        <p className="footer__copy">© 2026 Vignesh M N</p>
        <p className="footer__tagline">Built with React — compiled, not templated.</p>
        <div className="footer__socials">
          <a href="https://github.com/codeby-vicky" target="_blank" rel="noopener" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/vignesh-m-n-2k4" target="_blank" rel="noopener" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="mailto:m.n.vignesh2004@gmail.com" aria-label="Email">
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
