import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, Button } from '@/components/ui/BaseComponents';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4 font-serif">تواصل معنا</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">نحن هنا للإجابة على استفساراتكم واقتراحاتكم. لا تترددوا في التواصل معنا.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-primary-green text-white">
                <h3 className="text-xl font-bold mb-4">معلومات الاتصال</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">📍</span>
                    <div>
                      <div className="font-bold">العنوان</div>
                      <div className="text-sm opacity-80">حورتعلا، البقاع، لبنان</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">📞</span>
                    <div>
                      <div className="font-bold">الهاتف</div>
                      <div className="text-sm opacity-80">+961 XX XXX XXX</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <div className="font-bold">البريد الإلكتروني</div>
                      <div className="text-sm opacity-80">info@scout-emad.org</div>
                    </div>
                  </div>
                </div>
              </Card>
              
              <Card>
                <h3 className="text-xl font-bold mb-4">ساعات العمل</h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>السبت - الأربعاء:</span>
                    <span className="font-bold">4:00 م - 8:00 م</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الخميس:</span>
                    <span className="font-bold">عطلة</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الجمعة:</span>
                    <span className="font-bold">9:00 ص - 1:00 م</span>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">الاسم</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="اسمه الكريم" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="example@mail.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">الموضوع</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="كيف يمكننا مساعدتك؟" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">الرسالة</label>
                    <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="اكتب رسالتك هنا..."></textarea>
                  </div>
                  <Button variant="primary" className="w-full md:w-auto px-12 py-3">إرسال الرسالة</Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
