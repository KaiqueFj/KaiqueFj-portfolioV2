import type { Metadata } from "next";

export const site = {
  name: "Kaique Ferraz",
  role: "Software Engineer",
  tagline: "Software built to last.",
  url: "https://kaiquefjdev.netlify.app",
  email: "kaiqueferraz.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/kaique-ferraz-f/",
  github: "https://github.com/KaiqueFj",
  resume: "/Cv/Kaique Ferraz de Jesus - CV - EN.pdf",
  description:
    "I build APIs and web applications, automate production recovery, and apply AI to solve real-world problems engineering problems.",
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = path === "/" ? title : `${title} | ${site.name}`;
  const image = {
    url: "/portfolio-social.png",
    alt: "Kaique Ferraz · Software Engineering, AI Engineering, and Site Reliability Engineering",
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title: socialTitle,
      description,
      url: path,
      images: [{ ...image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
