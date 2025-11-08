import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "./mode-toggle";
import { cn } from "@/lib/utils";

export function Header({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60", className)}>
      <div className="container flex h-14 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo-dreamania-code.png"
            alt="DREAMANIA CODE Logo"
            width={180}
            height={32}
            className="h-8 w-auto dark:invert"
          />
        </Link>
        <nav className="flex items-center space-x-4">
          {/* Navigation links will go here later */}
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}