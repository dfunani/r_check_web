type CodeBlockProps = {
  children: string;
  title?: string;
};

export function CodeBlock({ children, title }: CodeBlockProps) {
  return (
    <div className="code-panel my-4 overflow-hidden rounded-xl border border-[var(--rcv-line)]">
      {title ? (
        <div className="border-b border-[var(--rcv-line)] bg-[var(--rcv-code)] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[var(--rcv-muted)]">
          {title}
        </div>
      ) : null}
      <pre className="overflow-x-auto bg-[var(--rcv-code)] p-4 font-mono text-sm leading-relaxed text-[var(--rcv-code-text)]">
        <code>{children.trim()}</code>
      </pre>
    </div>
  );
}
