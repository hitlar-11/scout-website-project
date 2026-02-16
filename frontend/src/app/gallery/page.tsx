import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/BaseComponents';

const albums = [
  { id: 1, title: "مخيم الربيع ٢٠٢٥", count: 24, date: "نيسان ٢٠٢٥", cover: "🏕️" },
  { id: 2, title: "ورشة الإسعافات", count: 12, date: "آذار ٢٠٢٥", cover: "🚑" },
  { id: 3, title: "نشاط يوم الشهيد", count: 45, date: "تشرين الثاني ٢٠٢٤", cover: "🕯️" },
  { id: 4, title: "دورة القادة الصيفية", count: 30, date: "آب ٢٠٢٤", cover: "🎓" },
  { id: 5, title: "احتفال المولد النبوي", count: 18, date: "أيلول ٢٠٢٤", cover: "🕌" },
  { id: 6, title: "المسيرة العاشورائية", count: 56, date: "تموز ٢٠٢٤", cover: "🏴" },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4 font-serif">معرض الصور</h1>
            <p className="text-gray-600">لحظات لا تنسى من مسيرة فوج العماد حورتعلا</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album) => (
              <Card key={album.id} className="p-0 overflow-hidden group cursor-pointer">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
                  {album.cover}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-primary-green font-bold">{album.date}</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">{album.count} صورة</span>
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-primary-green transition-colors">{album.title}</h3>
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
