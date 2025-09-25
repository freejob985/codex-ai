import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Download, 
  FileText, 
  Settings, 
  Info, 
  RefreshCw, 
  Trash2,
  Share2,
  BookOpen,
  HelpCircle,
  Maximize2,
  Type,
  Palette
} from 'lucide-react';
import Swal from 'sweetalert2';

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onAction: (action: string) => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onClose, onAction }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const menuItems = [
    {
      icon: Copy,
      label: 'نسخ النص',
      action: 'copy',
      color: 'text-blue-600 hover:bg-blue-50'
    },
    {
      icon: Download,
      label: 'تحميل كملف',
      action: 'download',
      color: 'text-green-600 hover:bg-green-50'
    },
    {
      icon: Share2,
      label: 'مشاركة',
      action: 'share',
      color: 'text-purple-600 hover:bg-purple-50'
    },
    {
      icon: Maximize2,
      label: 'عرض بكامل الشاشة',
      action: 'fullscreen',
      color: 'text-indigo-600 hover:bg-indigo-50'
    },
    { type: 'divider' },
    {
      icon: Type,
      label: 'إعدادات النص',
      action: 'text-settings',
      color: 'text-teal-600 hover:bg-teal-50'
    },
    {
      icon: Palette,
      label: 'تخصيص المظهر',
      action: 'theme',
      color: 'text-pink-600 hover:bg-pink-50'
    },
    {
      icon: RefreshCw,
      label: 'تحليل جديد',
      action: 'reset',
      color: 'text-orange-600 hover:bg-orange-50'
    },
    {
      icon: Settings,
      label: 'الإعدادات',
      action: 'settings',
      color: 'text-gray-600 hover:bg-gray-50'
    },
    { type: 'divider' },
    {
      icon: BookOpen,
      label: 'دليل الاستخدام',
      action: 'guide',
      color: 'text-indigo-600 hover:bg-indigo-50'
    },
    {
      icon: HelpCircle,
      label: 'المساعدة',
      action: 'help',
      color: 'text-teal-600 hover:bg-teal-50'
    },
    {
      icon: Info,
      label: 'حول التطبيق',
      action: 'about',
      color: 'text-gray-600 hover:bg-gray-50'
    }
  ];

  const handleItemClick = (action: string) => {
    onAction(action);
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className="fixed bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-48 z-50 animate-in fade-in duration-200"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -10px)'
      }}
    >
      {menuItems.map((item, index) => {
        if (item.type === 'divider') {
          return <div key={index} className="h-px bg-gray-200 my-1" />;
        }

        const Icon = item.icon!;
        return (
          <button
            key={index}
            onClick={() => handleItemClick(item.action!)}
            className={`w-full flex items-center space-x-3 px-4 py-2 text-sm transition-colors ${item.color}`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// Hook for context menu
export const useContextMenu = () => {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const showContextMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    setContextMenu({ x: event.clientX, y: event.clientY });
  };

  const hideContextMenu = () => {
    setContextMenu(null);
  };

  const handleContextAction = (action: string) => {
    switch (action) {
      case 'copy':
        const textToCopy = document.getSelection()?.toString() || 
                          document.querySelector('.prose')?.textContent || 
                          'لا يوجد محتوى للنسخ';
        navigator.clipboard.writeText(textToCopy).then(() => {
          Swal.fire({
            title: 'تم النسخ!',
            text: 'تم نسخ المحتوى المحدد',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
          });
        });
        break;
      case 'download':
        const content = document.querySelector('.prose')?.textContent || 'لا يوجد محتوى';
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `analysis-${Date.now()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        Swal.fire({
          title: 'تم التحميل!',
          text: 'تم تحميل المحتوى كملف نصي',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
          position: 'top-end',
          toast: true
        });
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: 'محلل الأكواد الذكي',
            text: 'تحليل ومقارنة الأكواد بالذكاء الاصطناعي',
            url: window.location.href
          });
        } else {
          navigator.clipboard.writeText(window.location.href);
          Swal.fire({
            title: 'تم النسخ!',
            text: 'تم نسخ رابط التطبيق',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
          });
        }
        break;
      case 'fullscreen':
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          document.documentElement.requestFullscreen();
        }
        break;
      case 'text-settings':
        Swal.fire({
          title: 'إعدادات النص',
          html: `
            <div class="text-right space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">حجم الخط الأساسي</label>
                <input type="range" id="fontSize" min="12" max="24" value="16" class="w-full">
                <span id="fontSizeValue" class="text-sm text-blue-600">16px</span>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">حجم العناوين</label>
                <input type="range" id="headingSize" min="16" max="32" value="20" class="w-full">
                <span id="headingSizeValue" class="text-sm text-green-600">20px</span>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">تباعد الأسطر</label>
                <input type="range" id="lineHeight" min="1.2" max="2.5" step="0.1" value="1.6" class="w-full">
                <span id="lineHeightValue" class="text-sm text-purple-600">1.6</span>
              </div>
            </div>
          `,
          confirmButtonText: 'تطبيق',
          cancelButtonText: 'إلغاء',
          showCancelButton: true,
          didOpen: () => {
            const fontSizeSlider = document.getElementById('fontSize') as HTMLInputElement;
            const headingSizeSlider = document.getElementById('headingSize') as HTMLInputElement;
            const lineHeightSlider = document.getElementById('lineHeight') as HTMLInputElement;
            const fontSizeValue = document.getElementById('fontSizeValue');
            const headingSizeValue = document.getElementById('headingSizeValue');
            const lineHeightValue = document.getElementById('lineHeightValue');

            fontSizeSlider?.addEventListener('input', (e) => {
              if (fontSizeValue) fontSizeValue.textContent = `${(e.target as HTMLInputElement).value}px`;
            });
            headingSizeSlider?.addEventListener('input', (e) => {
              if (headingSizeValue) headingSizeValue.textContent = `${(e.target as HTMLInputElement).value}px`;
            });
            lineHeightSlider?.addEventListener('input', (e) => {
              if (lineHeightValue) lineHeightValue.textContent = (e.target as HTMLInputElement).value;
            });
          }
        }).then((result) => {
          if (result.isConfirmed) {
            const fontSize = (document.getElementById('fontSize') as HTMLInputElement)?.value;
            const headingSize = (document.getElementById('headingSize') as HTMLInputElement)?.value;
            const lineHeight = (document.getElementById('lineHeight') as HTMLInputElement)?.value;
            
            // Apply styles to prose elements
            const proseElements = document.querySelectorAll('.prose');
            proseElements.forEach(element => {
              (element as HTMLElement).style.fontSize = `${fontSize}px`;
              (element as HTMLElement).style.lineHeight = lineHeight;
            });
            
            const headings = document.querySelectorAll('.prose h1, .prose h2, .prose h3');
            headings.forEach(heading => {
              (heading as HTMLElement).style.fontSize = `${headingSize}px`;
            });
          }
        });
        break;
      case 'theme':
        Swal.fire({
          title: 'تخصيص المظهر',
          html: `
            <div class="text-right space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">نمط الألوان</label>
                <select id="colorScheme" class="w-full p-2 border border-gray-300 rounded-lg">
                  <option value="default">الافتراضي</option>
                  <option value="blue">أزرق</option>
                  <option value="green">أخضر</option>
                  <option value="purple">بنفسجي</option>
                  <option value="dark">داكن</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">نمط الخط</label>
                <select id="fontStyle" class="w-full p-2 border border-gray-300 rounded-lg">
                  <option value="cairo">Cairo</option>
                  <option value="tajawal">Tajawal</option>
                  <option value="mixed">مختلط</option>
                </select>
              </div>
            </div>
          `,
          confirmButtonText: 'تطبيق',
          cancelButtonText: 'إلغاء',
          showCancelButton: true
        });
        break;
      case 'reset':
        break;
      case 'settings':
        Swal.fire({
          title: 'الإعدادات',
          html: `
            <div class="text-right space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">اللغة</label>
                <select class="w-full p-2 border border-gray-300 rounded-lg">
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">المظهر</label>
                <select class="w-full p-2 border border-gray-300 rounded-lg">
                  <option value="light">فاتح</option>
                  <option value="dark">داكن</option>
                  <option value="auto">تلقائي</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">حفظ الإعدادات</label>
                <label class="flex items-center">
                  <input type="checkbox" class="ml-2" checked>
                  <span class="text-sm">حفظ إعدادات النص تلقائياً</span>
                </label>
              </div>
            </div>
          `,
          confirmButtonText: 'حفظ',
          cancelButtonText: 'إلغاء',
          showCancelButton: true
        });
        break;
      case 'guide':
        Swal.fire({
          title: 'دليل الاستخدام',
          html: `
            <div class="text-right space-y-4">
              <div class="bg-blue-50 p-4 rounded-lg">
                <h3 class="font-bold text-blue-800 mb-2">1. اختيار نوع الخدمة</h3>
                <p class="text-blue-700 text-sm">اختر بين تحليل الكود أو مقارنة الأكواد</p>
              </div>
              <div class="bg-green-50 p-4 rounded-lg">
                <h3 class="font-bold text-green-800 mb-2">2. اختيار محرك AI</h3>
                <p class="text-green-700 text-sm">اختر بين Gemini 2.0 أو OpenRouter</p>
              </div>
              <div class="bg-purple-50 p-4 rounded-lg">
                <h3 class="font-bold text-purple-800 mb-2">3. إدخال الكود</h3>
                <p class="text-purple-700 text-sm">اكتب الكود أو اسحب وأفلت الملفات</p>
              </div>
              <div class="bg-orange-50 p-4 rounded-lg">
                <h3 class="font-bold text-orange-800 mb-2">4. عرض النتائج</h3>
                <p class="text-orange-700 text-sm">احصل على تحليل شامل أو مقارنة مفصلة</p>
              </div>
              <div class="bg-indigo-50 p-4 rounded-lg">
                <h3 class="font-bold text-indigo-800 mb-2">5. التحكم في العرض</h3>
                <p class="text-indigo-700 text-sm">استخدم إعدادات النص والعرض بكامل الشاشة</p>
              </div>
            </div>
          `,
          confirmButtonText: 'فهمت',
          width: '600px'
        });
        break;
      case 'help':
        Swal.fire({
          title: 'المساعدة والدعم',
          html: `
            <div class="text-right space-y-3">
              <p class="text-gray-700">إذا كنت تواجه أي مشكلة أو لديك استفسار:</p>
              <div class="bg-gray-50 p-4 rounded-lg space-y-2">
                <p><strong>البريد الإلكتروني:</strong> support@codeanalyzer.com</p>
                <p><strong>الهاتف:</strong> +966 50 123 4567</p>
                <p><strong>ساعات العمل:</strong> 9:00 ص - 6:00 م (السبت - الخميس)</p>
              </div>
              <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-bold text-blue-800 mb-2">نصائح سريعة:</h4>
                <ul class="text-blue-700 text-sm space-y-1">
                  <li>• انقر بالزر الأيمن في أي مكان لفتح قائمة السياق</li>
                  <li>• استخدم Ctrl+C لنسخ النص المحدد</li>
                  <li>• اضغط F11 للعرض بكامل الشاشة</li>
                  <li>• استخدم إعدادات النص لتخصيص القراءة</li>
                </ul>
              </div>
              <p class="text-sm text-gray-600">نحن هنا لمساعدتك في الحصول على أفضل تجربة!</p>
            </div>
          `,
          confirmButtonText: 'شكراً'
        });
        break;
      case 'about':
        Swal.fire({
          title: 'حول محلل الأكواد الذكي',
          html: `
            <div class="text-center space-y-4">
              <div class="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-xl text-white">
                <h3 class="text-xl font-bold mb-2">محلل الأكواد الذكي</h3>
                <p class="text-sm opacity-90">الإصدار 2.1.0</p>
              </div>
              <div class="text-right space-y-2">
                <p class="text-gray-700">تطبيق متقدم لتحليل ومقارنة الأكواد البرمجية باستخدام الذكاء الاصطناعي</p>
                <div class="bg-gray-50 p-3 rounded-lg">
                  <p class="text-sm"><strong>المطور:</strong> فريق التطوير المتقدم</p>
                  <p class="text-sm"><strong>تاريخ الإصدار:</strong> يناير 2025</p>
                  <p class="text-sm"><strong>التقنيات:</strong> React, TypeScript, Tailwind CSS</p>
                  <p class="text-sm"><strong>الميزات الجديدة:</strong> التحكم في النص، العرض بكامل الشاشة</p>
                </div>
              </div>
            </div>
          `,
          confirmButtonText: 'إغلاق'
        });
        break;
    }
  };

  return {
    contextMenu,
    showContextMenu,
    hideContextMenu,
    handleContextAction
  };
};