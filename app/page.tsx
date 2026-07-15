import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PostIndex } from "./components/PostIndex";
import { StatePanel } from "./components/StatePanel";
import { getPosts, getUsers } from "./lib/api";

export const metadata: Metadata = {
  title: "전체 포스트",
  description: "JSONPlaceholder의 전체 포스트 100편을 한 화면에서 읽어보세요.",
};

export const dynamic = "force-dynamic";

export default async function Home() {
  try {
    const [posts, users] = await Promise.all([getPosts(), getUsers()]);

    return (
      <main id="main-content">
        <section className="home-hero page-shell">
          <div className="home-hero__copy">
            <p className="section-kicker">100 pieces, 10 writers</p>
            <h1>
              읽고, 머물고,
              <em> 다시 생각하는</em> 문장들
            </h1>
            <p className="home-hero__lede">
              백 편의 짧은 기록을 한 자리에서 읽는 작은 아카이브.
            </p>
            <Link className="button button--primary" href="/posts/1">
              첫 글 읽기
            </Link>
          </div>
          <figure className="home-hero__visual">
            <Image
              src="/morrow-editorial-hero.webp"
              alt="펼친 노트와 크랜베리색 만년필, 꽃, 안경이 놓인 에디토리얼 정물"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
            />
            <figcaption>생각이 머무는 자리를 위한 작은 책상</figcaption>
          </figure>
        </section>

        <section className="archive page-shell" aria-labelledby="archive-title">
          <header className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">All posts</p>
              <h2 id="archive-title">전체 포스트</h2>
            </div>
            <p>
              최근 글부터 고르지 않았습니다. 첫 번째 기록부터 백 번째 기록까지,
              이 페이지에서 모두 이어 읽을 수 있습니다.
            </p>
          </header>
          <PostIndex posts={posts} users={users} />
        </section>
      </main>
    );
  } catch {
    return (
      <main id="main-content" className="page-shell state-page">
        <StatePanel
          title="포스트를 불러오지 못했습니다"
          body="잠시 연결이 고르지 않습니다. 페이지를 다시 열면 읽던 자리로 돌아옵니다."
          href="/"
          action="다시 불러오기"
        />
      </main>
    );
  }
}
