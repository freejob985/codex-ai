import React from 'react';
import { Brain, Zap } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface LoadingSpinnerProps {
  provider: 'gemini' | 'openrouter';
  mode: 'analysis' | 'compare';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ provider, mode }) => {
  const { theme } = useTheme();
  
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
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="text-center max-w-md mx-auto p-8">
        {/* Animated Icon */}
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 transition-colors duration-300 ${
          info.color === 'purple' 
            ? theme === 'dark' ? 'bg-purple-900' : 'bg-purple-100'
            : theme === 'dark' ? 'bg-orange-900' : 'bg-orange-100'
        }`}>
          <Icon className={`w-10 h-10 animate-pulse transition-colors duration-300 ${
            info.color === 'purple' 
              ? theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
              : theme === 'dark' ? 'text-orange-400' : 'text-orange-600'
          }`} />
        </div>

        {/* Loading Text */}
        <h2 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        }`}>
          جاري {mode === 'analysis' ? 'التحليل' : 'المقارنة'}...
        </h2>
        
        <p className={`mb-6 transition-colors duration-300 ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {info.description}
        </p>

        {/* Progress Bar */}
        <div className={`w-full rounded-full h-2 mb-4 transition-colors duration-300 ${
          theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
        }`}>
          <div className={`h-2 rounded-full animate-pulse ${
            info.color === 'purple' 
              ? theme === 'dark' ? 'bg-purple-500' : 'bg-purple-600'
              : theme === 'dark' ? 'bg-orange-500' : 'bg-orange-600'
          }`} style={{ width: '70%' }}></div>
        </div>

        {/* Provider Info */}
        <div className="flex items-center justify-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-300 ${
            info.color === 'purple' 
              ? theme === 'dark' 
                ? 'bg-purple-900 text-purple-300' 
                : 'bg-purple-100 text-purple-700'
              : theme === 'dark'
                ? 'bg-orange-900 text-orange-300'
                : 'bg-orange-100 text-orange-700'
          }`}>
            {info.name}
          </span>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-1 mt-4">
          <div className={`w-2 h-2 rounded-full animate-bounce transition-colors duration-300 ${
            info.color === 'purple' 
              ? theme === 'dark' ? 'bg-purple-500' : 'bg-purple-600'
              : theme === 'dark' ? 'bg-orange-500' : 'bg-orange-600'
          }`} style={{ animationDelay: '0ms' }}></div>
          <div className={`w-2 h-2 rounded-full animate-bounce transition-colors duration-300 ${
            info.color === 'purple' 
              ? theme === 'dark' ? 'bg-purple-500' : 'bg-purple-600'
              : theme === 'dark' ? 'bg-orange-500' : 'bg-orange-600'
          }`} style={{ animationDelay: '150ms' }}></div>
          <div className={`w-2 h-2 rounded-full animate-bounce transition-colors duration-300 ${
            info.color === 'purple' 
              ? theme === 'dark' ? 'bg-purple-500' : 'bg-purple-600'
              : theme === 'dark' ? 'bg-orange-500' : 'bg-orange-600'
          }`} style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};