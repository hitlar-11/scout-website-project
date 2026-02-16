import Link from 'next/link';
import { Card, Button } from '@/components/ui/BaseComponents';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold text-primary-green font-serif">فوج العماد</Link>
          <h1 className="text-2xl mt-4 font-bold">طلب انتساب جديد</h1>
          <p className="text-gray-600 mt-2">انضم إلى مسيرة العطاء والتميز في كشافة الإمام المهدي</p>
        </div>
        
        <Card>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الثلاثي</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="الاسم الكامل" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">تاريخ الولادة</label>
              <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
              <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="70 000 000" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">السكن</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="الحي / الشارع" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="example@mail.com" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور</label>
              <input type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="••••••••" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">تأكيد كلمة المرور</label>
              <input type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-green" placeholder="••••••••" />
            </div>
            <div className="md:col-span-2">
              <Button variant="primary" className="w-full py-3">إرسال طلب الانتساب</Button>
            </div>
          </form>
        </Card>
        
        <p className="text-center mt-8 text-gray-600">
          لديك حساب بالفعل؟ <Link href="/login" className="text-primary-green font-bold hover:underline">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
}
