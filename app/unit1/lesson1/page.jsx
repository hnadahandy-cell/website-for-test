import React from 'react';
import Link from 'next/link';

export default function Unit1Lesson1() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 border-r-8 border-amber-500 pr-6">
          <h1 className="text-4xl font-bold text-green-900">الخصائص الطبيعية للبيئة الزراعية</h1>
        </header>
        <div className="space-y-6 text-lg">
          <div className="p-6 bg-green-50 rounded-2xl">
            <h3 className="font-bold text-green-800 mb-2">السطح:</h3>
            <p>يتميز الوادي والدلتا باستواء السطح، بينما منخفض الفيوم يظهر على شكل مدرجات واسعة.</p>
          </div>
          <div className="p-6 bg-amber-50 rounded-2xl">
            <h3 className="font-bold text-amber-800 mb-2">التربة:</h3>
            <p>تربة طينية خصبة جلبها نهر النيل عبر آلاف السنين، وتتكون من نسبة كبيرة من الصلصال.</p>
          </div>
        </div>
        <div className="mt-12 flex justify-between">
          <Link href="/units" className="text-gray-600 font-bold underline">العودة للوحدات</Link>
          <Link href="/unit1/lesson2" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold">الدرس التالي ←</Link>
        </div>
      </div>
    </div>
  );
}