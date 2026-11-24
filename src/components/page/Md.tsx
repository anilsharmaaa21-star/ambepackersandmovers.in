import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const linkCls = "font-medium text-brand-600 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600";

/**
 * Renders a tiny markdown subset used in content files: [anchor](/internal-path),
 * [anchor](https://external-url) (opens in a new tab) and **bold**.
 */
export function Md({ text }: { text: string }): ReactNode {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1]) {
      out.push(
        m[2].startsWith("/") ? (
          <Link key={i++} href={m[2]} className={linkCls}>{m[1]}</Link>
        ) : (
          <a key={i++} href={m[2]} target="_blank" rel="noopener noreferrer" className={linkCls}>{m[1]}</a>
        ),
      );
    } else {
      out.push(<strong key={i++} className="font-semibold text-navy-900">{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

/** Strips the markdown subset for plain-text uses (schema, meta). */
export const mdToText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
