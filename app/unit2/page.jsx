import React from 'react';
import Link from 'next/link';

export default function Unit1Lesson1() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* مسار التنقل العلوي */}
        <nav className="mb-8 text-sm flex items-center gap-2 text-gray-500">
          <Link href="/units" className="hover:text-green-600">الوحدات</Link>
          <span>/</span>
          <Link href="/units/unit1" className="hover:text-green-600">الوحدة الأولى</Link>
          <span>/</span>
          <span className="text-green-700 font-bold">الدرس الأول</span>
        </nav>

        {/* عنوان الدرس */}
        <header className="mb-10 border-r-8 border-amber-500 pr-6">
          <h1 className="text-4xl font-extrabold text-green-900 mb-2">الخصائص الطبيعية للبيئة الزراعية</h1>
          <p className="text-lg text-green-700 font-medium">مشروع Agriculture Homework - دراسة مقومات الزراعة في مصر</p>
        </header>

        {/* محتوى الشرح المفصل */}
        <article className="space-y-8 text-gray-800">
          
          {/* قسم السطح */}
          <section className="bg-green-50 p-8 rounded-3xl shadow-sm border border-green-100">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-3">
              <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
              السطح في البيئة الزراعية
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-xl border border-green-200">
                <h3 className="font-bold text-green-700 mb-2">الوادي والدلتا:</h3>
                <p>تتميز باستواء السطح وعدم وجود تضاريس مرتفعة، مما يسهل قيام الزراعة.</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-green-200">
                <h3 className="font-bold text-green-700 mb-2">منخفض الفيوم:</h3>
                <p>تظهر فيه الأرض على شكل <strong>مدرجات واسعة</strong>، ولذلك تستخدم السواقي لرفع المياه.</p>
              </div>
            </div>
          </section>

          {/* قسم المناخ */}
          <section className="p-8 border-2 border-gray-50 rounded-3xl bg-white shadow-sm">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-3">
              <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
              المناخ
            </h2>
            <p className="leading-relaxed text-lg mb-4">
              يتميز مناخ مصر بالاعتدال بصورة عامة مع وجود بعض الخصائص:
            </p>
            <ul className="list-disc list-inside space-y-2 pr-4">
              <li>ارتفاع درجة الحرارة صيفاً واعتدالها شتاءً.</li>
              <li>قلة سقوط الأمطار (لذلك نعتمد على نهر النيل).</li>
            </ul>
          </section>

          {/* قسم التربة */}
          <section className="bg-amber-50 p-8 rounded-3xl border-r-8 border-amber-500 shadow-sm">
            <h2 className="text-2xl font-bold text-amber-800 mb-4 flex items-center gap-3">
              <span className="bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
              التربة (مهم جداً)
            </h2>
            <p className="leading-relaxed text-lg">
              تربة الوادي والدلتا ومنخفض الفيوم هي <strong>تربة طينية خصبة</strong> جلبها نهر النيل عبر آلاف السنين. 
              تتكون من نسبة كبيرة من الصلصال ونسبة أقل من الرمال.
            </p>
          </section>

        </article>

        {/* أزرار التنقل التفاعلية */}
        <footer className="mt-16 flex justify-between items-center border-t border-gray-100 pt-10">
          <Link href="/units" className="bg-gray-100 text-gray-700 px-10 py-3 rounded-2xl font-bold hover:bg-gray-200 transition-all">
            العودة للوحدات
          </Link>
          <Link href="/units/unit1/lesson2" className="bg-green-600 text-white px-10 py-3 rounded-2xl font-bold hover:bg-green-700 shadow-lg transition-transform hover:scale-105">
            الدرس التالي: سكان البيئة الزراعية ←
          </Link>
        </footer>
      </div>
    </div>
  );
}