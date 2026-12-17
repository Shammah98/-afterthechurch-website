"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  ["Resources", "/resources"],
  ["Stories", "/stories"],
  ["Safety & support", "/safety"],
  ["Share your story", "/share"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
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
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        <span className="srOnly">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div className={open ? "navShell open" : "navShell"}>
        <nav id="main-navigation" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <Link href={href} key={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}
