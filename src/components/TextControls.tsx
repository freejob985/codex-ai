import React from 'react';
import { Type, Minus, Plus, Save } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import Swal from 'sweetalert2';

interface TextControlsProps {
  fontSize: number;
  headingSize: number;
  lineHeight: number;
  onFontSizeChange: (size: number) => void;
  onHeadingSizeChange: (size: number) => void;
  onLineHeightChange: (height: number) => void;
}

export const TextControls: React.FC<TextControlsProps> = ({
  fontSize,
  headingSize,
  lineHeight,
  onFontSizeChange,
  onHeadingSizeChange,
  onLineHeightChange
}) => {
  const { theme } = useTheme();
  
  return (
    <div className={`rounded-lg border p-4 space-y-4 transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center space-x-2 mb-3">
        <Type className={`w-5 h-5 transition-colors duration-300 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`} />
        <h3 className={`font-semibold transition-colors duration-300 ${
          theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
        }`}>إعدادات النص</h3>
      </div>

      {/* Font Size Control */}
      <div className="space-y-2">
        <label className={`text-sm font-medium flex items-center justify-between transition-colors duration-300 ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          <span>حجم خط الفقرات</span>
          <span className={`transition-colors duration-300 ${
            theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
          }`}>{fontSize}px</span>
        </label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onFontSizeChange(Math.max(12, fontSize - 1))}
            className={`p-1 rounded transition-colors duration-300 ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="range"
            min="12"
            max="24"
            value={fontSize}
            onChange={(e) => onFontSizeChange(parseInt(e.target.value))}
            className="flex-1"
          />
          <button
            onClick={() => onFontSizeChange(Math.min(24, fontSize + 1))}
            className={`p-1 rounded transition-colors duration-300 ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Heading Size Control */}
      <div className="space-y-2">
        <label className={`text-sm font-medium flex items-center justify-between transition-colors duration-300 ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          <span>حجم خط العناوين</span>
          <span className={`transition-colors duration-300 ${
            theme === 'dark' ? 'text-green-400' : 'text-green-600'
          }`}>{headingSize}px</span>
        </label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onHeadingSizeChange(Math.max(16, headingSize - 1))}
            className={`p-1 rounded transition-colors duration-300 ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="range"
            min="16"
            max="32"
            value={headingSize}
            onChange={(e) => onHeadingSizeChange(parseInt(e.target.value))}
            className="flex-1"
          />
          <button
            onClick={() => onHeadingSizeChange(Math.min(32, headingSize + 1))}
            className={`p-1 rounded transition-colors duration-300 ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Line Height Control */}
      <div className="space-y-2">
        <label className={`text-sm font-medium flex items-center justify-between transition-colors duration-300 ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          <span>تباعد الأسطر</span>
          <span className={`transition-colors duration-300 ${
            theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
          }`}>{lineHeight}</span>
        </label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onLineHeightChange(Math.max(1.2, lineHeight - 0.1))}
            className={`p-1 rounded transition-colors duration-300 ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="range"
            min="1.2"
            max="2.5"
            step="0.1"
            value={lineHeight}
            onChange={(e) => onLineHeightChange(parseFloat(e.target.value))}
            className="flex-1"
          />
          <button
            onClick={() => onLineHeightChange(Math.min(2.5, lineHeight + 0.1))}
            className={`p-1 rounded transition-colors duration-300 ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={() => {
            onFontSizeChange(16);
            onHeadingSizeChange(20);
            onLineHeightChange(1.6);
          }}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          إعادة تعيين
        </button>
        <button
          onClick={() => {
            // Settings are automatically saved via useEffect in parent component
            Swal.fire({
              title: 'تم الحفظ!',
              text: 'تم حفظ إعدادات النص بنجاح في قاعدة البيانات المحلية',
              icon: 'success',
              timer: 2000,
              showConfirmButton: false,
              position: 'top-end',
              toast: true
            });
          }}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium flex items-center justify-center space-x-2 transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-blue-700 hover:bg-blue-600 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <Save className="w-4 h-4" />
          <span>حفظ الإعدادات</span>
        </button>
      </div>
    </div>
  );
};