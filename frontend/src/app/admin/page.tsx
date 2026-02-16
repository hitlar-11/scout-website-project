import { Card } from '@/components/ui/BaseComponents';

export default function AdminDashboard() {
  const stats = [
    { label: 'إجمالي الأعضاء', value: '٥٢٤', color: 'text-blue-600' },
    { label: 'الورش القائمة', value: '١٢', color: 'text-green-600' },
    { label: 'طلبات الانتساب', value: '٨', color: 'text-orange-600' },
    { label: 'المسابقات النشطة', value: '٣', color: 'text-purple-600' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 font-serif">نظرة عامة</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <div className="text-gray-500 text-sm font-semibold mb-2">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-xl font-bold mb-6">آخر طلبات الانتساب</h3>
          <div className="space-y-4">
            {[
              { name: 'يوسف خليل', date: 'منذ ساعتين', status: 'قيد الانتظار' },
              { name: 'محمد حمادة', date: 'منذ ٥ ساعات', status: 'قيد الانتظار' },
              { name: 'فاطمة مرتضى', date: 'أمس', status: 'قيد الانتظار' },
            ].map((reg, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-bold">{reg.name}</div>
                  <div className="text-xs text-gray-500">{reg.date}</div>
                </div>
                <button className="text-primary-green font-bold text-sm">مراجعة</button>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-bold mb-6">النشاطات القادمة</h3>
          <div className="space-y-4">
            {[
              { title: 'ورشة الإسعافات', date: '١٥ آذار', type: 'ورشة' },
              { title: 'مسابقة القرآن', date: '١ نيسان', type: 'مسابقة' },
              { title: 'مخيم الربيع', date: '١٠ نيسان', type: 'مخيم' },
            ].map((activity, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-bold">{activity.title}</div>
                  <div className="text-xs text-gray-500">{activity.date}</div>
                </div>
                <span className="bg-primary-green/10 text-primary-green px-2 py-1 rounded text-xs font-bold">
                  {activity.type}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
