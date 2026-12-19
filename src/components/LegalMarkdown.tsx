import type { ReactNode } from "react";

type Props = { source: string };

function hrefSeguro(href: string): string | null {
  const limpio = href.trim();
  if (limpio.startsWith("https://") || limpio.startsWith("mailto:")) return limpio;
  if (limpio.startsWith("/") && !limpio.startsWith("//")) return limpio;
  return null;
}

function enLinea(texto: string): ReactNode[] {
  const partes: ReactNode[] = [];
  const patron = /\[([^\]]+)\]\(([^)]+)\)/g;
  let ultimo = 0;
  let match: RegExpExecArray | null;
  let indice = 0;
  while ((match = patron.exec(texto)) !== null) {
    if (match.index > ultimo) partes.push(texto.slice(ultimo, match.index));
    const href = hrefSeguro(match[2] ?? "");
    if (href) {
      partes.push(
        <a key={`a-${indice}`} href={href} rel="noreferrer">
          {match[1]}
        </a>
      );
    } else {
      partes.push(match[1]);
    }
    ultimo = match.index + match[0].length;
    indice += 1;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}

export default function LegalMarkdown({ source }: Props) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Array<{ type: "h1" | "h2" | "h3" | "p" | "ul"; text: string[] }> = [];
  let list: string[] = [];

  const flushList = () => {
    if (list.length === 0) return;
    blocks.push({ type: "ul", text: list });
    list = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") {
      flushList();
      continue;
    }
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      continue;
    }
    flushList();
    if (line.startsWith("### ")) blocks.push({ type: "h3", text: [line.slice(4)] });
    else if (line.startsWith("## ")) blocks.push({ type: "h2", text: [line.slice(3)] });
    else if (line.startsWith("# ")) blocks.push({ type: "h1", text: [line.slice(2)] });
    else blocks.push({ type: "p", text: [line] });
  }
  flushList();

  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === "h1") return null;
        if (block.type === "h2") return <h2 key={key}>{enLinea(block.text[0] ?? "")}</h2>;
        if (block.type === "h3") return <h3 key={key}>{enLinea(block.text[0] ?? "")}</h3>;
        if (block.type === "ul") {
          return (
            <ul key={key}>
              {block.text.map((item) => (
                <li key={item}>{enLinea(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={key}>{enLinea(block.text[0] ?? "")}</p>;
      })}
    </div>
  );
}
