// MarkdownRenderer.jsx
import React from "react";
import ReactMarkDown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

const MarkdownRenderer = ({ content }) => {
  return (
    <ReactMarkDown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        h1: (props) => <h1 className="text-2xl font-bold mb-3">{props.children}</h1>,
        h2: (props) => <h2 className="text-xl font-semibold mb-2">{props.children}</h2>,
        p: (props) => <p className="leading-normal">{props.children}</p>,
        ul: (props) => <ul className="list-disc ml-6 mb-5 leading-tight">{props.children}</ul>,
        ol: (props) => <ol className="list-decimal ml-6 mb-5 space-y-1">{props.children}</ol>,
        li: (props) => <li className="leading-tight mb-2">{props.children}</li>,
        code: ({ inline, children }) =>
          inline ? (
            <code className="bg-gray-800 text-pink-400 px-1 mb-10 rounded">{children}</code>
          ) : (
            <pre className="bg-[#1e1e1e] text-green-300 p-3 rounded-lg overflow-x-auto scrollbar-hide mb-10">
              <code>{children}</code>
            </pre>
          ),
      }}
    >
      {content}
    </ReactMarkDown>
  );
};

export default MarkdownRenderer;
