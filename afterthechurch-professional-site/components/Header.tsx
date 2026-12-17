"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, House, LayoutGrid, MessagesSquare, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  ["Resources", "/resources"],
  ["Stories", "/stories"],
  ["Safety & support", "/safety"],
  ["Share your story", "/share"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

const shortcuts = [
  { label: "Home", href: "/", icon: House },
  { label: "Resources", href: "/resources", icon: BookOpen },
  { label: "Stories", href: "/stories", icon: MessagesSquare },
  { label: "Support", href: "/safety", icon: ShieldCheck }
];

export default function Header() {
  const path = usePathname();
  const active = (url: string) => path === url || path.startsWith(url + "/");
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="siteHeader">
        <Link href="/" className="brand" aria-label="AfterTheChurch home" onClick={() => setOpen(false)}>
          <Image
            src="/images/afterthechurch-logo-mark.png"
            width={54}
            height={54}
            alt=""
            className="brandLogo"
            priority
          />
          <span className="brandWords">
            <strong>AfterTheChurch</strong>
          </span>
        </Link>

        <button
          type="button"
          className="menuButton"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <LayoutGrid aria-hidden="true" />}
          <span className="srOnly">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <div className={open ? "navShell open" : "navShell"}>
          <nav id="main-navigation" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <Link href={href} key={href} aria-current={active(href) ? 'page' : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </nav>

        </div>
      </header>
      <nav className="mobileDock" aria-label="Quick navigation">
        {shortcuts.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            aria-current={active(href) ? "page" : undefined}>
            <Icon size={21} strokeWidth={1.7} aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
