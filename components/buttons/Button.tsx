/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/appointments">Book a visit</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   Viewfinder (from kopp's "11 buttons", Pools): a square-cornered
   label framed by four brass corner marks, like a brass plaque. On
   hover the corners open outwards, the plate fills with brass and the
   arrow slides through and out the other side.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: "bg-brand text-[#fafaf7] hover:bg-accent hover:text-brand",
  sage: "bg-accent text-brand hover:bg-brand hover:text-[#fafaf7]",
  light: "bg-[#fafaf7] text-brand hover:bg-accent",
  ghost: "bg-transparent text-current hover:bg-accent hover:text-brand",
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group relative inline-flex items-center gap-3 font-medium transition-colors duration-500 ease-site ${size === "lg" ? "min-h-14 px-7 text-[17px]" : "min-h-12 px-5 text-[15px]"} ${V[variant]}`;
}

const CORNER = "pointer-events-none absolute size-3 border-accent transition-transform duration-500 ease-site";
const ARROW = (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const inner = (
    <>
      <span aria-hidden="true" className={`${CORNER} -left-1.5 -top-1.5 border-l-2 border-t-2 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5`} />
      <span aria-hidden="true" className={`${CORNER} -right-1.5 -top-1.5 border-r-2 border-t-2 group-hover:-translate-y-1.5 group-hover:translate-x-1.5`} />
      <span aria-hidden="true" className={`${CORNER} -bottom-1.5 -left-1.5 border-b-2 border-l-2 group-hover:-translate-x-1.5 group-hover:translate-y-1.5`} />
      <span aria-hidden="true" className={`${CORNER} -bottom-1.5 -right-1.5 border-b-2 border-r-2 group-hover:translate-x-1.5 group-hover:translate-y-1.5`} />
      <span className="py-2">{children}</span>
      {arrow && (
        <span aria-hidden="true" className="relative block size-4 overflow-hidden">
          <span className="absolute inset-0 transition-transform duration-500 ease-site group-hover:translate-x-[150%]">{ARROW}</span>
          <span className="absolute inset-0 -translate-x-[150%] transition-transform duration-500 ease-site group-hover:translate-x-0">{ARROW}</span>
        </span>
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
