/**
 * @jest-environment jsdom
 */
import { extractYouTubeId, createYouTubeSection } from '../youtube-video.js';
import showPopupComment from '../show-popup-comment.js';

describe('extractYouTubeId', () => {
  test('extracts ID from standard watch URL', () => {
    expect(extractYouTubeId('https://www.youtube.com/watch?v=lrcUixJEPK0')).toBe('lrcUixJEPK0');
  });

  test('extracts ID from youtu.be, embed, and shorts URLs', () => {
    expect(extractYouTubeId('https://youtu.be/lrcUixJEPK0?t=15')).toBe('lrcUixJEPK0');
    expect(extractYouTubeId('https://www.youtube.com/embed/lrcUixJEPK0')).toBe('lrcUixJEPK0');
    expect(extractYouTubeId('https://www.youtube.com/shorts/lrcUixJEPK0')).toBe('lrcUixJEPK0');
  });

  test('returns null for empty, non-YouTube, or unsafe URLs', () => {
    expect(extractYouTubeId('')).toBeNull();
    expect(extractYouTubeId(null)).toBeNull();
    expect(extractYouTubeId('https://example.com/watch?v=lrcUixJEPK0')).toBeNull();
    expect(extractYouTubeId('ftp://youtube.com/watch?v=lrcUixJEPK0')).toBeNull();
  });
});

describe('createYouTubeSection', () => {
  test('renders thumbnail preview and switches to iframe on click', () => {
    const section = createYouTubeSection('https://www.youtube.com/watch?v=lrcUixJEPK0', 'kabse');
    expect(section).not.toBeNull();

    const thumb = section.querySelector('.meal-popup-youtube-thumb');
    expect(thumb).not.toBeNull();
    expect(thumb.src).toBe('https://img.youtube.com/vi/lrcUixJEPK0/hqdefault.jpg');

    const link = section.querySelector('.meal-popup-youtube-link');
    expect(link.href).toBe('https://www.youtube.com/watch?v=lrcUixJEPK0');

    expect(section.querySelector('iframe')).toBeNull();

    const previewBtn = section.querySelector('.meal-popup-youtube-preview');
    previewBtn.click();

    const iframe = section.querySelector('iframe.meal-popup-youtube-iframe');
    expect(iframe).not.toBeNull();
    expect(iframe.src).toBe('https://www.youtube.com/embed/lrcUixJEPK0?autoplay=1');
    expect(section.querySelector('.meal-popup-youtube-preview')).toBeNull();
  });

  test('returns null when YouTube URL is missing or invalid', () => {
    expect(createYouTubeSection('', 'kabse')).toBeNull();
    expect(createYouTubeSection(null, 'kabse')).toBeNull();
  });
});

describe('showPopupComment YouTube and ingredients integration', () => {
  beforeEach(() => {
    document.body.innerHTML = '<header></header>';
    global.fetch = jest.fn(() => Promise.resolve({
      json: () => Promise.resolve({
        meals: [
          {
            idMeal: '53220',
            strMeal: 'kabse',
            strMealAlternate: null,
            strCategory: 'Chicken',
            strArea: 'Saudi Arabian',
            strCountry: 'Saudi Arabia',
            strInstructions: 'Cook chicken and rice.',
            strMealThumb: 'https://www.themealdb.com/images/media/meals/utqnjv1763598650.jpg',
            strTags: null,
            strYoutube: 'https://www.youtube.com/watch?v=lrcUixJEPK0',
            strIngredient1: 'Chicken',
            strIngredient2: 'Rice',
            strIngredient3: ' ',
          },
        ],
      }),
    }));
  });

  test('displays ingredients without YouTube URL and renders YouTube preview', async () => {
    await showPopupComment('53220');

    const ingredientNames = Array.from(document.querySelectorAll('.Ingredients ul li h3'))
      .map((el) => el.textContent);
    expect(ingredientNames).toEqual(['Chicken', 'Rice']);

    const thumb = document.querySelector('.meal-popup-youtube-thumb');
    expect(thumb).not.toBeNull();
    expect(thumb.src).toBe('https://img.youtube.com/vi/lrcUixJEPK0/hqdefault.jpg');

    document.querySelector('.meal-popup-youtube-preview').click();
    const iframe = document.querySelector('.meal-popup-youtube-iframe');
    expect(iframe).not.toBeNull();
    expect(iframe.src).toBe('https://www.youtube.com/embed/lrcUixJEPK0?autoplay=1');
  });
});
