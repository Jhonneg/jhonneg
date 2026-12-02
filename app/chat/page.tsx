"use client";
import Image from "next/image";
import imageUrl from "@/public/Screenshot from 2024-10-07 04-31-15.png";
import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || "Failed to fetch response");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, data]);
    } catch (error) {
      console.error("Error:", error);
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const MessageAvatar = ({ role }: { role: "user" | "assistant" }) => {
    if (role === "user") {
      return (
        <div className="flex size-10 items-center justify-center rounded-full bg-amber text-xs text-plum-950">
          You
        </div>
      );
    }

    return (
      <div className="flex size-10 items-center justify-center overflow-hidden rounded-full bg-plum-700 text-xs">
        <Image
          width={48}
          height={48}
          src={imageUrl}
          alt="Lain"
          className="size-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.style.display = "none";
            target.parentElement!.innerHTML = "AI";
          }}
        />
      </div>
    );
  };

  return (
    <div className="flex h-screen flex-col bg-plum-850">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="mt-8 text-center text-cream/60">
            Present day, present time.
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-end gap-2 ${
              message.role === "user" ? "flex-row-reverse" : ""
            }`}
          >
            <div>
              <div className="w-10">
                <MessageAvatar role={message.role} />
              </div>
            </div>
            <div
              className={`max-w-[80%] whitespace-pre-wrap px-4 py-2 text-left ${
                message.role === "user"
                  ? "bg-amber text-plum-950"
                  : "border border-cream/20 bg-plum-950 text-cream"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-end gap-2">
            <div>
              <div className="w-10">
                <MessageAvatar role="assistant" />
              </div>
            </div>
            <div className="border border-cream/20 bg-plum-950 px-4 py-2">
              <span className="text-cream/60">Lain is typing...</span>
            </div>
          </div>
        )}

        {error && (
          <div role="alert" className="flex items-center gap-2 border border-danger/60 bg-plum-950 p-3 text-danger">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-6 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-cream/15 bg-plum-900 p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            className="min-h-11 flex-1 border border-cream/25 bg-plum-950 px-3 text-cream placeholder:text-cream/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sun"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="btn-solid disabled:opacity-50"
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? (
              <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-plum-950 border-t-transparent" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2 21l21-9L2 3v7l15 2-15 2v7z"
                />
              </svg>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
