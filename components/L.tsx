/** One clipped line of a heading; children slide up into view. */
export default function L({ children }: { children: React.ReactNode }) {
  return (<span className="split-line"><span>{children}</span></span>);
}
