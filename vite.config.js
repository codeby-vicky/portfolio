import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { profile } from "./src/data/profile.js";

function metadata() {
  const { name, designation, company, site, github, linkedin, specialization, photo } = profile;
  const title = [name, designation, specialization[0]].join(" | ");
  const description = `${name} is an ${designation} at ${company} in ${profile.location}, focused on ${specialization[0]}, enterprise applications, full-stack development and applied AI.`;
  const image = new URL(photo, site).href;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: site,
    image,
    jobTitle: designation,
    worksFor: { "@type": "Organization", name: company },
    sameAs: [github, linkedin],
  };
  const meta = {
    description,
    keywords: [
      name,
      designation,
      ...specialization,
      "Enterprise Software",
      "Java",
      "Python",
      "React",
    ].join(", "),
    "og:title": title,
    "og:description": description,
    "og:type": "profile",
    "og:url": site,
    "og:image": image,
    "og:image:alt": name,
    "twitter:card": "summary",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
  };
  return [
    { tag: "title", children: title },
    { tag: "link", attrs: { rel: "canonical", href: site } },
    ...Object.entries(meta).map(([key, content]) => ({
      tag: "meta",
      attrs: { [key.startsWith("og:") ? "property" : "name"]: key, content },
    })),
    {
      tag: "script",
      attrs: { type: "application/ld+json" },
      children: JSON.stringify(person).replaceAll("<", "\\u003c"),
    },
  ].map((tag) => ({ ...tag, injectTo: "head" }));
}
export default defineConfig({
  plugins: [react(), { name: "profile-metadata", transformIndexHtml: metadata }],
});
