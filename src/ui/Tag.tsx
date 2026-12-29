import { JSX, ReactNode } from 'react';

const Tag = ({ children }: { children: ReactNode }): JSX.Element => (
  <span className="bg-tag text-ink/80 inline-block rounded px-2 py-0.5 text-xs font-medium">
    {children}
  </span>
);

export default Tag;
