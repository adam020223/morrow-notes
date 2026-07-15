import type { Metadata } from "next";
import { ComposeForm } from "../components/ComposeForm";
import { StatePanel } from "../components/StatePanel";
import { getUsers } from "../lib/api";

export const metadata: Metadata = {
  title: "포스트 작성",
  description: "새로운 포스트를 작성하고 JSONPlaceholder에 발행 요청을 보냅니다.",
};

export const dynamic = "force-dynamic";

export default async function WritePage() {
  try {
    const users = await getUsers();
    return (
      <main id="main-content" className="compose-page page-shell">
        <section className="compose-intro">
          <p className="section-kicker">Write a note</p>
          <h1>오늘의 문장을 <em>남겨주세요</em></h1>
          <p>
            완벽한 글보다 지금의 생각을 붙잡는 짧은 기록을 기다립니다.
            제목과 본문을 적고 필자를 선택하면 바로 발행 요청을 보냅니다.
          </p>
          <blockquote>
            “읽은 것은 사라져도, 적어둔 생각은 다음 문장을 부릅니다.”
          </blockquote>
        </section>
        <ComposeForm users={users} />
      </main>
    );
  } catch {
    return (
      <main id="main-content" className="page-shell state-page">
        <StatePanel
          title="작성 페이지를 준비하지 못했습니다"
          body="필자 목록을 불러오는 중 문제가 생겼습니다. 잠시 뒤 다시 시도해주세요."
          href="/write"
          action="다시 준비하기"
        />
      </main>
    );
  }
}
