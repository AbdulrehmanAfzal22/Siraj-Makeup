'use client';

import { useEffect, useRef, useState } from 'react';
import HighlightLastWord from './HighlightLastWord';
import { useI18n } from './i18n';
import {supabase} from './backend';

const initialPosts = [
  { type: 'p', id: 'DhBKwHyGcJX', title: 'Flórucci Blusher & Contour Palette' },
  { type: 'reel', id: 'DhA3t-ZAzgP', title: 'Flórucci Nail Polish', portrait: true },
  { type: 'p', id: 'Dg3Gn87AgtU', title: 'PWP Hylu Collagen Serum' },
  { type: 'reel', id: 'DgzoSS1Agdk', title: 'Lensme Sensual contact lenses' },
  { type: 'reel', id: 'DgznPDOA2hU', title: 'Siraj Makeup Spa Gel Socks' },
  { type: 'reel', id: 'DgznB8agaZy', title: 'Lavish Elegance 15-piece brush set' },
  { type: 'reel', id: 'DgzmnxwAnNm', title: 'Lanell Hair Bonding Glue' },
];

function permalink({ type, id }) {
  return `https://www.instagram.com/${type}/${id}/`;
}

export default function InstagramGallery() {
  const { t,locale } = useI18n();
  const [posts,setPosts]=useState(initialPosts),[gallery,setGallery]=useState([]);
  useEffect(()=>{supabase.from("siraj_social_posts").select("*").eq("active",true).order("sort_order").then(({data,error})=>{if(!error)setPosts(data||[])});supabase.from("siraj_love_gallery").select("*").eq("active",true).order("sort_order").then(({data})=>setGallery(data||[]))},[]);
  const rail = useRef(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const [active, setActive] = useState(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = rail.current;
    function updateEdges() {
      const start = track.scrollLeft < 2;
      const end = track.scrollWidth - track.clientWidth - track.scrollLeft < 2;
      setEdges(current => current.start === start && current.end === end ? current : { start, end });
    }
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener('scroll', updateEdges, { passive: true });
    updateEdges();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateEdges);
    };
  }, []);

  function scroll(direction) {
    const track = rail.current;
    const [first, second] = track.children;
    if(!first||!second)return;
    const distance = second.offsetLeft - first.offsetLeft;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: distance * direction, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  function showPost(post, event) {
    opener.current = event.currentTarget;
    setActive(post);
    dialog.current.showModal();
  }

  return (
    <section className="instagram" id="gallery" aria-labelledby="gallery-title">
      <span className="section-wave instagram-wave" aria-hidden="true"></span>
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('followAlong')}</p>
            <h2 id="gallery-title"><HighlightLastWord text={t('fromInstagram')}/></h2>
          </div>
          <div className="social-controls">
            <button className="icon-button" type="button" aria-label={t('previousPost')} aria-controls="social-rail" disabled={edges.start} onClick={() => scroll(-1)}>‹</button>
            <button className="icon-button" type="button" aria-label={t('nextPost')} aria-controls="social-rail" disabled={edges.end} onClick={() => scroll(1)}>›</button>
          </div>
        </div>
        <div ref={rail} className="social-rail" id="social-rail" role="region" tabIndex={0} aria-label={t('instagramPosts')}>
          {posts.map(post => {
            const isReel = post.type === 'reel';
            const label = isReel ? t('watchReel') : t('viewPost');
            return (
              <article className="social-card" key={post.id}>
                <button className="social-cover" type="button" onClick={event => showPost(post, event)}
                  aria-haspopup="dialog" aria-label={`${label} – ${post.title}`}>
                  <img src={post.cover||`https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/instagram/${post.id}.jpg`} alt={post.title}
                    className={post.portrait ? 'portrait-cover' : undefined} fetchPriority="low" decoding="async" />
                </button>
                <div className="social-caption">
                  <a href={permalink(post)} target="_blank" rel="noopener noreferrer" aria-label={`${t('openInstagram')} – ${post.title}`}>
                    {t('openInstagram')}
                    {isReel && <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 4.8v14.4a1 1 0 0 0 1.54.84l11.2-7.2a1 1 0 0 0 0-1.68l-11.2-7.2A1 1 0 0 0 6 4.8Z" /></svg>}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {gallery.length>0&&<div className="shell siraj-love"><h2><HighlightLastWord text={locale==='ar'?'صور عملائنا':locale==='ml'?'ഉപഭോക്തൃ ഗാലറി':'Customer gallery'}/></h2><div className="siraj-love-grid">{gallery.map(g=><figure key={g.id}><img src={g.cover} alt={g.title} loading="lazy"/><figcaption>{g.title}</figcaption></figure>)}</div></div>}
      <dialog ref={dialog} className="item-dialog instagram-dialog" aria-labelledby="instagram-preview-title" onClose={() => {
        setActive(null);
        opener.current?.focus();
      }}>
        <header className="dialog-header">
          <h2 id="instagram-preview-title"><HighlightLastWord text={active?.type === 'reel' ? t('instagramReel') : t('instagramPost')} /></h2>
          <form method="dialog"><button autoFocus className="icon-button" type="submit" aria-label={t('closePreview')}>×</button></form>
        </header>
        {active && <>
          <iframe className="instagram-embed" src={`${permalink(active)}embed/`} title="Siraj Makeup Instagram preview" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          <div className="social-caption">
            <a href={permalink(active)} target="_blank" rel="noopener noreferrer">{t('openInstagram')}</a>
          </div>
        </>}
      </dialog>
    </section>
  );
}
