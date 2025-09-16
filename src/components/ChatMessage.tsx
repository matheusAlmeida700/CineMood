import React from "react";

interface ChatMessageProps {
  sender: "user" | "ai";
  content: string;
}

const escapeHtml = (unsafe: string) =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const renderInlineFormatting = (text: string) => {
  let s = escapeHtml(text);
  s = s.replace(
    /(https?:\/\/[^\n\s]+)/g,
    (m) =>
      `<a href="${m}" target="_blank" rel="noreferrer" class="underline hover:text-accent">${m}</a>`
  );
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*(.+?)\*/g, "<em>$1</em>");
  s = s.replace(/\n/g, "<br/>");
  return s;
};

const ChatMessage: React.FC<ChatMessageProps> = ({ sender, content }) => {
  const parts: Array<{ type: "text" | "code"; content: string }> = [];
  const codeBlockRe = /```(.*?)\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = codeBlockRe.exec(content))) {
    const start = m.index;
    if (start > lastIndex)
      parts.push({ type: "text", content: content.slice(lastIndex, start) });
    parts.push({ type: "code", content: m[2] });
    lastIndex = codeBlockRe.lastIndex;
  }
  if (lastIndex < content.length)
    parts.push({ type: "text", content: content.slice(lastIndex) });

  return (
    <div
      className={`flex ${
        sender === "user" ? "justify-end" : "justify-start"
      } mb-3 px-2`}
    >
      <div
        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm shadow-md break-words whitespace-pre-wrap ${
          sender === "user"
            ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
            : "bg-gray-800 text-gray-100"
        }`}
      >
        {parts.map((p, idx) =>
          p.type === "text" ? (
            <div
              key={idx}
              className="prose prose-sm prose-invert"
              dangerouslySetInnerHTML={{
                __html: renderInlineFormatting(p.content),
              }}
            />
          ) : (
            <pre
              key={idx}
              className="mt-2 mb-2 p-3 bg-gray-900 rounded text-xs overflow-auto"
              style={{
                fontFamily:
                  "ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', monospace",
              }}
            >
              {p.content}
            </pre>
          )
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
