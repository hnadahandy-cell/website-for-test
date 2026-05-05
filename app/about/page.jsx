"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ExamPage() {
  const [isClient, setIsClient] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const questions = [
    {
      id: 1,
      question: "تبدو الدلتا على شكل مثلث كبير يمتد رأسه عند مدينة القاهرة",
      options: ["الإسكندرية", "القاهرة", "دمياط", "رشيد"],
      answer: "القاهرة",
      color: "bg-emerald-500"
    },
    {
      id: 2,
      question: "أي من المحافظات التالية لا تنتمي لمحافظات الدلتا",
      options: ["الدقهلية", "المنوفية", "المنيا", "القليوبية"],
      answer: "المنيا",
      color: "bg-blue-500"
    },
    {
      id: 3,
      question: "تتميز التربة في الوادي والدلتا بأنها تربة طينية خصبة بسبب زيادة نسبة الصلصال",
      options: ["الرمال", "الحصى", "الصلصال", "الأملاح"],
      answer: "الصلصال",
      color: "bg-amber-500"
    },
    {
      id: 4,
      question: "من العادات الإيجابية لسكان البيئة الزراعية التعاون بين الجيران",
      options: ["عمالة الأطفال", "الزواج المبكر", "التعاون بين الجيران", "تفضيل الذكور"],
      answer: "التعاون بين الجيران",
      color: "bg-purple-500"
    },
    {
      id: 5,
      question: "المشكلة التي تنشأ نتيجة استخدام مياه الري الدائم هي تدهور التربة",
      options: ["التصحر", "تدهور التربة", "الزحف العمراني", "تلوث المياه"],
      answer: "تدهور التربة",
      color: "bg-red-500"
    }
  ];

  const handleAnswerClick = (option) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);
    const correct = (option === questions[currentQuestion].answer);
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion((q) => q + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  if (!isClient) return <div className="min-h-screen bg-slate-100" />;

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4" dir="rtl">
      <div className="max-w-3xl mx-auto">
        {!showResult ? (
          <div>
            <div className="mb-6 bg-white p-4 rounded-2xl shadow-sm flex justify-between items-center border-b-4 border-blue-200">
              <span className="font-bold text-gray-600">
                السؤال {currentQuestion + 1} من {questions.length}
              </span>
              <span className="text-blue-600 font-bold">النقاط {score}</span>
            </div>

            <div className="bg-white shadow-2xl rounded-3xl overflow-hidden">
              <div className={`${questions[currentQuestion].color} p-10 text-white text-center`}>
                <h1 className="text-3xl font-black">تحدي الزراعة</h1>
              </div>

              <div className="p-8">
                <h2 className="text-2xl font-bold text-center mb-8">{questions[currentQuestion].question}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[currentQuestion].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswerClick(opt)}
                      disabled={selectedAnswer !== null}
                      className={`p-6 rounded-2xl border-2 text-xl font-bold transition-all ${
                        selectedAnswer === opt 
                        ? (isCorrect ? "bg-green-100 border-green-500 text-green-700" : "bg-red-100 border-red-500 text-red-700")
                        : "border-gray-100 hover:border-blue-400"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl text-center shadow-2xl">
            <h2 className="text-4xl font-black mb-6">النتيجة النهائية</h2>
            <div className="text-6xl font-black text-blue-600 mb-10">{score} من {questions.length}</div>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => {
                  setCurrentQuestion(0);
                  setScore(0);
                  setShowResult(false);
                  setSelectedAnswer(null);
                  setIsCorrect(null);
                }} 
                className="bg-blue-600 text-white py-4 rounded-2xl font-bold text-xl"
              >
                إعادة الاختبار
              </button>
              <Link href="/units" className="bg-slate-800 text-white py-4 rounded-2xl font-bold text-xl block text-center no-underline">
                العودة للوحدات
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}