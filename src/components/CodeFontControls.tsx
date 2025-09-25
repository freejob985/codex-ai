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
    <div className={`flex items-center space-x-1 rounded-lg p-1 ${
      theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
    } ${className}`}>
      <button
        onClick={() => {
          const newSize = Math.max(10, fontSize - 1);
          onFontSizeChange(newSize);
          console.log('Code font size decreased to:', newSize);
        }}
        className={`p-2 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="تصغير الخط"
      >
        <ZoomOut className="w-4 h-4" />
      </button>
      
      <span className={`px-2 text-sm font-medium min-w-[3rem] text-center ${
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
        className={`p-2 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="تكبير الخط"
      >
        <ZoomIn className="w-4 h-4" />
      </button>
      
      <button
        onClick={() => {
          onFontSizeChange(14);
          console.log('Code font size reset to:', 14);
        }}
        className={`p-2 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="إعادة تعيين"
      >
        <RotateCcw className="w-3 h-3" />
      </button>
    </div>
  );
};