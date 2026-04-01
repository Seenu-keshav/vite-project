import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

const ChatApp = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "👋 Hi! I'm LadduKaju AI — your smart assistant. How can I help you today?",
      time: "10:50 AM",
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input, time: getCurrentTime() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const botReply = {
        from: "bot",
        text: "Thanks for your message! 😊 I'm always happy to help.",
        time: getCurrentTime(),
      };
      setMessages((prev) => [...prev, botReply]);
    }, 800);
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      {!open && (
        <motion.button
          onClick={() => setOpen(true)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="bg-gradient-to-br from-blue-600 to-indigo-500 text-white p-4 rounded-full shadow-lg hover:scale-105 focus:outline-none transition-transform"
        >
          <MessageCircle size={26} />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xl rounded-2xl w-80 h-96 flex flex-col overflow-hidden border border-gray-200 dark:border-slate-800"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white p-3 flex justify-between items-center shadow-md">
              <div>
                <h2 className="text-lg font-semibold">💬 LadduKaju AI</h2>
                <p className="text-xs text-blue-100">
                  Always here to assist you!
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="hover:bg-white/20 rounded-full p-1"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50 dark:bg-slate-950">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-3 py-2 max-w-[75%] text-sm shadow-sm ${
                      msg.from === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-gray-200 dark:bg-slate-800 text-gray-900 dark:text-white rounded-bl-none"
                    }`}
                  >
                    <div>{msg.text}</div>
                    <div className="text-[10px] text-right mt-1 opacity-60">
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1 p-2 border border-gray-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50 dark:bg-slate-800"
              />
              <button
                onClick={handleSend}
                className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatApp;