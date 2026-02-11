import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 300 60"
            fill="none"
            className={cn("w-auto h-8", className)}
            aria-label="DREAMANIA CODE Logo"
        >
            <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6D28D9" />
                    <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
            </defs>

            {/* Icon: Abstract Code brackets / Node */}
            <path
                d="M15 10 L5 30 L15 50"
                stroke="url(#logoGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M45 10 L55 30 L45 50"
                stroke="url(#logoGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="30" cy="30" r="5" fill="url(#logoGradient)" />

            {/* Text: DREAMANIA CODE */}
            {/* "DREAMANIA" uses currentColor to adapt to theme (text-foreground) */}
            <text
                x="70"
                y="40"
                fontFamily="'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
                fontWeight="bold"
                fontSize="28"
                fill="currentColor"
                className="text-foreground"
            >
                DREAMANIA <tspan fill="url(#logoGradient)">CODE</tspan>
            </text>
        </svg>
    );
}
