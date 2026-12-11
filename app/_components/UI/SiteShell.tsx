import { ArrowUp, Download, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { site } from "@/app/data/site";

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="site-width header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">KF</span>
          {site.name}
        </Link>
        <nav aria-label="Primary" className="primary-nav">
          <Link href="/#about">About</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#selected-work">Work</Link>
          <Link href="/#contact" className="header-contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-inner">
        <div className="footer-identity">
          <p>{site.name}</p>
          <p>{site.tagline}</p>
        </div>
        <nav className="footer-links" aria-label="Professional links">
          <a className="text-link" href={site.github}><Github size={16} aria-hidden="true" /> GitHub</a>
          <a className="text-link" href={site.linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          <a className="text-link" href={`mailto:${site.email}`}><Mail size={16} aria-hidden="true" /> {site.email}</a>
          <a className="text-link" href={site.resume} download><Download size={16} aria-hidden="true" /> Download résumé</a>
        </nav>
        <div className="footer-end">
          <small>© {new Date().getUTCFullYear()} {site.name}</small>
          <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
