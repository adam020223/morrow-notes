import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__mark">Morrow Notes</p>
        <p className="site-footer__copy">
          천천히 읽고 오래 남기는 문장 아카이브
        </p>
        <nav className="site-footer__nav" aria-label="하단 메뉴">
          <Link href="/">포스트</Link>
          <Link href="/write">글 쓰기</Link>
          <Link href="/users">필자들</Link>
        </nav>
      </div>
    </footer>
  );
}
