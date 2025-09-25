import React, { useState, useEffect } from 'react';
import { Code, Brain, Zap, FileSearch, GitCompare, Sparkles, ChevronRight } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showFeatures, setShowFeatures] = useState(false);

  const steps = [
    { text: 'تحميل محركات الذكاء الاصطناعي...', duration: 1000 },
    { text: 'إعداد واجهة التحليل...', duration: 800 },
    { text: 'تجهيز أدوات المقارنة...', duration: 700 },
    { text: 'تحسين الأداء...', duration: 600 },
    { text: 'جاهز للاستخدام!', duration: 500 }
  ];

  const features = [
    { icon: FileSearch, title: 'تحليل الكود', desc: 'تحليل شامل وذكي' },
    { icon: GitCompare, title: 'مقارنة الأكواد', desc: 'مقارنة دقيقة ومفصلة' },
    { icon: Brain, title: 'Gemini 2.0', desc: 'ذكاء اصطناعي متقدم' },
    { icon: Zap, title: 'OpenRouter', desc: 'أقوى النماذج المتاحة' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFeatures(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setProgress(prev => prev + 20);
      }, steps[currentStep]?.duration || 1000);

      return () => clearTimeout(timer);
    } else {
      const finalTimer = setTimeout(() => {
        onComplete();
      }, 1000);

      return () => clearTimeout(finalTimer);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center z-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-8">
        {/* Main Logo */}
        <div className="mb-12 relative">
          <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl shadow-2xl mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse opacity-50"></div>
            <Code className="w-14 h-14 text-white relative z-10 animate-bounce" />
            <div className="absolute -top-1 -right-1 w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center animate-spin">
              <Sparkles className="w-4 h-4 text-yellow-800" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in" style={{ fontFamily: 'Cairo, sans-serif' }}>
            محلل الأكواد الذكي
          </h1>
          <p className="text-lg md:text-xl text-blue-200 animate-fade-in px-4" style={{ animationDelay: '0.5s', fontFamily: 'Tajawal, sans-serif' }}>
            تحليل ومقارنة الأكواد بالذكاء الاصطناعي المتقدم
          </p>
        </div>

        {/* Features Grid */}
        {showFeatures && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 animate-slide-up px-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-3 md:mb-4 mx-auto">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-xs md:text-sm mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-blue-200 text-xs leading-relaxed" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Loading Section */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20 animate-fade-in mx-4" style={{ animationDelay: '1s' }}>
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium" style={{ fontFamily: 'Cairo, sans-serif' }}>
                جاري التحميل...
              </span>
              <span className="text-blue-200 font-bold text-lg">
                {progress}%
              </span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-700 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              </div>
            </div>
          </div>

          {/* Current Step */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-7 h-7 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-blue-200 animate-pulse text-lg" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {steps[currentStep]?.text || 'جاهز للاستخدام!'}
            </span>
          </div>

          {/* Steps Indicator */}
          <div className="flex justify-center space-x-3">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  index <= currentStep ? 'bg-blue-400' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Skip Button */}
        <button
          onClick={onComplete}
          className="mt-10 flex items-center space-x-2 mx-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl border border-white/20 text-white transition-all duration-300 hover:scale-105 text-lg font-medium"
          style={{ fontFamily: 'Cairo, sans-serif' }}
        >
          <span>تخطي</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Version Info */}
        <div className="mt-12">
          <p className="text-blue-300 text-sm opacity-80" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            الإصدار 2.1.0 - مدعوم بـ Gemini 2.0 و OpenRouter
          </p>
        </div>
      </div>
    </div>
  );
};