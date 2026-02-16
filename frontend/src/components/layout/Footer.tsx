import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-primary-green text-white pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold font-serif mb-6">كشافة الإمام المهدي</h3>
            <p className="text-gray-200 leading-relaxed">
              فوج العماد - حورتعلا. نربي أجيالاً على القيم الإسلامية والروح الكشفية والخدمة المجتمعية.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-200 hover:text-accent-yellow transition-colors">من نحن</Link></li>
              <li><Link href="/workshops" className="text-gray-200 hover:text-accent-yellow transition-colors">الورش التدريبية</Link></li>
              <li><Link href="/competitions" className="text-gray-200 hover:text-accent-yellow transition-colors">المسابقات</Link></li>
              <li><Link href="/contact" className="text-gray-200 hover:text-accent-yellow transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">اتصل بنا</h4>
            <ul className="space-y-4 text-gray-200">
              <li className="flex items-center gap-3">
                <span>📍</span> حورتعلا، البقاع، لبنان
              </li>
              <li className="flex items-center gap-3">
                <span>📞</span> +961 XX XXX XXX
              </li>
              <li className="flex items-center gap-3">
                <span>✉️</span> info@scout-emad.org
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-gray-300 text-sm">
          <p>© {new Date().getFullYear()} كشافة الإمام المهدي - فوج العماد حورتعلا. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
