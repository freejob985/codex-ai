import React from 'react';
import { Type, Minus, Plus, AlignLeft } from 'lucide-react';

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
  return (
    <div className="bg-white rounded-lg border p-4 space-y-4">
      <div className="flex items-center space-x-2 mb-3">
        <Type className="w-5 h-5 text-gray-600" />
        <h3 className="font-semibold text-gray-800">إعدادات النص</h3>
      </div>

      {/* Font Size Control */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 flex items-center justify-between">
          <span>حجم خط الفقرات</span>
          <span className="text-blue-600">{fontSize}px</span>
        </label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onFontSizeChange(Math.max(12, fontSize - 1))}
            className="p-1 hover:bg-gray-100 rounded"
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
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Heading Size Control */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 flex items-center justify-between">
          <span>حجم خط العناوين</span>
          <span className="text-green-600">{headingSize}px</span>
        </label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onHeadingSizeChange(Math.max(16, headingSize - 1))}
            className="p-1 hover:bg-gray-100 rounded"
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
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Line Height Control */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 flex items-center justify-between">
          <span>تباعد الأسطر</span>
          <span className="text-purple-600">{lineHeight}</span>
        </label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onLineHeightChange(Math.max(1.2, lineHeight - 0.1))}
            className="p-1 hover:bg-gray-100 rounded"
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
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          onFontSizeChange(16);
          onHeadingSizeChange(20);
          onLineHeightChange(1.6);
        }}
        className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
      >
        إعادة تعيين
      </button>
    </div>
  );
};