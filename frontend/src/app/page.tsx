import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, Button } from '@/components/ui/BaseComponents';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-primary-green text-white py-24 overflow-hidden">
          <div className="absolute inset-0 bg-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
                كشافة الإمام المهدي (عج)
                <br />
                <span className="text-accent-yellow">فوج العماد حورتعلا</span>
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto">
                نحو جيل رسالي، واعد، ومسؤول. نبني الإنسان لخدمة المجتمع والوطن.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/register" className="btn btn-accent text-lg px-8 py-4">انضم إلينا</Link>
                <Link href="/about" className="btn border-2 border-white text-white hover:bg-white hover:text-primary-green text-lg px-8 py-4">
                  اكتشف المزيد
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 -mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'كشفي', value: '+٥٠٠' },
                { label: 'قائد', value: '+٤٠' },
                { label: 'ورشة سنوياً', value: '+١٠٠' },
                { label: 'سنوات من العطاء', value: '+٢٥' },
              ].map((stat, idx) => (
                <Card key={idx} className="text-center">
                  <div className="text-3xl font-bold text-primary-green mb-2">{stat.value}</div>
                  <div className="text-dark-text font-semibold">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features/Activities */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl mb-4">نشاطاتنا وبرامجنا</h2>
              <p className="text-gray-600">نقدم مجموعة متنوعة من البرامج التي تهدف إلى تطوير مهارات الشباب</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <div className="text-4xl mb-4">🏕️</div>
                <h3 className="text-2xl mb-3">المخيمات الصيفية</h3>
                <p className="text-gray-600 mb-6">تجربة حياة الخلاء وتعلم مهارات البقاء والاعتماد على النفس في أحضان الطبيعة.</p>
                <Link href="/workshops" className="text-primary-green font-bold hover:underline">عرض التفاصيل ←</Link>
              </Card>
              <Card>
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="text-2xl mb-3">الورش التدريبية</h3>
                <p className="text-gray-600 mb-6">دورات في الإسعافات الأولية، المهارات التقنية، والقيادة الكشفية المتميزة.</p>
                <Link href="/workshops" className="text-primary-green font-bold hover:underline">عرض التفاصيل ←</Link>
              </Card>
              <Card>
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-2xl mb-3">الخدمة المجتمعية</h3>
                <p className="text-gray-600 mb-6">مبادرات تطوعية لخدمة أهلنا في حورتعلا وتعزيز روح التكافل الاجتماعي.</p>
                <Link href="/about" className="text-primary-green font-bold hover:underline">عرض التفاصيل ←</Link>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-cream">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Card className="bg-secondary-purple text-white p-12">
              <h2 className="text-4xl mb-6 text-white">هل أنت مستعد للمغامرة؟</h2>
              <p className="text-xl mb-10 opacity-90">كن جزءاً من عائلتنا الكشفية وساهم في بناء مستقبل أفضل.</p>
              <Link href="/register" className="btn btn-accent text-lg px-10">سجل الآن كعضو جديد</Link>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
