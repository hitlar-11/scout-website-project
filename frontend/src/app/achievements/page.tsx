import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/BaseComponents';

const achievements = [
  { year: "٢٠٢٥", title: "وسام التميز الكشفي", description: "حصل الفوج على وسام التميز من مفوضية البقاع كأفضل فوج في الأنشطة التربوية." },
  { year: "٢٠٢٤", title: "المركز الأول في مسابقة الإسعاف", description: "فاز فريق الجوالة بالمركز الأول في المسابقة السنوية للإسعافات الأولية على مستوى المنطقة." },
  { year: "٢٠٢٣", title: "درع الخدمة المجتمعية", description: "تكريم من بلدية حورتعلا للفوج تقديراً لجهوده في خدمة المجتمع المحلي خلال الأزمات." },
  { year: "٢٠٢٢", title: "تأسيس فرقة الموسيقى", description: "إنجاز كبير بتأسيس فرقة الموسيقى الكشفية الخاصة بالفوج وتجهيزها بالكامل." },
];

export default function AchievementsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4 font-serif">إنجازاتنا</h1>
            <p className="text-gray-600">محطات فخر في تاريخ فوج العماد حورتعلا</p>
          </div>

          <div className="relative border-r-2 border-primary-green/20 pr-8 mr-4 space-y-12">
            {achievements.map((item, idx) => (
              <div key={idx} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -right-10 top-0 w-4 h-4 rounded-full bg-primary-green border-4 border-white shadow-sm"></div>
                
                <Card>
                  <div className="text-primary-green font-bold text-xl mb-2">{item.year}</div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
