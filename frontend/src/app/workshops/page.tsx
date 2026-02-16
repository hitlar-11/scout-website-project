import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, Badge, Button } from '@/components/ui/BaseComponents';
import Link from 'next/link';

// In a real app, this would be a server component fetching from the Express API
const workshops = [
  {
    id: 1,
    title: "ورشة الإسعافات الأولية",
    description: "تعلم أساسيات الإسعافات الأولية وكيفية التعامل مع الحالات الطارئة.",
    date: "2026-03-15",
    category: "صحي",
    image: "🚑"
  },
  {
    id: 2,
    title: "مهارات البرمجة للمبتدئين",
    description: "مقدمة في عالم البرمجة وتطوير المواقع الإلكترونية.",
    date: "2026-03-20",
    category: "تقني",
    image: "💻"
  },
  {
    id: 3,
    title: "فن القيادة الكشفية",
    description: "تطوير المهارات القيادية وفن التعامل مع المجموعات.",
    date: "2026-04-05",
    category: "قيادي",
    image: "⚜️"
  }
];

export default function WorkshopsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4">الورش التدريبية</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              اكتشف مجموعة واسعة من الورش والبرامج التدريبية المصممة لتطوير مهاراتك وقدراتك.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshops.map((workshop) => (
              <Card key={workshop.id} className="flex flex-col h-full">
                <div className="text-6xl mb-6 text-center py-8 bg-gray-50 rounded-xl">
                  {workshop.image}
                </div>
                <div className="flex justify-between items-start mb-4">
                  <Badge className="bg-primary-green/10 text-primary-green">
                    {workshop.category}
                  </Badge>
                  <span className="text-sm text-gray-500">{workshop.date}</span>
                </div>
                <h3 className="text-2xl mb-3">{workshop.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow">
                  {workshop.description}
                </p>
                <Link href={`/workshops/${workshop.id}`} className="btn btn-primary w-full">
                  عرض التفاصيل
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
