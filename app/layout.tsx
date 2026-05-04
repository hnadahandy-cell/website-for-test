import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-white min-h-screen text-right">
        {/* شريط التنقل العلوي - هيدر احترافي */}
        <nav className="bg-green-600 text-white p-4 shadow-lg flex justify-between items-center px-8">
          <div className="font-bold text-2xl flex items-center gap-2">
            <span>🌿</span> Green App
          </div>
          <div className="flex gap-6 font-medium">
            <a href="/" className="hover:text-green-200 transition-colors">الرئيسية</a>
            <a href="/about" className="hover:text-green-200 transition-colors">عن المنصة</a>
            <a href="/units" className="hover:text-green-200 transition-colors">الوحدات</a>
          </div><a href="/about" className="hover:text-green-200 transition-colors">الاختبارات</a>
        </nav>

        {/* محتوى الصفحة */}
        <main className="container mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}