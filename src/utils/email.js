// Central place for the contact email + a reliable "compose" link.
//
// A plain `mailto:` link only works if the visitor's browser/OS has a default
// mail app configured — on a lot of devices (especially desktop Chrome with no
// mail client set, or many mobile browsers) clicking it does nothing visible,
// which is exactly the "doesn't redirect" issue this replaces.
//
// Gmail's web compose URL works everywhere with just a browser: if the visitor
// isn't signed in, Google shows its normal sign-in/account-chooser step and
// then continues straight to the compose window — no mail client required.
export const EMAIL = "m.n.vignesh2004@gmail.com";

export function gmailComposeUrl({ subject = "", body = "" } = {}) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: EMAIL,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}