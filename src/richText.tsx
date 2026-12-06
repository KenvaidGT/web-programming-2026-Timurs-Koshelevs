import type { ReactNode } from "react";

// Supports only **bold text** and line breaks. Everything else stays plain text.
export function renderRichText(text: string): ReactNode[] {
  return text.split("\n").map((line, lineIndex) => {
    const nodes: ReactNode[] = [];
    const boldPattern = /\*\*(.+?)\*\*/g;
    let cursor = 0;
    let partIndex = 0;
    let match = boldPattern.exec(line);

    while (match !== null) {
      if (match.index > cursor) nodes.push(line.slice(cursor, match.index));
      nodes.push(<strong key={partIndex}>{match[1] ?? ""}</strong>);
      cursor = boldPattern.lastIndex;
      partIndex += 1;
      match = boldPattern.exec(line);
    }

    if (cursor < line.length || nodes.length === 0) nodes.push(line.slice(cursor));
    return <span key={lineIndex}>{lineIndex > 0 && <br />}{nodes}</span>;
  });
}
