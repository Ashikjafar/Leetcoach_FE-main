import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { MOCK_USER_STATS, MOCK_TOPIC_MASTERY, MOCK_PROGRESS_DATA, MOCK_USER_ACTIVITY, CheckCircleIcon, FlameIcon, TargetIcon, TrophyIcon } from '../constants';
import { UserStats, TopicMastery, ProgressData, UserActivity } from '../types';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) => (
  <div className="bg-card p-6 rounded-xl shadow-card">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className="text-primary">{icon}</div>
    </div>
  </div>
);

const ActivityItem = ({ activity }: { activity: UserActivity }) => {
    const Icon = activity.icon;
    const color = {
        solved: 'bg-green-100 text-green-700',
        attempted: 'bg-yellow-100 text-yellow-700',
        interview: 'bg-purple-100 text-purple-700',
    }[activity.type];

    return (
        <div className="flex items-center space-x-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
            <div className="flex-grow">
                <p className="text-gray-800 font-medium">{activity.description}</p>
                <p className="text-sm text-gray-500">{activity.timestamp}</p>
            </div>
        </div>
    );
};


const ProfilePage: React.FC = () => {
  const stats: UserStats = MOCK_USER_STATS;
  const topicMastery: TopicMastery[] = MOCK_TOPIC_MASTERY;
  const progressData: ProgressData[] = MOCK_PROGRESS_DATA;
  const activities: UserActivity[] = MOCK_USER_ACTIVITY;
  const COLORS = ['#6d28d9', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Profile Header */}
      <div className="bg-card p-6 rounded-xl shadow-card flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <img src="https://picsum.photos/100/100" alt="User Avatar" className="w-24 h-24 rounded-full border-4 border-primary" />
        <div>
            <h1 className="text-3xl font-bold text-gray-900">Alex Doe</h1>
            <p className="text-gray-500">Pro Member</p>
            <Link to="/settings" className="text-sm text-primary hover:underline mt-1 inline-block">Edit Profile</Link>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Problems Solved" value={stats.solved} icon={<CheckCircleIcon className="w-8 h-8"/>} />
        <StatCard title="Current Streak" value={`${stats.streak} days`} icon={<FlameIcon className="w-8 h-8"/>} />
        <StatCard title="Accuracy" value={`${stats.accuracy}%`} icon={<TargetIcon className="w-8 h-8"/>} />
        <StatCard title="Global Ranking" value={`#${stats.ranking}`} icon={<TrophyIcon className="w-8 h-8"/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Charts */}
        <div className="lg:col-span-2 bg-card p-6 rounded-xl shadow-card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Progress Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#e5e7eb', borderRadius: '0.5rem' }} />
              <Legend />
              <Line type="monotone" dataKey="solved" stroke="#6d28d9" strokeWidth={2} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1 bg-card p-6 rounded-xl shadow-card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {activities.map(activity => (
                <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </div>
      
       {/* Topic Mastery */}
       <div className="bg-card p-6 rounded-xl shadow-card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Topic Mastery</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={topicMastery} dataKey="solved" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                {topicMastery.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#e5e7eb', borderRadius: '0.5rem' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
    </div>
  );
};

export default ProfilePage;