import { profile } from "../data/profile";
export const EMAIL = profile.email;
export function gmailComposeUrl({ subject = "", body = "" } = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: EMAIL, su: subject, body });
  return "https://mail.google.com/mail/?" + params;
}
