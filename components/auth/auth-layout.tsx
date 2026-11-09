import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavLogo } from "@/components/branding/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";

/**
 * Split auth screen: form column on the left, full-bleed image panel on the
 * right, in roughly the 44/56 ratio the design uses. The panel is hidden below
 * `lg`, where the form takes the full width.
 */
export default function AuthLayout({
  children,
  panelImage,
  panelAlt = "",
  panelPosition = "object-center",
}: {
  children: ReactNode;
  panelImage: string;
  panelAlt?: string;
  panelPosition?: string;
}) {
  return (
    <main className="min-h-screen bg-surface font-sans lg:flex lg:items-stretch">
      {/* Form column */}
      <div className="flex min-h-screen w-full flex-col px-5 py-10 sm:px-8 lg:w-[44%] lg:shrink-0 lg:px-12 lg:py-10 xl:px-16">
        <div className="flex shrink-0 items-center justify-between">
          <Link href="/" className="inline-flex w-fit items-center">
            <NavLogo className="h-[45px] w-auto" priority />
          </Link>
          {/* The auth screens have no site header, so this is the only way to
              reach the theme control from them. */}
          <ThemeToggle />
        </div>

        {/* Centred in the space left over below the logo. */}
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[504px]">{children}</div>
        </div>
      </div>

      {/* Image panel */}
      {/* Dark in both themes: a full-bleed photo. Marked so the wash over it
          stays a light tint rather than flipping to a dark one in light mode. */}
      <div data-surface="dark" className="relative hidden lg:block lg:w-[56%]">
        <Image
          src={panelImage}
          alt={panelAlt}
          fill
          priority
          sizes="56vw"
          className={`object-cover ${panelPosition}`}
        />
        <div aria-hidden className="absolute inset-0 bg-fg/5" />
      </div>
    </main>
  );
}
