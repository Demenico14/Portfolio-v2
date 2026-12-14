/**
 * Scrolling is left to the browser: native scroll tracks the wheel and trackpad 1:1,
 * so it never lags or drags. (Lenis smoothing was removed for that reason.)
 */
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
