"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      // Convert code to string if it's not already
      const codeText = typeof code === "string" ? code : String(code);
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code", err);
    }
  };

  // Ensure code is a string
  const codeText = typeof code === "string" ? code : String(code);

  return (
    <div className="group relative my-4 w-full max-w-full overflow-hidden bg-black px-2">
      <div className="max-w-full overflow-x-auto">
        <pre className="bg-muted block max-w-full overflow-x-auto rounded-lg p-4 text-sm whitespace-pre">
          <code className={`language-${language || "text"} block text-white`}>
            {codeText}
          </code>
        </pre>
      </div>
      <button
        onClick={handleCopy}
        className="bg-background/80 hover:bg-background absolute top-2 right-2 z-10 rounded p-1 transition-colors"
        aria-label="Copy code"
      >
        {copied ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="text-muted-foreground h-4 w-4" />
        )}
      </button>
    </div>
  );
}
