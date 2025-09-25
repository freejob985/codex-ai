import React, { useState } from 'react';
import { Code, Settings, Edit3 } from 'lucide-react';
import { SplashScreen } from './components/SplashScreen';
import { StepWizard } from './components/StepWizard';
import { ModeSelection } from './components/ModeSelection';
import { ProviderSelection } from './components/ProviderSelection';
import { CodeInput } from './components/CodeInput';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ResultDisplay } from './components/ResultDisplay';
import { PromptEditor } from './components/PromptEditor';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './components/ThemeProvider';
import { aiService, Provider, Mode } from './services/aiService';
import { ANALYSIS_PROMPT, COMPARISON_PROMPT } from './constants/prompts';
import Swal from 'sweetalert2';
import { useEffect } from 'react';
import { ContextMenu, useContextMenu } from './components/ContextMenu';
import './styles/syntax-highlighter.css';

function App() {
  const { theme } = useTheme();
  const [showSplash, setShowSplash] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMode, setSelectedMode] = useState<Mode | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [codes, setCodes] = useState<string[]>(['', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showPromptEditor, setShowPromptEditor] = useState(false);
  const [customPrompts, setCustomPrompts] = useState({
    analysis: localStorage.getItem('customAnalysisPrompt') || ANALYSIS_PROMPT,
    comparison: localStorage.getItem('customComparisonPrompt') || COMPARISON_PROMPT
  });

  const { contextMenu, showContextMenu, hideContextMenu, handleContextAction } = useContextMenu();

  // Hide Bolt badge periodically
  useEffect(() => {
    const hideBoltBadge = () => {
      const boltBadge = document.querySelector('div[style*="position: fixed"][style*="bottom: 1rem"][style*="right: 1rem"]');
      if (boltBadge) {
        (boltBadge as HTMLElement).style.display = 'none';
        (boltBadge as HTMLElement).id = 'bolt-badge-hidden';
      }
    };

    // Hide immediately and then check periodically
    hideBoltBadge();
    const interval = setInterval(hideBoltBadge, 1000);

    return () => clearInterval(interval);
  }, []);

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  const steps = [
    { id: 1, title: 'نوع الخدمة', description: 'تحليل أم مقارنة' },
    { id: 2, title: 'محرك AI', description: 'Gemini أم OpenRouter' },
    { id: 3, title: 'إدخال الكود', description: 'أضف أكوادك هنا' },
    { id: 4, title: 'النتيجة', description: 'اعرض التحليل' }
  ];

  const handleModeSelect = (mode: Mode) => {
    setSelectedMode(mode);
    setCodes(mode === 'analysis' ? [''] : ['', '']);
    setCurrentStep(2);
  };

  const handleProviderSelect = (provider: Provider) => {
    setSelectedProvider(provider);
    setCurrentStep(3);
  };

  const handlePromptSave = (analysisPrompt: string, comparisonPrompt: string) => {
    setCustomPrompts({
      analysis: analysisPrompt,
      comparison: comparisonPrompt
    });
  };
  const handleAnalyze = async () => {
    if (!selectedMode || !selectedProvider) return;

    // Validate codes
    const validCodes = codes.filter(code => code.trim().length > 0);
    if (selectedMode === 'analysis' && validCodes.length === 0) {
      Swal.fire({
        title: 'خطأ',
        text: 'يرجى إدخال كود واحد على الأقل للتحليل',
        icon: 'error',
        confirmButtonText: 'موافق',
        confirmButtonColor: '#EF4444'
      });
      return;
    }

    if (selectedMode === 'compare' && validCodes.length < 2) {
      Swal.fire({
        title: 'خطأ',
        text: 'يرجى إدخال كودين على الأقل للمقارنة',
        icon: 'error',
        confirmButtonText: 'موافق',
        confirmButtonColor: '#EF4444'
      });
      return;
    }

    setIsLoading(true);

    try {
      const analysisResult = await aiService.analyzeCode({
        mode: selectedMode,
        provider: selectedProvider,
        codes: validCodes,
        customPrompts
      });
      
      setResult(analysisResult);
      setCurrentStep(4);
      
      Swal.fire({
        title: 'تم بنجاح!',
        text: 'تم تحليل الكود بنجاح',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        position: 'top-end',
        toast: true
      });
    } catch (error) {
      console.error('Analysis error:', error);
      Swal.fire({
        title: 'حدث خطأ',
        text: error instanceof Error ? error.message : 'فشل في تحليل الكود. يرجى المحاولة مرة أخرى.',
        icon: 'error',
        confirmButtonText: 'موافق',
        confirmButtonColor: '#EF4444'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedMode(null);
    setSelectedProvider(null);
    setCodes(['', '']);
    setResult(null);
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 3:
        const validCodes = codes.filter(code => code.trim().length > 0);
        return selectedMode === 'analysis' ? validCodes.length > 0 : validCodes.length >= 2;
      default:
        return true;
    }
  };

  if (isLoading && selectedProvider && selectedMode) {
    return <LoadingSpinner provider={selectedProvider} mode={selectedMode} />;
  }

  return (
    <div 
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
          : 'bg-gradient-to-br from-gray-50 to-blue-50'
      }`}
      style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
      onContextMenu={showContextMenu}
    >
      {/* Header */}
      <header className={`shadow-sm border-b sticky top-0 z-50 transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gray-800 border-gray-700' 
          : 'bg-white border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-xl font-bold transition-colors duration-300 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-800'
                }`} style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}>
                  محلل الأكواد الذكي
                </h1>
                <p className={`text-sm transition-colors duration-300 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`} style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}>
                  تحليل ومقارنة الأكواد بالذكاء الاصطناعي
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <ThemeToggle />
              
              <button
                onClick={() => setShowPromptEditor(true)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  theme === 'dark' 
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
                style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
                title="تحرير البروميت"
              >
                <Edit3 className="w-4 h-4" />
                <span className="text-sm">البروميت</span>
              </button>
              
              {result && (
                <button
                  onClick={handleReset}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                  style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
                >
                  <Settings className="w-4 h-4" />
                  <span className="text-sm">إعدادات جديدة</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!result && (
          <StepWizard
            currentStep={currentStep}
            steps={steps}
            onStepClick={(step) => {
              if (step <= currentStep) {
                setCurrentStep(step);
              }
            }}
          />
        )}

        <div className="mt-8">
          {result ? (
            <ResultDisplay
              result={result}
              provider={selectedProvider!}
              mode={selectedMode!}
              codes={codes}
              onReset={handleReset}
            />
          ) : (
            <div className={`rounded-2xl shadow-lg p-8 transition-colors duration-300 ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-white'
            }`}>
              {currentStep === 1 && (
                <ModeSelection
                  selectedMode={selectedMode}
                  onModeSelect={handleModeSelect}
                />
              )}

              {currentStep === 2 && (
                <ProviderSelection
                  selectedProvider={selectedProvider}
                  onProviderSelect={handleProviderSelect}
                />
              )}

              {currentStep === 3 && selectedMode && (
                <div>
                  <CodeInput
                    mode={selectedMode}
                    codes={codes}
                    onCodesChange={setCodes}
                  />
                  
                  <div className="mt-8 flex justify-center space-x-4">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className={`px-6 py-3 rounded-xl transition-colors font-semibold ${
                        theme === 'dark' 
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
                    >
                      رجوع
                    </button>
                    <button
                      onClick={handleAnalyze}
                      disabled={!canProceedToNextStep()}
                      className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                        canProceedToNextStep()
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-purple-700'
                          : theme === 'dark' 
                            ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
                    >
                      {selectedMode === 'analysis' ? 'تحليل الكود' : 'مقارنة الأكواد'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Prompt Editor Modal */}
      <PromptEditor
        isOpen={showPromptEditor}
        onClose={() => setShowPromptEditor(false)}
        onSave={handlePromptSave}
      />
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={hideContextMenu}
          onAction={(action) => {
            if (action === 'reset') {
              handleReset();
            } else {
              handleContextAction(action);
            }
          }}
        />
      )}
    </div>
  );
}

export default App;