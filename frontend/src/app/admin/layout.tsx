import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const menuItems = [
    { name: 'الرئيسية', icon: '📊', href: '/admin' },
    { name: 'الورش', icon: '🎓', href: '/admin/workshops' },
    { name: 'المسابقات', icon: '🏆', href: '/admin/competitions' },
    { name: 'القصص', icon: '📝', href: '/admin/stories' },
    { name: 'الأعضاء الجدد', icon: '👤', href: '/admin/registrations' },
    { name: 'العودة للموقع', icon: '🏠', href: '/' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-green text-white hidden md:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold font-serif">لوحة التحكم</h2>
          <p className="text-sm opacity-70">إدارة فوج العماد</p>
        </div>
        <nav className="mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-4 px-6 py-4 hover:bg-white/10 transition-colors border-r-4 border-transparent hover:border-accent-yellow"
            >
              <span>{item.icon}</span>
              <span className="font-semibold">{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <div className="font-bold text-lg">أهلاً، القائد علي</div>
          <button className="text-red-600 font-semibold">تسجيل الخروج</button>
        </header>
        <div className="p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
