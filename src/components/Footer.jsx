import { profile } from "../data/profile";
import BackToTop from "./BackToTop";
import Socials from "./Socials";
import "./Footer.css";
export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <Socials />
        <BackToTop />
      </div>
    </footer>
  );
}
