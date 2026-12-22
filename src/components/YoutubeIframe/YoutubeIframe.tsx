import { extractYouTubeId } from '../../lib/utils';

interface YouTubeIframeProps {
  videoId: string;
  nomeReceita: string;
}

export default function YouTubeIframe({ videoId, nomeReceita }: YouTubeIframeProps) {
  const safeId = extractYouTubeId(videoId);
  if (!safeId) {
    return null;
  }

  // Security: use validated 11-char YouTube ID and privacy-enhanced youtube-nocookie domain
  const iframeUrl = `https://www.youtube-nocookie.com/embed/${safeId}`;

  return (
    <iframe
      src={iframeUrl}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      title={`Video receta de ${nomeReceita}`}
    />
  );
}
