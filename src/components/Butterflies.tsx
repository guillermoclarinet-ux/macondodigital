import { cn } from "@/lib/utils";

export function Butterflies({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <svg
        className="absolute right-[8%] top-[12%] h-12 w-12 animate-drift text-sun drop-shadow-sm"
        viewBox="0 0 64 64"
        fill="currentColor"
        style={{ animationDelay: "0s" }}
      >
        <path d="M32 30c-6-12-24-16-25-2-1 10 12 17 23 12-5 8-2 18 5 18 8 0 10-11 3-21 10 4 22-3 21-13-2-13-20-8-27 6Z" opacity="0.92" />
        <path d="M32 28v18" stroke="#18251F" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      </svg>
      <svg
        className="absolute left-[5%] top-[42%] h-8 w-8 animate-float text-coral/80"
        viewBox="0 0 64 64"
        fill="currentColor"
        style={{ animationDelay: "1.2s" }}
      >
        <path d="M32 30c-6-12-24-16-25-2-1 10 12 17 23 12-5 8-2 18 5 18 8 0 10-11 3-21 10 4 22-3 21-13-2-13-20-8-27 6Z" />
      </svg>
      <svg
        className="absolute bottom-[18%] right-[18%] h-7 w-7 animate-drift text-cream/80"
        viewBox="0 0 64 64"
        fill="currentColor"
        style={{ animationDelay: "2.4s" }}
      >
        <path d="M32 30c-6-12-24-16-25-2-1 10 12 17 23 12-5 8-2 18 5 18 8 0 10-11 3-21 10 4 22-3 21-13-2-13-20-8-27 6Z" />
      </svg>
    </div>
  );
}
