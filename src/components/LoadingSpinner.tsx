import React from 'react';
import { Brain, Zap } from 'lucide-react';

interface LoadingSpinnerProps {
  provider: 'gemini' | 'openrouter';
  mode: 'analysis' | 'compare';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ provider, mode }) => {
  const providerInfo = {
    gemini: { 
      name: 'Gemini 2.0', 
      icon: Brain, 
      color: 'purple',
      description: 'يقوم بتحليل الكود باستخدام الذكاء الاصطناعي المتقدم...' 
    },
    openrouter: { 
      name: 'OpenRouter', 
      icon: Zap, 
      color: 'orange',
      description: 'يعالج الكود عبر أقوى نماذج الذكاء الاصطناعي...' 
    }
  };

  const info = providerInfo[provider];
  const Icon = info.icon;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md mx-auto p-8">
        {/* Animated Icon */}
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
          info.color === 'purple' ? 'bg-purple-100' : 'bg-orange-100'
        }`}>
          <Icon className={`w-10 h-10 ${
            info.color === 'purple' ? 'text-purple-600' : 'text-orange-600'
          } animate-pulse`} />
        </div>

        {/* Loading Text */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          جاري {mode === 'analysis' ? 'التحليل' : 'المقارنة'}...
        </h2>
        
        <p className="text-gray-600 mb-6">
          {info.description}
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div className={`h-2 rounded-full animate-pulse ${
            info.color === 'purple' ? 'bg-purple-600' : 'bg-orange-600'
          }`} style={{ width: '70%' }}></div>
        </div>

        {/* Provider Info */}
        <div className="flex items-center justify-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            info.color === 'purple' 
              ? 'bg-purple-100 text-purple-700' 
              : 'bg-orange-100 text-orange-700'
          }`}>
            {info.name}
          </span>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-1 mt-4">
          <div className={`w-2 h-2 rounded-full animate-bounce ${
            info.color === 'purple' ? 'bg-purple-600' : 'bg-orange-600'
          }`} style={{ animationDelay: '0ms' }}></div>
          <div className={`w-2 h-2 rounded-full animate-bounce ${
            info.color === 'purple' ? 'bg-purple-600' : 'bg-orange-600'
          }`} style={{ animationDelay: '150ms' }}></div>
          <div className={`w-2 h-2 rounded-full animate-bounce ${
            info.color === 'purple' ? 'bg-purple-600' : 'bg-orange-600'
          }`} style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};