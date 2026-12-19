type Props = { source: string };

export default function LegalMarkdown({ source }: Props) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Array<{ type: "h1" | "h2" | "p" | "ul"; text: string[] }> = [];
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
    if (line.startsWith("## ")) blocks.push({ type: "h2", text: [line.slice(3)] });
    else if (line.startsWith("# ")) blocks.push({ type: "h1", text: [line.slice(2)] });
    else blocks.push({ type: "p", text: [line] });
  }
  flushList();

  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === "h1") return null;
        if (block.type === "h2") return <h2 key={key}>{block.text[0]}</h2>;
        if (block.type === "ul") {
          return (
            <ul key={key}>
              {block.text.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={key}>{block.text[0]}</p>;
      })}
    </div>
  );
}
