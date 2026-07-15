import Image from "next/image";
import Link from "next/link";
import type { Post, User } from "../lib/api";

type PostIndexProps = {
  posts: Post[];
  users?: User[];
  compact?: boolean;
};

function sentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function PostIndex({ posts, users = [], compact = false }: PostIndexProps) {
  const names = new Map(users.map((user) => [user.id, user.name]));

  if (posts.length === 0) {
    return (
      <div className="state-panel state-panel--compact">
        <h2>아직 남겨진 글이 없습니다</h2>
        <p>첫 문장이 도착하면 이 자리에 정리해둘게요.</p>
      </div>
    );
  }

  return (
    <div className="post-index" aria-label={`${posts.length}개 포스트`}>
      {posts.map((post, index) => {
        const feature = !compact && index % 10 === 0;
        return (
          <article
            className={`post-row${feature ? " post-row--feature" : ""}${compact ? " post-row--compact" : ""}`}
            key={post.id}
          >
            <p className="post-row__number" aria-hidden="true">
              {String(post.id).padStart(3, "0")}
            </p>
            <div className="post-row__content">
              <h2 className="post-row__title">
                <Link href={`/posts/${post.id}`}>{sentenceCase(post.title)}</Link>
              </h2>
              <p className="post-row__excerpt">{sentenceCase(post.body)}</p>
            </div>
            <div className="post-row__meta">
              <p>{names.get(post.userId) ?? `필자 ${post.userId}`}</p>
              <Link className="text-link" href={`/users/${post.userId}`}>
                필자 글 모아보기
              </Link>
            </div>
            {feature ? (
              <div className="post-row__image" aria-hidden="true">
                <Image
                  src="/morrow-editorial-hero.webp"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 24vw"
                />
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
