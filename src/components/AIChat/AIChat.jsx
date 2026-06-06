import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAIResponse } from "../../services/aiService";

const doctorCategories = [
  "Cardiologist",
  "Dermatologist",
  "Pediatrician",
  "Orthopedic",
  "ENT Specialist",
  "Psychiatrist",
  "Gynecologist",
  "General Physician",
];

const doctorCategoryMap = {
  Cardiologist: ["Dr. Mehta", "Dr. Khanna", "Dr. Iyer"],
  Dermatologist: ["Dr. Sharma", "Dr. Kapoor", "Dr. Bose"],
  Pediatrician: ["Dr. Sinha", "Dr. Reddy", "Dr. Roy"],
  Orthopedic: ["Dr. Gupta", "Dr. Nair", "Dr. Joshi"],
  "ENT Specialist": ["Dr. Verma", "Dr. Chawla", "Dr. Agrawal"],
  Psychiatrist: ["Dr. Menon", "Dr. Desai", "Dr. Bhatia"],
  Gynecologist: ["Dr. Paul", "Dr. Jha", "Dr. Malhotra"],
  "General Physician": ["Dr. Saxena", "Dr. Khan", "Dr. Rao"],
};

const shouldUseLocalDoctorCategories = (text) => {
  const lower = text.toLowerCase();
  return (
    lower.includes("doctor") ||
    lower.includes("specialist") ||
    lower.includes("consultation") ||
    lower.includes("clinic") ||
    lower.includes("appointment")
  );
};

const findDoctorCategory = (text) => {
  const lower = text.toLowerCase();
  return doctorCategories.find((category) => lower.includes(category.toLowerCase()));
};

const getGenericResponse = (text) => {
  const lower = text.toLowerCase();
  const responses = {
    hi: "Hello! How can I help you today? Would you like to find a doctor, or do you need medical advice?",
    hii: "Hi there! 👋 Welcome to the hospital system. How can I assist you?",
    hello: "Hello! I'm your AI assistant. I can help you find doctors or answer questions. What do you need?",
    help: "I can help you find doctors, book appointments, or answer general health questions. What would you like to do?",
    default: `Thanks for reaching out! I can help you find doctors and specialists. You can ask me about:\n• Doctor categories\n• Medical specialists\n• Appointment booking\n\nWhat would you like?`,
  };

  for (const [key, value] of Object.entries(responses)) {
    if (key !== "default" && lower.includes(key)) {
      return value;
    }
  }

  return responses.default;
};

const getLocalDoctorResponse = (text) => {
  const category = findDoctorCategory(text);
  if (category) {
    return {
      reply: `Here are some ${category} doctors you can choose from:`,
      doctorList: doctorCategoryMap[category],
    };
  }

  if (shouldUseLocalDoctorCategories(text)) {
    return {
      reply: "Based on your request, here are some doctor categories you can choose from:",
      suggestions: doctorCategories,
    };
  }

  return null;
};

export default function AIChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [doctorList, setDoctorList] = useState([]);
  const [loading, setLoading] = useState(false);

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  const sendMessage = async (text) => {
    if (!text?.trim()) return;

    const userMessage = { sender: "user", text };
    addMessage(userMessage);
    setInput("");
    setSuggestions([]);
    setDoctorList([]);

    const localResponse = getLocalDoctorResponse(text);
    if (localResponse) {
      addMessage({ sender: "ai", text: localResponse.reply });
      if (localResponse.suggestions) {
        setSuggestions(localResponse.suggestions);
      }
      if (localResponse.doctorList) {
        setDoctorList(localResponse.doctorList);
      }
      return;
    }

    try {
      setLoading(true);
      const response = await getAIResponse(text);
      addMessage({ sender: "ai", text: response });
    } catch (error) {
      const fallbackReply = getGenericResponse(text);
      addMessage({ sender: "ai", text: fallbackReply });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendClick = () => sendMessage(input);

  const handleSuggestionClick = (suggestion) => {
    sendMessage(`I need a ${suggestion}`);
  };

  const handleDoctorClick = (doctor) => {
    addMessage({ sender: "user", text: doctor });
    navigate(`/appointment?doctor=${encodeURIComponent(doctor)}`);
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow-md">
      <div className="h-64 overflow-y-auto mb-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={msg.sender === "user" ? "text-right" : "text-left"}>
            <p
              className={`inline-block rounded-lg px-4 py-2 ${msg.sender === "user" ? "bg-blue-500 text-white" : "bg-gray-100 text-slate-900"
                }`}
            >
              {msg.text}
            </p>
          </div>
        ))}
      </div>

      {suggestions.length > 0 && (
        <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="mb-2 text-sm text-slate-600">Select a doctor category:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => handleSuggestionClick(item)}
                className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-400"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {doctorList.length > 0 && (
        <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 font-semibold text-slate-700">Available doctors:</p>
          <div className="grid gap-3">
            {doctorList.map((doctor) => (
              <button
                key={doctor}
                onClick={() => handleDoctorClick(doctor)}
                className="rounded-2xl bg-white px-4 py-3 text-left text-slate-900 shadow-sm transition hover:bg-cyan-50"
              >
                {doctor}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendClick()}
          className="flex-1 rounded-l-full border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200"
          placeholder="Ask for a doctor or type your requirement..."
        />
        <button
          onClick={handleSendClick}
          disabled={loading}
          className="rounded-r-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
