import type { ReactNode } from "react";

type Props = { source: string };

type Block =
  | { type: "h1" | "h2" | "h3" | "p"; text: string }
  | { type: "ul" | "ol"; text: string[] };

function hrefSeguro(href: string): string | null {
  const limpio = href.trim();
  if (limpio.startsWith("https://") || limpio.startsWith("mailto:")) return limpio;
  if (limpio.startsWith("/") && !limpio.startsWith("//")) return limpio;
  return null;
}

function enlace(href: string, texto: string, key: string): ReactNode {
  const destino = hrefSeguro(href);
  if (!destino) return texto;
  const externo = destino.startsWith("https://") || destino.startsWith("mailto:");
  return (
    <a
      key={key}
      href={destino}
      rel={externo ? "noreferrer" : undefined}
      target={destino.startsWith("https://") ? "_blank" : undefined}
    >
      {texto}
    </a>
  );
}

function enLinea(texto: string): ReactNode[] {
  const partes: ReactNode[] = [];
  const patron =
    /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|(https:\/\/[^\s]+)|(mailto:[^\s]+)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;
  let ultimo = 0;
  let match: RegExpExecArray | null;
  let indice = 0;
  while ((match = patron.exec(texto)) !== null) {
    if (match.index > ultimo) partes.push(texto.slice(ultimo, match.index));
    if (match[1] && match[2]) {
      partes.push(enlace(match[2], match[1], `md-${indice}`));
    } else if (match[3]) {
      partes.push(<strong key={`b-${indice}`}>{match[3]}</strong>);
    } else if (match[4]) {
      const url = match[4].replace(/[.,;:)]+$/, "");
      partes.push(enlace(url, url, `u-${indice}`));
      if (url.length < match[4].length) partes.push(match[4].slice(url.length));
    } else if (match[5]) {
      partes.push(enlace(match[5], match[5], `m-${indice}`));
    } else if (match[6]) {
      partes.push(enlace(`mailto:${match[6]}`, match[6], `e-${indice}`));
    }
    ultimo = match.index + match[0].length;
    indice += 1;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}

export default function LegalMarkdown({ source }: Props) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let list: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const flushList = () => {
    if (!listType || list.length === 0) return;
    blocks.push({ type: listType, text: list });
    list = [];
    listType = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") {
      flushList();
      continue;
    }
    const unordered = line.startsWith("- ");
    const ordered = /^\d+\.\s+/.test(line);
    if (unordered || ordered) {
      const nextType = unordered ? "ul" : "ol";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      list.push(unordered ? line.slice(2) : line.replace(/^\d+\.\s+/, ""));
      continue;
    }
    flushList();
    if (line.startsWith("### ")) blocks.push({ type: "h3", text: line.slice(4) });
    else if (line.startsWith("## ")) blocks.push({ type: "h2", text: line.slice(3) });
    else if (line.startsWith("# ")) blocks.push({ type: "h1", text: line.slice(2) });
    else blocks.push({ type: "p", text: line });
  }
  flushList();

  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === "h1") return null;
        if (block.type === "h2") return <h2 key={key}>{enLinea(block.text)}</h2>;
        if (block.type === "h3") return <h3 key={key}>{enLinea(block.text)}</h3>;
        if (block.type === "ul" || block.type === "ol") {
          const Lista = block.type;
          return (
            <Lista key={key}>
              {block.text.map((item) => (
                <li key={item}>{enLinea(item)}</li>
              ))}
            </Lista>
          );
        }
        if (block.type === "p") return <p key={key}>{enLinea(block.text)}</p>;
        return null;
      })}
    </>
  );
}
