"use client";

import React, { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Check, Copy, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils/utils";

function CodeBlock({
  language,
  code
}: {
  language?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="my-3 rounded-xl border border-white/10 bg-black/75 overflow-hidden shadow-inner not-prose">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-zinc-900/90 text-[11px] font-mono text-zinc-400">
        <span className="uppercase tracking-wider">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre dir="ltr" className="p-3.5 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-zinc-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function AiMarkdown({
  content,
  className
}: {
  content: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "prose prose-invert prose-sm sm:prose-base max-w-none leading-relaxed",
        "prose-headings:text-white prose-headings:font-bold prose-headings:mt-4 prose-headings:mb-2",
        "prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5 prose-strong:text-white",
        className
      )}
    >
      <ReactMarkdown
        components={{
          a({ href, children, ...rest }) {
            const url = href || "";
            if (url.startsWith("/")) {
              return (
                <Link
                  href={url}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 hover:text-white hover:bg-indigo-500/25 no-underline font-medium transition-colors"
                >
                  {children}
                </Link>
              );
            }
            return (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
                {...rest}
              >
                {children}
                <ExternalLink className="w-3 h-3 inline shrink-0" />
              </a>
            );
          },
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className: codeClass, children, ...rest }) {
            const raw = String(children ?? "").replace(/\n$/, "");
            const match = /language-([\w-]+)/.exec(codeClass || "");
            const isBlock = Boolean(match) || raw.includes("\n");
            if (isBlock) {
              return <CodeBlock language={match?.[1]} code={raw} />;
            }
            return (
              <code
                dir="ltr"
                className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 font-mono text-[0.84em] text-indigo-200"
                {...rest}
              >
                {children}
              </code>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
