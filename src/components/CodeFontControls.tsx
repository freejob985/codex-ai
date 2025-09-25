import React, { useEffect } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Save } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import Swal from 'sweetalert2';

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

  // Save to localStorage whenever fontSize changes
  useEffect(() => {
    localStorage.setItem('codeFontSize', fontSize.toString());
  }, [fontSize]);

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
      
      <span className={`px-3 py-1 text-sm font-bold min-w-[4rem] text-center ${
        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
      }`}>
        {fontSize}px
      </span>
      
      <button
        onClick={() => {
          const newSize = Math.min(24, fontSize + 1);
          onFontSizeChange(newSize);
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
        onClick={() => onFontSizeChange(14)}
        className={`p-2 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'hover:bg-gray-600 text-gray-300' 
            : 'hover:bg-gray-300 text-gray-700'
        }`}
        title="إعادة تعيين"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
      
      <button
        onClick={() => {
          Swal.fire({
            title: 'تم الحفظ!',
            text: 'تم حفظ حجم خط الكود بنجاح',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
          });
        }}
        className={`p-2 rounded-lg transition-colors ${
          theme === 'dark' 
            ? 'bg-blue-700 hover:bg-blue-600 text-white' 
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
        title="حفظ الإعدادات"
      >
        <Save className="w-4 h-4" />
      </button>
    </div>
  );
};