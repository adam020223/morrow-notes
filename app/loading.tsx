export default function Loading() {
  return (
    <main id="main-content" className="page-shell loading-page" aria-busy="true" aria-label="콘텐츠 불러오는 중">
      <div className="loading-block loading-block--title" />
      <div className="loading-block loading-block--wide" />
      <div className="loading-lines">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="loading-block loading-block--line" key={index} />
        ))}
      </div>
    </main>
  );
}
