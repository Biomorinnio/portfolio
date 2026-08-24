import { useState } from 'react';

const CANDIDATE_EXTENSIONS = ['webp', 'jpg', 'jpeg', 'png', 'svg'];

interface ImagePlaceholderProps {
  shape: 'circle' | 'rounded';
  caption: string;
  imageId: string;
  className?: string;
  priority?: boolean;
}

export default function ImagePlaceholder({ shape, caption, imageId, className, priority }: ImagePlaceholderProps) {
  const [attempt, setAttempt] = useState(0);
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-lg';

  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${imageId}.${CANDIDATE_EXTENSIONS[attempt]}`}
      alt={caption}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setAttempt((n) => Math.min(n + 1, CANDIDATE_EXTENSIONS.length - 1))}
      className={`object-cover ${shapeClass} ${className ?? ''}`}
    />
  );
}
