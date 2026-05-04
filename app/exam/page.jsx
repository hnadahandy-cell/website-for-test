"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function QuizPage() {
  // بيانات الأسئلة - مفصولة تماماً عن أي محتوى آخر
  const questions = [
    {
      id: 1,
      question: "تتميز التربة في الوادي والدلتا بأنها تربة...",
      options: ["رملية صفراء", "طينية خصبة", "صخرية صلبة"],
      answer: "طينية خصبة"
    },
    {
      id: 2,
      question: "يتركز سكان البيئة الزراعية في مصر في...",
      options: ["الصحراء الغربية", "الدلتا ووادي النيل", "ساحل البحر الأحمر"],
      answer: "الدلتا ووادي النيل"
    },
    {
      id: 3,
      question: "من مشكلات البيئة الزراعية الناتجة عن الزحف العمراني...",
      options: ["زيادة الأراضي", "تناقص مساحة الأراضي الزراعية", "تلوث الهواء"],
      answer: "تناقص مساحة الأراضي الزراعية"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6" dir="rtl">
      <div className="max-w-2xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100">
        
        {/* الجزء العلوي - ثابت لا يتغير */}
        <div className="bg-green-600 p-6 text-white text-center">
          <h1 className="text-2xl font-bold">اختبار مادة التربية الزراعية</h1>
          <p className="opacity-90">قيم معلوماتك عن البيئة الزراعية في مصر</p>
        </div>

        <div className="p-8 text-right">
          {showScore ? (
            <div className="text-center py-10">
              <div className="text-6xl mb-4">🏆</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">انتهى الاختبار!</h2>
              <p className="text-xl text-green-600 font-bold mb-8">
                نتيجتك هي: {score} من {questions.length}
              </p>
              <button 
                onClick={() => {setCurrentQuestion(0); setScore(0); setShowScore(false);}}
                className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 ml-4 transition-all"
              >
                إعادة الاختبار
              </button>
              <Link href="/units">
                <button className="bg-gray-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-900 transition-all">
                  العودة للدروس
                </button>
              </Link>
            </div>
          ) : (
            <div>
              {/* عداد الأسئلة */}
              <div className="flex justify-between items-center mb-6">
                <span className="bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-sm font-bold">
                  سؤال {currentQuestion + 1} من {questions.length}
                </span>
                <div className="w-1/2 bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-green-500 h-full transition-all duration-300" 
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* نص السؤال */}
              <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-tight">
                {questions[currentQuestion].question}
              </h2>

              {/* الاختيارات */}
              <div className="grid gap-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-right p-5 rounded-2xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition-all duration-200 group flex items-center justify-between"
                  >
                    <span className="text-lg font-medium text-gray-700 group-hover:text-green-800">{option}</span>
                    <span className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-green-500 transition-colors"></span>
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