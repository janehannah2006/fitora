import { Link } from 'react-router-dom';

interface FitoraLogoProps {
  to?: string;
}

export function FitoraLogo({ to = '/' }: FitoraLogoProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7626] rounded-md"
      aria-label="FITORA Fitness Club Home"
    >
      <svg
        width="30"
        height="28"
        viewBox="0 0 32 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M5 3H29L25.5 9H11L9.5 13H22.5L19.5 18.5H8L5 27H0L5 3Z" fill="#FF7626" />
        <path d="M21 13H26.5L24 18.5H18.5L21 13Z" fill="#FF9A45" />
      </svg>
      <span className="font-display text-2xl font-extrabold tracking-tight text-white uppercase">
        FITORA
      </span>
    </Link>
  );
}
