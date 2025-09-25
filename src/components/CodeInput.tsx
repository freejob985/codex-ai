import React, { useState, useEffect } from "react";
import { Plus, Trash2, Upload, FileCode, Lightbulb } from "lucide-react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { oneDark } from "@codemirror/theme-one-dark";
import { githubLight } from "@uiw/codemirror-theme-github";
import { CodeFontControls } from "./CodeFontControls";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import Swal from "sweetalert2";

interface CodeInputProps {
  mode: "analysis" | "compare";
  codes: string[];
  onCodesChange: (codes: string[]) => void;
}

const EXAMPLE_CODES = {
  analysis: {
    javascript: `// مثال JavaScript - دالة حساب المضروب
function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// استخدام الدالة
console.log(factorial(5)); // 120
console.log(factorial(0)); // 1`,

    python: `# مثال Python - فئة لإدارة قائمة المهام
class TaskManager:
    def __init__(self):
        self.tasks = []
    
    def add_task(self, task):
        self.tasks.append({"task": task, "completed": False})
        print(f"تم إضافة المهمة: {task}")
    
    def complete_task(self, index):
        if 0 <= index < len(self.tasks):
            self.tasks[index]["completed"] = True
            print(f"تم إنجاز المهمة: {self.tasks[index]['task']}")
        else:
            print("رقم المهمة غير صحيح")
    
    def show_tasks(self):
        for i, task in enumerate(self.tasks):
            status = "✓" if task["completed"] else "✗"
            print(f"{i}: {task['task']} [{status}]")

# استخدام الفئة
manager = TaskManager()
manager.add_task("قراءة كتاب")
manager.add_task("كتابة تقرير")
manager.complete_task(0)
manager.show_tasks()`,

    java: `// مثال Java - فئة حساب المساحات
public class AreaCalculator {
    
    // حساب مساحة المستطيل
    public static double rectangleArea(double length, double width) {
        if (length <= 0 || width <= 0) {
            throw new IllegalArgumentException("الطول والعرض يجب أن يكونا موجبين");
        }
        return length * width;
    }
    
    // حساب مساحة الدائرة
    public static double circleArea(double radius) {
        if (radius <= 0) {
            throw new IllegalArgumentException("نصف القطر يجب أن يكون موجباً");
        }
        return Math.PI * radius * radius;
    }
    
    public static void main(String[] args) {
        System.out.println("مساحة المستطيل: " + rectangleArea(5, 3));
        System.out.println("مساحة الدائرة: " + circleArea(4));
    }
}`,
  },

  compare: {
    code1: `// الكود الأول - حلقة for تقليدية
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

const numbers = [1, 2, 3, 4, 5];
console.log(sumArray(numbers)); // 15`,

    code2: `// الكود الثاني - استخدام reduce
function sumArray(arr) {
    return arr.reduce((sum, current) => sum + current, 0);
}

const numbers = [1, 2, 3, 4, 5];
console.log(sumArray(numbers)); // 15`,
  },
};

export const CodeInput: React.FC<CodeInputProps> = ({
  mode,
  codes,
  onCodesChange,
}) => {
  const { theme } = useTheme();
  const [dragActive, setDragActive] = useState<number | null>(null);
  const [codeFontSize, setCodeFontSize] = useState(() => {
    const saved = localStorage.getItem("textSettings_codeFontSize");
    return saved ? parseInt(saved) : 14;
  });

  // Save font size to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("textSettings_codeFontSize", codeFontSize.toString());
  }, [codeFontSize]);

  const handleCodeChange = (index: number, value: string) => {
    const newCodes = [...codes];
    newCodes[index] = value;
    onCodesChange(newCodes);
  };

  const addCodeInput = () => {
    if (codes.length >= 5) {
      Swal.fire({
        title: "تنبيه",
        text: "يمكنك إضافة حتى 5 أكواد كحد أقصى",
        icon: "warning",
        confirmButtonText: "موافق",
        confirmButtonColor: "#3B82F6",
      });
      return;
    }
    onCodesChange([...codes, ""]);
  };

  const removeCodeInput = (index: number) => {
    if (codes.length <= (mode === "compare" ? 2 : 1)) {
      Swal.fire({
        title: "تنبيه",
        text:
          mode === "compare"
            ? "يجب وجود كودين على الأقل للمقارنة"
            : "يجب وجود كود واحد على الأقل للتحليل",
        icon: "warning",
        confirmButtonText: "موافق",
        confirmButtonColor: "#3B82F6",
      });
      return;
    }

    Swal.fire({
      title: "تأكيد الحذف",
      text: "هل أنت متأكد من حذف هذا الكود؟",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "حذف",
      cancelButtonText: "إلغاء",
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#6B7280",
    }).then((result) => {
      if (result.isConfirmed) {
        const newCodes = codes.filter((_, i) => i !== index);
        onCodesChange(newCodes);
      }
    });
  };

  const addExample = () => {
    Swal.fire({
      title: "اختر نوع المثال",
      html: `
        <div class="space-y-3">
          ${
            mode === "analysis"
              ? `
            <button id="js-example" class="w-full p-3 bg-yellow-100 hover:bg-yellow-200 rounded-lg text-yellow-800 font-semibold transition-colors">
              JavaScript - دالة المضروب
            </button>
            <button id="python-example" class="w-full p-3 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-800 font-semibold transition-colors">
              Python - إدارة المهام
            </button>
            <button id="java-example" class="w-full p-3 bg-red-100 hover:bg-red-200 rounded-lg text-red-800 font-semibold transition-colors">
              Java - حساب المساحات
            </button>
          `
              : `
            <button id="compare-example" class="w-full p-3 bg-green-100 hover:bg-green-200 rounded-lg text-green-800 font-semibold transition-colors">
              مقارنة طرق جمع المصفوفات
            </button>
          `
          }
        </div>
      `,
      showConfirmButton: false,
      showCancelButton: true,
      cancelButtonText: "إلغاء",
      didOpen: () => {
        if (mode === "analysis") {
          document
            .getElementById("js-example")
            ?.addEventListener("click", () => {
              const newCodes = [...codes];
              newCodes[0] = EXAMPLE_CODES.analysis.javascript;
              onCodesChange(newCodes);
              Swal.close();
            });

          document
            .getElementById("python-example")
            ?.addEventListener("click", () => {
              const newCodes = [...codes];
              newCodes[0] = EXAMPLE_CODES.analysis.python;
              onCodesChange(newCodes);
              Swal.close();
            });

          document
            .getElementById("java-example")
            ?.addEventListener("click", () => {
              const newCodes = [...codes];
              newCodes[0] = EXAMPLE_CODES.analysis.java;
              onCodesChange(newCodes);
              Swal.close();
            });
        } else {
          document
            .getElementById("compare-example")
            ?.addEventListener("click", () => {
              const newCodes = [
                EXAMPLE_CODES.compare.code1,
                EXAMPLE_CODES.compare.code2,
              ];
              onCodesChange(newCodes);
              Swal.close();
            });
        }
      },
    });
  };

  const handleDrag = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragActive(index);
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragActive(null);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      if (
        file.type.startsWith("text/") ||
        file.name.match(/\.(js|jsx|ts|tsx|py|java|cpp|c|php|rb|go|rs)$/)
      ) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          handleCodeChange(index, content);
        };
        reader.readAsText(file);
      } else {
        Swal.fire({
          title: "نوع ملف غير مدعوم",
          text: "يرجى رفع ملفات نصية أو ملفات كود فقط",
          icon: "error",
          confirmButtonText: "موافق",
          confirmButtonColor: "#EF4444",
        });
      }
    }
  };

  const getLanguageExtension = (code: string) => {
    if (
      code.includes("function") ||
      code.includes("const") ||
      code.includes("let")
    ) {
      return [javascript({ jsx: true })];
    }
    if (
      code.includes("def ") ||
      code.includes("class ") ||
      code.includes("import ")
    ) {
      return [python()];
    }
    if (code.includes("public class") || code.includes("System.out")) {
      return [java()];
    }
    if (code.includes("#include") || code.includes("std::")) {
      return [cpp()];
    }
    return [javascript()];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2
          className={`text-2xl font-bold transition-colors duration-300 ${
            theme === "dark" ? "text-white" : "text-gray-800"
          }`}
        >
          {mode === "analysis"
            ? "إدخال الأكواد للتحليل"
            : "إدخال الأكواد للمقارنة"}
        </h2>

        <div className="flex items-center space-x-4">
          <button
            onClick={addExample}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all shadow-md hover:shadow-lg"
          >
            <Lightbulb className="w-4 h-4" />
            <span>إضافة مثال</span>
          </button>

          <CodeFontControls
            fontSize={codeFontSize}
            onFontSizeChange={setCodeFontSize}
          />
        </div>
      </div>

      <div className="space-y-6">
        {codes.map((code, index) => (
          <div key={index} className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <FileCode
                  className={`w-5 h-5 ${
                    theme === "dark" ? "text-blue-400" : "text-blue-600"
                  }`}
                />
                <label
                  className={`text-lg font-semibold transition-colors duration-300 ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {mode === "compare"
                    ? `الكود ${
                        index === 0
                          ? "الأول"
                          : index === 1
                          ? "الثاني"
                          : `رقم ${index + 1}`
                      }`
                    : `الكود رقم ${index + 1}`}
                </label>
              </div>

              <div className="flex items-center space-x-2">
                {mode === "analysis" && codes.length > 1 && (
                  <button
                    onClick={() => removeCodeInput(index)}
                    className={`p-2 text-red-600 rounded-lg transition-colors ${
                      theme === "dark"
                        ? "hover:bg-red-900/20"
                        : "hover:bg-red-50"
                    }`}
                    title="حذف الكود"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                {mode === "compare" && codes.length > 2 && index >= 2 && (
                  <button
                    onClick={() => removeCodeInput(index)}
                    className={`p-2 text-red-600 rounded-lg transition-colors ${
                      theme === "dark"
                        ? "hover:bg-red-900/20"
                        : "hover:bg-red-50"
                    }`}
                    title="حذف الكود"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div
              className={`relative border-2 border-dashed rounded-xl transition-all duration-300 overflow-hidden ${
                dragActive === index
                  ? theme === "dark"
                    ? "border-blue-400 bg-blue-900/20"
                    : "border-blue-400 bg-blue-50"
                  : theme === "dark"
                  ? "border-gray-600 hover:border-blue-400"
                  : "border-gray-300 hover:border-blue-300"
              }`}
              onDragOver={(e) => handleDrag(e, index)}
              onDragEnter={(e) => handleDrag(e, index)}
              onDragLeave={() => setDragActive(null)}
              onDrop={(e) => handleDrop(e, index)}
            >
              <CodeMirror
                value={code}
                onChange={(value) => handleCodeChange(index, value)}
                theme={theme === "dark" ? oneDark : githubLight}
                extensions={getLanguageExtension(code)}
                placeholder={`اكتب أو الصق الكود هنا...\nأو اسحب وأفلت ملف الكود`}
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
                  fontSize: `${codeFontSize}px`,
                  minHeight: "300px",
                  direction: "ltr",
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  lineHeight: "1.5",
                }}
                className="code-mirror-editor"
              />

              {dragActive === index && (
                <div
                  className={`absolute inset-0 flex items-center justify-center rounded-xl z-10 ${
                    theme === "dark" ? "bg-blue-900/80" : "bg-blue-50/90"
                  }`}
                >
                  <div className="text-center">
                    <Upload
                      className={`w-12 h-12 mx-auto mb-2 ${
                        theme === "dark" ? "text-blue-400" : "text-blue-500"
                      }`}
                    />
                    <p
                      className={`font-semibold ${
                        theme === "dark" ? "text-blue-300" : "text-blue-700"
                      }`}
                    >
                      أفلت الملف هنا
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`flex justify-between items-center mt-2 text-xs transition-colors duration-300 ${
                theme === "dark" ? "text-gray-400" : "text-gray-500"
              }`}
            >
              <span>{code.length} حرف</span>
              <span>{code.split("\n").length} سطر</span>
            </div>
          </div>
        ))}
      </div>

      {mode === "analysis" && codes.length < 5 && (
        <button
          onClick={addCodeInput}
          className={`w-full p-4 border-2 border-dashed rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 ${
            theme === "dark"
              ? "border-gray-600 text-gray-400 hover:border-blue-400 hover:text-blue-400"
              : "border-gray-300 text-gray-600 hover:border-blue-300 hover:text-blue-600"
          }`}
        >
          <Plus className="w-5 h-5" />
          <span>إضافة كود آخر</span>
        </button>
      )}
    </div>
  );
};
