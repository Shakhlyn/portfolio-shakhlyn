import type { ReactElement, ReactNode } from 'react';

interface CaseStudyBlockProps {
  /** Unique within the page; used for the heading id. */
  id: string;
  title: string;
  children: ReactNode;
}

/**
 * One section of a case study, on the same grid as the home page's sections:
 * heading in the first of four columns from `lg`, content in the other three,
 * a rule above. A reader moving from the home page to a case study keeps the
 * same reading line.
 */
export const CaseStudyBlock = ({
  id,
  title,
  children,
}: CaseStudyBlockProps): ReactElement => (
  <section
    aria-labelledby={`${id}-heading`}
    className="border-t border-border pt-6 lg:grid lg:grid-cols-4 lg:gap-12"
  >
    <h2 id={`${id}-heading`} className="text-h3 text-fg md:text-h3-md">
      {title}
    </h2>
    <div className="mt-3 max-w-content lg:col-span-3 lg:mt-0.5">{children}</div>
  </section>
);
