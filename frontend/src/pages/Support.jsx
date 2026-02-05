import React from 'react';
import { ShieldAlert, Heart, Phone, Globe } from 'lucide-react';

const Support = () => {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <div className="inline-flex p-4 rounded-full bg-red-500/10 mb-6 ring-1 ring-red-500/50">
                    <Heart className="w-12 h-12 text-red-500" />
                </div>
                <h1 className="text-4xl font-bold mb-4">Support & Resources</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    You are never alone. If you are in distress or need immediate assistance, please reach out to these professional resources.
                </p>
            </div>

            {/* Emergency Card */}
            <div className="bg-red-950/30 border border-red-500/30 rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center gap-8 shadow-[0_0_50px_rgba(239,68,68,0.1)]">
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-red-200 mb-2 flex items-center gap-2">
                        <ShieldAlert className="text-red-500" /> Immediate Danger?
                    </h2>
                    <p className="text-red-200/70 mb-6">
                        If you or someone else is in immediate danger of harm, please call emergency services immediately.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold transition-colors">
                            <Phone size={20} /> Call 911 / 999
                        </button>
                        <button className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 px-6 py-3 rounded-xl font-medium transition-colors">
                            Find Local Helpline
                        </button>
                    </div>
                </div>
            </div>

            {/* Resource Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                    { title: "National Suicide Prevention", desc: "24/7, free and confidential support.", contact: "988" },
                    { title: "Crisis Text Line", desc: "Text HOME to 741741 to connect with a Counselor.", contact: "Text 741741" },
                    { title: "Veterans Crisis Line", desc: "Support for veterans and their families.", contact: "Dial 988 (Press 1)" },
                    { title: "The Trevor Project", desc: "Crisis intervention for LGBTQ youth.", contact: "1-866-488-7386" }
                ].map((res, i) => (
                    <div key={i} className="bg-surface/50 border border-white/5 p-6 rounded-2xl hover:bg-surface transition-colors group">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{res.title}</h3>
                        <p className="text-slate-400 text-sm mb-4">{res.desc}</p>
                        <div className="flex items-center gap-2 text-primary font-mono bg-primary/10 w-fit px-3 py-1 rounded-lg">
                            <Phone size={14} /> {res.contact}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <a href="#" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
                    <Globe size={16} /> View Worldwide Resources
                </a>
            </div>
        </div>
    );
};

export default Support;
