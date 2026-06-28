import type { ReactNode } from 'react';

type SectionToggleProps = {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export default function SectionToggle({ title, isOpen, onToggle, children }: SectionToggleProps) {
  return (
    <section className="sidebar-section">
      <button className="section-toggle" type="button" onClick={onToggle} aria-expanded={isOpen}>
        <span>{title}</span>
        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen ? <div className="section-body">{children}</div> : null}
    </section>
  );
}
