import React from 'react';
import Link from 'next/link';

export default function UnitsPage() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-green-900 mb-10 text-center">وحدات المنهج</h1>
        
        <div className="grid gap-8">
          {/* الوحدة الأولى */}
          <div className="bg-green-50 p-6 rounded-3xl border-2 border-green-200 shadow-sm">
            <h2 className="text-2xl font-bold text-green-800 mb-4 text-right">الوحدة الأولى: البيئة الزراعية</h2>
            <div className="flex gap-4">
              <Link href="/unit1/lesson1" className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-all">الدرس الأول</Link>
              <Link href="/unit1/lesson2" className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-all">الدرس الثاني</Link>
            </div>
          </div>

          {/* الوحدة الثانية */}
          <div className="bg-amber-50 p-6 rounded-3xl border-2 border-amber-200 shadow-sm">
            <h2 className="text-2xl font-bold text-amber-800 mb-4 text-right">الوحدة الثانية: الأنشطة الاقتصادية</h2>
            <div className="flex gap-4">
              <Link href="/unit2/lesson1" className="bg-amber-600 text-white px-6 py-2 rounded-xl hover:bg-amber-700 transition-all">الدرس الأول</Link>
              <Link href="/unit2/lesson2" className="bg-amber-600 text-white px-6 py-2 rounded-xl hover:bg-amber-700 transition-all">الدرس الثاني</Link>
            </div>
          </div>
        </div>

        {/* زر الذهاب للاختبار */}
        <div className="mt-12 text-center">
          <Link href="/exam" className="inline-block bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-700 transition-all">
            ذهاب إلى الاختبار النهائي 📝
          </Link>
        </div>
      </div>
    </div>
  );
}