import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { gmailComposeUrl } from "../utils/email";
export default function Socials() {
  return (
    <div className="socials">
      {[
        [Github, "GitHub", profile.github],
        [Linkedin, "LinkedIn", profile.linkedin],
        [Mail, "Email", gmailComposeUrl()],
      ].map(([Icon, label, href]) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
