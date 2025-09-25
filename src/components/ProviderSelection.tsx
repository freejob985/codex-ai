import React from 'react';
import { Brain, Zap } from 'lucide-react';

interface ProviderSelectionProps {
  selectedProvider: 'gemini' | 'openrouter' | null;
  onProviderSelect: (provider: 'gemini' | 'openrouter') => void;
}

export const ProviderSelection: React.FC<ProviderSelectionProps> = ({ 
  selectedProvider, 
  onProviderSelect 
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
        اختر محرك الذكاء الاصطناعي
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Gemini Provider */}
        <div
          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
            selectedProvider === 'gemini'
              ? 'border-purple-500 bg-purple-50 shadow-lg'
              : 'border-gray-200 bg-white hover:border-purple-300'
          }`}
          onClick={() => onProviderSelect('gemini')}
        >
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
              selectedProvider === 'gemini' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}>
              <Brain className="w-7 h-7" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-2">Gemini 2.0</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              محرك Google AI المتطور مع قدرات فائقة في فهم وتحليل الأكواد البرمجية
            </p>
            
            <div className="mt-4 flex justify-center space-x-2">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">دقيق</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">سريع</span>
            </div>
          </div>
        </div>

        {/* OpenRouter Provider */}
        <div
          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
            selectedProvider === 'openrouter'
              ? 'border-orange-500 bg-orange-50 shadow-lg'
              : 'border-gray-200 bg-white hover:border-orange-300'
          }`}
          onClick={() => onProviderSelect('openrouter')}
        >
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
              selectedProvider === 'openrouter' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}>
              <Zap className="w-7 h-7" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-2">OpenRouter</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              منصة متقدمة تجمع أفضل نماذج الذكاء الاصطناعي مع Grok-4 Fast
            </p>
            
            <div className="mt-4 flex justify-center space-x-2">
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">متقدم</span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">شامل</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};