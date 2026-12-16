/**
 * Extracts a validated YouTube video ID from standard YouTube URLs.
 * @param {string} url
 * @returns {string|null}
 */
export function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  let videoId = null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      [videoId] = parsed.pathname.slice(1).split('/');
    } else if (
      host === 'youtube.com'
      || host === 'm.youtube.com'
      || host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v');
      } else {
        const match = parsed.pathname.match(/^\/(?:embed|shorts|v)\/([^/?#]+)/);
        if (match) {
          [, videoId] = match;
        }
      }
    }
  } catch (err) {
    return null;
  }

  if (videoId && /^[a-zA-Z0-9_-]+$/.test(videoId)) {
    return videoId;
  }
  return null;
}

/**
 * Builds a YouTube preview card that switches to an embedded player on click.
 * @param {string} youtubeUrl
 * @param {string} mealTitle
 * @returns {HTMLElement|null}
 */
export function createYouTubeSection(youtubeUrl, mealTitle = 'Meal') {
  const videoId = extractYouTubeId(youtubeUrl);
  if (!videoId) return null;

  const safeTitle = mealTitle || 'Meal';
  const section = document.createElement('div');
  section.className = 'meal-popup-youtube';

  const heading = document.createElement('h3');
  heading.className = 'meal-popup-youtube-title';
  heading.textContent = 'Video Recipe';
  section.appendChild(heading);

  const wrapper = document.createElement('div');
  wrapper.className = 'meal-popup-youtube-wrapper';
  section.appendChild(wrapper);

  const previewBtn = document.createElement('button');
  previewBtn.type = 'button';
  previewBtn.className = 'meal-popup-youtube-preview';
  previewBtn.setAttribute('aria-label', `Play YouTube video for ${safeTitle}`);

  const thumb = document.createElement('img');
  thumb.className = 'meal-popup-youtube-thumb';
  thumb.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  thumb.alt = `${safeTitle} video preview`;
  previewBtn.appendChild(thumb);

  const playBadge = document.createElement('span');
  playBadge.className = 'meal-popup-youtube-play';
  playBadge.setAttribute('aria-hidden', 'true');

  const playIcon = document.createElement('i');
  playIcon.className = 'fa-solid fa-play';
  playBadge.appendChild(playIcon);
  previewBtn.appendChild(playBadge);

  previewBtn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.className = 'meal-popup-youtube-iframe';
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    iframe.title = `${safeTitle} YouTube video`;
    iframe.setAttribute(
      'allow',
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
    );
    iframe.allowFullscreen = true;
    wrapper.replaceChildren(iframe);
  });

  wrapper.appendChild(previewBtn);

  const externalLink = document.createElement('a');
  externalLink.className = 'meal-popup-youtube-link';
  externalLink.href = youtubeUrl.trim();
  externalLink.target = '_blank';
  externalLink.rel = 'noopener noreferrer';
  externalLink.textContent = 'Watch on YouTube';
  section.appendChild(externalLink);

  return section;
}
