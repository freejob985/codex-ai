import React from 'react';
import { FileSearch, GitCompare } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface ModeSelectionProps {
  selectedMode: 'analysis' | 'compare' | null;
  onModeSelect: (mode: 'analysis' | 'compare') => void;
}

export const ModeSelection: React.FC<ModeSelectionProps> = ({ selectedMode, onModeSelect }) => {
  const { theme } = useTheme();
  
  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold text-center mb-8 transition-colors duration-300 ${
        theme === 'dark' ? 'text-white' : 'text-gray-800'
      }`}>
        اختر نوع الخدمة
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Code Analysis Option */}
        <div
          className={`p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-xl ${
            selectedMode === 'analysis'
              ? 'border-blue-500 bg-blue-50 shadow-lg'
              : theme === 'dark'
                ? 'border-gray-600 bg-gray-800 hover:border-blue-400'
                : 'border-gray-200 bg-white hover:border-blue-300'
          }`}
          onClick={() => onModeSelect('analysis')}
        >
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
              selectedMode === 'analysis' 
                ? 'bg-blue-600 text-white' 
                : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300'
                  : 'bg-gray-100 text-gray-600'
            }`}>
              <FileSearch className="w-8 h-8" />
            </div>
            
            <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>تحليل الكود</h3>
            <p className={`leading-relaxed transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              قم بتحليل كود واحد أو أكثر واحصل على تقرير شامل يتضمن نقاط القوة والضعف 
              واقتراحات للتحسين
            </p>
            
            <div className="mt-4 space-y-2">
              <div className={`flex items-center justify-center text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <div className="w-2 h-2 bg-green-400 rounded-full ml-2"></div>
                تحليل البنية العامة
              </div>
              <div className={`flex items-center justify-center text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <div className="w-2 h-2 bg-green-400 rounded-full ml-2"></div>
                اكتشاف الأخطاء والثغرات
              </div>
              <div className={`flex items-center justify-center text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <div className="w-2 h-2 bg-green-400 rounded-full ml-2"></div>
                اقتراحات التحسين
              </div>
            </div>
          </div>
        </div>

        {/* Code Comparison Option */}
        <div
          className={`p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-xl ${
            selectedMode === 'compare'
              ? 'border-green-500 bg-green-50 shadow-lg'
              : theme === 'dark'
                ? 'border-gray-600 bg-gray-800 hover:border-green-400'
                : 'border-gray-200 bg-white hover:border-green-300'
          }`}
          onClick={() => onModeSelect('compare')}
        >
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
              selectedMode === 'compare' 
                ? 'bg-green-600 text-white' 
                : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300'
                  : 'bg-gray-100 text-gray-600'
            }`}>
              <GitCompare className="w-8 h-8" />
            </div>
            
            <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>مقارنة الأكواد</h3>
            <p className={`leading-relaxed transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              قارن بين كودين واحصل على نسبة التشابه والاختلافات 
              مع تحديد أيهما أفضل ولماذا
            </p>
            
            <div className="mt-4 space-y-2">
              <div className={`flex items-center justify-center text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <div className="w-2 h-2 bg-blue-400 rounded-full ml-2"></div>
                نسبة التشابه الدقيقة
              </div>
              <div className={`flex items-center justify-center text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <div className="w-2 h-2 bg-blue-400 rounded-full ml-2"></div>
                تحديد الاختلافات
              </div>
              <div className={`flex items-center justify-center text-sm transition-colors duration-300 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <div className="w-2 h-2 bg-blue-400 rounded-full ml-2"></div>
                توصيات الجودة
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};