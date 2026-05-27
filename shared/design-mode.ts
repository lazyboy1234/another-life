/**
 * No-op stub for the create.xyz design-mode runtime.
 * Original lives in the create.xyz monorepo's `shared/` package which wasn't
 * included in this export. We stub it so the dev server boots; the design
 * toolbar feature is just inert.
 */

export type ResolvedElement = {
  element: Element | null;
};

export type StyleInfo = {
  className: string;
  styles: Record<string, string> | null;
};

export type GetStyleInfo = (resolved: ResolvedElement) => StyleInfo;

/**
 * No-op: returns a `reselect` function that does nothing.
 * The real implementation wires up the visual editor toolbar.
 */
export function initDesignMode(_getStyleInfo: GetStyleInfo): () => void {
  return () => {
    /* no-op */
  };
}
