"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function ExamPage() {
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 text-right" dir="rtl">
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        {!finished ? (
          <div>
            <h1 className="text-3xl font-bold text-blue-800 mb-8">اختبار التربية الزراعية</h1>
            <div className="space-y-6">
              <p className="text-xl font-medium">س1: ما هو نوع التربة في وادي النيل؟</p>
              <button onClick={() => {setScore(1); setFinished(true);}} className="w-full p-4 border-2 rounded-xl hover:bg-blue-50 text-right">طينية خصبة</button>
              <button onClick={() => setFinished(true)} className="w-full p-4 border-2 rounded-xl hover:bg-blue-50 text-right">رملية جافة</button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">النتيجة: {score}/1</h2>
            <Link href="/units" className="bg-blue-600 text-white px-8 py-3 rounded-xl">الرجوع للوحدات</Link>
          </div>
        )}
      </div>
    </div>
  );
}