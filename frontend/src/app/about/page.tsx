import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/BaseComponents';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow bg-white">
        {/* Header */}
        <section className="bg-primary-green text-white py-20 text-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl mb-6 font-serif">من نحن</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
              فوج العماد حورتعلا هو أحد أفواج كشافة الإمام المهدي (عج)، تأسس ليكون منارة للتربية والعمل التطوعي في منطقة البقاع.
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="bg-cream border-r-8 border-accent-yellow">
                <h2 className="text-3xl mb-6 text-primary-green">رؤيتنا</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  أن نكون النموذج الرائد في بناء الشخصية المتكاملة للناشئة، الملتزمة بالقيم الإيمانية والوطنية، والمتميزة بالمهارات الكشفية والقيادية التي تمكنها من مواجهة تحديات المستقبل.
                </p>
              </Card>
              <Card className="bg-cream border-r-8 border-secondary-purple">
                <h2 className="text-3xl mb-6 text-primary-green">رسالتنا</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  العمل على تنمية قدرات الأطفال والشباب روحياً وعقلياً وجسدياً واجتماعياً، من خلال برامج تربوية وكشفية متنوعة، تعزز روح المواطنة الصالحة والخدمة العامة في مجتمعنا.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Leaders Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl mb-4 font-serif">قادة الفوج</h2>
              <p className="text-gray-600">نخبة من القادة المتفانين في خدمة الرسالة الكشفية</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'القائد علي أحمد', role: 'عميد الفوج', icon: '⚜️' },
                { name: 'القائد حسين محمد', role: 'مسؤول التدريب', icon: '🎓' },
                { name: 'القائد حسن رضا', role: 'مسؤول الأنشطة', icon: '🏕️' },
                { name: 'القائد عباس يوسف', role: 'المسؤول المالي', icon: '📊' },
              ].map((leader, idx) => (
                <Card key={idx} className="text-center">
                  <div className="w-24 h-24 bg-primary-green/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                    {leader.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-primary-green font-semibold text-sm">{leader.role}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
