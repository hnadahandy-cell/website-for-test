import React from 'react';
import Link from 'next/link';

export default function Unit1Lesson2() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* شريط التنقل العلوي */}
        <nav className="mb-8 text-sm flex items-center gap-2 text-gray-400">
          <Link href="/units" className="hover:text-green-600">الوحدات</Link>
          <span>/</span>
          <span className="text-green-700 font-bold">الدرس الثاني: السكان</span>
        </nav>

        {/* العنوان الرئيسي */}
        <header className="mb-10 border-r-8 border-green-600 pr-6">
          <h1 className="text-4xl font-extrabold text-green-900 mb-2">سكان البيئة الزراعية</h1>
          <p className="text-lg text-gray-600">دراسة نمو وتوزيع السكان في الريف المصري</p>
        </header>

        {/* محتوى الشرح */}
        <div className="space-y-8">
          {/* توزيع السكان */}
          <section className="bg-blue-50 p-8 rounded-3xl border border-blue-100 shadow-sm">
            <h2 className="text-2xl font-bold text-blue-800 mb-4 flex items-center gap-2">
              📍 مناطق تركز السكان
            </h2>
            <p className="text-xl leading-relaxed mb-4">
              يتركز سكان البيئة الزراعية في المحافظات القريبة من مجرى نهر النيل وفرعي دمياط ورشيد.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h3 className="font-bold text-blue-600 mb-1 text-lg text-right">الدلتا:</h3>
                <p>تعد من أكبر مناطق التركز السكاني في البيئة الزراعية.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h3 className="font-bold text-blue-600 mb-1 text-lg text-right">وادي النيل والفيوم:</h3>
                <p>يقل عدد السكان كلما اتجهنا جنوباً بسبب ضيق مساحة الأراضي الزراعية.</p>
              </div>
            </div>
          </section>

          {/* الزيادة السكانية */}
          <section className="p-8 bg-white border-2 border-gray-100 rounded-3xl shadow-sm">
            <h2 className="text-2xl font-bold text-green-800 mb-4 text-right">لماذا يزداد عدد سكان الريف؟</h2>
            <ul className="space-y-4 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">•</span>
                <span>بسبب كثرة الإنجاب.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">•</span>
                <span>الزواج المبكر.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">•</span>
                <span>تعدد الزوجات.</span>
              </li>
            </ul>
          </section>
        </div>

        {/* أزرار التنقل (حل مشكلة المسارات) */}
        <footer className="mt-16 flex justify-between items-center border-t pt-10">
          <Link 
            href="/unit1/lesson1" 
            className="text-gray-600 font-bold hover:text-green-600 transition-colors"
          >
            → العودة للدرس السابق
          </Link>
          
          <Link 
            href="/units" 
            className="bg-green-700 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-green-800 hover:scale-105 transition-all"
          >
            إنهاء الدرس والعودة للوحدات
          </Link>
        </footer>
      </div>
    </div>
  );
}