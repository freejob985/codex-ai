/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Download, FileText, Maximize2, Settings, MessageSquare, ZoomIn, ZoomOut, RotateCcw, Bot } from 'lucide-react';
import Swal from 'sweetalert2';
import { TextControls } from './TextControls';
import { FullscreenModal } from './FullscreenModal';
import { CodeChat } from './CodeChat';
import { CodeComparison } from './CodeComparison';
import { ANALYSIS_PROMPT, COMPARISON_PROMPT } from '../constants/prompts';
import { useTheme } from './ThemeProvider';

interface ResultDisplayProps {
  result: string;
  provider: 'gemini' | 'openrouter';
  mode: 'analysis' | 'compare';
  codes?: string[];
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ 
  result, 
  provider, 
  mode, 
  codes = [],
  onReset 
}) => {
  const { theme } = useTheme();
  const [showTextControls, setShowTextControls] = useState(false);
  
  // Load settings from localStorage with defaults
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('textSettings_fontSize');
    return saved ? parseInt(saved) : 16;
  });
  
  const [headingSize, setHeadingSize] = useState(() => {
    const saved = localStorage.getItem('textSettings_headingSize');
    return saved ? parseInt(saved) : 20;
  });
  
  const [lineHeight, setLineHeight] = useState(() => {
    const saved = localStorage.getItem('textSettings_lineHeight');
    return saved ? parseFloat(saved) : 1.6;
  });
  
  const [codeFontSize, setCodeFontSize] = useState(() => {
    const saved = localStorage.getItem('textSettings_codeFontSize');
    return saved ? parseInt(saved) : 14;
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('textSettings_fontSize', fontSize.toString());
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('textSettings_headingSize', headingSize.toString());
  }, [headingSize]);

  useEffect(() => {
    localStorage.setItem('textSettings_lineHeight', lineHeight.toString());
  }, [lineHeight]);

  useEffect(() => {
    localStorage.setItem('textSettings_codeFontSize', codeFontSize.toString());
  }, [codeFontSize]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenContent, setFullscreenContent] = useState<{ type: 'result' | 'code', content: string } | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [chatCode, setChatCode] = useState('');

  const handleCopyResult = () => {
    navigator.clipboard.writeText(result).then(() => {
      Swal.fire({
        title: 'تم النسخ!',
        text: 'تم نسخ النتيجة إلى الحافظة',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        position: 'top-end',
        toast: true
      });
    });
  };

  const handleDownloadResult = () => {
    const blob = new Blob([result], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${mode === 'analysis' ? 'code-analysis' : 'code-comparison'}-${Date.now()}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    Swal.fire({
      title: 'تم التحميل!',
      text: 'تم تحميل النتيجة كملف Markdown',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false,
      position: 'top-end',
      toast: true
    });
  };

  const handleFullscreenResult = () => {
    setFullscreenContent({ type: 'result', content: result });
    setIsFullscreen(true);
  };

  const handleFullscreenCode = (code: string) => {
    setFullscreenContent({ type: 'code', content: code });
    setIsFullscreen(true);
  };

  const handleChatWithCode = (code: string) => {
    setChatCode(code);
    setShowChat(true);
  };

  const handleCopyForChatGPT = () => {
    let prompt = '';
    let codeContent = '';

    if (mode === 'analysis') {
      prompt = ANALYSIS_PROMPT;
      codeContent = codes.map((code, index) => `\n### الكود ${index + 1}:\n\`\`\`\n${code}\n\`\`\``).join('\n');
    } else {
      prompt = COMPARISON_PROMPT.replace('{code1}', codes[0] || '').replace('{code2}', codes[1] || '');
      codeContent = '';
    }

    const fullPrompt = `${prompt}${codeContent}`;

    navigator.clipboard.writeText(fullPrompt).then(() => {
      Swal.fire({
        title: 'تم النسخ!',
        html: `
          <div class="text-right space-y-3">
            <p>تم نسخ الكود والبرومبت إلى الحافظة</p>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="font-bold text-blue-800 mb-2">كيفية الاستخدام:</h4>
              <ol class="text-blue-700 text-sm space-y-1">
                <li>1. افتح ChatGPT في نافذة جديدة</li>
                <li>2. الصق المحتوى المنسوخ (Ctrl+V)</li>
                <li>3. اضغط Enter للحصول على التحليل</li>
              </ol>
            </div>
            <a href="https://chat.openai.com" target="_blank" class="inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              فتح ChatGPT
            </a>
          </div>
        `,
        icon: 'success',
        confirmButtonText: 'فهمت',
        confirmButtonColor: '#10B981'
      });
    });
  };

  const providerInfo = {
    gemini: { name: 'Gemini 2.0', color: 'purple' },
    openrouter: { name: 'OpenRouter', color: 'orange' }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`rounded-2xl p-6 shadow-lg border transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gray-800 border-gray-700' 
          : 'bg-white border-gray-200'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              {mode === 'analysis' ? 'نتيجة تحليل الكود' : 'نتيجة مقارنة الأكواد'}
            </h2>
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                provider === 'gemini' 
                  ? theme === 'dark'
                    ? 'bg-purple-900 text-purple-300'
                    : 'bg-purple-100 text-purple-700'
                  : theme === 'dark'
                    ? 'bg-orange-900 text-orange-300'
                    : 'bg-orange-100 text-orange-700'
              }`}>
                {providerInfo[provider].name}
              </span>
              <span className={`text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {new Date().toLocaleString('ar-EG')}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Code Font Size Controls */}
            <div className={`flex items-center space-x-2 rounded-lg p-3 transition-colors duration-300 border-2 ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gray-200 border-gray-300'
            }`}>
              <span className={`text-sm font-medium ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                خط الكود:
              </span>
              <button
                onClick={() => {
                  const newSize = Math.max(10, codeFontSize - 1);
                  setCodeFontSize(newSize);
                }}
                className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark' 
                    ? 'hover:bg-gray-600 text-gray-300' 
                    : 'hover:bg-gray-300 text-gray-700'
                }`}
                title="تصغير خط الكود"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className={`px-3 py-1 text-sm font-bold min-w-[4rem] text-center transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {codeFontSize}px
              </span>
              <button
                onClick={() => {
                  const newSize = Math.min(24, codeFontSize + 1);
                  setCodeFontSize(newSize);
                }}
                className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark' 
                    ? 'hover:bg-gray-600 text-gray-300' 
                    : 'hover:bg-gray-300 text-gray-700'
                }`}
                title="تكبير خط الكود"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCodeFontSize(14)}
                className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark' 
                    ? 'hover:bg-gray-600 text-gray-300' 
                    : 'hover:bg-gray-300 text-gray-700'
                }`}
                title="إعادة تعيين خط الكود"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => setShowTextControls(!showTextControls)}
              className={`p-2 rounded-lg transition-colors ${
                showTextControls 
                  ? theme === 'dark'
                    ? 'text-blue-400 bg-blue-900'
                    : 'text-blue-600 bg-blue-50'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-blue-400 hover:bg-blue-900'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
              title="إعدادات النص"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleChatWithCode(codes.join('\n\n--- الكود التالي ---\n\n'))}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-blue-400 hover:bg-blue-900'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
              title="شات مع الكود"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyForChatGPT}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-green-400 hover:bg-green-900'
                  : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
              }`}
              title="نسخ للصق في ChatGPT"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
            <button
              onClick={handleFullscreenResult}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-purple-400 hover:bg-purple-900'
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
              title="عرض بكامل الشاشة"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyResult}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-blue-400 hover:bg-blue-900'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
              title="نسخ النتيجة"
            >
              <Copy className="w-5 h-5" />
            </button>
            <button
              onClick={handleDownloadResult}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-green-400 hover:bg-green-900'
                  : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
              }`}
              title="تحميل كملف"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Text Controls */}
        {showTextControls && (
          <div className="mt-4 border-t pt-4">
            <TextControls
              fontSize={fontSize}
              headingSize={headingSize}
              lineHeight={lineHeight}
              onFontSizeChange={setFontSize}
              onHeadingSizeChange={setHeadingSize}
              onLineHeightChange={setLineHeight}
            />
          </div>
        )}
      </div>

      {/* Code Comparison for Compare Mode */}
      {mode === 'compare' && codes.length >= 2 && (
        <CodeComparison 
          code1={codes[0]} 
          code2={codes[1]} 
          codeFontSize={codeFontSize}
        />
      )}

      {/* Result Content */}
      <div className={`rounded-2xl shadow-lg border overflow-hidden transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gray-800 border-gray-700' 
          : 'bg-white border-gray-200'
      }`}>
        <div className={`border-b px-6 py-3 flex items-center space-x-2 transition-colors duration-300 ${
          theme === 'dark' 
            ? 'border-gray-700 bg-gray-700' 
            : 'border-gray-200 bg-gray-50'
        }`}>
          <FileText className={`w-5 h-5 transition-colors duration-300 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`} />
          <span className={`font-medium transition-colors duration-300 ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>المحتوى</span>
        </div>
        
        <div className="p-6">
          <style>
            {`
              .syntax-highlighter pre,
              .syntax-highlighter code,
              .syntax-highlighter pre[class*="language-"],
              .syntax-highlighter code[class*="language-"] {
                font-size: ${codeFontSize}px !important;
                line-height: 1.5 !important;
              }
              .syntax-highlighter .token {
                font-size: ${codeFontSize}px !important;
              }
            `}
          </style>
          <div 
            className="prose prose-lg max-w-none"
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: lineHeight,
              fontFamily: 'Cairo, Tajawal, sans-serif'
            }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  const codeContent = String(children).replace(/\n$/, '');
                  return !inline && match ? (
                    <div className="relative group">
                      <div className="absolute top-2 left-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <button
                          onClick={() => handleFullscreenCode(codeContent)}
                          className="p-1 bg-gray-800 hover:bg-gray-700 text-white rounded"
                          title="عرض بكامل الشاشة"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleChatWithCode(codeContent)}
                          className="p-1 bg-blue-600 hover:bg-blue-700 text-white rounded"
                          title="شات مع الكود"
                        >
                          <Bot className="w-4 h-4" />
                        </button>
                      </div>
                      <div style={{ fontSize: `${codeFontSize}px` }}>
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          className="rounded-lg syntax-highlighter"
                          customStyle={{ 
                            fontSize: `${codeFontSize}px`,
                            lineHeight: '1.5',
                            fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                            minHeight: '100px',
                            padding: '1rem'
                          }}
                          {...props}
                        >
                          {codeContent}
                        </SyntaxHighlighter>
                      </div>
                    </div>
                  ) : (
                    <code 
                      className={`px-2 py-1 rounded transition-colors duration-300 ${
                        theme === 'dark' 
                          ? 'bg-gray-700 text-gray-300' 
                          : 'bg-gray-100 text-gray-800'
                      }`} 
                      style={{ 
                        fontSize: `${codeFontSize}px`,
                        fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace'
                      }}
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                h1: ({ children }: any) => (
                  <h1 style={{ fontSize: `${headingSize + 8}px`, fontFamily: 'Cairo, Tajawal, sans-serif', fontWeight: 'bold' }}>
                    {children}
                  </h1>
                ),
                h2: ({ children }: any) => (
                  <h2 style={{ fontSize: `${headingSize + 4}px`, fontFamily: 'Cairo, Tajawal, sans-serif', fontWeight: 'bold' }}>
                    {children}
                  </h2>
                ),
                h3: ({ children }: any) => (
                  <h3 style={{ fontSize: `${headingSize}px`, fontFamily: 'Cairo, Tajawal, sans-serif', fontWeight: 'bold' }}>
                    {children}
                  </h3>
                ),
                p: ({ children }: any) => (
                  <p style={{ fontSize: `${fontSize}px`, lineHeight: lineHeight, fontFamily: 'Cairo, Tajawal, sans-serif' }}>
                    {children}
                  </p>
                ),
                table: ({ children }: any) => (
                  <div className="overflow-x-auto">
                    <table className={`min-w-full divide-y border rounded-lg transition-colors duration-300 ${
                      theme === 'dark' 
                        ? 'divide-gray-700 border-gray-700' 
                        : 'divide-gray-200 border-gray-200'
                    }`}>
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }: any) => (
                  <th 
                    className={`px-6 py-3 text-right font-medium uppercase tracking-wider border-b transition-colors duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gray-700 text-gray-300 border-gray-600' 
                        : 'bg-gray-50 text-gray-500 border-gray-200'
                    }`}
                    style={{ fontSize: `${fontSize - 2}px`, fontFamily: 'Cairo, Tajawal, sans-serif' }}
                  >
                    {children}
                  </th>
                ),
                td: ({ children }: any) => (
                  <td 
                    className={`px-6 py-4 whitespace-nowrap border-b transition-colors duration-300 ${
                      theme === 'dark' 
                        ? 'text-gray-300 border-gray-600' 
                        : 'text-gray-900 border-gray-200'
                    }`}
                    style={{ fontSize: `${fontSize}px`, fontFamily: 'Cairo, Tajawal, sans-serif' }}
                  >
                    {children}
                  </td>
                )
              }}
            >
              {result}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold shadow-lg hover:shadow-xl"
          style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
        >
          تحليل جديد
        </button>
      </div>

      {/* Code Chat */}
      <CodeChat
        isOpen={showChat}
        onClose={() => setShowChat(false)}
        code={chatCode}
        provider={provider}
      />

      {/* Fullscreen Modal */}
      <FullscreenModal
        isOpen={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        title={fullscreenContent?.type === 'result' ? 'عرض النتيجة بكامل الشاشة' : 'عرض الكود بكامل الشاشة'}
        showCodeFontControls={true}
        codeFontSize={codeFontSize}
        onCodeFontSizeChange={setCodeFontSize}
      >
        {fullscreenContent?.type === 'result' ? (
          <div 
            className="prose prose-lg max-w-none"
            style={{
              fontSize: `${fontSize + 2}px`,
              lineHeight: lineHeight,
              fontFamily: 'Cairo, Tajawal, sans-serif'
            }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <div style={{ fontSize: `${codeFontSize + 2}px` }}>
                      <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        className="rounded-lg syntax-highlighter"
                        customStyle={{ 
                          fontSize: `${codeFontSize + 2}px`,
                          lineHeight: '1.5',
                          fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                          minHeight: '100px',
                          padding: '1rem'
                        }}
                        {...props}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    </div>
                  ) : (
                    <code 
                      className={`px-2 py-1 rounded transition-colors duration-300 ${
                        theme === 'dark' 
                          ? 'bg-gray-700 text-gray-300' 
                          : 'bg-gray-100 text-gray-800'
                      }`} 
                      style={{ 
                        fontSize: `${codeFontSize + 2}px`,
                        fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace'
                      }}
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                h1: ({ children }: any) => (
                  <h1 style={{ fontSize: `${headingSize + 12}px`, fontFamily: 'Cairo, Tajawal, sans-serif', fontWeight: 'bold' }}>
                    {children}
                  </h1>
                ),
                h2: ({ children }: any) => (
                  <h2 style={{ fontSize: `${headingSize + 8}px`, fontFamily: 'Cairo, Tajawal, sans-serif', fontWeight: 'bold' }}>
                    {children}
                  </h2>
                ),
                h3: ({ children }: any) => (
                  <h3 style={{ fontSize: `${headingSize + 4}px`, fontFamily: 'Cairo, Tajawal, sans-serif', fontWeight: 'bold' }}>
                    {children}
                  </h3>
                ),
                p: ({ children }: any) => (
                  <p style={{ fontSize: `${fontSize + 2}px`, lineHeight: lineHeight, fontFamily: 'Cairo, Tajawal, sans-serif' }}>
                    {children}
                  </p>
                )
              }}
            >
              {fullscreenContent.content}
            </ReactMarkdown>
          </div>
        ) : (
          <div style={{ fontSize: `${codeFontSize + 4}px`, height: '100%' }}>
            <SyntaxHighlighter
              style={vscDarkPlus}
              language="javascript"
              PreTag="div"
              className="rounded-lg h-full syntax-highlighter"
              customStyle={{ 
                height: '100%', 
                margin: 0, 
                fontSize: `${codeFontSize + 4}px`,
                lineHeight: '1.5',
                fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                padding: '1rem'
              }}
            >
              {fullscreenContent?.content || ''}
            </SyntaxHighlighter>
          </div>
        )}
      </FullscreenModal>
    </div>
  );
};