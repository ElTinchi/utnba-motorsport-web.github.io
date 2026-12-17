import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageShell from '../components/PageShell.jsx';
import EditorialReveal from '../components/EditorialReveal.jsx';
import contentJson from '../data/news.json?raw';
import '../styles/news.css';

const content = JSON.parse(contentJson.replace(/^\uFEFF/, ''));

function StoryPhotos({ post, labels, featured }) {
  const photos = [{ src: post.image, alt: post.imageAlt }, ...(post.gallery || [])];
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const touch = useRef(null);
  const move = delta => setIndex(i => (i + delta + photos.length) % photos.length);
  const active = photos[index];

  return <div className="news-photos" role="group" aria-label={post.title}>
    {photos.map((photo, i) => (
      <button key={photo.src} type="button" aria-label={`${labels.expand} — ${photo.alt}`}
        onClick={() => { setIndex(i); dialog.current.showModal(); }}>
        <img src={photo.src} alt={photo.alt} loading={featured && !i ? 'eager' : 'lazy'} decoding="async" />
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
        </svg>
      </button>
    ))}
    <dialog className="news-viewer" ref={dialog} aria-label={post.title}
      onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft') move(-1);
      }}
      onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
      onTouchEnd={e => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        if (Math.abs(dx) > Math.max(50, Math.abs(e.changedTouches[0].clientY - start.clientY))) move(dx < 0 ? 1 : -1);
      }}>
      <button type="button" aria-label={labels.close} onClick={() => dialog.current.close()}>×</button>
      <img src={active.src} alt={active.alt} loading="lazy" />
      <div className="news-viewer__controls">
        {photos.length > 1 && <button type="button" aria-label={labels.prev} onClick={() => move(-1)}>‹</button>}
        <span aria-live="polite">{photos.length > 1 && <b>{index + 1} / {photos.length} </b>}{active.alt}</span>
        {photos.length > 1 && <button type="button" aria-label={labels.next} onClick={() => move(1)}>›</button>}
      </div>
    </dialog>
  </div>;
}

function NewsArticle({ post, labels, featured = false }) {
  const [shareStatus, setShareStatus] = useState('');
  const [manualUrl, setManualUrl] = useState('');
  const [sharing, setSharing] = useState(false);

  async function sharePost() {
    const url = new URL(window.location.pathname, window.location.origin);
    url.hash = post.id;
    const link = url.href;
    setShareStatus('');
    setManualUrl('');
    setSharing(true);
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: post.title, url: link });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(link);
        setShareStatus('copied');
      } catch {
        setManualUrl(link);
        setShareStatus('manualCopy');
      }
    } finally {
      setSharing(false);
    }
  }

  return (
    <article id={post.id} className="news-story" aria-labelledby={`${post.id}-title`}>
      {post.image ? <StoryPhotos post={post} labels={labels} featured={featured} /> :
        <div className="news-story__visual" aria-hidden="true">
          <span className="news-story__edition">UTN BA / MOTORSPORT</span>
          <strong className="news-story__number">{post.mark}</strong>
          <span className="news-story__year">{post.year}</span>
        </div>}
      <div className="news-story__body">
        <div className="news-story__meta">
          <span>{featured ? labels.latest : post.category}</span>
          {post.dateTime ? <time dateTime={post.dateTime}>{post.date}</time> : <span>{post.date}</span>}
        </div>
        <h2 id={`${post.id}-title`}><a href={`#${post.id}`}>{post.title}</a></h2>
        {post.paragraphs.map((paragraph, index) => <p key={index}>{paragraph.split(/(ABB|UTN Buenos Aires)/g).map((part, partIndex) => part === 'ABB' ? <a key={partIndex} href="https://www.linkedin.com/company/abb/" target="_blank" rel="noopener noreferrer"><strong>ABB</strong></a> : part === 'UTN Buenos Aires' ? <a key={partIndex} href="https://www.linkedin.com/company/utn--regional-ba/" target="_blank" rel="noopener noreferrer"><strong>UTN Buenos Aires</strong></a> : part)}</p>)}
        <div className="news-story__sharing">
        {post.instagramUrl && <a className="news-story__source" href={post.instagramUrl} target="_blank" rel="noopener noreferrer">{post.instagramLabel || labels.instagram} <span aria-hidden="true">↗</span></a>}
        {post.sourceUrl && <a className="news-story__source" href={post.sourceUrl} target="_blank" rel="noopener noreferrer">{post.sourceLabel || labels.source} ↗</a>}
          <button type="button" className="news-story__share" onClick={sharePost} disabled={sharing} aria-label={`${labels.share}: ${post.title}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>
            {labels.share}
          </button>
          <span role="status" className="news-story__share-status">{shareStatus ? labels[shareStatus] : ''}</span>
          {manualUrl && <input className="news-story__share-url" aria-label={labels.copyLink} value={manualUrl} readOnly onFocus={event => event.target.select()} />}
        </div>
      </div>
    </article>
  );
}

export default function News() {
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || 'es').split('-')[0];
  const { labels, posts } = content[language] || content.es;
  return (
    <PageShell wide kicker={labels.kicker} title={labels.title} intro={labels.intro}>
      <div className="shell-block news-journal">
        <EditorialReveal className="news-featured-reveal"><NewsArticle post={posts[0]} labels={labels} featured /></EditorialReveal>
        <div className="news-journal__heading"><h2>{labels.archive}</h2><span>2025 — 2026</span></div>
        <div className="news-grid">{posts.slice(1).map(post => <EditorialReveal key={post.id}><NewsArticle post={post} labels={labels} /></EditorialReveal>)}</div>
        <aside className="news-social">
          <div><span className="news-social__label">PADDOCK / UTN BA</span><h2>{labels.socialTitle}</h2><p>{labels.socialText}</p></div>
          <a className="btn btn--primary" href="https://www.instagram.com/utnbamotorsport/" target="_blank" rel="noopener noreferrer">{labels.socialButton} <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </PageShell>
  );
}
