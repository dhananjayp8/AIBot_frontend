import { createContext, useContext, useState } from "react";
import axios from "axios";
const AiContext = createContext();

// export const AiProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const sendPrompt = async (prompt) => {
//     if (!prompt.trim()) return;

//     const userMessage = {
//       role: "user",
//       text: prompt,
//     };

//     setMessages((prev) => [...prev, userMessage]);
//     setLoading(true);

//     try {
//       const response = await axios.post(
//         "http://localhost:8000/api/ai/generate", // backend API
//         {
//           prompt: prompt,
//         },
//       );

//       const aiText = response?.data?.data?.response || "No response";

//       const aiMessage = {
//         role: "ai",
//         text: aiText,
//       };

//       setMessages((prev) => [...prev, aiMessage]);
//     } catch (error) {
//       console.error("AI Error:", error);

//       setMessages((prev) => [
//         ...prev,
//         { role: "ai", text: "AI failed to respond." },
//       ]);
//     }

//     setLoading(false);
//   };

//   return (
//     <AiContext.Provider
//       value={{
//         messages,
//         loading,
//         sendPrompt,
//       }}
//     >
//       {children}
//     </AiContext.Provider>
//   );
// };
export const AiProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendPrompt = async (prompt) => {
    console.log("Prompt received:", prompt);

    if (!prompt || typeof prompt !== "string") {
      console.log("Invalid prompt type");
      return;
    }

    if (!prompt.trim()) {
      console.log("Empty prompt");
      return;
    }

    const userMessage = {
      role: "user",
      text: prompt,
      time: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      console.log("Calling backend API...");

      const response = await axios.post(
        "http://localhost:8080/api/ai/aiAnalyze",
        { prompt },
      );

      console.log("Backend response:", response.data);

      const aiText = response?.data?.data?.response || "No response";

      const aiMessage = {
        role: "ai",
        text: aiText,
        time: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Axios error:", error);
      console.error("Server response:", error?.response?.data);

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "AI failed to respond." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <AiContext.Provider
      value={{
        messages,
        loading,
        sendPrompt,
        clearChat,
      }}
    >
      {children}
    </AiContext.Provider>
  );
};
export const useAI = () => useContext(AiContext);
