import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/#top"
      aria-label="MotorMarkt kezdőlap"
      className="focus-ring flex items-center gap-2 rounded-md font-display text-xl font-extrabold tracking-tight"
    >
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-md bg-violet-blue text-white"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current stroke-[2.5]"
        >
          <path
            d="M3 14.5 5.5 9h13L21 14.5M5 14h14v4.5a1 1 0 0 1-1 1h-1.5v-2h-9v2H6a1 1 0 0 1-1-1zM7.5 14.5h.01M16.5 14.5h.01"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-violet-blue">MotorMarkt</span>
    </Link>
  );
}
