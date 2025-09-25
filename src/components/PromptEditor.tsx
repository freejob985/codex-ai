import React, { useState } from 'react';
import { Edit3, Save, RotateCcw, FileText, GitCompare, Eye, EyeOff } from 'lucide-react';
import CodeMirror from '@uiw/react-codemirror';
import { oneDark } from '@codemirror/theme-one-dark';
import { githubLight } from '@uiw/codemirror-theme-github';
import { ANALYSIS_PROMPT, COMPARISON_PROMPT } from '../constants/prompts';
import Swal from 'sweetalert2';
import { useTheme } from './ThemeProvider';

interface PromptEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (analysisPrompt: string, comparisonPrompt: string) => void;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ isOpen, onClose, onSave }) => {
  const { theme } = useTheme();
  const [analysisPrompt, setAnalysisPrompt] = useState(ANALYSIS_PROMPT);
  const [comparisonPrompt, setComparisonPrompt] = useState(COMPARISON_PROMPT);
  const [activeTab, setActiveTab] = useState<'analysis' | 'comparison'>('analysis');
  const [showPreview, setShowPreview] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    Swal.fire({
      title: 'حفظ التعديلات',
      text: 'هل تريد حفظ التعديلات على البروميت؟',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'حفظ',
      cancelButtonText: 'إلغاء',
      confirmButtonColor: '#10B981',
      cancelButtonColor: '#6B7280'
    }).then((result) => {
      if (result.isConfirmed) {
        onSave(analysisPrompt, comparisonPrompt);
        localStorage.setItem('customAnalysisPrompt', analysisPrompt);
        localStorage.setItem('customComparisonPrompt', comparisonPrompt);
        
        Swal.fire({
          title: 'تم الحفظ!',
          text: 'تم حفظ التعديلات بنجاح',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
          position: 'top-end',
          toast: true
        });
        onClose();
      }
    });
  };

  const handleReset = () => {
    Swal.fire({
      title: 'إعادة تعيين',
      text: 'هل تريد إعادة تعيين البروميت للإعدادات الافتراضية؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'إعادة تعيين',
      cancelButtonText: 'إلغاء',
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280'
    }).then((result) => {
      if (result.isConfirmed) {
        setAnalysisPrompt(ANALYSIS_PROMPT);
        setComparisonPrompt(COMPARISON_PROMPT);
        localStorage.removeItem('customAnalysisPrompt');
        localStorage.removeItem('customComparisonPrompt');
        
        Swal.fire({
          title: 'تم إعادة التعيين!',
          text: 'تم إعادة تعيين البروميت للإعدادات الافتراضية',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
          position: 'top-end',
          toast: true
        });
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`w-full max-w-6xl h-[90vh] rounded-2xl shadow-2xl overflow-hidden ${
        theme === 'dark' ? 'bg-gray-800' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${
          theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'
        }`}>
          <div className="flex items-center space-x-3">
            <Edit3 className={`w-6 h-6 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              محرر البروميت المتقدم
            </h2>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                showPreview 
                  ? theme === 'dark' ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700'
                  : theme === 'dark' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showPreview ? 'إخفاء المعاينة' : 'معاينة'}</span>
            </button>
            
            <button
              onClick={handleReset}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-red-100 text-red-700 hover:bg-red-200'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة تعيين</span>
            </button>
            
            <button
              onClick={handleSave}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              <Save className="w-4 h-4" />
              <span>حفظ</span>
            </button>
            
            <button
              onClick={onClose}
              className={`px-4 py-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              إغلاق
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
          <button
            onClick={() => setActiveTab('analysis')}
            className={`flex items-center space-x-2 px-6 py-3 font-medium transition-colors ${
              activeTab === 'analysis'
                ? theme === 'dark' 
                  ? 'border-b-2 border-blue-400 text-blue-400 bg-gray-800' 
                  : 'border-b-2 border-blue-600 text-blue-600 bg-blue-50'
                : theme === 'dark' 
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700' 
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>بروميت التحليل</span>
          </button>
          
          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center space-x-2 px-6 py-3 font-medium transition-colors ${
              activeTab === 'comparison'
                ? theme === 'dark' 
                  ? 'border-b-2 border-green-400 text-green-400 bg-gray-800' 
                  : 'border-b-2 border-green-600 text-green-600 bg-green-50'
                : theme === 'dark' 
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700' 
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <GitCompare className="w-4 h-4" />
            <span>بروميت المقارنة</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex h-full">
          {/* Editor */}
          <div className={`flex-1 ${showPreview ? 'w-1/2' : 'w-full'}`}>
            <div className="h-full">
              <CodeMirror
                value={activeTab === 'analysis' ? analysisPrompt : comparisonPrompt}
                onChange={(value) => {
                  if (activeTab === 'analysis') {
                    setAnalysisPrompt(value);
                  } else {
                    setComparisonPrompt(value);
                  }
                }}
                theme={theme === 'dark' ? oneDark : githubLight}
                placeholder="اكتب البروميت هنا..."
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  dropCursor: false,
                  allowMultipleSelections: false,
                  indentOnInput: true,
                  bracketMatching: true,
                  closeBrackets: true,
                  autocompletion: true,
                  highlightSelectionMatches: false,
                  searchKeymap: true,
                }}
                style={{
                  fontSize: '14px',
                  height: 'calc(90vh - 140px)',
                  direction: 'rtl'
                }}
              />
            </div>
          </div>

          {/* Preview */}
          {showPreview && (
            <div className={`w-1/2 border-l ${
              theme === 'dark' ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-gray-50'
            }`}>
              <div className={`p-4 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                  معاينة البروميت
                </h3>
              </div>
              <div className="p-4 h-full overflow-auto">
                <div className={`whitespace-pre-wrap font-mono text-sm ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {activeTab === 'analysis' ? analysisPrompt : comparisonPrompt}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};