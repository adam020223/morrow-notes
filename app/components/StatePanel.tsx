import Link from "next/link";

type StatePanelProps = {
  title: string;
  body: string;
  href?: string;
  action?: string;
};

export function StatePanel({ title, body, href, action }: StatePanelProps) {
  return (
    <section className="state-panel" role="status">
      <p className="state-panel__ornament" aria-hidden="true">M</p>
      <div>
        <h1>{title}</h1>
        <p>{body}</p>
        {href && action ? (
          <Link className="text-link" href={href}>
            {action}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
