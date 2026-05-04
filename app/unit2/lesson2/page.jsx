import React from 'react';
import Link from 'next/link';

export default function Unit2Lesson2() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto text-right">
        <h1 className="text-3xl font-bold text-red-800 mb-8 border-b-4 border-red-500 pb-2">مشكلات البيئة الزراعية</h1>
        <ul className="space-y-4 text-xl">
          <li className="p-4 border-r-4 border-red-500 bg-red-50">1. تناقص الأراضي الزراعية (بسبب الزحف العمراني).</li>
          <li className="p-4 border-r-4 border-red-500 bg-red-50">2. الصرف الزراعي الزائد.</li>
          <li className="p-4 border-r-4 border-red-500 bg-red-50">3. التلوث البيئي للتربة.</li>
        </ul>
        <div className="mt-12 text-center">
          <Link href="/exam" className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold shadow-lg">انتقل للاختبار النهائي 📝</Link>
        </div>
      </div>
    </div>
  );
}