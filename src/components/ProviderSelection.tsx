import React from 'react';
import { Brain, Zap } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface ProviderSelectionProps {
  selectedProvider: 'gemini' | 'openrouter' | null;
  onProviderSelect: (provider: 'gemini' | 'openrouter') => void;
}

export const ProviderSelection: React.FC<ProviderSelectionProps> = ({ 
  selectedProvider, 
  onProviderSelect 
}) => {
  const { theme } = useTheme();
  
  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold text-center mb-8 transition-colors duration-300 ${
        theme === 'dark' ? 'text-white' : 'text-gray-800'
      }`}>
        اختر محرك الذكاء الاصطناعي
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Gemini Provider */}
        <div
          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
            selectedProvider === 'gemini'
              ? 'border-purple-500 bg-purple-50 shadow-lg'
              : theme === 'dark'
                ? 'border-gray-600 bg-gray-800 hover:border-purple-400'
                : 'border-gray-200 bg-white hover:border-purple-300'
          }`}
          onClick={() => onProviderSelect('gemini')}
        >
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
              selectedProvider === 'gemini' 
                ? 'bg-purple-600 text-white' 
                : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300'
                  : 'bg-gray-100 text-gray-600'
            }`}>
              <Brain className="w-7 h-7" />
            </div>
            
            <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>Gemini 2.0</h3>
            <p className={`text-sm leading-relaxed transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              محرك Google AI المتطور مع قدرات فائقة في فهم وتحليل الأكواد البرمجية
            </p>
            
            <div className="mt-4 flex justify-center space-x-2">
              <span className={`px-3 py-1 text-xs rounded-full transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-purple-900 text-purple-300'
                  : 'bg-purple-100 text-purple-700'
              }`}>دقيق</span>
              <span className={`px-3 py-1 text-xs rounded-full transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-purple-900 text-purple-300'
                  : 'bg-purple-100 text-purple-700'
              }`}>سريع</span>
            </div>
          </div>
        </div>

        {/* OpenRouter Provider */}
        <div
          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
            selectedProvider === 'openrouter'
              ? 'border-orange-500 bg-orange-50 shadow-lg'
              : theme === 'dark'
                ? 'border-gray-600 bg-gray-800 hover:border-orange-400'
                : 'border-gray-200 bg-white hover:border-orange-300'
          }`}
          onClick={() => onProviderSelect('openrouter')}
        >
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
              selectedProvider === 'openrouter' 
                ? 'bg-orange-600 text-white' 
                : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300'
                  : 'bg-gray-100 text-gray-600'
            }`}>
              <Zap className="w-7 h-7" />
            </div>
            
            <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>OpenRouter</h3>
            <p className={`text-sm leading-relaxed transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              منصة متقدمة تجمع أفضل نماذج الذكاء الاصطناعي مع Grok-4 Fast
            </p>
            
            <div className="mt-4 flex justify-center space-x-2">
              <span className={`px-3 py-1 text-xs rounded-full transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-orange-900 text-orange-300'
                  : 'bg-orange-100 text-orange-700'
              }`}>متقدم</span>
              <span className={`px-3 py-1 text-xs rounded-full transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-orange-900 text-orange-300'
                  : 'bg-orange-100 text-orange-700'
              }`}>شامل</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};