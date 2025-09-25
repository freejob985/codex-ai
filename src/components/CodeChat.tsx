import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Send,
  Bot,
  User,
  Loader2,
  X,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "./ThemeProvider";
import { aiService } from "../services/aiService";
import Swal from "sweetalert2";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface CodeChatProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  provider: "gemini" | "openrouter";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MessageContent: React.FC<{
  content: string;
  theme: string;
  isUser: boolean;
  codeFontSize: number;
}> = ({ content, theme, isUser, codeFontSize }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  };
  if (isUser) {
    return (
      <div className="whitespace-pre-wrap text-sm leading-relaxed">
        {content}
      </div>
    );
  }

  return (
    <div
      className="prose prose-sm max-w-none"
      style={{ direction: "rtl", fontFamily: "Cairo, Tajawal, sans-serif" }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || "");
            const codeContent = String(children).replace(/\n$/, "");
            return !inline && match ? (
              <div
                className="my-3 rounded-lg overflow-hidden relative group"
                style={{ direction: "ltr", textAlign: "left" }}
              >
                <div
                  className={`text-xs px-3 py-1 font-medium flex items-center justify-between ${
                    theme === "dark"
                      ? "bg-gray-600 text-gray-300"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  <span>{match[1].toUpperCase()}</span>
                  <button
                    onClick={() => handleCopyCode(codeContent)}
                    className={`p-1 rounded transition-colors opacity-0 group-hover:opacity-100 ${
                      theme === "dark"
                        ? "hover:bg-gray-500 text-gray-300"
                        : "hover:bg-gray-300 text-gray-600"
                    }`}
                    title="نسخ الكود"
                  >
                    {copiedCode === codeContent ? (
                      <Check className="w-3 h-3 text-green-500" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <div style={{ fontSize: `${codeFontSize}px` }}>
                  <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    className="rounded-b-lg syntax-highlighter"
                    customStyle={{
                      fontSize: `${codeFontSize}px`,
                      lineHeight: "1.4",
                      fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                      margin: 0,
                      padding: "0.75rem",
                      maxHeight: "300px",
                      overflow: "auto",
                      borderTopLeftRadius: 0,
                      borderTopRightRadius: 0,
                    }}
                    showLineNumbers={codeContent.split("\n").length > 3}
                    lineNumberStyle={{
                      minWidth: "2.5em",
                      paddingRight: "0.5em",
                      color: "#6B7280",
                      fontSize: `${Math.max(10, codeFontSize - 2)}px`,
                    }}
                    {...props}
                  >
                    {codeContent}
                  </SyntaxHighlighter>
                </div>
              </div>
            ) : (
              <code
                className={`px-2 py-1 rounded-md font-medium ${
                  theme === "dark"
                    ? "bg-gray-800 text-blue-300 border border-gray-600"
                    : "bg-blue-50 text-blue-800 border border-blue-200"
                }`}
                style={{
                  fontSize: `${Math.max(10, codeFontSize - 1)}px`,
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  direction: "ltr",
                  display: "inline-block",
                  margin: "0 2px",
                }}
                {...props}
              >
                {children}
              </code>
            );
          },
          p: ({ children }: any) => (
            <p
              className="mb-3 text-sm leading-relaxed"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </p>
          ),
          h1: ({ children }: any) => (
            <h1
              className="text-lg font-bold mb-3 mt-2"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </h1>
          ),
          h2: ({ children }: any) => (
            <h2
              className="text-base font-bold mb-2 mt-2"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </h2>
          ),
          h3: ({ children }: any) => (
            <h3
              className="text-sm font-bold mb-2 mt-1"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </h3>
          ),
          ul: ({ children }: any) => (
            <ul
              className="list-disc mr-6 mb-3 text-sm space-y-1"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </ul>
          ),
          ol: ({ children }: any) => (
            <ol
              className="list-decimal mr-6 mb-3 text-sm space-y-1"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </ol>
          ),
          li: ({ children }: any) => (
            <li
              className="mb-1"
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </li>
          ),
          blockquote: ({ children }: any) => (
            <blockquote
              className={`border-r-4 pr-4 py-3 mb-3 italic rounded-r ${
                theme === "dark"
                  ? "border-blue-500 bg-blue-900/20 text-blue-200"
                  : "border-blue-500 bg-blue-50 text-blue-800"
              }`}
              style={{ direction: "rtl", textAlign: "right" }}
            >
              {children}
            </blockquote>
          ),
          table: ({ children }: any) => (
            <div
              className="overflow-x-auto mb-4 rounded-lg"
              style={{ direction: "rtl" }}
            >
              <table
                className={`min-w-full text-sm border ${
                  theme === "dark"
                    ? "border-gray-600 bg-gray-800"
                    : "border-gray-300 bg-white"
                }`}
              >
                {children}
              </table>
            </div>
          ),
          th: ({ children }: any) => (
            <th
              className={`px-3 py-2 text-right font-medium border-b ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-600 text-gray-300"
                  : "bg-gray-100 border-gray-300 text-gray-700"
              }`}
            >
              {children}
            </th>
          ),
          td: ({ children }: unknown) => (
            <td
              className={`px-3 py-2 text-right border-b ${
                theme === "dark"
                  ? "border-gray-600 text-gray-300"
                  : "border-gray-300 text-gray-800"
              }`}
            >
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export const CodeChat: React.FC<CodeChatProps> = ({
  isOpen,
  onClose,
  code,
  provider,
}) => {
  const { theme } = useTheme();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatCodeFontSize, setChatCodeFontSize] = useState(() => {
    const saved = localStorage.getItem("chatCodeFontSize");
    return saved ? parseInt(saved) : 14;
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Save chat code font size to localStorage
  useEffect(() => {
    localStorage.setItem("chatCodeFontSize", chatCodeFontSize.toString());
  }, [chatCodeFontSize]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const prompt = `
أنت مساعد ذكي متخصص في تحليل الأكواد. يرجى الإجابة على السؤال التالي حول الكود المرفق:

السؤال: ${inputMessage}

الكود:
\`\`\`
${code}
\`\`\`

يرجى تقديم إجابة مفصلة ومفيدة باللغة العربية.
      `;

      const response = await aiService.analyzeCode({
        mode: "analysis",
        provider,
        codes: [prompt],
        customPrompts: { analysis: prompt, comparison: "" },
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      Swal.fire({
        title: "خطأ في الشات",
        text: "حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.",
        icon: "error",
        confirmButtonText: "موافق",
        confirmButtonColor: "#EF4444",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`w-full max-w-4xl h-[80vh] rounded-2xl shadow-2xl flex flex-col transition-colors duration-300 ${
          theme === "dark" ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-4 border-b transition-colors duration-300 ${
            theme === "dark" ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3
                className={`font-bold transition-colors duration-300 ${
                  theme === "dark" ? "text-white" : "text-gray-800"
                }`}
                style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
              >
                شات الكود الذكي
              </h3>
              <p
                className={`text-sm transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-500"
                }`}
                style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
              >
                اسأل أي سؤال حول الكود
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Code Font Size Controls */}
            <div
              className={`flex items-center space-x-2 rounded-lg p-2 transition-colors duration-300 border ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-600"
                  : "bg-gray-100 border-gray-300"
              }`}
            >
              <span
                className={`text-xs font-medium ${
                  theme === "dark" ? "text-gray-300" : "text-gray-700"
                }`}
                style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
              >
                خط الكود:
              </span>
              <button
                onClick={() =>
                  setChatCodeFontSize(Math.max(10, chatCodeFontSize - 1))
                }
                className={`p-1 rounded transition-colors ${
                  theme === "dark"
                    ? "hover:bg-gray-600 text-gray-300"
                    : "hover:bg-gray-200 text-gray-700"
                }`}
                title="تصغير خط الكود"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
              <span
                className={`px-2 py-1 text-xs font-bold min-w-[3rem] text-center ${
                  theme === "dark" ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {chatCodeFontSize}px
              </span>
              <button
                onClick={() =>
                  setChatCodeFontSize(Math.min(20, chatCodeFontSize + 1))
                }
                className={`p-1 rounded transition-colors ${
                  theme === "dark"
                    ? "hover:bg-gray-600 text-gray-300"
                    : "hover:bg-gray-200 text-gray-700"
                }`}
                title="تكبير خط الكود"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
              <button
                onClick={() => setChatCodeFontSize(14)}
                className={`p-1 rounded transition-colors ${
                  theme === "dark"
                    ? "hover:bg-gray-600 text-gray-300"
                    : "hover:bg-gray-200 text-gray-700"
                }`}
                title="إعادة تعيين خط الكود"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>

            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                theme === "dark"
                  ? "hover:bg-gray-700 text-gray-400"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <style>
            {`
              .chat-message .syntax-highlighter pre,
              .chat-message .syntax-highlighter code,
              .chat-message .syntax-highlighter .token {
                font-size: ${chatCodeFontSize}px !important;
                line-height: 1.4 !important;
              }
              .chat-message .prose {
                color: inherit;
              }
              .chat-message .prose h1,
              .chat-message .prose h2,
              .chat-message .prose h3,
              .chat-message .prose p,
              .chat-message .prose li,
              .chat-message .prose td,
              .chat-message .prose th {
                color: inherit;
              }
              .chat-message .prose ul,
              .chat-message .prose ol {
                padding-right: 1.5rem;
              }
              .chat-message .prose blockquote {
                margin: 1rem 0;
              }
            `}
          </style>
          {messages.length === 0 && (
            <div className="text-center py-8">
              <Bot
                className={`w-12 h-12 mx-auto mb-4 transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-600" : "text-gray-400"
                }`}
              />
              <p
                className={`mb-4 transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-500"
                }`}
                style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
              >
                ابدأ محادثة حول الكود. يمكنك سؤال أي شيء!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {[
                  "ما هي وظيفة هذا الكود؟",
                  "كيف يمكن تحسين هذا الكود؟",
                  "هل يوجد أخطاء في الكود؟",
                  "اشرح لي هذا الكود خطوة بخطوة",
                ].map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(question)}
                    className={`p-3 text-sm rounded-lg border transition-colors text-right ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
                        : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                    style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-5 chat-message shadow-lg ${
                  message.type === "user"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-blue-500/20"
                    : theme === "dark"
                    ? "bg-gray-700 text-gray-300 shadow-gray-900/50"
                    : "bg-white text-gray-800 shadow-gray-200/50 border border-gray-100"
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-full flex-shrink-0 ${
                      message.type === "ai"
                        ? theme === "dark"
                          ? "bg-blue-600"
                          : "bg-blue-500"
                        : "bg-white/20"
                    }`}
                  >
                    {message.type === "ai" ? (
                      <Bot className="w-4 h-4 text-white" />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs font-medium mb-2 ${
                        message.type === "user"
                          ? "text-blue-100"
                          : theme === "dark"
                          ? "text-blue-400"
                          : "text-blue-600"
                      }`}
                      style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                    >
                      {message.type === "user" ? "أنت" : "مساعد الكود الذكي"}
                    </div>
                    <MessageContent
                      content={message.content}
                      theme={theme}
                      isUser={message.type === "user"}
                      codeFontSize={chatCodeFontSize}
                    />
                    <div
                      className={`text-xs mt-3 opacity-70 flex items-center justify-between`}
                    >
                      <span
                        style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                      >
                        {message.timestamp.toLocaleTimeString("ar-EG")}
                      </span>
                      {message.type === "ai" && (
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            theme === "dark"
                              ? "bg-gray-600 text-gray-400"
                              : "bg-gray-100 text-gray-500"
                          }`}
                          style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                        >
                          AI
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div
                className={`rounded-2xl p-5 shadow-lg ${
                  theme === "dark"
                    ? "bg-gray-700 shadow-gray-900/50"
                    : "bg-white shadow-gray-200/50 border border-gray-100"
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-full flex-shrink-0 ${
                      theme === "dark" ? "bg-blue-600" : "bg-blue-500"
                    }`}
                  >
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div
                      className={`text-xs font-medium mb-2 ${
                        theme === "dark" ? "text-blue-400" : "text-blue-600"
                      }`}
                      style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                    >
                      مساعد الكود الذكي
                    </div>
                    <div className="flex items-center space-x-3">
                      <Loader2
                        className={`w-5 h-5 animate-spin ${
                          theme === "dark" ? "text-blue-400" : "text-blue-600"
                        }`}
                      />
                      <div className="flex flex-col">
                        <span
                          className={`text-sm font-medium ${
                            theme === "dark" ? "text-gray-300" : "text-gray-700"
                          }`}
                          style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                        >
                          جاري تحليل الكود...
                        </span>
                        <span
                          className={`text-xs ${
                            theme === "dark" ? "text-gray-400" : "text-gray-500"
                          }`}
                          style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                        >
                          قد يستغرق هذا بضع ثوانٍ
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div
          className={`p-6 border-t transition-colors duration-300 ${
            theme === "dark"
              ? "border-gray-700 bg-gradient-to-r from-gray-800/80 to-gray-900/80 backdrop-blur-sm"
              : "border-gray-200 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-sm"
          }`}
        >
          <div className="flex items-start space-x-6 message-input-area">
            <div className="flex-1">
              <label
                className={`block text-sm font-medium mb-3 ${
                  theme === "dark" ? "text-gray-300" : "text-gray-700"
                }`}
                style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
              >
                اكتب سؤالك هنا
              </label>
              <div className="relative message-input-container">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="مثال: ما هي وظيفة هذا الكود؟ كيف يمكن تحسينه؟ هل يوجد أخطاء؟"
                  className={`w-full resize-none rounded-2xl p-5 border-2 transition-all duration-300 focus:outline-none focus:ring-4 shadow-lg enhanced-textarea ${
                    theme === "dark"
                      ? "bg-gray-800/90 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/20 focus:bg-gray-700/90 backdrop-blur-sm"
                      : "bg-white/90 border-gray-300 text-gray-800 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/20 focus:bg-blue-50/50 backdrop-blur-sm"
                  }`}
                  style={{
                    fontFamily: "Cairo, Tajawal, sans-serif",
                    direction: "rtl",
                    textAlign: "right",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    minHeight: "120px",
                  }}
                  rows={3}
                  disabled={isLoading}
                />
                {/* Decorative border effect */}
                <div className={`absolute inset-0 rounded-2xl pointer-events-none transition-all duration-300 ${
                  inputMessage.trim() 
                    ? theme === "dark" 
                      ? "ring-2 ring-blue-500/30" 
                      : "ring-2 ring-blue-500/30"
                    : ""
                }`}></div>
              </div>
              <div
                className={`flex items-center justify-between mt-3 text-xs ${
                  theme === "dark" ? "text-gray-400" : "text-gray-500"
                }`}
              >
                <span 
                  className={`px-2 py-1 rounded-full transition-colors character-counter ${
                    theme === "dark" 
                      ? "bg-gray-700 text-gray-300" 
                      : "bg-gray-100 text-gray-600"
                  }`}
                  style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                >
                  {inputMessage.length} حرف
                </span>
                <span 
                  className={`px-3 py-1 rounded-full text-xs instruction-text ${
                    theme === "dark" 
                      ? "bg-blue-900/30 text-blue-300" 
                      : "bg-blue-100 text-blue-600"
                  }`}
                  style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                >
                  اضغط Enter للإرسال، Shift+Enter لسطر جديد
                </span>
              </div>
            </div>

            <div className="flex flex-col space-y-4 pt-8 button-container">
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className={`p-5 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-110 active:scale-95 send-button ${
                  !inputMessage.trim() || isLoading
                    ? theme === "dark"
                      ? "bg-gray-700 text-gray-500 cursor-not-allowed shadow-none transform-none"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none transform-none"
                    : "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 shadow-blue-500/25 hover:shadow-blue-500/40"
                }`}
                title={isLoading ? "جاري الإرسال..." : "إرسال الرسالة"}
                style={{ 
                  fontFamily: "Cairo, Tajawal, sans-serif",
                  minWidth: "60px",
                  minHeight: "60px"
                }}
              >
                {isLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <Send className="w-6 h-6" />
                )}
              </button>

              {inputMessage.trim() && (
                <button
                  onClick={() => setInputMessage("")}
                  className={`p-3 rounded-xl transition-all duration-300 text-xs font-medium hover:scale-105 active:scale-95 clear-button ${
                    theme === "dark"
                      ? "bg-gray-700 text-gray-400 hover:bg-red-600 hover:text-white shadow-lg hover:shadow-red-500/25"
                      : "bg-gray-200 text-gray-600 hover:bg-red-500 hover:text-white shadow-lg hover:shadow-red-500/25"
                  }`}
                  title="مسح النص"
                  style={{ fontFamily: "Cairo, Tajawal, sans-serif" }}
                >
                  مسح
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
