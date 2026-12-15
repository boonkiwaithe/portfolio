import { site } from '../site.config';

export type Video = {
  label?: string;
  provider: 'vimeo' | 'youtube' | 'stream';
  id: string;
  aspect: '16:9' | '9:16' | '1:1' | '4:5';
  thumb?: number;
};

/** Player URL, loaded only after a click (facade pattern). */
export function embedUrl(v: Video): string {
  switch (v.provider) {
    case 'vimeo':
      return `https://player.vimeo.com/video/${v.id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
    case 'youtube':
      return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`;
    case 'stream':
      return `https://customer-${site.streamCustomerCode}.cloudflarestream.com/${v.id}/iframe?autoplay=true&preload=auto${
        v.thumb !== undefined ? `&poster=${encodeURIComponent(streamThumb(v))}` : ''
      }`;
  }
}

/** Muted, looping, control-less preview (Stream only), starting at the thumbnail frame. */
export function previewUrl(v: Video): string | null {
  if (v.provider !== 'stream' || !v.id || !site.streamCustomerCode) return null;
  const start = v.thumb !== undefined ? `&startTime=${v.thumb}s` : '';
  return `https://customer-${site.streamCustomerCode}.cloudflarestream.com/${v.id}/iframe?autoplay=true&muted=true&loop=true&controls=false&preload=auto${start}&poster=${encodeURIComponent(streamThumb(v))}`;
}

/** Host thumbnail used when no poster still is supplied. Vimeo has no stable public URL, so it falls back to a placeholder. */
export function hostThumbnail(v: Video): string | null {
  if (!v.id) return null;
  if (v.provider === 'youtube') return `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
  if (v.provider === 'stream' && site.streamCustomerCode) return streamThumb(v);
  return null;
}

export const aspectCss = (a: Video['aspect']) => a.replace(':', ' / ');

/** Stream still at the chosen second, sized for the frame's orientation. */
function streamThumb(v: Video): string {
  const height = v.aspect === '9:16' || v.aspect === '4:5' ? 1280 : 720;
  const time = v.thumb !== undefined ? `time=${v.thumb}s&` : '';
  return `https://customer-${site.streamCustomerCode}.cloudflarestream.com/${v.id}/thumbnails/thumbnail.jpg?${time}height=${height}`;
}
