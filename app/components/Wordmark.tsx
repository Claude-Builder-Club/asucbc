export interface WordmarkProps {
  className?: string;
}

/** "Anthropic @ ASU" in the header: one handwritten line, one size */
export default function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span
      className={`font-script font-bold text-[2.125rem] leading-none whitespace-nowrap ${className}`}
    >
      Anthropic @ ASU
    </span>
  );
}
