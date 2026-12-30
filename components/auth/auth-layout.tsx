import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavLogo } from "@/components/branding/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";

/**
 * Split auth screen: form column on the left, cartoon artwork panel on the
 * right, in roughly the 44/56 ratio the design uses. The panel is hidden below
 * `lg`, where the form takes the full width.
 */
export default function AuthLayout({
  children,
  panelImage,
  panelAlt = "",
  panelPosition = "object-right",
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
            <NavLogo className="h-9 w-auto" priority />
          </Link>
          {/* The auth screens have no site header, so this is the only way to
              reach the theme control from them. */}
          <ThemeToggle />
        </div>

        {/* Centred in the space left over below the logo. */}
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[460px]">{children}</div>
        </div>
      </div>

      {/* Image panel */}
      <div
        className="relative hidden overflow-hidden border-l-2 bg-[#FAF6F3] lg:block lg:w-[56%]"
        style={{ borderColor: "var(--toon-edge)" }}
      >
        <Image
          src={panelImage}
          alt={panelAlt}
          fill
          priority
          sizes="56vw"
          className={`object-cover dark:brightness-[0.82] ${panelPosition}`}
        />
      </div>
    </main>
  );
}
