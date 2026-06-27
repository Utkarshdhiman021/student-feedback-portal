import DashboardHeader from "../../components/common/Dashboard/DashboardHeader";
import StatCard from "../../components/common/Dashboard/StatCard";
import RecentFeedback from "../../components/common/Dashboard/RecentFeedback";
import FeedbackChart from "../../components/charts/FeedbackChart";

import { stats } from "../../data/dashboard";

function Dashboard() {
  return (
    <>
      <DashboardHeader />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.id}
            title={item.title}
            value={item.value}
            change={item.change}
          />
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <FeedbackChart />
        </div>

        <RecentFeedback />
      </div>
    </>
  );
}

export default Dashboard;