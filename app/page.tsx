import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* الجزء العلوي: تدرج ألوان أخضر احترافي وشادو خفيف */}
      <section className="bg-gradient-to-b from-green-100 to-white py-24 px-6 text-center shadow-sm">
        <h1 className="text-5xl font-extrabold text-green-900 mb-6 tracking-tight">
          منصة Green App التعليمية 🌿
        </h1>
        <p className="text-2xl text-green-800 max-w-3xl mx-auto leading-relaxed font-medium">
          مرحباً بكم، نقدم لك تجربة تعليمية حديثة لاستكشاف البيئة الزراعية في مصر.
        </p>
      </section>

      {/* قسم الوحدات: كروت بتنسيق Glassmorphism وتأثيرات حركية */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* كارت الوحدة الأولى */}
          <div className="group relative p-10 bg-white border border-green-200 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="absolute -top-6 right-8 bg-green-600 text-white px-6 py-2 rounded-full font-bold shadow-lg">
              الوحدة الأولى
            </div>
            <h2 className="text-3xl font-bold text-green-800 mb-4 mt-4 text-right">أساسيات البيئة الزراعية</h2>
            <p className="text-gray-600 text-lg text-right leading-relaxed">
              رحلة للتعرف على مفهوم البيئة الزراعية وأهميتها القصوى في حياة الإنسان المصري.
            </p>
            <div className="mt-6 flex justify-end">
              <span className="text-green-600 font-bold group-hover:translate-x-[-10px] transition-transform">تصفح الدروس ←</span>
            </div>
          </div>

          {/* كارت الوحدة الثانية */}
          <div className="group relative p-10 bg-white border border-green-200 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="absolute -top-6 right-8 bg-amber-500 text-white px-6 py-2 rounded-full font-bold shadow-lg">
              الوحدة الثانية
            </div>
            <h2 className="text-3xl font-bold text-green-800 mb-4 mt-4 text-right">الإنتاج والتحديات</h2>
            <p className="text-gray-600 text-lg text-right leading-relaxed">
              دراسة عميقة لمقومات الزراعة مثل التربة والمياه، وأبرز المشكلات التي تواجهنا وكيفية حلها.
            </p>
            <div className="mt-6 flex justify-end">
              <span className="text-green-600 font-bold group-hover:translate-x-[-10px] transition-transform">تصفح الدروس ←</span>
            </div>
          </div>

        </div>
      </section>

      {/* تذييل الصفحة */}
      <footer className="py-10 text-center text-gray-400 border-t border-gray-100 mt-10">
        تم تطوير المحتوى بناءً على خطة درس: البيئة الزراعية في مصر
      </footer>
    </div>
  );
}