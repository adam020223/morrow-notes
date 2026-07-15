"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "전체 포스트", match: (path: string) => path === "/" || path.startsWith("/posts/") },
  { href: "/write", label: "글 쓰기", match: (path: string) => path === "/write" },
  { href: "/users", label: "필자들", match: (path: string) => path.startsWith("/users") },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="Morrow Notes 홈">
          <span className="brand__name">Morrow Notes</span>
          <span className="brand__note">reading journal</span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "닫기" : "메뉴"}
        </button>

        <nav
          id="primary-navigation"
          className="primary-nav"
          data-open={open ? "true" : "false"}
          aria-label="주요 메뉴"
        >
          {links.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                className="primary-nav__link"
                href={link.href}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
