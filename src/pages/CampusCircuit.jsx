import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { DONATE_HREF, ROUTES } from '../routes';
import { TRACK_FILE, CAR_MOD } from '../data/campusCircuit.js';
import '../styles/campus-circuit.css';

const ASSETS = '/assets/circuito';
const PHOTOS = ['recta-principal', 'vista-elevada', 'en-pista', 'puente', 'curva', 'campus'];

function TrackPhoto({ name, alt, hero = false }) {
  return (
    <img
      src={`${ASSETS}/${name}-768.webp`}
      srcSet={`${ASSETS}/${name}-768.webp 768w, ${ASSETS}/${name}.webp 1920w`}
      sizes={hero ? '(min-width: 900px) 68vw, 100vw' : '(min-width: 1000px) 380px, (min-width: 580px) 48vw, 90vw'}
      width="1920"
      height="1080"
      alt={alt}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : undefined}
      decoding="async"
    />
  );
}

function CircuitGallery() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(null);
  const viewer = useRef(null);
  const current = index === null ? null : PHOTOS[index];
  const move = (direction) => setIndex((previous) => (previous + direction + PHOTOS.length) % PHOTOS.length);

  return (
    <section className="campus-circuit__section" aria-labelledby="circuito-galeria">
      <h2 id="circuito-galeria">{t('campusCircuit.gallery')}</h2>
      <ul className="campus-circuit__gallery" role="list">
        {PHOTOS.map((name, photoIndex) => (
          <li key={name}>
            <button type="button" aria-haspopup="dialog"
              aria-label={t('campusCircuit.enlarge', { photo: t(`campusCircuit.photos.${name}.title`) })}
              onClick={() => { setIndex(photoIndex); viewer.current.showModal(); }}>
              <TrackPhoto name={name} alt={t(`campusCircuit.photos.${name}.alt`)} />
              <span className="campus-circuit__caption">
                {t(`campusCircuit.photos.${name}.title`)}
                <span aria-hidden="true">↗</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog className="campus-circuit__viewer" ref={viewer} aria-labelledby="circuito-galeria"
        onClose={() => setIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) viewer.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
        <button type="button" className="campus-circuit__close" aria-label={t('campusCircuit.close')}
          onClick={() => viewer.current.close()}>×</button>
        {current && (
          <img src={`${ASSETS}/${current}.webp`} width="1920" height="1080"
            alt={t(`campusCircuit.photos.${current}.alt`)} />
        )}
        <div className="campus-circuit__viewer-controls">
          <button type="button" aria-label={t('campusCircuit.previous')} onClick={() => move(-1)}>‹</button>
          <span aria-live="polite">{current && t(`campusCircuit.photos.${current}.title`)}</span>
          <button type="button" aria-label={t('campusCircuit.next')} onClick={() => move(1)}>›</button>
        </div>
      </dialog>
    </section>
  );
}

export default function CampusCircuit() {
  const { t } = useTranslation();

  return (
    <article className="campus-circuit">
      <header className="campus-circuit__hero">
        <div className="campus-circuit__hero-photo">
          <TrackPhoto name="recta-principal" alt={t('campusCircuit.photos.recta-principal.alt')} hero />
        </div>
        <div className="campus-circuit__intro">
          <p className="campus-circuit__eyebrow">UTN BA Motorsport / Assetto Corsa</p>
          <h1>{t('campusCircuit.title')}</h1>
          <p className="campus-circuit__lede">{t('campusCircuit.lede')}</p>
          <div className="campus-circuit__actions">
            <a href={TRACK_FILE} className="btn btn--primary">
              {t('campusCircuit.download')} <span aria-hidden="true">↓</span>
            </a>
            <a href="#instalacion" className="campus-circuit__text-link">{t('campusCircuit.installLink')}</a>
          </div>
          <p className="campus-circuit__file">{t('campusCircuit.archive')}</p>
          <a href={DONATE_HREF} className="btn campus-circuit__donate">
            {t('campusCircuit.donate')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className="campus-circuit__content">
        <dl className="campus-circuit__track">
          <div className="campus-circuit__layout">
            <img src={`${ASSETS}/pulqui.png`} width="229" height="160" alt="" decoding="async" />
            <div><dt>{t('campusCircuit.layout')}</dt><dd>Pulqui</dd></div>
          </div>
          <div><dt>{t('campusCircuit.length')}</dt><dd>950 m</dd></div>
          <div><dt>{t('campusCircuit.pits')}</dt><dd>12</dd></div>
        </dl>
        <section className="campus-circuit__section campus-circuit__story" aria-labelledby="circuito-historia">
          <h2 id="circuito-historia">{t('campusCircuit.storyTitle')}</h2>
          <div>
            <p>{t('campusCircuit.story')}</p>
            <p className="campus-circuit__credit">{t('campusCircuit.credit')}</p>
            <Link to={ROUTES.car} className="campus-circuit__text-link">
              {t('campusCircuit.teamCar')} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
        <CircuitGallery />
        <section id="instalacion" className="campus-circuit__section campus-circuit__setup" aria-labelledby="circuito-instalar">
          <div className="campus-circuit__guide">
            <h2 id="circuito-instalar">{t('campusCircuit.installTitle')}</h2>
            <ol>
              <li><Trans i18nKey="campusCircuit.stepDownload" components={{ download: <a href={TRACK_FILE} /> }} /></li>
              <li><Trans i18nKey="campusCircuit.stepExtract" components={{ folder: <code /> }} /></li>
              <li>{t('campusCircuit.stepPlay')}</li>
            </ol>
          </div>
          <article className="campus-circuit__car">
            <img src={`${ASSETS}/bizkor-01-ev.webp`} width="960" height="540" loading="lazy" decoding="async"
              alt={t('campusCircuit.carAlt')} />
            <div className="campus-circuit__car-copy">
              <p className="campus-circuit__eyebrow">{t('campusCircuit.carLabel')}</p>
              <h3>BIZKOR 01 EV</h3>
              <p>{t('campusCircuit.carDescription')}</p>
              <a href={CAR_MOD} className="campus-circuit__text-link">
                {t('campusCircuit.carDownload')} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>
      </div>
    </article>
  );
}
