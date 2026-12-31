export type Shape = "round" | "square" | "cat";
export default function Glasses({ shape, className = "" }: { shape: Shape; className?: string }) {
  const lens = shape === "round" ? <><circle cx="22" cy="24" r="15" /><circle cx="68" cy="24" r="15" /></>
    : shape === "square" ? <><rect x="6" y="10" width="30" height="26" rx="7" /><rect x="54" y="10" width="30" height="26" rx="7" /></>
    : <><path d="M6 14c0-3 2-4 5-4h22c3 0 4 3 3 6l-4 14c-1 4-4 6-8 6h-8c-6 0-10-6-10-12z" /><path d="M84 14c0-3-2-4-5-4H57c-3 0-4 3-3 6l4 14c1 4 4 6 8 6h8c6 0 10-6 10-12z" /></>;
  return (
    <svg viewBox="0 0 90 48" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {lens}<path d="M37 22c5-4 11-4 16 0" />
    </svg>
  );
}
