import Link from 'next/link'

const categories = [
  {
    id: 'entrepreneurs',
    name: 'رواد الأعمال',
    description: 'شاركنا أفكارك وطموحاتك الريادية',
    icon: '🚀',
    color: 'bg-blue-100'
  },
  {
    id: 'health_fitness',
    name: 'الصحة واللياقة',
    description: 'اهتماماتك الصحية وأهداف اللياقة',
    icon: '🏃',
    color: 'bg-green-100'
  },
  {
    id: 'job_seekers',
    name: 'الباحثون عن عمل',
    description: 'تحديات التوظيف واحتياجات التطوير',
    icon: '💼',
    color: 'bg-purple-100'
  },
  {
    id: 'students_academics',
    name: 'الطلاب والأكاديميون',
    description: 'الاحتياجات التعليمية والبحثية',
    icon: '📚',
    color: 'bg-yellow-100'
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* الهيدر */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">ر</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-800">منصة رأي</h1>
                <p className="text-gray-600">Ray Platform</p>
              </div>
            </div>
            <nav className="flex space-x-6 space-x-reverse">
              <Link href="/login" className="text-gray-700 hover:text-blue-800 transition-colors">
                تسجيل الدخول
              </Link>
              <Link href="/register" className="bg-blue-800 text-white px-6 py-2 rounded-lg hover:bg-blue-900 transition-colors">
                إنشاء حساب
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* القسم الرئيسي */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            صوتك يهمنا، ورأيك يصنع الفرق
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            منصة رأي تجمع آراء المجتمع السعودي لتحويلها إلى رؤى قابلة للتنفيذ. 
            شارك في استبياناتنا وساهم في بناء مستقبل أفضل.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/surveys/entrepreneurs/simple" 
              className="bg-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-900 transition-colors"
            >
              ابدأ الاستبيان
            </Link>
            <button className="border-2 border-blue-800 text-blue-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-800 hover:text-white transition-colors">
              تعرف أكثر
            </button>
          </div>
        </div>

        {/* فئات الاستبيانات */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            اختر فئتك وشارك برأيك
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/surveys/${category.id}/simple`}
                className="block"
              >
                <div className={`${category.color} rounded-xl p-6 hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-blue-800`}>
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* المميزات */}
        <section className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            لماذا تختار منصة رأي؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">خصوصية تامة</h3>
              <p className="text-gray-600">بياناتك محمية ولا نشاركها مع أحد</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">استبيانات سريعة</h3>
              <p className="text-gray-600">2-4 دقائق فقط لإكمال الاستبيان</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎁</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">مكافآت وحوافز</h3>
              <p className="text-gray-600">اكسب نقاطاً وشارك في السحوبات</p>
            </div>
          </div>
        </section>
      </main>

      {/* الفوتر */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400">
            <p>© 2024 منصة رأي. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}