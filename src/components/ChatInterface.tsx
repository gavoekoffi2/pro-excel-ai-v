"use client";

import { useState, useRef, useEffect } from "react";
import { PaperAirplaneIcon, SparklesIcon } from "@heroicons/react/24/outline";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";
import { sendChatMessage } from "@/lib/api";
import type { FileData, Message } from "@/types";

interface ChatInterfaceProps {
  data: FileData;
}

const SUGGESTIONS = [
  "Résume les données principales",
  "Quelles sont les tendances ?",
  "Détecte les anomalies",
  "Propose un nettoyage des données",
];

function createWelcomeMessage(data: FileData): Message {
  return {
    id: "welcome",
    role: "assistant",
    content: `Bonjour ! Je suis votre assistant IA ProExcelAI. J'ai analysé votre fichier contenant **${data?.rows?.length || 0} lignes** et **${data?.columns?.length || 0} colonnes**.

Comment puis-je vous aider ?
- Expliquer les données
- Nettoyer et transformer
- Créer des graphiques
- Générer des rapports
- Répondre à vos questions`,
    timestamp: new Date(),
  };
}

export default function ChatInterface({ data }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    createWelcomeMessage(data),
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendChatMessage(messageText, data, messages);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("Erreur lors de la communication avec l'IA");

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Désolé, j'ai rencontré une erreur. Veuillez réessayer.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMessage(input);
  };

  const handleSuggestionClick = async (suggestion: string) => {
    await sendMessage(suggestion);
  };

  return (
    <div className="flex flex-col h-[600px]">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 bg-gray-50 rounded-lg">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200"
              }`}
            >
              {message.role === "assistant" && (
                <div className="flex items-center mb-2">
                  <SparklesIcon className="h-4 w-4 text-blue-600 mr-1" />
                  <span className="text-xs text-gray-500">Assistant IA</span>
                </div>
              )}
              <div
                className={`prose prose-sm max-w-none ${message.role === "user" ? "prose-invert" : ""}`}
              >
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
              <div
                className={`text-xs mt-2 ${message.role === "user" ? "text-blue-100" : "text-gray-400"}`}
              >
                {message.timestamp.toLocaleTimeString("fr-FR")}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 p-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-sm text-gray-600">
                  L&apos;IA r&eacute;fl&eacute;chit...
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick suggestions - show only when there are few messages */}
      {messages.length <= 2 && !isLoading && (
        <div className="flex flex-wrap gap-2 mb-3">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              className="px-3 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors border border-blue-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Posez votre question sur les données..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Envoyer le message"
        >
          <PaperAirplaneIcon className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
