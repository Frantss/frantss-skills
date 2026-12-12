import type { ReactNode } from 'react';

type CardProps = {
  title?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function Card({ title, footer, children }: CardProps) {
  return (
    <section className="card">
      {title ? <h2 className="card__title">{title}</h2> : null}
      <div className="card__body">{children}</div>
      {footer ? <footer className="card__footer">{footer}</footer> : null}
    </section>
  );
}
