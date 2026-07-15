"use client";

import { FormEvent, useRef, useState } from "react";
import type { User } from "../lib/api";

type ComposeFormProps = {
  users: User[];
};

type CreatedPost = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

export function ComposeForm({ users }: ComposeFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<CreatedPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      title: String(formData.get("title") ?? "").trim(),
      body: String(formData.get("body") ?? "").trim(),
      userId: Number(formData.get("userId")),
    };

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("post failed");
      const result = (await response.json()) as CreatedPost;
      setCreated(result);
      form.reset();
      dialogRef.current?.showModal();
      window.setTimeout(() => headingRef.current?.focus(), 0);
    } catch {
      setError("발행하지 못했습니다. 작성한 내용은 그대로 두었으니 잠시 뒤 다시 눌러주세요.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form className="compose-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="userId">필자</label>
          <select id="userId" name="userId" defaultValue="1" disabled={submitting}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="title">제목</label>
          <input
            id="title"
            name="title"
            type="text"
            minLength={3}
            maxLength={120}
            placeholder="오래 남기고 싶은 문장"
            required
            disabled={submitting}
          />
        </div>
        <div className="field">
          <label htmlFor="body">본문</label>
          <textarea
            id="body"
            name="body"
            rows={10}
            minLength={10}
            placeholder="오늘 읽은 것과 그 곁에 머문 생각을 적어주세요."
            required
            disabled={submitting}
          />
        </div>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button className="button button--primary compose-form__submit" type="submit" disabled={submitting}>
          {submitting ? "발행 중" : "포스트 발행"}
        </button>
        <p className="form-note">
          JSONPlaceholder는 작성 요청에 성공 응답을 보내지만 서버에 글을 영구 저장하지는 않습니다.
        </p>
      </form>

      <dialog className="success-dialog" ref={dialogRef} onClose={() => setCreated(null)}>
        <div className="success-dialog__mark" aria-hidden="true">M</div>
        <h2 ref={headingRef} tabIndex={-1}>포스트가 발행되었습니다</h2>
        <p>
          응답으로 받은 포스트 ID는 <strong>{created?.id}</strong>입니다.
          새로운 문장을 남겨주셔서 고맙습니다.
        </p>
        <form method="dialog">
          <button className="button button--primary" type="submit">확인</button>
        </form>
      </dialog>
    </>
  );
}
