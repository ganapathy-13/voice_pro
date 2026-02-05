import React from 'react';
import { Users, Clock, Zap, TrendingUp } from 'lucide-react';

const SummaryCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-surface p-6 rounded-2xl border border-slate-700/50">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{label}</p>
                <h3 className="text-2xl font-bold text-white">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${color} bg-opacity-20`}>
                <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
            </div>
        </div>
    </div>
);

const Summary = () => {
    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Session Insights</h1>
                <p className="text-slate-400">Analysis of your recent conversations.</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <SummaryCard
                    icon={Users}
                    label="Total Sessions"
                    value="12"
                    color="bg-blue-500"
                />
                <SummaryCard
                    icon={Clock}
                    label="Avg. Duration"
                    value="18m"
                    color="bg-purple-500"
                />
                <SummaryCard
                    icon={Zap}
                    label="Emotional Shift"
                    value="+24%"
                    color="bg-green-500"
                />
                <SummaryCard
                    icon={TrendingUp}
                    label="Dominant Mood"
                    value="Calm"
                    color="bg-teal-500"
                />
            </div>

            {/* Emotion Trends (Mock Visual) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-surface p-6 rounded-2xl border border-slate-700/50">
                    <h3 className="text-xl font-bold mb-6">Emotional Trajectory</h3>
                    <div className="h-64 flex items-end gap-2 px-4 pb-4 border-b border-slate-700">
                        {[40, 60, 45, 70, 80, 65, 85, 90].map((h, i) => (
                            <div key={i} className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t-sm hover:opacity-80 transition-opacity relative group" style={{ height: `${h}%` }}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">
                                    Session {i + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 mt-4">
                        <span>Feb 01</span>
                        <span>Feb 08</span>
                    </div>
                </div>

                {/* Recent Reflections */}
                <div className="bg-surface p-6 rounded-2xl border border-slate-700/50">
                    <h3 className="text-xl font-bold mb-6">Recent Reflections</h3>
                    <div className="space-y-4">
                        {[
                            { date: "Today", text: "Felt anxious about work, but calmer after breathing exercises." },
                            { date: "Yesterday", text: "Positive progress on personal goals." },
                            { date: "Feb 02", text: "Struggled with sleep, need to focus on routine." }
                        ].map((item, i) => (
                            <div key={i} className="p-4 rounded-xl bg-dark/50 border border-slate-800">
                                <span className="text-xs font-semibold text-primary block mb-1">{item.date}</span>
                                <p className="text-sm text-slate-300">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Summary;
