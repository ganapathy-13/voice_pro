import React from 'react';
import { MessageSquare, Clock, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-white/10 p-8 md:p-12">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/30 rounded-full blur-3xl"></div>
                <div className="relative z-10 max-w-2xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        Good Evening, Grace.
                    </h1>
                    <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                        Ready to continue your journey? Your AI therapist is ready to listen, helping you find clarity and calm in your day.
                    </p>
                    <Link
                        to="/chat"
                        className="inline-flex items-center gap-2 bg-white text-dark font-bold py-3 px-8 rounded-full hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
                    >
                        Start New Session <ArrowRight size={20} />
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: Clock, label: "Total Time", value: "4h 12m", color: "text-blue-400", bg: "bg-blue-500/10" },
                    { icon: MessageSquare, label: "Sessions", value: "8", color: "text-pink-400", bg: "bg-pink-500/10" },
                    { icon: TrendingUp, label: "Mood Shift", value: "+14%", color: "text-green-400", bg: "bg-green-500/10" }
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white/5 backdrop-blur-md border border-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                        <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
                            <stat.icon className={stat.color} size={24} />
                        </div>
                        <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                        <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Recent Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Quick Actions */}
                <div className="bg-surface/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Calendar size={20} className="text-primary" /> Recent Sessions
                    </h2>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-dark/40 border border-white/5 hover:border-white/10 transition-colors group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <MessageSquare size={18} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-200">Session #{50 - i}</h4>
                                        <p className="text-xs text-slate-500">Feb {10 - i}, 2026 • 15 mins</p>
                                    </div>
                                </div>
                                <div className="px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-xs text-slate-400">
                                    Calm
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Daily Tip */}
                <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-xl border border-white/5 rounded-3xl p-8 flex flex-col justify-center">
                    <h2 className="text-xl font-bold mb-4 text-pink-200">Daily Reflection</h2>
                    <blockquote className="text-xl italic text-slate-300 mb-6">
                        "The only way out is through. Trust the process of your own healing."
                    </blockquote>
                    <div className="mt-auto flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-pink-500/20 flex items-center justify-center">
                            <div className="h-3 w-3 rounded-full bg-pink-500 animate-pulse"></div>
                        </div>
                        <span className="text-sm text-pink-300 font-medium">AI Therapist Tip</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
