import React from 'react';
import Link from 'next/link';

export default function Unit2Lesson1() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-green-900 mb-8 border-b-4 border-green-600 pb-2">الأنشطة الاقتصادية</h1>
        <div className="grid gap-6">
          <div className="p-6 bg-green-50 rounded-xl shadow-sm">
            <h3 className="font-bold text-green-800">الزراعة وتربية الحيوان:</h3>
            <p>يعمل معظم السكان في الزراعة وتربية الأبقار والجاموس والأغنام.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-xl shadow-sm">
            <h3 className="font-bold text-green-800">صيد الأسماك:</h3>
            <p>يتم الصيد من نهر النيل والترع والمزارع السمكية.</p>
          </div>
        </div>
        <div className="mt-10">
          <Link href="/unit2/lesson2" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700">الدرس التالي ←</Link>
        </div>
      </div>
    </div>
  );
}