import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/BaseComponents';

const leaderboard = [
  { id: 1, name: "أحمد محمد", points: 1250, rank: 1, avatar: "🥇" },
  { id: 2, name: "حسين علي", points: 1100, rank: 2, avatar: "🥈" },
  { id: 3, name: "حسن زين", points: 1050, rank: 3, avatar: "🥉" },
  { id: 4, name: "عباس رضا", points: 980, rank: 4, avatar: "👤" },
  { id: 5, name: "محمد إبراهيم", points: 920, rank: 5, avatar: "👤" },
];

export default function LeaderboardPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl mb-4 font-serif">لوحة المتصدرين</h1>
            <p className="text-gray-600">نحتفي بالمتميزين من كشافة فوج العماد حورتعلا</p>
          </div>

          {/* Podium for Top 3 */}
          <div className="flex flex-col md:flex-row items-end justify-center gap-4 mb-12">
            {/* Rank 2 */}
            <div className="order-2 md:order-1 flex-1 w-full">
              <Card className="text-center border-t-4 border-gray-300">
                <div className="text-4xl mb-2">🥈</div>
                <div className="font-bold text-xl">{leaderboard[1].name}</div>
                <div className="text-primary-green font-bold">{leaderboard[1].points} نقطة</div>
              </Card>
            </div>
            {/* Rank 1 */}
            <div className="order-1 md:order-2 flex-1 w-full">
              <Card className="text-center border-t-4 border-accent-yellow scale-105 shadow-xl">
                <div className="text-5xl mb-2">🥇</div>
                <div className="font-bold text-2xl">{leaderboard[0].name}</div>
                <div className="text-primary-green font-bold text-xl">{leaderboard[0].points} نقطة</div>
              </Card>
            </div>
            {/* Rank 3 */}
            <div className="order-3 md:order-3 flex-1 w-full">
              <Card className="text-center border-t-4 border-orange-400">
                <div className="text-4xl mb-2">🥉</div>
                <div className="font-bold text-xl">{leaderboard[2].name}</div>
                <div className="text-primary-green font-bold">{leaderboard[2].points} نقطة</div>
              </Card>
            </div>
          </div>

          {/* Ranking Table */}
          <Card className="overflow-hidden p-0">
            <table className="w-full text-right border-collapse">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-600">الترتيب</th>
                  <th className="px-6 py-4 font-bold text-gray-600">الاسم</th>
                  <th className="px-6 py-4 font-bold text-gray-600 text-left">النقاط</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leaderboard.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary-green">#{user.rank}</td>
                    <td className="px-6 py-4 flex items-center gap-3">
                      <span className="text-xl">{user.avatar}</span>
                      <span className="font-semibold">{user.name}</span>
                    </td>
                    <td className="px-6 py-4 text-left font-bold text-dark-text">{user.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
