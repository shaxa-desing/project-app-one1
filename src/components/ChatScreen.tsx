import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface ChatScreenProps {
  childId: string | null;
  sessionId: string | null;
  onBack: () => void;
}

interface Message {
  role: "child" | "ai";
  content: string;
  timestamp: number;
  type: "text" | "voice" | "activity";
}

export function ChatScreen({ childId, sessionId, onBack }: ChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const child = useQuery(api.children.getChild, childId ? { childId: childId as Id<"children"> } : "skip");
  const createChatSession = useMutation(api.chat.createChatSession);
  const addMessage = useMutation(api.chat.addMessage);
  const generateAIResponse = useAction(api.chat.generateAIResponse);

  const [currentSessionId, setCurrentSessionId] = useState<string | null>(sessionId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!currentSessionId && childId) {
      // Create a new chat session
      createChatSession({
        childId: childId as Id<"children">,
        category: "General"
      }).then(setCurrentSessionId);
    }
  }, [childId, currentSessionId, createChatSession]);

  const sendMessage = async (content: string, type: "text" | "voice" = "text") => {
    if (!content.trim() || !currentSessionId || !child) return;

    const userMessage: Message = {
      role: "child",
      content,
      timestamp: Date.now(),
      type,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      // Add user message to database
      await addMessage({
        sessionId: currentSessionId as Id<"chatSessions">,
        role: "child",
        content,
        type,
      });

      // Generate AI response
      const aiResponse = await generateAIResponse({
        sessionId: currentSessionId as Id<"chatSessions">,
        childMessage: content,
        childAge: child.age,
        category: "General",
      });

      const aiMessage: Message = {
        role: "ai",
        content: aiResponse,
        timestamp: Date.now(),
        type: "text",
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      toast.error("Failed to send message");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate voice-to-text conversion
      const voiceText = "Hello KidsAi, can you help me with math?";
      sendMessage(voiceText, "voice");
    } else {
      setIsRecording(true);
      // Start recording
      toast.info("Recording... release to send");
    }
  };

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold">🤖</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-800">KidsAi</h1>
              <p className="text-sm text-gray-600">Your friendly tutor</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tip Banner */}
      <div className="bg-accent/20 p-3 mx-4 mt-4 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="text-lg">💡</span>
          <p className="text-sm text-gray-700">Tap the mic to ask out loud!</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">👋</span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Hi {child.name}!</h3>
              <p className="text-gray-600">I'm here to help you learn. What would you like to talk about?</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "child" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.role === "child"
                    ? "bg-accent text-gray-800 rounded-br-md"
                    : "bg-primary text-white rounded-bl-md"
                } shadow-sm animate-fade-in`}
              >
                {message.type === "voice" && (
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                      <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                    </svg>
                    <span className="text-xs opacity-75">Voice message</span>
                  </div>
                )}
                <p className="text-sm leading-relaxed">{message.content}</p>
                <p className="text-xs opacity-75 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-sm">KidsAi is thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white p-4 shadow-lg">
        <div className="flex items-center gap-3">
          {/* Emoji Button */}
          <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
            <span className="text-xl">😊</span>
          </button>

          {/* Text Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage(inputText)}
              placeholder="Say 'Tell me a story' or press 🎤"
              className="w-full px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
            />
            {inputText && (
              <button
                onClick={() => sendMessage(inputText)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            )}
          </div>

          {/* Voice Button */}
          <button
            onMouseDown={handleVoiceRecord}
            onMouseUp={handleVoiceRecord}
            onTouchStart={handleVoiceRecord}
            onTouchEnd={handleVoiceRecord}
            className={`p-3 rounded-full transition-all transform ${
              isRecording
                ? "bg-red-500 text-white scale-110 animate-pulse"
                : "bg-primary text-white hover:bg-primary/90 hover:scale-105"
            }`}
            aria-label="Press and hold to record voice message"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>
        </div>

        {isRecording && (
          <div className="mt-3 flex items-center justify-center gap-2 text-red-500">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-red-500 rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 20 + 10}px`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
            <span className="text-sm font-medium">Recording... release to send</span>
          </div>
        )}
      </div>
    </div>
  );
}
