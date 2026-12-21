import { ArrowUp } from "lucide-react";
import "./BackToTop.css";
export default function BackToTop() {
  return (
    <a href="#home" className="back-to-top">
      Back to top <ArrowUp />
    </a>
  );
}
