export interface SectionProps {
  /**
   * Must be unique across the whole site, not just the page: Next.js keeps the previous
   * page mounted (hidden) after a navigation, so a repeated id would break jump links.
   */
  id: string;
  /** Use "h1" when the section opens a page. */
  headingLevel?: "h1" | "h2";
}
