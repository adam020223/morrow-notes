import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatePanel } from "../../components/StatePanel";
import { getComments, getPost, getUser } from "../../lib/api";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

function sentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const post = await getPost(id);
    if (!post) return { title: "찾을 수 없는 포스트" };
    return {
      title: sentenceCase(post.title),
      description: sentenceCase(post.body),
    };
  } catch {
    return { title: `포스트 ${id}` };
  }
}

export const dynamic = "force-dynamic";

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;

  try {
    const post = await getPost(id);
    if (!post) notFound();

    const [comments, author] = await Promise.all([
      getComments(id),
      getUser(String(post.userId)),
    ]);

    return (
      <main id="main-content" className="article-page page-shell">
        <nav className="breadcrumbs" aria-label="현재 위치">
          <Link href="/">전체 포스트</Link>
          <span aria-hidden="true">/</span>
          <span>포스트 {post.id}</span>
        </nav>

        <article className="article-layout">
          <aside className="article-meta">
            <p className="article-meta__number">#{String(post.id).padStart(3, "0")}</p>
            <dl>
              <div>
                <dt>필자</dt>
                <dd>{author?.name ?? `필자 ${post.userId}`}</dd>
              </div>
              <div>
                <dt>댓글</dt>
                <dd>{comments.length}개</dd>
              </div>
            </dl>
            <Link className="text-link" href={`/users/${post.userId}`}>
              이 필자의 글 보기
            </Link>
          </aside>

          <div className="article-copy">
            <p className="section-kicker">본문</p>
            <h1>{sentenceCase(post.title)}</h1>
            <p className="article-copy__body">{sentenceCase(post.body)}</p>
          </div>
        </article>

        <section className="comments" aria-labelledby="comments-title">
          <header className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">Readers</p>
              <h2 id="comments-title">독자의 메모</h2>
            </div>
            <p>{comments.length}개의 생각이 이 글 곁에 놓여 있습니다.</p>
          </header>
          <ol className="comment-list">
            {comments.map((comment, index) => (
              <li className="comment" key={comment.id}>
                <p className="comment__number">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3>{sentenceCase(comment.name)}</h3>
                  <p className="comment__email">{comment.email}</p>
                  <p>{sentenceCase(comment.body)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <nav className="article-actions" aria-label="포스트 탐색">
          <Link className="button button--secondary" href="/">
            전체 목록으로
          </Link>
          <Link className="button button--primary" href="/write">
            새 글 쓰기
          </Link>
        </nav>
      </main>
    );
  } catch (error) {
    if ((error as { digest?: string }).digest?.startsWith("NEXT_HTTP_ERROR_FALLBACK;404")) {
      throw error;
    }

    return (
      <main id="main-content" className="page-shell state-page">
        <StatePanel
          title="이 글을 펼치지 못했습니다"
          body="본문이나 댓글을 가져오는 중 문제가 생겼습니다. 잠시 뒤 다시 시도해주세요."
          href={`/posts/${id}`}
          action="다시 읽기"
        />
      </main>
    );
  }
}
