import type { Metadata } from "next";
import Link from "next/link";
import { StatePanel } from "../components/StatePanel";
import { getUsers } from "../lib/api";

export const metadata: Metadata = {
  title: "필자들",
  description: "Morrow Notes의 필자 10명과 각 필자의 포스트를 만나보세요.",
};

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  try {
    const users = await getUsers();
    return (
      <main id="main-content" className="directory-page page-shell">
        <header className="page-intro page-intro--directory">
          <p className="section-kicker">Writers directory</p>
          <h1>이 아카이브를 <em>쓰는 사람들</em></h1>
          <p>열 명의 필자와 그들이 남긴 열 편씩의 기록을 이름순으로 따라가 보세요.</p>
        </header>

        <ol className="user-directory">
          {users.map((user, index) => (
            <li className="user-row" key={user.id}>
              <p className="user-row__number">{String(index + 1).padStart(2, "0")}</p>
              <div className="user-row__identity">
                <h2>{user.name}</h2>
                <p>@{user.username}</p>
              </div>
              <div className="user-row__contact">
                <p>{user.email.toLowerCase()}</p>
                <p>{user.company.name}</p>
              </div>
              <Link className="text-link user-row__action" href={`/users/${user.id}`}>
                글 보기
              </Link>
            </li>
          ))}
        </ol>
      </main>
    );
  } catch {
    return (
      <main id="main-content" className="page-shell state-page">
        <StatePanel
          title="필자 목록을 가져오지 못했습니다"
          body="연결이 회복되면 열 명의 필자를 다시 소개할 수 있습니다."
          href="/users"
          action="다시 불러오기"
        />
      </main>
    );
  }
}
