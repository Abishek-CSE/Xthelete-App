import React from 'react';
import { classNames } from '../../utils/formatters';

export default function Container({ children, className = '', size = 'default' }) {
  const widths = {
    narrow: 'max-w-5xl',
    default: 'max-w-7xl',
    wide: 'max-w-[1440px]',
  };
  return (
    <div className={classNames('mx-auto w-full px-4 sm:px-6 lg:px-8', widths[size], className)}>
      {children}
    </div>
  );
}
