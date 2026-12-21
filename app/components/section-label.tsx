import type { ReactNode } from "react";

type Props = {
  index: string;
  children: ReactNode;
  onBrand?: boolean;
  asHeading?: boolean;
};

export function SectionLabel({ children, onBrand = false, asHeading = false }: Props) {
  const className = `section-label${onBrand ? " section-label--on-brand" : ""} mono-label`;
  return (
    <div className={className}>
      {asHeading ? <h2 className="section-label__heading">{children}</h2> : <span>{children}</span>}
    </div>
  );
}
