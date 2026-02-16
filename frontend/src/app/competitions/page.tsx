import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, Badge, Button } from '@/components/ui/BaseComponents';

const competitions = [
  {
    id: 1,
    title: "مسابقة حفظ القرآن الكريم",
    description: "مسابقة سنوية لحفظ وتجويد القرآن الكريم لجميع الفئات العمرية مع جوائز قيمة للمراكز الأولى.",
    deadline: "١ نيسان ٢٠٢٦",
    prize: "رحلة عمرة + جوائز نقدية",
    status: "نشط",
    timeLeft: "٤٥ يوم"
  },
  {
    id: 2,
    title: "أفضل مبادرة بيئية",
    description: "قدم مشروعك المبتكر لحماية البيئة في بلدة حورتعلا. المسابقة مفتوحة لجميع الوحدات الكشفية.",
    deadline: "١٥ نيسان ٢٠٢٦",
    prize: "تمويل المشروع + درع التميز",
    status: "نشط",
    timeLeft: "٥٩ يوم"
  }
];

export default function CompetitionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4 font-serif">المسابقات</h1>
            <p className="text-gray-600">شارك، نافس، واربح مع فوج العماد</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {competitions.map((comp) => (
              <Card key={comp.id} className="relative overflow-hidden border-t-4 border-accent-yellow">
                <div className="absolute top-4 left-4">
                  <Badge className="bg-green-100 text-green-700">مفتوح الآن</Badge>
                </div>
                <h2 className="text-2xl font-bold mb-4 mt-4">{comp.title}</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">{comp.description}</p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🏆</span>
                    <div>
                      <div className="text-xs text-gray-500">الجائزة</div>
                      <div className="font-bold text-primary-green">{comp.prize}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">📅</span>
                    <div>
                      <div className="text-xs text-gray-500">آخر موعد للتقديم</div>
                      <div className="font-bold">{comp.deadline}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">⏳</span>
                    <div>
                      <div className="text-xs text-gray-500">الوقت المتبقي</div>
                      <div className="font-bold text-secondary-purple">{comp.timeLeft}</div>
                    </div>
                  </div>
                </div>
                
                <Button variant="primary" className="w-full py-3">شارك في المسابقة</Button>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
