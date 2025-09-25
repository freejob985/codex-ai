import React, { useEffect } from 'react';
import { X, Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface FullscreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  showCodeFontControls?: boolean;
  codeFontSize?: number;
  onCodeFontSizeChange?: (size: number) => void;
}

export const FullscreenModal: React.FC<FullscreenModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  showCodeFontControls = false,
  codeFontSize = 14,
  onCodeFontSizeChange
}) => {
  const { theme } = useTheme();
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fullscreen-overlay animate-in">
      <div className={`fullscreen-content transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gray-900' 
          : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-4 border-b transition-colors duration-300 ${
          theme === 'dark' 
            ? 'border-gray-700 bg-gray-800' 
            : 'border-gray-200 bg-gray-50'
        }`}>
          <h2 className={`text-lg font-bold transition-colors duration-300 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>{title}</h2>
          <div className="flex items-center space-x-2">
            {/* Code Font Size Controls */}
            {showCodeFontControls && onCodeFontSizeChange && (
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
                    onCodeFontSizeChange(newSize);
                    console.log('Fullscreen code font size decreased to:', newSize);
                  }}
                  className={`p-3 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'hover:bg-gray-600 text-gray-300' 
                      : 'hover:bg-gray-300 text-gray-700'
                  }`}
                  title="تصغير خط الكود"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
                <span className={`px-4 py-2 text-lg font-bold min-w-[5rem] text-center transition-colors duration-300 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {codeFontSize}px
                </span>
                <button
                  onClick={() => {
                    const newSize = Math.min(24, codeFontSize + 1);
                    onCodeFontSizeChange(newSize);
                    console.log('Fullscreen code font size increased to:', newSize);
                  }}
                  className={`p-3 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'hover:bg-gray-600 text-gray-300' 
                      : 'hover:bg-gray-300 text-gray-700'
                  }`}
                  title="تكبير خط الكود"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    onCodeFontSizeChange(14);
                    console.log('Fullscreen code font size reset to:', 14);
                  }}
                  className={`p-3 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'hover:bg-gray-600 text-gray-300' 
                      : 'hover:bg-gray-300 text-gray-700'
                  }`}
                  title="إعادة تعيين خط الكود"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            )}
            
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                theme === 'dark' 
                  ? 'hover:bg-gray-700 text-gray-300' 
                  : 'hover:bg-gray-200 text-gray-700'
              }`}
              title="إغلاق"
            >
              <Minimize2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                theme === 'dark' 
                  ? 'hover:bg-red-900 text-red-400' 
                  : 'hover:bg-red-100 text-red-600'
              }`}
              title="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
};