"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function ExamPage() {
  // بنك الأسئلة من منهج التربية الزراعية في مصر
  const questions = [
    {
      id: 1,
      question: "ما هي الخاصية التي تميز سطح منخفض الفيوم؟",
      options: ["الاستواء التام", "وجود الجبال", "مدرجات واسعة"],
      answer: "مدرجات واسعة"
    },
    {
      id: 2,
      question: "تتكون التربة الطينية في مصر من نسبة كبيرة من...",
      options: ["الرمال", "الصلصال", "الحصى"],
      answer: "الصلصال"
    },
    {
      id: 3,
      question: "يتركز سكان البيئة الزراعية بشكل أكبر في منطقة...",
      options: ["الصحراء الشرقية", "الدلتا", "الواحات"],
      answer: "الدلتا"
    },
    {
      id: 4,
      question: "ما هي المشكلة الناتجة عن بناء البيوت فوق الأراضي الزراعية؟",
      options: ["الزحف العمراني", "الصرف الزراعي", "تلوث المياه"],
      answer: "الزحف العمراني"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6" dir="rtl">
      <div className="max-w-2xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-8 text-white text-center">
          <h1 className="text-3xl font-bold mb-2 text-white">الاختبار النهائي</h1>
          <p className="opacity-90">اختبر معلوماتك في مادة التربية الزراعية</p>
        </div>

        <div className="p-8">
          {showResult ? (
            /* Result Screen */
            <div className="text-center py-10">
              <div className="text-7xl mb-6">🎉</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2 font-bold">انتهى الاختبار بنجاح!</h2>
              <p className="text-2xl text-blue-600 font-bold mb-8">
                لقد حصلت على: {score} من {questions.length}
              </p>
              
              <div className="flex flex-col gap-4">
                <button 
                  onClick={resetQuiz}
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all text-xl"
                >
                  إعادة المحاولة
                </button>
                <Link href="/units">
                  <button className="w-full bg-gray-100 text-gray-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all text-xl">
                    العودة لصفحة الوحدات
                  </button>
                </Link>
              </div>
            </div>
          ) : (
            /* Quiz Content */
            <div>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-blue-700 font-bold">السؤال {currentQuestion + 1}</span>
                  <span className="text-gray-400">من أصل {questions.length}</span>
                </div>
                <div className="w-full bg-gray-100 h-3 rounded-full">
                  <div 
                    className="bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Question Text */}
              <h2 className="text-2xl font-bold text-gray-900 mb-10 leading-relaxed text-right">
                {questions[currentQuestion].question}
              </h2>

              {/* Options List */}
              <div className="grid gap-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerClick(option)}
                    className="w-full text-right p-5 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-xl font-medium text-gray-700 hover:text-blue-800"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}