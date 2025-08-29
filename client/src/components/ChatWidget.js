import { useEffect, useRef, useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [rec, setRec] = useState(false);
  const [lang, setLang] = useState("en");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const chunksRef = useRef([]);
  const mediaRef = useRef(null);
  const fileRef = useRef(null);

  async function sendText() {
    if (!input.trim()) return;
    setMessages((m) => [...m, { role: "user", type: "text", text: input }]);
    setInput("");
    setBusy(true);
    // TODO: call backend /api/chat/text
    setBusy(false);
  }

  async function sendImage(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMessages((m) => [...m, { role: "user", type: "image", url }]);
    // TODO: upload to backend
  }

  async function startRec() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream);
    chunksRef.current = [];
    mr.ondataavailable = (e) => chunksRef.current.push(e.data);
    mr.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      stream.getTracks().forEach((t) => t.stop());
      setRec(false);
      // TODO: send voice blob to backend
    };
    mediaRef.current = mr;
    mr.start();
    setRec(true);
  }

  function stopRec() {
    mediaRef.current?.stop();
  }

  return (
    <>
      <button className="chat-btn" onClick={() => setOpen((v) => !v)}>💬</button>

      {open && (
        <div className="chat-widget">
          <div className="chat-header">
            <b>Assistant</b>
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "user" : "assistant"}>
                {m.type === "text" && <span className="bubble">{m.text}</span>}
                {m.type === "image" && <img src={m.url} alt="" />}
              </div>
            ))}
            {busy && <div>Thinking…</div>}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendText()}
              placeholder="Type a message"
            />
            <button onClick={sendText}>Send</button>
            <input ref={fileRef} type="file" accept="image/*" onChange={(e) => sendImage(e.target.files[0])} />
            {!rec ? <button onClick={startRec}>🎙️ Start</button> : <button onClick={stopRec}>⏹ Stop</button>}
          </div>
        </div>
      )}
    </>
  );
}
