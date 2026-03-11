import React, { useEffect, useRef, useState } from "react";
import { useAI } from "../../context/AiContext";
import "./Home.css";

// const Home = () => {
//   const { messages, loading, sendPrompt, clearChat } = useAI();

//   const [input, setInput] = useState("");
//   const chatEndRef = useRef(null);

//   const handleSend = (input) => {
//     if (!input) return;

//     sendPrompt(input);
//     console.log("Prompt", prompt);
//     setInput("");
//   };

//   /* Auto scroll */
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   return (
//     <div className="chat-panel">
//       <div className="chat-header">
//         <h3>AI Assistant</h3>
//       </div>

//       <div className="chat-messages">
//         {messages?.map((msg, idx) => (
//           <div key={idx} className={`chat-bubble ${msg?.role}`}>
//             {msg?.text}
//           </div>
//         ))}

//         {loading && (
//           <div className="chat-bubble ai typing">AI is typing...</div>
//         )}

//         <div ref={chatEndRef} />
//       </div>

//       <div className="chat-input">
//         <input
//           value={input}
//           placeholder="Ask about markets..."
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && !e.shiftKey) {
//               e.preventDefault();
//               handleSend(input);
//             }
//           }}
//           disabled={loading}
//         />

//         <button onClick={handleSend} disabled={loading}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };
const Home = () => {
  const { messages, loading, sendPrompt, clearChat } = useAI();

  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;

    console.log("Prompt:", input);

    sendPrompt(input);
    setInput("");
  };

  /* Auto scroll */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <h3>AI Assistant</h3>
      </div>

      <div className="chat-messages">
        {messages?.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg?.role}`}>
            {msg?.text}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble ai typing">AI is typing...</div>
        )}

        <div ref={chatEndRef} />
      </div>

      <div className="chat-input">
        <input
          value={input}
          placeholder="Ask about markets..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={loading}
        />

        <button onClick={handleSend} disabled={loading || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
};
export default Home;
