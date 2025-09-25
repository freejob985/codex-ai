import React from 'react';
import { Type, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface CodeFontControlsProps {
  fontSize: number;
  onFontSizeChange: (size: number) => void;
  className?: string;
}

export const CodeFontControls: React.FC<CodeFontControlsProps> = ({
  fontSize,
  onFontSizeChange,
  className = ''
}) => {
  const { theme } = useTheme();

  return (
    <div className={`flex items-center space-x-2 rounded-lg p-3 border-2 ${
      theme === 'dark' 
        ? 'bg-gray-700 border-gray-600' 
        : 'bg-gray-200 border-gray-300'
    } ${className}`}>
      <span className={`text-sm font-medium ${
        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
      }`}>
        خط الكود:
      </span>
      <button
        onClick={() => {
          const newSize = Math.max(10, fontSize - 1);
          onFontSizeChange(newSize);
          console.log('Code font size decreased to:', newSize);
        }}
        className={`p-3 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="تصغير الخط"
      >
        <ZoomOut className="w-5 h-5" />
      </button>
      
      <span className={`px-4 py-2 text-lg font-bold min-w-[5rem] text-center ${
        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
      }`}>
        {fontSize}px
      </span>
      
      <button
        onClick={() => {
          const newSize = Math.min(24, fontSize + 1);
          onFontSizeChange(newSize);
          console.log('Code font size increased to:', newSize);
        }}
        className={`p-3 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="تكبير الخط"
      >
        <ZoomIn className="w-5 h-5" />
      </button>
      
      <button
        onClick={() => {
          onFontSizeChange(14);
          console.log('Code font size reset to:', 14);
        }}
        className={`p-3 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="إعادة تعيين"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
};