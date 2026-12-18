import Link from "next/link";

const sizeClasses = {
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

const textClasses = {
  md: "text-lg",
  lg: "text-2xl",
};

export default function Logo({
  size = "md",
  href = "/",
}: {
  size?: "md" | "lg";
  href?: string;
}) {
  return (
    <Link href={href} className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 48 48"
        className={`${sizeClasses[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect x="2" y="13" width="21" height="22" rx="7" fill="#20A66A" />
        <rect x="25" y="13" width="21" height="22" rx="7" fill="#F2A93B" />
        <circle cx="12.5" cy="24" r="4.5" fill="#F5F7F5" />
        <circle cx="35.5" cy="24" r="4.5" fill="#F5F7F5" />
        <path
          d="M23 24h2"
          stroke="#123B32"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`${textClasses[size]} font-extrabold tracking-widest text-deep`}
      >
        SUPLIO
      </span>
    </Link>
  );
}
