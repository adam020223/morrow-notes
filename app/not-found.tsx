import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found page-shell">
      <p className="not-found__number" aria-hidden="true">404</p>
      <div className="not-found__copy">
        <p className="section-kicker">Page not found</p>
        <h1>이 페이지는 <em>여백으로 남겨둘게요</em></h1>
        <p>주소가 달라졌거나 아직 쓰이지 않은 페이지입니다. 전체 포스트에서 다시 시작해보세요.</p>
        <Link className="button button--primary" href="/">전체 포스트로</Link>
      </div>
    </main>
  );
}
