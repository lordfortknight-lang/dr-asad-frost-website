import { ArrowDownRight } from 'lucide-react'
import { CustomCursor } from '@/components/custom-cursor'
import { PaperParticles } from '@/components/paper-particles'
import { SiteMenu } from '@/components/site-menu'
import { WarpedCardList } from '@/components/warped-card-list'
import { site } from '@/data/site'

export function PersonalSite() {
  return (
    <main className="personal-site" id="home">
      <PaperParticles label={site.accessibility.particles} />
      <CustomCursor label={site.accessibility.cursor} defaultLabel={site.writings.cursorLabel} />
      <header className="personal-header">
        <a aria-label={site.brand.name} className="personal-brand" href={site.links.home}>
          <span className="personal-brand-mark" aria-hidden="true">{site.brand.initials}</span>
          <span className="personal-brand-name">{site.brand.name}</span>
        </a>
        <SiteMenu />
      </header>

      <section aria-labelledby="hero-title" className="ps-section ps-hero" id="home-top">
        <div className="ps-hero-blob ps-hero-blob-one" aria-hidden="true" />
        <div className="ps-hero-blob ps-hero-blob-two" aria-hidden="true" />
        <div className="ps-hero-inner">
          <div className="ps-hero-copy">
            <p className="ps-eyebrow"><span className="ps-eyebrow-dot" aria-hidden="true" />{site.hero.eyebrow}</p>
            <h1 aria-label={`${site.hero.headline} ${site.hero.focus}`} className="ps-hero-title" id="hero-title">
              <span>{site.hero.headline}</span>
              <em>{site.hero.focus}</em>
            </h1>
            <p className="ps-hero-intro">{site.hero.introduction}</p>
            <div className="ps-hero-actions">
              <a className="ps-pill ps-pill-dark" data-cursor={site.writings.cursorLabel} href={site.hero.primaryHref}>{site.hero.primaryAction}<ArrowDownRight aria-hidden="true" className="ps-inline-arrow" size={18} strokeWidth={1.6} /></a>
              <a className="ps-pill ps-pill-light" data-cursor={site.social.cursorLabel} href={site.hero.secondaryHref}>{site.hero.secondaryAction}<ArrowDownRight aria-hidden="true" className="ps-inline-arrow" size={18} strokeWidth={1.6} /></a>
            </div>
          </div>
          <div className="ps-hero-side" aria-hidden="true">
            <span className="ps-hero-side-number">{site.hero.indexNumber}</span>
            <span className="ps-hero-side-line" />
            <span className="ps-hero-side-label">{site.hero.indexLabel}</span>
          </div>
          <a className="ps-scroll-cue" data-cursor={site.social.cursorLabel} href={site.hero.scrollHref}>
            <span className="ps-scroll-cue-dot" aria-hidden="true" />{site.hero.scrollLabel}<span aria-hidden="true">{site.accessibility.downArrow}</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="about-title" className="ps-section ps-about" id="about">
        <div className="ps-section-inner ps-about-layout">
          <div className="ps-about-art" role="img" aria-label={site.about.portraitAlt}>
            <div className="ps-portrait-sun" aria-hidden="true" />
            <div className="ps-portrait-head" aria-hidden="true" />
            <div className="ps-portrait-body" aria-hidden="true" />
            <span className="ps-portrait-stamp">{site.brand.initials}</span>
            <span className="ps-portrait-caption">{site.about.portraitLabel}</span>
          </div>
          <div className="ps-about-copy">
            <p className="ps-eyebrow"><span className="ps-section-index">{site.about.index}</span>{site.about.eyebrow}</p>
            <h2 className="ps-heading" id="about-title">{site.about.heading}</h2>
            <p className="ps-about-body">{site.about.body}</p>
            <p className="ps-about-note"><span aria-hidden="true">{site.accessibility.spark}</span>{site.about.note}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="writings-title" className="ps-section ps-writings" id="writings">
        <div className="ps-section-inner">
          <div className="ps-section-heading">
            <div>
              <p className="ps-eyebrow"><span className="ps-section-index">{site.writings.index}</span>{site.writings.eyebrow}</p>
              <h2 className="ps-heading" id="writings-title">{site.writings.heading}</h2>
            </div>
            <p className="ps-section-description">{site.writings.description}</p>
          </div>
          <WarpedCardList cursorLabel={site.writings.cursorLabel} items={site.writings.cards} />
        </div>
      </section>

      <section aria-labelledby="social-title" className="ps-section ps-social" id="social">
        <div className="ps-section-inner">
          <div className="ps-section-heading">
            <div>
              <p className="ps-eyebrow"><span className="ps-section-index">{site.social.index}</span>{site.social.eyebrow}</p>
              <h2 className="ps-heading" id="social-title">{site.social.heading}</h2>
            </div>
            <p className="ps-section-description">{site.social.description}</p>
          </div>
          <WarpedCardList cursorLabel={site.social.cursorLabel} items={site.social.links} />
        </div>
      </section>

      <section aria-labelledby="projects-title" className="ps-section ps-projects" id="projects">
        <div className="ps-section-inner">
          <div className="ps-section-heading">
            <div>
              <p className="ps-eyebrow"><span className="ps-section-index">{site.projects.index}</span>{site.projects.eyebrow}</p>
              <h2 className="ps-heading" id="projects-title">{site.projects.heading}</h2>
            </div>
            <p className="ps-section-description">{site.projects.description}</p>
          </div>
          <WarpedCardList cursorLabel={site.projects.cursorLabel} items={site.projects.cards} />
        </div>
      </section>

      <section aria-labelledby="contact-title" className="ps-section ps-contact" id="contact">
        <div className="ps-section-inner ps-contact-inner">
          <p className="ps-eyebrow"><span className="ps-section-index">{site.contact.index}</span>{site.contact.eyebrow}</p>
          <h2 className="ps-contact-heading" id="contact-title">{site.contact.heading}</h2>
          <p className="ps-contact-description">{site.contact.description}</p>
          <a className="ps-contact-email" data-cursor={site.social.cursorLabel} href={site.contact.emailHref}>
            <span>{site.contact.emailLabel}</span><span aria-hidden="true"><ArrowDownRight size={24} strokeWidth={1.4} /></span>
          </a>
          <div className="ps-contact-socials">
            <span>{site.contact.socialLabel}</span>
            {site.social.links.map((link) => (
              <a data-cursor={site.social.cursorLabel} href={link.href} key={link.title} rel="noreferrer" target="_blank">{link.title}</a>
            ))}
          </div>
          <footer className="ps-footer">
            <a aria-label={site.contact.backToTop} href={site.links.home}>{site.brand.name}<span aria-hidden="true">{site.accessibility.upArrow}</span></a>
            <span>{site.contact.footerNote}</span>
            <a href={site.links.home}>{site.contact.backToTop}</a>
          </footer>
        </div>
      </section>
    </main>
  )
}
