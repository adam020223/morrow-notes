import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostIndex } from "../../components/PostIndex";
import { StatePanel } from "../../components/StatePanel";
import { getUser, getUserPosts } from "../../lib/api";

type UserPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: UserPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const user = await getUser(id);
    return { title: user ? `${user.name}의 포스트` : "찾을 수 없는 필자" };
  } catch {
    return { title: `필자 ${id}` };
  }
}

export const dynamic = "force-dynamic";

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;

  try {
    const [user, posts] = await Promise.all([getUser(id), getUserPosts(id)]);
    if (!user) notFound();

    return (
      <main id="main-content" className="profile-page page-shell">
        <nav className="breadcrumbs" aria-label="현재 위치">
          <Link href="/users">필자들</Link>
          <span aria-hidden="true">/</span>
          <span>{user.name}</span>
        </nav>

        <section className="profile-hero">
          <div className="profile-hero__avatar" aria-hidden="true">
            {user.name.charAt(0)}
          </div>
          <div className="profile-hero__identity">
            <p className="section-kicker">Writer profile</p>
            <h1>{user.name}</h1>
            <p>@{user.username}</p>
          </div>
          <address className="profile-hero__details">
            <a href={`mailto:${user.email}`}>{user.email.toLowerCase()}</a>
            <a href={`tel:${user.phone}`}>{user.phone}</a>
            <p>{user.address.city}, {user.address.street}</p>
            <p>{user.company.name}</p>
          </address>
        </section>

        <section className="profile-posts" aria-labelledby="profile-posts-title">
          <header className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">Selected writer</p>
              <h2 id="profile-posts-title">{user.name}의 포스트</h2>
            </div>
            <p>{posts.length}편의 글만 모아 시간순으로 정리했습니다.</p>
          </header>
          <PostIndex posts={posts} users={[user]} compact />
        </section>
      </main>
    );
  } catch (error) {
    if ((error as { digest?: string }).digest?.startsWith("NEXT_HTTP_ERROR_FALLBACK;404")) {
      throw error;
    }

    return (
      <main id="main-content" className="page-shell state-page">
        <StatePanel
          title="필자의 글을 모으지 못했습니다"
          body="프로필 또는 포스트 목록을 가져오는 중 문제가 생겼습니다."
          href={`/users/${id}`}
          action="다시 불러오기"
        />
      </main>
    );
  }
}
