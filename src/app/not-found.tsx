import type { Metadata } from "next";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button-styles";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60svh] flex-col items-start justify-center gap-8 py-20">
      <h1 className="type-h1 text-coriander">This page isn’t on the menu.</h1>
      <Link href="/menu" className={buttonStyles("primary")}>
        3D Menu
      </Link>
    </div>
  );
}
