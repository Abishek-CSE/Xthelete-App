import React, { useState } from 'react';
import { classNames } from '../../utils/formatters';

export default function SafeImage({ src, alt, className = '', fallbackLabel = 'XTHLETE' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={classNames(
          'flex items-center justify-center bg-gradient-to-br from-obsidian via-obsidian-700 to-obsidian-600 text-volt/70',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-2xl font-extrabold uppercase tracking-widest">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
