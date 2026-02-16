import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, Badge } from '@/components/ui/BaseComponents';
import Link from 'next/link';

const stories = [
  {
    id: 1,
    title: "قصة نجاح مخيم العماد",
    excerpt: "كان مخيم العماد تجربة لا تنسى لجميع الكشافة حيث تعلموا مهارات البقاء والعمل الجماعي في ظروف صعبة...",
    date: "١٠ شباط ٢٠٢٦",
    author: "القائد علي",
    category: "مخيمات"
  },
  {
    id: 2,
    title: "كيف غيرت الكشفية حياتي؟",
    excerpt: "يروي الكشفي محمد تجربته مع الفوج وكيف ساعدته الأنشطة الكشفية على بناء ثقته بنفسه وتطوير مهاراته الاجتماعية...",
    date: "٥ شباط ٢٠٢٦",
    author: "محمد خليل",
    category: "تجارب"
  },
  {
    id: 3,
    title: "مبادرة حورتعلا الخضراء",
    excerpt: "قام كشافة الفوج بحملة تشجير واسعة في البلدة بالتعاون مع البلدية، تهدف إلى زيادة المساحات الخضراء...",
    date: "١ شباط ٢٠٢٦",
    author: "القائد حسين",
    category: "خدمة مجتمعية"
  }
];

export default function StoriesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4 font-serif">قصصنا</h1>
            <p className="text-gray-600">مقالات وتجارب من قلب العمل الكشفي</p>
          </div>

          <div className="space-y-8">
            {stories.map((story) => (
              <Card key={story.id} className="flex flex-col md:flex-row gap-8 p-8">
                <div className="md:w-1/3 h-48 bg-primary-green/5 rounded-xl flex items-center justify-center text-5xl">
                  📝
                </div>
                <div className="md:w-2/3">
                  <div className="flex items-center gap-4 mb-3">
                    <Badge className="bg-secondary-purple/10 text-secondary-purple">{story.category}</Badge>
                    <span className="text-sm text-gray-500">{story.date}</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 hover:text-primary-green transition-colors">
                    <Link href={`/stories/${story.id}`}>{story.title}</Link>
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{story.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold">بواسطة: {story.author}</span>
                    <Link href={`/stories/${story.id}`} className="text-primary-green font-bold hover:underline">إقرأ المزيد ←</Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
