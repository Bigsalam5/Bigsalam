import { motion } from 'motion/react';
import { 
  Play, SkipForward, Volume2, Subtitles, Settings, Maximize, 
  Users, RefreshCw, MessageSquare, ThumbsUp, Send, Check 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function WatchPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Video Player Section */}
      <section className="relative w-full aspect-video bg-black overflow-hidden group">
        <img 
          alt="Video Content" 
          className="w-full h-full object-cover opacity-80" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMOJcpKTV0CLZO2XrRA3FRc7qyQ-yY6k0dr9Lkg3J3gSSZKANdn9QdVPGmmHQ5hFEOe4HmtQKVHVI2RfQhkarhIu-fEdWLL9rtv_l2o8M7yixtkkAdZh6ER7noH3ZxbFnBeXZDWVdyJL6uNoekwD7P-OxemlBAaUhrzVlaajJ6ZUFSEN5GRLIc9QdLs_oYPSMgXHiN3lt0KbXK0gbkxVxa7d8fJkQeClvc2Ak-ezsVzFfzyw-3OTRwLtKC7uhaUcYpRsEZLIQaU7o" 
        />
        <div className="absolute inset-0 video-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        {/* Player Controls Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-surface-bright/40 backdrop-blur-md rounded-lg font-headline text-sm font-bold tracking-wider hover:bg-primary transition-colors text-white">SKIP INTRO</button>
              <button className="px-6 py-2 bg-surface-bright/40 backdrop-blur-md rounded-lg font-headline text-sm font-bold tracking-wider hover:bg-tertiary transition-colors text-white">SKIP OUTRO</button>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-lg">
                <span className="text-xs font-bold tracking-widest uppercase">HIGH-BITRATE</span>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-1.5 bg-on-surface-variant/20 rounded-full mb-6 cursor-pointer overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-1/3 bg-secondary shadow-[0_0_12px_rgba(0,224,255,0.6)]"></div>
            <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-[0_0_15px_rgba(0,224,255,0.8)]"></div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <button className="text-3xl hover:text-primary transition-colors">
                <Play className="w-8 h-8 fill-current" />
              </button>
              <button className="text-2xl hover:text-primary transition-colors">
                <SkipForward className="w-6 h-6 fill-current" />
              </button>
              <div className="flex items-center gap-4">
                <Volume2 className="w-6 h-6" />
                <span className="font-headline text-sm opacity-80">24:12 / 45:00</span>
              </div>
            </div>
            
            <div className="flex items-center gap-8">
              <Subtitles className="w-6 h-6 hover:text-secondary transition-colors cursor-pointer" />
              <Settings className="w-6 h-6 hover:text-secondary transition-colors cursor-pointer" />
              <Maximize className="w-6 h-6 hover:text-secondary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4">
          <button className="w-12 h-12 bg-surface-container/60 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-secondary/20 transition-all group/btn border border-white/5 shadow-xl">
            <Users className="w-6 h-6 group-hover/btn:text-secondary transition-colors text-white" />
          </button>
        </div>
      </section>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 py-12">
        <div className="lg:col-span-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-outline-variant/10 pb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded">S1 : E12</span>
                <h2 className="text-3xl font-headline font-bold text-on-surface uppercase tracking-tight">Echoes of the Neon Void</h2>
              </div>
              <p className="text-on-surface-variant leading-relaxed max-w-2xl font-body">
                The crew faces their greatest challenge yet as the boundaries between reality and the digital realm begin to dissolve. Kael must make a choice that will forever alter the fate of the floating city, even if it means losing the memories of those he fought to protect.
              </p>
              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2 bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant/10">
                  <span className="text-xs font-bold text-on-surface-variant">MAL</span>
                  <div className="flex items-center gap-1 text-secondary">
                    <RefreshCw className="w-4 h-4" />
                    <span className="text-[10px] font-black tracking-widest">SYNCED</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant/10 opacity-60">
                  <span className="text-xs font-bold text-on-surface-variant">ANILIST</span>
                  <span className="text-[10px] font-black tracking-widest">OFFLINE</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-headline font-black px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-lg whitespace-nowrap">NEXT EPISODE</button>
              <button className="bg-surface-container-highest text-on-surface font-headline font-black px-6 py-3 rounded-xl hover:bg-surface-bright transition-colors whitespace-nowrap">WATCHLIST</button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-xl font-bold uppercase tracking-tighter flex items-center gap-3">
                <span className="w-1.5 h-6 bg-secondary"></span>
                Time-Stamped Comments
              </h3>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-surface-container rounded-full text-xs font-bold text-secondary border border-secondary/20">LIVE</button>
                <button className="px-4 py-1.5 bg-surface-container-low rounded-full text-xs font-bold text-on-surface-variant">TOP</button>
              </div>
            </div>
            
            <div className="space-y-6">
              <CommentCard 
                author="ZenithOtaku"
                timestamp="12:45"
                content="The animation quality in this scene is absolutely insane. Look at the particle effects on the energy blade!"
                likes={142}
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBoxaTOlDYeqdgs1qng_IkRpLbfqYvBNnF0cMsipzA5shim7ew0Tc_3enZtgoM_d-4nt_mze5uPrzMBKPpAO5QqcOkM86EdVfNj8Sdb4Hc4eAY9d04_T01wJJ5fr8XRn_IbQ3zucY2kaI1BUlHzrkU0jyC8P93ORjpnkO_12QwYGZ1Qo8XG_uR3xUjuVRB8KRXpgnXiGXemSnJjzWy8LbldCke43FPuCDiQl39SrI2IOohAN1u96Dsm3fZrF8qPNMt30vwMUyWFltI"
                accentColor="secondary"
              />
              <CommentCard 
                author="CyberRei_"
                timestamp="20:18"
                content="I KNEW THIS WOULD HAPPEN! The foreshadowing in Episode 4 was leading exactly to this moment."
                likes={89}
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuADI8PA05CknlEzalN9AfqeEN6s5jVEBllJmP9Gg4prkWilmGvVHeiHENqmjCABVDJfLpUwX3UTKUIxsUBCJQrmAWSbZEgDDd4CO-XU5e5ehFBlWadjbduRLuiwmnhG9gbOI6_9HqcX-6lQMt2vRO_Czk8esDVfE7XPr0S3GpaLwbFQSP86E3rA6b3kPMslFwXLe1qlPplX3cgrBiaPAeV40zBlC2gJajjG0iLC2Xg8q1QDm24J3MWmQ3s42qtM9SyBYMs1uA5kQUM"
                accentColor="primary"
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Watch Party Card */}
          <div className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 space-y-6 cinematic-shadow">
            <div className="flex items-center justify-between">
              <h4 className="font-headline font-bold text-sm tracking-widest text-secondary uppercase">Watch Party</h4>
              <div className="flex -space-x-2">
                <img className="w-7 h-7 rounded-full border-2 border-surface-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiQ6gmYBdjkB84Es2a9N53vbi3po-Foa9UlAgk53zJ-xy6mtOYcwbD-WFxQsfBuMiWXcuXjxXGxhu3LZUeiw2Pj0XXeNTok5rhT8XFz8vrUsVTZ_kwz7yxBbWGWA1lozCpvI6NRRlayfBSkRxOHSfjPk3jv0a4-f0ArAfLxjlGahaQGrR--bgXDt4CByxylSdY1p6ZLNTv6GX8KHaVgHSy-HoyaaiE6XS4eQvpZxb1OHtF5RC4UaDeW6DppO6xnV0dyn3hIHj_6Aw" alt="user" />
                <img className="w-7 h-7 rounded-full border-2 border-surface-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-X6kKbLXhRNHQJnyFq2iIE4OWU5idLl1D4enlezH_tCLZ7FyWI-gLTSOwlLvwtJBnj0Dv_5ilchYfv9LpTFev3W6sL-y_lkOKnMnKlLk0IYxyJ6hIRuY07YrAbBRp5cycZSYduv2uh9XgJvvYPcA-ukIHCPKq8I-xC4ntPlk2O_6_j8CdZZk4FsnJuzln8MTneoeuas3tJLLp_8evDg-mc0ZZSe8_KHxL0G6TKgmvp-83N5o9Mhu_HTB_bY3V81hhUQ14RCdH2Ds" alt="user" />
                <div className="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold border-2 border-surface-container">+8</div>
              </div>
            </div>
            
            <div className="h-64 bg-surface-container-lowest rounded-2xl p-4 overflow-y-auto space-y-4 font-body text-sm scrollbar-hide">
              <div className="text-outline-variant"><span className="text-secondary font-bold">System:</span> Party lobby started.</div>
              <div><span className="text-on-surface-variant font-bold">Kuro_X:</span> Yo! Is everyone ready for the cliffhanger?</div>
              <div><span className="text-on-surface-variant font-bold">MechaFan99:</span> Let's goooo!</div>
              <div className="p-2 bg-primary/5 rounded border-l-2 border-primary"><span className="text-primary font-bold">Host:</span> Resuming playback in 5s...</div>
            </div>
            
            <div className="relative">
              <input 
                className="w-full bg-surface-container-highest border-none rounded-xl py-3 px-4 text-sm focus:ring-1 focus:ring-secondary/50 placeholder:text-outline/50 outline-none text-on-surface" 
                placeholder="Send a message..." 
                type="text"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Customization Card */}
          <div className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 space-y-6">
            <h4 className="font-headline font-bold text-sm tracking-widest text-tertiary uppercase">Subtitle Customization</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-outline-variant uppercase tracking-widest">Font Size</label>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-surface-container-highest rounded-lg text-xs font-bold hover:bg-secondary/20 hover:text-secondary transition-all">S</button>
                  <button className="flex-1 py-2 bg-secondary text-on-secondary font-bold rounded-lg text-xs">M</button>
                  <button className="flex-1 py-2 bg-surface-container-highest rounded-lg text-xs font-bold hover:bg-secondary/20 hover:text-secondary transition-all">L</button>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-outline-variant uppercase tracking-widest">Primary Color</label>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-white ring-2 ring-white/20 cursor-pointer"></div>
                  <div className="w-6 h-6 rounded-full bg-yellow-300 cursor-pointer"></div>
                  <div className="w-6 h-6 rounded-full bg-secondary cursor-pointer"></div>
                  <div className="w-6 h-6 rounded-full bg-tertiary cursor-pointer"></div>
                </div>
              </div>
              
              <div className="pt-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-5 h-5 rounded border border-secondary flex items-center justify-center transition-all bg-secondary">
                    <Check className="w-3 h-3 text-on-secondary" />
                  </div>
                  <input type="checkbox" className="hidden" checked readOnly />
                  <span className="text-xs font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">Background Shroud (40%)</span>
                </label>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function CommentCard({ author, timestamp, content, likes, avatar, accentColor }: any) {
  const accentClass = accentColor === 'secondary' ? 'bg-secondary/30' : 'bg-primary/30';
  const textAccent = accentColor === 'secondary' ? 'text-secondary' : 'text-primary';
  const bgAccent = accentColor === 'secondary' ? 'bg-secondary/10' : 'bg-primary/10';

  return (
    <div className="flex gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5 hover:bg-surface-container transition-all relative overflow-hidden group/card shadow-sm">
      <div className={cn("absolute left-0 top-0 bottom-0 w-1", accentClass)}></div>
      <img alt="Avatar" className="w-10 h-10 rounded-full object-cover shrink-0" src={avatar} />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className={cn("font-bold text-sm", textAccent)}>{author}</span>
          <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-black", bgAccent, textAccent)}>{timestamp}</span>
        </div>
        <p className="text-sm text-on-surface-variant mb-3 font-body">{content}</p>
        <div className="flex items-center gap-4 text-xs text-outline font-bold uppercase tracking-widest">
          <button className="flex items-center gap-1 hover:text-secondary transition-colors"><ThumbsUp className="w-3 h-3" /> {likes}</button>
          <button className="flex items-center gap-1 hover:text-primary transition-colors"><MessageSquare className="w-3 h-3" /> Reply</button>
        </div>
      </div>
    </div>
  );
}
