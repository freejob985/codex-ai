import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Download, FileText, Maximize2, Settings, MessageSquare, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import Swal from 'sweetalert2';
import { TextControls } from './TextControls';
import { FullscreenModal } from './FullscreenModal';
import { useState } from 'react';
import { ANALYSIS_PROMPT, COMPARISON_PROMPT } from '../constants/prompts';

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
  const [showTextControls, setShowTextControls] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [headingSize, setHeadingSize] = useState(20);
  const [lineHeight, setLineHeight] = useState(1.6);
  const [codeFontSize, setCodeFontSize] = useState(14);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenContent, setFullscreenContent] = useState<{ type: 'result' | 'code', content: string } | null>(null);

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
      <div className="bg-white rounded-2xl p-6 shadow-lg border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {mode === 'analysis' ? 'نتيجة تحليل الكود' : 'نتيجة مقارنة الأكواد'}
            </h2>
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                provider === 'gemini' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {providerInfo[provider].name}
              </span>
              <span className="text-gray-500 text-sm">
                {new Date().toLocaleString('ar-EG')}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 bg-gray-200 rounded-lg p-1">
              <button
                onClick={() => setCodeFontSize(Math.max(10, codeFontSize - 1))}
                className="p-1 hover:bg-gray-300 rounded transition-colors"
                title="تصغير خط الكود"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 text-sm font-medium text-gray-700 min-w-[3rem] text-center">
                {codeFontSize}px
              </span>
              <button
                onClick={() => setCodeFontSize(Math.min(24, codeFontSize + 1))}
                className="p-1 hover:bg-gray-300 rounded transition-colors"
                title="تكبير خط الكود"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCodeFontSize(14)}
                className="p-1 hover:bg-gray-300 rounded transition-colors"
                title="إعادة تعيين خط الكود"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
            <button
              onClick={() => setShowTextControls(!showTextControls)}
              className={`p-2 rounded-lg transition-colors ${
                showTextControls 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
              title="إعدادات النص"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyForChatGPT}
              className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="نسخ للصق في ChatGPT"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
            <button
              onClick={handleFullscreenResult}
              className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              title="عرض بكامل الشاشة"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyResult}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="نسخ النتيجة"
            >
              <Copy className="w-5 h-5" />
            </button>
            <button
              onClick={handleDownloadResult}
              className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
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

      {/* Result Content */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <div className="border-b bg-gray-50 px-6 py-3 flex items-center space-x-2">
          <FileText className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700 font-medium">المحتوى</span>
        </div>
        
        <div className="p-6">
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
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  const codeContent = String(children).replace(/\n$/, '');
                  return !inline && match ? (
                    <div className="relative group">
                      <button
                        onClick={() => handleFullscreenCode(codeContent)}
                        className="absolute top-2 left-2 p-1 bg-gray-800 hover:bg-gray-700 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity z-10"
                        title="عرض بكامل الشاشة"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                      <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        className="rounded-lg"
                        customStyle={{ fontSize: `${codeFontSize}px` }}
                        {...props}
                      >
                        {codeContent}
                      </SyntaxHighlighter>
                    </div>
                  ) : (
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm" {...props}>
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
                    <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }: any) => (
                  <th 
                    className="px-6 py-3 bg-gray-50 text-right font-medium text-gray-500 uppercase tracking-wider border-b"
                    style={{ fontSize: `${fontSize - 2}px`, fontFamily: 'Cairo, Tajawal, sans-serif' }}
                  >
                    {children}
                  </th>
                ),
                td: ({ children }: any) => (
                  <td 
                    className="px-6 py-4 whitespace-nowrap text-gray-900 border-b"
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

      {/* Fullscreen Modal */}
      <FullscreenModal
        isOpen={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        title={fullscreenContent?.type === 'result' ? 'عرض النتيجة بكامل الشاشة' : 'عرض الكود بكامل الشاشة'}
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
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      className="rounded-lg"
                      customStyle={{ fontSize: `${codeFontSize + 2}px` }}
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm" {...props}>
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
          <SyntaxHighlighter
            style={vscDarkPlus}
            language="javascript"
            PreTag="div"
            className="rounded-lg h-full"
            customStyle={{ height: '100%', margin: 0, fontSize: `${codeFontSize + 4}px` }}
          >
            {fullscreenContent?.content || ''}
          </SyntaxHighlighter>
        )}
      </FullscreenModal>
    </div>
  );
};