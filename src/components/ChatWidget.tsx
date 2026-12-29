import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { site, whatsappLink } from "../data/site";

type Msg = { role: "user" | "assistant"; content: string };

const QUICK = ["Help me find my size", "What's good for a wedding?", "How does delivery work?", "Tell me about bespoke"];
const GREETING: Msg = { role: "assistant", content: `Hi, welcome to ${site.name}. Ask me anything about our pieces, sizing, delivery or bespoke orders.` };

// Chat with an AI shopping assistant. Replies come from /api/chat (see api/chat.ts),
// which holds the API key on the server. Nothing is stored beyond this browser tab.
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // One gentle nudge per visit, a few seconds in.
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("sr-chat-nudge") === "1"; } catch { /* storage unavailable */ }
    if (seen) return;
    const t = setTimeout(() => {
      setNudge(true);
      try { sessionStorage.setItem("sr-chat-nudge", "1"); } catch { /* ignore */ }
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    endRef.current?.scrollIntoView({ block: "end" });
  }, [open, msgs, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(message: string) {
    const m = message.trim();
    if (!m || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: m }];
    setMsgs(next);
    setText("");
    setFailed(false);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }), // skip the canned greeting
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) throw new Error(data.error || "failed");
      setMsgs((cur) => [...cur, { role: "assistant", content: data.reply! }]);
    } catch {
      setFailed(true);
      setMsgs((cur) => [...cur, { role: "assistant", content: "Sorry, I can't answer right now. Please try again in a moment." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          role="dialog"
          aria-label={`Chat with ${site.name}`}
          className="flex h-[min(32rem,calc(100svh-7rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden bg-cream shadow-2xl ring-1 ring-ink/10"
        >
          <header className="flex items-center justify-between bg-royal px-4 py-3.5 text-cream">
            <div>
              <p className="text-[15px] font-medium">{site.name}</p>
              <p className="text-[12px] text-cream/75">AI assistant. It can make mistakes.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 hover:opacity-70">
              <X size={20} />
            </button>
          </header>

          <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap px-3.5 py-2.5 text-[14px] leading-snug ${
                  m.role === "user" ? "ml-auto bg-royal text-cream" : "bg-lilac text-ink"
                }`}
              >
                {m.content}
              </p>
            ))}
            {busy && (
              <p className="w-fit bg-lilac px-3.5 py-2.5 text-[14px] text-ink/60" aria-label="Typing">
                <span className="animate-pulse">Typing...</span>
              </p>
            )}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="border border-royal/40 px-3 py-1.5 text-[13px] text-royal transition-colors hover:bg-royal hover:text-cream"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            {failed && (
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block text-[13px] text-royal underline underline-offset-4">
                Or message us on WhatsApp
              </a>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(text);
            }}
            className="flex items-center gap-2 border-t border-ink/10 bg-white px-3 py-2.5"
          >
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              placeholder="Write a message"
              aria-label="Your message"
              className="min-w-0 flex-1 bg-transparent px-1 py-2 text-[14px] outline-none placeholder:text-ink/40"
            />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send message" className="p-2 text-royal hover:text-royal-deep disabled:opacity-40">
              <Send size={18} />
            </button>
          </form>
        </section>
      )}

      {!open && nudge && (
        <button
          type="button"
          onClick={() => { setNudge(false); setOpen(true); }}
          className="max-w-60 bg-cream px-4 py-3 text-left text-[13px] text-ink shadow-lg ring-1 ring-ink/10"
        >
          Need help with sizing or an order? Chat with us.
        </button>
      )}

      <button
        type="button"
        onClick={() => { setNudge(false); setOpen((o) => !o); }}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-royal text-cream shadow-xl transition-transform hover:scale-105 hover:bg-royal-deep"
      >
        {open ? <X size={24} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
