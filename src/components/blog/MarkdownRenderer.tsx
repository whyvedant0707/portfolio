import React from 'react';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import hljs from 'highlight.js';
import { slugifyHeading } from '@/lib/blog';

interface MdNode {
  type: string;
  value?: string;
  depth?: number;
  lang?: string | null;
  url?: string;
  alt?: string | null;
  ordered?: boolean;
  children?: MdNode[];
}

function highlightCode(code: string, lang?: string | null): string {
  try {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value;
    }
    return hljs.highlightAuto(code).value;
  } catch {
    return code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
}

function getPlainText(node: MdNode): string {
  if (node.value) return node.value;
  if (!node.children) return '';
  return node.children.map(getPlainText).join('');
}

function isSafeUrl(url: string): boolean {
  return (
    url.startsWith('/') ||
    url.startsWith('#') ||
    url.startsWith('https://') ||
    url.startsWith('http://') ||
    url.startsWith('mailto:')
  );
}

function renderInline(nodes: MdNode[] | undefined, keyPrefix: string): React.ReactNode {
  if (!nodes) return null;

  return nodes.map((node, i) => {
    const key = `${keyPrefix}-${i}`;

    switch (node.type) {
      case 'text':
        return node.value;
      case 'strong':
        return (
          <strong key={key} className="font-semibold text-slate-900 dark:text-white">
            {renderInline(node.children, key)}
          </strong>
        );
      case 'emphasis':
        return (
          <em key={key} className="italic">
            {renderInline(node.children, key)}
          </em>
        );
      case 'delete':
        return (
          <del key={key} className="line-through opacity-75">
            {renderInline(node.children, key)}
          </del>
        );
      case 'inlineCode':
        return (
          <code
            key={key}
            className="rounded-md border border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-primary-700 dark:text-primary-300"
          >
            {node.value}
          </code>
        );
      case 'link': {
        const href = node.url && isSafeUrl(node.url) ? node.url : '#';
        const external = href.startsWith('http://') || href.startsWith('https://');
        return (
          <a
            key={key}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="text-primary-600 dark:text-primary-400 underline underline-offset-4 decoration-primary-500/40 hover:decoration-primary-400 transition-colors"
          >
            {renderInline(node.children, key)}
          </a>
        );
      }
      case 'break':
        return <br key={key} />;
      default:
        return renderInline(node.children, key);
    }
  });
}

function renderBlock(node: MdNode, key: string): React.ReactNode {
  switch (node.type) {
    case 'heading': {
      const text = getPlainText(node);
      const id = slugifyHeading(text);
      const depth = node.depth ?? 2;
      const content = renderInline(node.children, key);

      if (depth === 1) {
        return (
          <h1
            key={key}
            id={id}
            className="scroll-mt-24 text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-10 mb-4"
          >
            {content}
          </h1>
        );
      }
      if (depth === 2) {
        return (
          <h2
            key={key}
            id={id}
            className="scroll-mt-24 text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-12 mb-4 pb-2 border-b border-slate-200/80 dark:border-white/[0.08]"
          >
            {content}
          </h2>
        );
      }
      return (
        <h3
          key={key}
          id={id}
          className="scroll-mt-24 text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3"
        >
          {content}
        </h3>
      );
    }

    case 'paragraph':
      return (
        <p key={key} className="mb-5 text-[15px] sm:text-base leading-8 text-slate-700 dark:text-slate-300">
          {renderInline(node.children, key)}
        </p>
      );

    case 'list': {
      const Tag = node.ordered ? 'ol' : 'ul';
      return (
        <Tag
          key={key}
          className={`mb-6 pl-6 space-y-2 text-[15px] sm:text-base leading-7 text-slate-700 dark:text-slate-300 ${
            node.ordered ? 'list-decimal' : 'list-disc'
          }`}
        >
          {node.children?.map((item, idx) => (
            <li key={`${key}-li-${idx}`} className="marker:text-primary-500">
              {item.children?.map((child, cIdx) => {
                if (child.type === 'paragraph') {
                  return (
                    <React.Fragment key={`${key}-li-${idx}-${cIdx}`}>
                      {renderInline(child.children, `${key}-li-${idx}-${cIdx}`)}
                    </React.Fragment>
                  );
                }
                return renderBlock(child, `${key}-li-${idx}-${cIdx}`);
              })}
            </li>
          ))}
        </Tag>
      );
    }

    case 'code': {
      const code = node.value ?? '';
      const lang = node.lang ?? 'text';
      const highlighted = highlightCode(code, node.lang);

      return (
        <div
          key={key}
          className="my-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#05080F] shadow-lg"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.08] bg-[#0B101B]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {lang}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 sm:p-5 text-xs sm:text-[13px] leading-6 font-mono">
            <code
              className="hljs"
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </pre>
        </div>
      );
    }

    case 'blockquote':
      return (
        <blockquote
          key={key}
          className="my-6 border-l-2 border-primary-500 bg-primary-500/5 dark:bg-primary-500/10 rounded-r-xl px-5 py-4 italic text-slate-700 dark:text-slate-300"
        >
          {node.children?.map((child, idx) => renderBlock(child, `${key}-bq-${idx}`))}
        </blockquote>
      );

    case 'table': {
      const [headRow, ...bodyRows] = node.children ?? [];
      return (
        <div
          key={key}
          className="my-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/[0.08]"
        >
          <table className="w-full text-sm text-left">
            {headRow && (
              <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-900 dark:text-white font-semibold">
                <tr>
                  {headRow.children?.map((cell, ci) => (
                    <th
                      key={`${key}-th-${ci}`}
                      className="px-4 py-3 border-b border-slate-200 dark:border-white/[0.08] font-mono text-xs uppercase tracking-wider"
                    >
                      {renderInline(cell.children, `${key}-th-${ci}`)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
              {bodyRows.map((row, ri) => (
                <tr key={`${key}-tr-${ri}`} className="bg-white/60 dark:bg-transparent">
                  {row.children?.map((cell, ci) => (
                    <td
                      key={`${key}-td-${ri}-${ci}`}
                      className="px-4 py-3 text-slate-700 dark:text-slate-300"
                    >
                      {renderInline(cell.children, `${key}-td-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case 'thematicBreak':
      return (
        <hr key={key} className="my-10 border-slate-200 dark:border-white/[0.08]" />
      );

    default:
      return null;
  }
}

export function MarkdownRenderer({ content }: { content: string }) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(content) as unknown as MdNode;

  return (
    <div className="max-w-none">
      {tree.children?.map((node, index) => renderBlock(node, `md-${index}`))}
    </div>
  );
}
