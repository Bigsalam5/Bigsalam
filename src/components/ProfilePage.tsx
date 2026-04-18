import { motion } from 'motion/react';
import { 
  BadgeCheck, Info, BarChart3, GraduationCap, History, 
  ChevronLeft, ChevronRight, Lock, LayoutGrid, Clock, CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProfilePage() {
  const history = [
    {
      title: "Shadow Sovereign: Rebirth",
      meta: "Episode 12 • Final",
      progress: 80,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvetOKD8HZoLbtLk-DH9qBjiTBzgfZaRjNwOqq57rFspY-BH2a58Zk6fbzbHnoq9KeY29OGyYpwEr71US9e9HDGpC8nnDt2-BVQGD7xt8QhYqKLMO-FqcjTqcT-HcC-BdlP47_LzlgipmDIC7sUhvpHkV3rIRBHxVlR-JH_jRDAdNG1l1JjIu8pxR_eEWhWdKJz3XnUwWeKLABntouKqBl7gBbStflpGFYrXApIE49NEorym8hxCGomCPpozsmGJUeBZ25zkfXO3A"
    },
    {
      title: "Neon Protocol 2099",
      meta: "Episode 04 • 2 days ago",
      progress: 25,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCRjZcHJslzlTht_JB3hTYg5jFYnCHC0sYYG196YuzEfBHskrhxGpSsdjDL-SBgHiKRZwQNCxqfKbwzBdVbEy-LwrZ3eNrA4qAVkqCXTd8JISosMmOjL2n8BFLJYkUCUduVMui1LQNsj5tQz3_WKuxp422htHtJBUERDv83NErxgYkPFdZb-JZkoxnV8tDOep03p8KS3VYmghSRpxtDLMuFMR1XPWUjlmXU9mBglC4dZUH8pnaDf4N_RilprVgQNBPdG4chTRhyhE"
    }
  ];

  const watchlist = [
    { title: "Whisper of the Spirit", type: "Movie • 2024", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCm_59OJe7vnbTXMWb5v8j4-5qELE2zKshbTWEXMXG29SBJkZuRXYp-q9J8Ms7XaAxVKL09mx0TFVeOfUwxuBMG7mrLouH6y99JNXTYVWuLjiRuPcRD0Dj1RIfNputi-Jny0-fwrxTgioJ4a2kfREuo7-uvT0DLtoIT4rG-qB33lNZtSgK1_L_EzGY_j1WqYHzCpkxSvjICcWh_H7Sv2Y6-ly5MAWY4hbi17KxHJ3dcT7QOcrsbb39OXAJq3whoPxeT0yjXCddIDwg" },
    { title: "Titan Core: Omega", type: "S2 • Action", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBthGYeA72vhRJvVBMkqC9Tk9nuYSzv6HBsmPasECwGumO4fDBvKnHkMQKkK_7Xxcgf1MsIN32PsjzEPxPTbk55t-9x2qBG8BnxtV9nWlBF4bhxCG4mc0M6QExiOTFOnlgkH9RQ-WzegBFPoWQGotR6mVnrbzlipka0RBFsuvGZae3T928-u1RvQsnlVTP5XJ0HKGWcp-i8v-wwzAkQ-8dulWqif6TUni-e7EccU0Br7eUIie-7AQsYF3f13lYs-G3pW88v1Br5DZM" },
    { title: "Railway to Nowhere", type: "S1 • Mystery", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwFpQy0IYZRi3KSIrUx6hXWFzzTAAcxprTXdFNM51zHSgSvnVC3p7-H0CUMBsGh2yJ7FTxtaVVaqKQvYvNIlN7s1ak151grpif_sbLF3TkDNVSBONzICpz41t5hgE6Ssf3OCvrRBud3xZFfNiT5mT4FgXIOBpxa-KIm_Ocx8TzMsTzK4qnyrP356he1j-47y-I4a6TkpnGKfaKZloV8RJUEHKnomu0S4Ym7aAZg0j_MhngdM0DOQXL6fJ6Q3YBzTstDr7Bnm9drVU" }
  ];

  const avatars = [
    { title: "Mecha Pilot", current: 42, total: 50, unit: "Episodes", progress: 84, color: "secondary" },
    { title: "Cyber-Ronin", current: 12, total: 100, unit: "Thriller Ep", progress: 12, color: "primary" },
    { title: "God of Shonen", current: 5, total: 10, unit: "Completed Series", progress: 50, color: "tertiary" }
  ];

  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-12 min-h-screen">
      {/* Hero Profile Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-4 relative group">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-xl overflow-hidden bg-surface-container relative shadow-[0_0_60px_rgba(187,0,252,0.15)] ring-1 ring-white/10"
          >
            <img 
              alt="Avatar" 
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAtkONaZTpiCVDaF-9ValjBszZUH3nlP5BUm4IKREq_xNw8F5tXgznbqqRXTi0-PzXGSO3pqGuj9UL3_CGlRZNeG24c9ZxiBYvtHsUci6cFE8y4AopuYgK4lXpCDbUwk_CIbqi95gwyWZnrH0ocMMW1B6psfMprVNVBf092MS1hGMw6makIJxjX7Zq8BR6B6OccouW0rtAUwVGhkb76ZlwkkpULAbDDNHA_JcCmNMOyJBhN0UteBnZwdm-Bvy4Pmeblpy-6Selq-k" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-container text-[10px] font-black uppercase tracking-widest rounded-full">Elite Tier</span>
              <span className="px-3 py-1 bg-secondary text-on-secondary-container text-[10px] font-black uppercase tracking-widest rounded-full">Lv. 84</span>
            </div>
          </motion.div>
        </div>
        
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter uppercase italic">ZENITH_RUNNER</h2>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-primary to-secondary p-[1px] rounded-full"
            >
              <div className="bg-surface px-4 py-1 rounded-full flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-secondary fill-current" />
                <span className="text-[10px] font-headline font-bold uppercase tracking-tighter text-on-surface">Premium Member</span>
              </div>
            </motion.div>
          </div>
          
          <p className="text-on-surface-variant max-w-xl font-body leading-relaxed text-lg">
            Cyberpunk enthusiast. Bingeing the 90s classics while keeping up with seasonal trash. Ranked Top 1% in the Fall 2024 Simulcast Marathon.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Days Watched" value="142.8" subLabel="MAL Synced" icon={<Clock className="w-3 h-3" />} color="secondary" />
            <StatCard label="Mean Score" value="8.4" subLabel="Top 5% Critic" icon={<BarChart3 className="w-3 h-3" />} color="primary" />
            <StatCard label="Completed" value="1,204" subLabel="AniList Sync" icon={<GraduationCap className="w-3 h-3" />} color="tertiary" />
            <StatCard label="Episodes" value="18.2k" subLabel="High Bitrate" icon={<LayoutGrid className="w-3 h-3" />} color="white" />
          </div>
        </div>
      </section>

      {/* History & Watchlist */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Watch History */}
          <div className="space-y-8">
            <div className="flex justify-between items-end">
              <h3 className="text-2xl font-headline font-bold uppercase tracking-tight flex items-center gap-3">
                <History className="w-6 h-6 text-primary" />
                Watch History
              </h3>
              <a className="text-primary text-sm font-headline uppercase hover:underline font-bold" href="#">View All</a>
            </div>
            <div className="space-y-4">
              {history.map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex gap-6 group cursor-pointer bg-surface-container-low hover:bg-surface-container-high transition-colors p-3 rounded-xl border border-white/5"
                >
                  <div className="w-32 aspect-video rounded-lg overflow-hidden flex-shrink-0 shadow-lg">
                    <img className="w-full h-full object-cover" src={item.image} alt={item.title} />
                  </div>
                  <div className="flex flex-col justify-center flex-1">
                    <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-1">{item.meta}</div>
                    <h4 className="text-lg font-headline font-bold group-hover:text-secondary transition-colors">{item.title}</h4>
                    <div className="w-full h-1 bg-surface-container-highest mt-3 rounded-full overflow-hidden max-w-sm">
                      <div className="h-full bg-secondary shadow-[0_0_10px_#00e0ff]" style={{ width: `${item.progress}%` }}></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Watchlist */}
          <div className="space-y-8 pt-4">
            <div className="flex justify-between items-end">
              <h3 className="text-2xl font-headline font-bold uppercase tracking-tight">Personal Watchlist</h3>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {watchlist.map((item, idx) => (
                <div key={idx} className="group relative">
                  <div className="aspect-[2/3] rounded-lg overflow-hidden bg-surface-container shadow-2xl transition-transform duration-500 group-hover:scale-105 border border-white/5">
                    <img className="w-full h-full object-cover" src={item.image} alt={item.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-sm font-headline font-bold truncate uppercase">{item.title}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-black">{item.type}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Milestones */}
          <div className="bg-surface-container p-8 rounded-3xl space-y-6 ring-1 ring-outline-variant/10 shadow-xl">
            <div className="space-y-1">
              <h3 className="text-xl font-headline font-bold uppercase tracking-tight">Unlock New Avatars</h3>
              <p className="text-xs text-on-surface-variant">Watch more to expand your collection.</p>
            </div>
            <div className="space-y-6">
              {avatars.map((item, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "relative p-4 rounded-xl bg-surface-container-high border-l-4 group cursor-pointer overflow-hidden transition-all",
                    item.color === 'secondary' ? "border-secondary" : item.color === 'primary' ? "border-primary" : "border-tertiary"
                  )}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center">
                      <Lock className={cn("w-5 h-5", `text-${item.color}`)} />
                    </div>
                    <div className="flex-1">
                      <p className={cn("text-xs font-headline font-bold uppercase tracking-widest", `text-${item.color}`)}>{item.title}</p>
                      <div className="flex justify-between items-center mt-1">
                        <div className="text-[10px] text-on-surface-variant">{item.current}/{item.total} {item.unit}</div>
                        <div className="text-[10px] font-bold">{item.progress}%</div>
                      </div>
                      <div className="w-full h-1 bg-surface-container-lowest mt-2 rounded-full overflow-hidden">
                        <div className={cn("h-full", `bg-${item.color}`)} style={{ width: `${item.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 bg-gradient-to-r from-primary to-primary-container rounded-full font-headline font-bold uppercase text-xs tracking-widest active:scale-95 transition-transform shadow-lg text-on-primary-fixed">
              Explore Marketplace
            </button>
          </div>

          {/* Active Trackers */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl space-y-4 border border-outline-variant/10 shadow-md">
            <h4 className="text-sm font-headline font-bold uppercase tracking-widest text-on-surface-variant">Active Trackers</h4>
            <div className="space-y-4">
              <TrackerItem name="MyAnimeList" icon="MAL" iconBg="#2e51a2" />
              <TrackerItem name="AniList" icon="AL" iconBg="#3db4f2" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatCard({ label, value, subLabel, icon, color }: any) {
  return (
    <div className="bg-surface-container p-4 rounded-xl border border-white/5 group hover:bg-surface-container-high transition-colors">
      <div className={cn("text-xs font-headline uppercase tracking-widest mb-1", `text-${color}`)}>{label}</div>
      <div className="text-3xl font-headline font-bold">{value}</div>
      <div className="text-[10px] text-on-surface-variant flex items-center gap-1 mt-2 font-black tracking-widest">
        {icon} {subLabel}
      </div>
    </div>
  );
}

function TrackerItem({ name, icon, iconBg }: any) {
  return (
    <div className="flex justify-between items-center group">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded flex items-center justify-center text-[10px] font-black text-white" style={{ backgroundColor: iconBg }}>{icon}</div>
        <span className="text-xs font-headline font-bold">{name}</span>
      </div>
      <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-green-500/10 text-green-400">
        <CheckCircle2 className="w-3 h-3" />
        <span className="text-[10px] font-black uppercase tracking-tighter">Synced</span>
      </div>
    </div>
  );
}
