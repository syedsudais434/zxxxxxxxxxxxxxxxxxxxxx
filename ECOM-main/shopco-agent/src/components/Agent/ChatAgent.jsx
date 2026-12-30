import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartPage/CartContext";
import { runTool } from "./runTool";
import "./ChatAgent.css";

const IDEAS = ["Sale par kya hai?", "$150 se kam T-shirts", "Mera cart dikhao"];

export default function ChatAgent() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [chat, setChat] = useState([{ from: "bot", text: "Salam! Kya dhoond rahe hain?" }]);
  const [busy, setBusy] = useState(false);
  const history = useRef([]);
  const end = useRef(null);
  const navigate = useNavigate();
  const cart = useCart();
  // Tool loop ko har step par taza cart chahiye.
  const cartRef = useRef(cart);
  useEffect(() => { cartRef.current = cart; }, [cart]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [chat, busy, open]);

  const say = (from, value) => setChat((c) => [...c, { from, text: value }]);

  async function send(value) {
    if (!value.trim() || busy) return;
    setText("");
    setBusy(true);
    say("user", value);
    // Purani baatein hata do, hamesha kisi user message se shuru karo.
    while (history.current.length > 20) {
      const next = history.current.findIndex((m, i) => i > 0 && typeof m.content === "string");
      history.current = next > 0 ? history.current.slice(next) : [];
    }
    const start = history.current.length;
    history.current.push({ role: "user", content: value });
    try {
      for (let step = 0; step < 5; step++) {
        const res = await fetch("/api/agent", { method: "POST", body: JSON.stringify({ messages: history.current }) });
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        history.current.push({ role: "assistant", content: data.content });
        const reply = data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
        if (reply) say("bot", reply);
        if (data.stop_reason !== "tool_use") return;
        const results = [];
        for (const b of data.content.filter((x) => x.type === "tool_use")) {
          const out = runTool(b.name, b.input, { cart: cartRef.current, navigate });
          results.push({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(out) });
          await new Promise((r) => setTimeout(r, 50)); // cart state update hone do
        }
        history.current.push({ role: "user", content: results });
      }
      throw new Error("Too many steps");
    } catch {
      history.current.length = start;
      say("bot", "Jawab nahi mil saka. Thori der baad dobara bhejein.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) return <button className="agent-fab" onClick={() => setOpen(true)}>Ask SHOP.CO</button>;

  return (
    <section className="agent" aria-label="Shopping assistant">
      <header className="agent__head">
        <strong>SHOP.CO</strong>
        <button onClick={() => setOpen(false)} aria-label="Close chat">×</button>
      </header>
      <div className="agent__log" aria-live="polite">
        {chat.map((m, i) => <p key={i} className={`agent__msg agent__msg--${m.from}`}>{m.text}</p>)}
        {chat.length === 1 && IDEAS.map((q) => <button key={q} className="agent__idea" onClick={() => send(q)}>{q}</button>)}
        {busy && <p className="agent__msg agent__msg--bot">Dekh raha hoon…</p>}
        <div ref={end} />
      </div>
      <form className="agent__form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Apna sawal likhein" aria-label="Message" maxLength={500} />
        <button disabled={busy}>Send</button>
      </form>
    </section>
  );
}
