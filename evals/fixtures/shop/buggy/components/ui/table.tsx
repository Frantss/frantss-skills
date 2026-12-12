import type { ReactNode } from 'react';

export function Table({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <table className="table">
      {caption ? <caption className="table__caption">{caption}</caption> : null}
      {children}
    </table>
  );
}
