"use client";

import Link from "next/link";
import { useRef } from "react";

import { navigation } from "@/data/content";

/** A native <dialog>: focus trap, Escape and background inertness come from the browser. */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 place-items-center rounded-full text-coriander lg:hidden"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="none">
          <path d="M1 7h22M1 17h22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-0 mb-auto w-full max-w-none bg-haldi p-6 text-coriander backdrop:bg-ink/50"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="ml-auto grid size-11 place-items-center rounded-full"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="none">
            <path
              d="M4 4l16 16M20 4L4 20"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <nav aria-label="Main">
          <ul className="flex flex-col gap-4 pb-4">
            {navigation.map(({ label, section }) => (
              <li key={section}>
                <Link href={section} onClick={close} className="block py-1 type-h2">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
