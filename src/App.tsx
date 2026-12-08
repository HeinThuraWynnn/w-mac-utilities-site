import { useEffect, useLayoutEffect, useRef } from 'react';
import privacy from '../legal/Privacy.txt?raw';
import terms from '../legal/Terms.txt?raw';
import { site } from './site.config';
import { Share } from './share';
import { SupportPage } from './support';

const legal = {
  '/privacy/': { title: 'Privacy Policy', text: privacy },
  '/terms/': { title: 'Terms of Service', text: terms },
};

function Header() {
  const header = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = header.current;
    if (!element) return;
    const root = document.documentElement;
    const updateHeight = () => root.style.setProperty('--header-height', `${element.offsetHeight}px`);
    const observer = new ResizeObserver(updateHeight);
    updateHeight();
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--header-height');
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <header ref={header} className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="/" aria-label={`${site.name} home`}>
            <img src={site.media.icon} width="36" height="36" alt="" />
            {site.name}
          </a>
          <nav aria-label="Main navigation">
            <a href="/#markup">Screenshot &amp; Markup</a>
            <a href="/#recording">Recording</a>
            <a href="/#ocr">OCR &amp; Translation</a>
            {site.media.demo && <a href="/#demo">Demo</a>}
            <a href="/#download">{site.release ? "Download" : "Availability"}</a>
          </nav>
        </div>
      </header>
    </>
  );
}

function Footer() {
  const { links, developer } = site;
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img src={site.media.icon} width="36" height="36" alt="" />
          <div><strong>{site.name}</strong><p>Artfully Crafted by <a href={developer.url}>Thomaz @ {developer.name}</a>.</p></div>
        </div>
        <nav aria-label="Footer">
          {links.support && <a href={links.support}>Support</a>}
          {links.privacy && <a href={links.privacy}>Privacy Policy</a>}
          {links.terms && <a href={links.terms}>Terms of Service</a>}
          {links.coffee && <a href={links.coffee}>Buy Me a Coffee</a>}
          <Share />
        </nav>
      </div>
    </footer>
  );
}

const recordingSteps = [
  ['Set up', 'Choose whether to include system audio, your microphone, or your webcam.'],
  ['Record', 'Use the floating controls to pause and resume. Drag the webcam overlay to move it, drag its corner to resize it, and switch between circle and square frames.'],
  ['Review', 'Trim the recording, rename it, and save or share the result.'],
];

function WorkflowDemo() {
  const demo = site.media.demo;
  if (!demo) return null;
  const { walkthrough } = demo;
  return (
    <section className="section workflow-demo" id="demo" aria-labelledby="demo-title">
      <div className="wrap workflow-layout" data-reveal>
        <div>
          <h2 id="demo-title">See the full workflow</h2>
          <p>Watch a selected-area screenshot become editable text and then a translation. The second half covers screen recording, webcam frames, and trimming.</p>
          <details className="workflow-details">
            <summary>Walkthrough chapters</summary>
            <ol>
              <li><strong>0:06–0:18.</strong> Open the museum notice, press Option + S, and select the text you want to capture.</li>
              <li><strong>0:18–0:30.</strong> Open OCR in Screenshot Markup, check the editable text, and click Copy Original.</li>
              <li><strong>0:30–0:46.</strong> Open the floating Translate button, paste the text, choose Arabic (Saudi Arabia), and copy the translated result.</li>
              <li><strong>0:46–0:58.</strong> Set your recording options, start Screen Recording, and choose a window or display.</li>
              <li><strong>0:58–1:14.</strong> Enable the webcam, switch between Circle and Square frames, and stop the recording. The webcam feed is illustrated.</li>
              <li><strong>1:14–1:27.</strong> Adjust both trim handles in Recording Review, apply Trim, and save the shortened MP4.</li>
            </ol>
          </details>
        </div>
        <figure>
          <video controls playsInline preload="none" poster={walkthrough.poster} aria-label="Full capture, translation, and recording walkthrough">
            <source src={walkthrough.src} type="video/mp4" />
            <a href={walkthrough.src}>Open the full walkthrough</a>
          </video>
          <figcaption>90-second walkthrough</figcaption>
        </figure>
      </div>
    </section>
  );
}

function LandingPage() {
  const { headline, description, media, release, minimumMacOS } = site;
  const preview = media.demo?.preview;
  const landing = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!landing.current || !('IntersectionObserver' in window)) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) return;
    const targets = [...landing.current.querySelectorAll<HTMLElement>('[data-reveal]')];
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute('data-reveal-pending');
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -4% 0px' });

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.setAttribute('data-reveal-pending', '');
      observer.observe(target);
    }
    return () => {
      observer.disconnect();
      for (const target of targets) target.removeAttribute('data-reveal-pending');
    };
  }, []);

  return (
    <main ref={landing} className="landing" id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{headline}</h1>
            <p className="hero-description">{description}</p>
            <div className="actions hero-actions">
              <a className="button glass-button" href={release?.url ?? (media.demo ? '#demo' : '#markup')}>
                <span className="record-dot" aria-hidden="true" />
                {release ? 'Download for Mac' : 'See how it works'}
              </a>
              <a className="button demo-link" href={release || media.demo ? '#markup' : '#download'}>
                {release || media.demo ? 'Explore features' : 'View availability'}
              </a>
            </div>
            {!release && <p className="hero-status">Private beta · macOS {minimumMacOS}+</p>}
          </div>
          {(preview || media.hero) && (
            <figure className="product-shot">
              <div className="glass-stage-no">
                <div className="glass-reflection" aria-hidden="true" />
                <div className="glass-window">
                  {preview ? (
                    <video controls playsInline preload="none" poster={preview.poster} aria-label="28-second W Mac Utilities feature preview" aria-describedby="hero-media-caption">
                      <source src={preview.src} type="video/mp4" />
                    </video>
                  ) : media.hero && <img {...media.hero} fetchPriority="high" />}
                </div>
              </div>
              <figcaption id="hero-media-caption">
                {preview ? '28 seconds · Capture, OCR, translation, screen recording, webcam frames, and trimming.' : 'Screenshot Markup’s editable OCR result'}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <WorkflowDemo />

      <section className="section feature-section" id="markup" aria-labelledby="markup-title">
        <div className="wrap feature-layout" data-reveal>
          <div>
            <h2 id="markup-title">Screenshot &amp; Markup</h2>
            <ol className="capture-steps">
              <li><strong>Capture.</strong> Select an area or grab the full screen.</li>
              <li><strong>Mark up.</strong> Point things out with arrows or text, and blur or pixelate private details before sharing the image.</li>
              <li><strong>Read and translate.</strong> Open OCR from Markup, edit the extracted text, and copy the original or the translation.</li>
            </ol>
          </div>
          <div className="detail-card">
            <h3>Keep or share the result</h3>
            <p>Copy it to the clipboard, share it from the app, or export it as PNG, JPG, or PDF.</p>
          </div>
        </div>
      </section>

      <section className="section recording" id="recording" aria-labelledby="recording-title">
        <div className="wrap" data-reveal>
          <h2 id="recording-title">Screen Recording</h2>
          {media.recording && <img className="recording-shot" {...media.recording} loading="lazy" />}
          <ol className="recording-steps">
            {recordingSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section text-tools" id="ocr" aria-labelledby="ocr-title">
        <div className="wrap feature-layout" data-reveal>
          <div>
            <h2 id="ocr-title">Editable OCR and translation</h2>
            <p>Apple Vision reads text from images on your Mac. In Screenshot Markup, edit the extracted text, see it alongside its translation, and copy either result. For text you already have, open the Translate tab or use the floating Translate button. Translation runs on-device for supported language pairs.</p>
            <div className="detail-card">
              <h3>Menu bar and shortcuts</h3>
              <p>Open capture controls from the macOS menu bar. Set global shortcuts to take screenshots, start video recording, or toggle the webcam.</p>
            </div>
          </div>
          <figure className="ocr-shot">
            <img {...media.translation} loading="lazy" />
            <figcaption>Original text and its Arabic translation in the Translate tab</figcaption>
          </figure>
        </div>
      </section>

      <section className="section download" id="download" aria-labelledby="download-title">
        <div className="wrap" data-reveal>
          <h2 id="download-title">{release ? "Download for Mac" : "Availability"}</h2>
          {!release && <p className="release-status">Currently in private beta.</p>}
          <p>{release ? 'Requires' : 'The current test build requires'} macOS {minimumMacOS} or later{release ? '.' : ' and an Apple Silicon Mac.'}</p>
          {release && (
            <>
              {release.version && <p>Version {release.version}</p>}
              {release.architectures.length > 0 && <p>Supports {release.architectures.join(' and ')}.</p>}
              <div className="actions">
                <a className="button button-primary" href={release.url}>Download W Mac Utilities</a>
                {release.notesUrl && <a className="button button-secondary" href={release.notesUrl}>Release notes</a>}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

function LegalPage({ title, text }: { title: string; text: string }) {
  const [date, introduction, ...sections] = text.trim().split(/\r?\n\r?\n/);
  return (
    <main id="main-content" tabIndex={-1} className="legal section">
      <article className="wrap">
        <h1>{title}</h1>
        <p className="legal-date">{date}</p>
        <p>{introduction}</p>
        {sections.map((section) => {
          const [heading, ...paragraph] = section.split(/\r?\n/);
          return <section key={heading}><h2>{heading}</h2><p>{paragraph.join(' ')}</p></section>;
        })}
      </article>
    </main>
  );
}

export function App({ path }: { path: string }) {
  const legalPage = legal[path as keyof typeof legal];
  return (
    <>
      <Header />
      {legalPage ? <LegalPage {...legalPage} /> : path === '/support/' ? <SupportPage /> : <LandingPage />}
      <Footer />
    </>
  );
}
