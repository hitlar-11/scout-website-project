import Link from 'next/link';
import { Card, Button } from '@/components/ui/BaseComponents';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold text-primary-green font-serif">فوج العماد</Link>
          <h1 className="text-2xl mt-4 font-bold">تسجيل الدخول</h1>
          <p className="text-gray-600 mt-2">أهلاً بك مجدداً في بوابة القادة والأعضاء</p>
        </div>
        
        <Card>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 outline-none transition-all"
                placeholder="example@mail.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary-green" />
                <span>تذكرني</span>
              </label>
              <a href="#" className="text-primary-green font-bold hover:underline">نسيت كلمة المرور؟</a>
            </div>
            <Link href="/admin" className="btn btn-primary w-full py-3">
              دخول
            </Link>
          </form>
        </Card>
        
        <p className="text-center mt-8 text-gray-600">
          ليس لديك حساب؟ <Link href="/register" className="text-primary-green font-bold hover:underline">سجل كعضو جديد</Link>
        </p>
      </div>
    </div>
  );
}
