"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkEmoji from "remark-emoji";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy, X } from "lucide-react";

const codeTheme: { [key: string]: React.CSSProperties } = {
  ...(oneDark as unknown as { [key: string]: React.CSSProperties }),
  'pre[class*="language-"]': {
    ...(oneDark as unknown as { [key: string]: React.CSSProperties })[
      'pre[class*="language-"]'
    ],
    background: "transparent",
  },
  'code[class*="language-"]': {
    ...(oneDark as unknown as { [key: string]: React.CSSProperties })[
      'code[class*="language-"]'
    ],
    background: "transparent",
  },
};

interface CopyButtonProps {
  content: string;
}

function CopyButton({ content }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Code copied" : "Copy code"}
      className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald-400" />
          <span className="text-emerald-400">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

interface MarkdownContentProps {
  markdown: string;
}

export function MarkdownContent({ markdown }: MarkdownContentProps) {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <div
        className="prose prose-neutral dark:prose-invert w-full min-w-0 max-w-none
          prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground
          prose-h1:text-3xl prose-h1:mt-7 prose-h1:mb-3
          prose-h2:text-2xl sm:prose-h2:text-[1.65rem] prose-h2:mt-8 prose-h2:mb-3
          prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-2
          prose-h4:text-lg prose-h4:mt-4 prose-h4:mb-1.5
          prose-p:text-[1.0625rem] prose-p:leading-[1.75] prose-p:text-foreground/85 prose-p:my-3.5
          prose-strong:font-semibold prose-strong:text-foreground
          prose-ul:list-disc prose-ul:pl-6 prose-ul:my-3.5 prose-ul:marker:text-brand
          prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-3.5 prose-ol:marker:text-brand prose-ol:marker:font-medium
          prose-li:text-[1.0625rem] prose-li:leading-[1.7] prose-li:text-foreground/85 prose-li:my-1
          prose-a:text-primary prose-a:font-medium prose-a:underline prose-a:decoration-primary/35 prose-a:underline-offset-4 hover:prose-a:decoration-primary prose-a:transition-colors prose-a:wrap-anywhere
          prose-blockquote:border-l-2 prose-blockquote:border-l-brand prose-blockquote:bg-muted/50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-foreground/85 prose-blockquote:my-4 [&_blockquote_p]:my-0 [&_blockquote_p+p]:mt-2 [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none
          prose-pre:bg-transparent prose-pre:p-0 prose-pre:my-0
          prose-code:font-mono prose-code:text-[0.875em] prose-code:font-normal prose-code:text-foreground prose-code:bg-muted prose-code:border prose-code:border-border/70 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:wrap-anywhere prose-code:before:content-none prose-code:after:content-none
          prose-hr:border-border/70 prose-hr:my-6
          prose-th:text-left prose-th:font-semibold prose-th:text-foreground prose-td:text-foreground/85"
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkEmoji, remarkBreaks]}
          rehypePlugins={[
            rehypeRaw,
            rehypeSlug,
            [
              rehypeAutolinkHeadings,
              {
                behavior: "append",
                properties: {
                  className: [
                    "ml-2 text-muted-foreground/40 no-underline opacity-0 transition-opacity group-hover:opacity-100 hover:text-primary",
                  ],
                  ariaHidden: true,
                  tabIndex: -1,
                },
                content: { type: "text", value: "#" },
              },
            ],
          ]}
          components={{
            h1: ({ children, className, ...props }) => (
              <h1 className={`group ${className ?? ""}`} {...props}>
                {children}
              </h1>
            ),
            h2: ({ children, className, ...props }) => (
              <h2 className={`group ${className ?? ""}`} {...props}>
                {children}
              </h2>
            ),
            h3: ({ children, className, ...props }) => (
              <h3 className={`group ${className ?? ""}`} {...props}>
                {children}
              </h3>
            ),
            pre: ({ children }) => <>{children}</>,
            code({
              inline,
              className,
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"code"> & { inline?: boolean }) {
              const match = /language-(\w+)/.exec(className || "");
              const codeContent = String(children).replace(/\n$/, "");
              const isBlock =
                !inline && (Boolean(match) || codeContent.includes("\n"));
              const language = match?.[1] ?? "text";

              if (isBlock) {
                return (
                  <div className="not-prose my-4 overflow-hidden rounded-xl border border-border/80 bg-[#16181d] shadow-sm dark:border-white/10">
                    <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-4 py-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                        </div>
                        <span className="font-mono text-xs font-medium tracking-wide text-zinc-300 capitalize">
                          {language}
                        </span>
                      </div>
                      <CopyButton content={codeContent} />
                    </div>
                    <div className="max-h-[28rem] overflow-auto">
                      <SyntaxHighlighter
                        style={codeTheme}
                        language={language}
                        PreTag="div"
                        showLineNumbers={true}
                        lineNumberStyle={{
                          minWidth: "2.25em",
                          paddingRight: "1.25em",
                          color: "rgba(255,255,255,0.22)",
                          textAlign: "right",
                          userSelect: "none",
                        }}
                        customStyle={{
                          margin: 0,
                          padding: "0.875rem 1rem",
                          fontSize: "0.84375rem",
                          background: "transparent",
                          lineHeight: "1.65",
                        }}
                      >
                        {codeContent}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                );
              }

              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
            table: ({ children, ...props }) => (
              <div className="not-prose my-5 overflow-x-auto rounded-xl border border-border bg-card">
                <table
                  className="w-full border-collapse text-left text-sm"
                  {...props}
                >
                  {children}
                </table>
              </div>
            ),
            thead: ({ children, ...props }) => (
              <thead className="border-b border-border bg-muted/60" {...props}>
                {children}
              </thead>
            ),
            th: ({ children, ...props }) => (
              <th
                className="px-4 py-3 font-semibold text-foreground"
                {...props}
              >
                {children}
              </th>
            ),
            td: ({ children, ...props }) => (
              <td
                className="border-t border-border/60 px-4 py-3 text-foreground/85"
                {...props}
              >
                {children}
              </td>
            ),
            img: ({
              src,
              alt,
              ...props
            }: React.ComponentPropsWithoutRef<"img">) => (
              <figure className="not-prose my-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    if (typeof src === "string" && src) {
                      setSelectedImage({ src, alt: alt || "" });
                    }
                  }}
                  aria-label="View full size image"
                  className="group block max-w-full cursor-zoom-in overflow-hidden rounded-xl border border-border/70 bg-muted/20 shadow-sm transition-colors hover:border-brand/50 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt || ""}
                    {...props}
                    className="block h-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </button>
              </figure>
            ),
            a: ({
              href,
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"a">) => {
              const isInternal = href?.startsWith("#");
              return (
                <a
                  href={href}
                  {...props}
                  target={isInternal ? undefined : "_blank"}
                  rel={isInternal ? undefined : "noopener noreferrer"}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
            className="fixed top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black/80"
          >
            <X className="h-5 w-5" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[92vw] cursor-default rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
