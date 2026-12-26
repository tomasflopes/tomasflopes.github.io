import { profile, skills } from "./content";

export const siteUrl = "https://tomasflopes.github.io";

/** Tells search engines who this site is about and which profiles go with it. */
export const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/tomas.jpg`,
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Blip",
    url: "https://www.blip.pt",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Instituto Superior de Engenharia do Porto",
  },
  knowsAbout: skills.flatMap((group) => group.items),
  sameAs: [profile.github, profile.linkedin],
}).replace(/</g, "\\u003c");
