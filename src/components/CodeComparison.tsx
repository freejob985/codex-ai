import React, { useMemo } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from './ThemeProvider';
import { GitCompare, ArrowRight } from 'lucide-react';

interface CodeComparisonProps {
  code1: string;
  code2: string;
  codeFontSize: number;
}

interface DiffLine {
  line: string;
  type: 'same' | 'different' | 'added' | 'removed';
  lineNumber1?: number;
  lineNumber2?: number;
}

export const CodeComparison: React.FC<CodeComparisonProps> = ({ 
  code1, 
  code2, 
  codeFontSize 
}) => {
  const { theme } = useTheme();

  const diffResult = useMemo(() => {
    const lines1 = code1.split('\n');
    const lines2 = code2.split('\n');
    const maxLines = Math.max(lines1.length, lines2.length);
    const diffs: DiffLine[] = [];

    for (let i = 0; i < maxLines; i++) {
      const line1 = lines1[i] !== undefined ? lines1[i] : '';
      const line2 = lines2[i] !== undefined ? lines2[i] : '';

      if (line1.trim() === line2.trim() && line1 !== '' && line2 !== '') {
        diffs.push({
          line: line1,
          type: 'same',
          lineNumber1: i + 1,
          lineNumber2: i + 1
        });
      } else if (line1 !== '' && line2 !== '' && line1.trim() !== line2.trim()) {
        // Different lines - show both
        diffs.push({
          line: `- ${line1}`,
          type: 'removed',
          lineNumber1: i + 1,
          lineNumber2: undefined
        });
        diffs.push({
          line: `+ ${line2}`,
          type: 'added',
          lineNumber1: undefined,
          lineNumber2: i + 1
        });
      } else if (line1 !== '' && line2 === '') {
        diffs.push({
          line: `- ${line1}`,
          type: 'removed',
          lineNumber1: i + 1,
          lineNumber2: undefined
        });
      } else if (line1 === '' && line2 !== '') {
        diffs.push({
          line: `+ ${line2}`,
          type: 'added',
          lineNumber1: undefined,
          lineNumber2: i + 1
        });
      }
    }

    return diffs;
  }, [code1, code2]);

  const getLineStyle = (type: string) => {
    switch (type) {
      case 'different':
        return theme === 'dark' 
          ? 'bg-yellow-900/30 border-r-4 border-yellow-500' 
          : 'bg-yellow-100 border-r-4 border-yellow-500';
      case 'added':
        return theme === 'dark' 
          ? 'bg-green-900/30 border-r-4 border-green-500' 
          : 'bg-green-100 border-r-4 border-green-500';
      case 'removed':
        return theme === 'dark' 
          ? 'bg-red-900/30 border-r-4 border-red-500' 
          : 'bg-red-100 border-r-4 border-red-500';
      default:
        return '';
    }
  };

  return (
    <div className={`rounded-2xl shadow-lg border overflow-hidden transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      {/* Header */}
      <div className={`border-b px-6 py-4 flex items-center space-x-3 transition-colors duration-300 ${
        theme === 'dark' 
          ? 'border-gray-700 bg-gray-700' 
          : 'border-gray-200 bg-gray-50'
      }`}>
        <GitCompare className={`w-6 h-6 transition-colors duration-300 ${
          theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
        }`} />
        <h3 className={`text-lg font-bold transition-colors duration-300 ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        }`}>
          مقارنة الأكواد مع تمييز الاختلافات
        </h3>
      </div>

      {/* Legend */}
      <div className={`px-6 py-3 border-b transition-colors duration-300 ${
        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
              مختلف
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
              مضاف في الكود الثاني
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
              محذوف من الكود الأول
            </span>
          </div>
        </div>
      </div>

      {/* Side by Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Code 1 */}
        <div className={`border-r-0 lg:border-r transition-colors duration-300 ${
          theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className={`px-4 py-2 text-sm font-medium border-b transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-red-900/20 text-red-300 border-gray-600' 
              : 'bg-red-50 text-red-700 border-gray-200'
          }`}>
            الكود الأول (الأصلي)
          </div>
          <div className="relative">
            <style>
              {`
                .code1-highlighter pre,
                .code1-highlighter code,
                .code1-highlighter .token {
                  font-size: ${codeFontSize}px !important;
                }
              `}
            </style>
            <div style={{ fontSize: `${codeFontSize}px` }}>
              <SyntaxHighlighter
                style={vscDarkPlus}
                language="javascript"
                PreTag="div"
                className="code1-highlighter"
                customStyle={{ 
                  fontSize: `${codeFontSize}px`,
                  lineHeight: '1.5',
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  margin: 0,
                  padding: '1rem'
                }}
                showLineNumbers={true}
                lineNumberStyle={{
                  minWidth: '3em',
                  paddingRight: '1em',
                  color: theme === 'dark' ? '#6B7280' : '#9CA3AF'
                }}
              >
                {code1}
              </SyntaxHighlighter>
            </div>
          </div>
        </div>

        {/* Code 2 */}
        <div>
          <div className={`px-4 py-2 text-sm font-medium border-b transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-green-900/20 text-green-300 border-gray-600' 
              : 'bg-green-50 text-green-700 border-gray-200'
          }`}>
            الكود الثاني (المقارن)
          </div>
          <div className="relative">
            <style>
              {`
                .code2-highlighter pre,
                .code2-highlighter code,
                .code2-highlighter .token {
                  font-size: ${codeFontSize}px !important;
                }
              `}
            </style>
            <div style={{ fontSize: `${codeFontSize}px` }}>
              <SyntaxHighlighter
                style={vscDarkPlus}
                language="javascript"
                PreTag="div"
                className="code2-highlighter"
                customStyle={{ 
                  fontSize: `${codeFontSize}px`,
                  lineHeight: '1.5',
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  margin: 0,
                  padding: '1rem'
                }}
                showLineNumbers={true}
                lineNumberStyle={{
                  minWidth: '3em',
                  paddingRight: '1em',
                  color: theme === 'dark' ? '#6B7280' : '#9CA3AF'
                }}
              >
                {code2}
              </SyntaxHighlighter>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Diff View */}
      <div className={`border-t transition-colors duration-300 ${
        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className={`px-4 py-2 text-sm font-medium border-b transition-colors duration-300 ${
          theme === 'dark' 
            ? 'bg-gray-700 text-gray-300 border-gray-600' 
            : 'bg-gray-100 text-gray-700 border-gray-200'
        }`}>
          عرض الاختلافات المدمج
        </div>
        <div className="max-h-96 overflow-y-auto">
          {diffResult.map((diff, index) => (
            <div
              key={index}
              className={`px-4 py-1 text-sm font-mono border-b last:border-b-0 transition-colors duration-300 ${
                getLineStyle(diff.type)
              } ${
                theme === 'dark' 
                  ? 'border-gray-700 text-gray-300' 
                  : 'border-gray-200 text-gray-800'
              }`}
              style={{ fontSize: `${codeFontSize}px` }}
            >
              <div className="flex items-center space-x-3">
                <span className={`w-12 text-xs ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {diff.lineNumber1 || '-'}
                </span>
                <span className={`w-12 text-xs ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {diff.lineNumber2 || '-'}
                </span>
                <span className="flex-1 whitespace-pre-wrap">
                  {diff.line || ' '}
                </span>
                {diff.type !== 'same' && (
                  <span className={`text-xs px-2 py-1 rounded ${
                    diff.type === 'different' 
                      ? 'bg-yellow-500 text-white'
                      : diff.type === 'added'
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                  }`}>
                    {diff.type === 'different' ? 'مختلف' : 
                     diff.type === 'added' ? 'مضاف' : 'محذوف'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};