"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" className="page-shell state-page">
      <section className="state-panel" role="alert">
        <p className="state-panel__ornament" aria-hidden="true">M</p>
        <div>
          <h1>페이지를 완성하지 못했습니다</h1>
          <p>예상하지 못한 문제가 생겼습니다. 다시 시도하면 같은 자리에서 이어집니다.</p>
          <button className="button button--primary" type="button" onClick={reset}>
            다시 시도하기
          </button>
        </div>
      </section>
    </main>
  );
}
