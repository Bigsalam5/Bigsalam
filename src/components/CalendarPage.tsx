import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CalendarPage() {
  const days = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
  const releases = [
    {
      title: "Neo-Genesis: Protocol Zero",
      ep: "EP 24",
      genres: ["Cyberpunk", "Seinen"],
      time: "14:00 PM",
      countdown: "02h 45m",
      progress: 70,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB9n4R0d9EqcdCGhQnzyXxY5fSZsbvHXtyaa69Qkjeq6BGGCoOkLiXgpZEceGFzwEAyERDnmLhd7Yezj8ARY9re8hrfs-zHdWytDVJTmPS5SOvfRW60kws3wsoC5hK0dkigVVqhYeE5wvJ38ZxvfmaIqgi3uOtuAXktAOVyyBtLETPZrtFs4LIJnlTFuwWHI3NKMN-q6QMUTJIUOWuFTaSqBvpICz1tS9cJ082Le42mswyLAZcR6UlZ8XB1w_OXO1raN6yxAjtl-k",
      exclusive: true,
      meta: "4K HDR"
    },
    {
      title: "Blade of the Eternal Sky",
      ep: "EP 08",
      genres: ["Fantasy", "Shonen"],
      time: "16:30 PM",
      countdown: "05h 12m",
      progress: 45,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJNaUQelZ0joo4eL8cJxbTF99-dQ6aRqUYLzqET4cyeW6xxyFN7oipq9xiflXNtiH1D4YlmDZldv7TIxjx8lNwb5CGM0v0-7GkhggtE1b-3Z7Jliuz7LrMKnivA-OhXyHefCy83kCqWVCOqJ8KSnYo5JRCBsSWTHkwPBm0ZwgHdJ0KtxUbTbpkVh2vITd-kxoDOw7f8bQ8KYVVlRmXfFxo67c7Bpb60by6CWuULNnr_YqELRDsBntZK4kFOwS-Nxfh_ypK_f70IGQ",
      exclusive: false
    },
    {
      title: "Morning Brew & Late Night Dreams",
      ep: "EP 12",
      genres: ["Slice of Life", "Romance"],
      time: "19:15 PM",
      countdown: "08h 01m",
      progress: 25,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUZKuV7YCBUhQ8uBEZrbZ3dDivzAihq0qLkkXeuZtZH_RxmpV0sbm8gLr0LnKvAVCS9lhLR2iug369fY6PGWXTyZGpYco1j9k3gTI5StGiWPNyLEn-5ymZ7NSZhFw2w5tS9PgHp6xEaPatOOLG208aAw7BJfG_ERS-Rf9FL-axN9SNeAacO82XMFXrxvBp_gWh6kJRSW1B9EoQ1eNg3Tpq5eStXmBXblBZbEhIjshnYHA3WY7eS9iScaKds5w-8Ju63QG6ws7tZXQ",
      exclusive: true
    },
    {
      title: "Star-Bound Vanguard",
      ep: "EP 04",
      genres: ["Sci-Fi", "Mecha"],
      time: "22:40 PM",
      countdown: "11h 20m",
      progress: 10,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW4LQ2gdmhWuzlmhuiMlMWv1uj7cfs826IiNMWBwlpe3eTpUouIGxOA6BnUB9VnM4V3x84fOR8hEYZMdWd1y1PzXq6yM8rur64XlANeom2aF2rVfY1viyOY3-2uQc-LUeaRAyrBbk2-YhXRaB588nHXoPHWIiZSzuRo1q2wZ7ark5tTWYZIgfemnc8wgklcQKtlIuA3ZrOsUDVdNdg5RfVORZ_E4cFH3ritoukOtQ2iEhsqeZVE1JsuUpA1es7b4q8s-mXLd6zGNg",
      exclusive: false
    }
  ];

  return (
    <main className="pt-32 pb-20 px-8 max-w-[1600px] mx-auto min-h-screen">
      <section className="mb-16 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <span className="text-secondary font-headline uppercase tracking-widest text-sm mb-4 block">Seasonal Hub</span>
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none tracking-tighter uppercase italic">
              Release <br /> 
              <span className="text-transparent border-t-2 border-primary-dim bg-clip-text bg-gradient-to-r from-primary to-secondary">Calendar</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-lg leading-relaxed">
              Your definitive guide to high-bitrate storytelling. Synchronized to your local time: <span className="text-on-surface font-bold">UTC+00:00</span>.
            </p>
          </motion.div>
          
          <div className="flex flex-wrap gap-4 glass-effect bg-surface-container-low/40 p-2 rounded-xl border border-white/5 shadow-xl">
            <button className="bg-primary text-on-primary-fixed font-headline font-bold uppercase px-8 py-4 rounded-full text-sm hover:scale-105 active:scale-95 transition-all">Today</button>
            <button className="text-on-surface-variant font-headline font-bold uppercase px-8 py-4 rounded-full text-sm hover:bg-surface-container-high hover:text-white transition-all">This Week</button>
            <button className="text-on-surface-variant p-4 hover:text-secondary transition-all">
              <SlidersHorizontal className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Day Selector */}
        <div className="grid grid-cols-2 md:grid-cols-7 gap-4 mb-12">
          {days.map((day, idx) => (
            <button 
              key={day}
              className={cn(
                "group p-6 rounded-xl transition-all text-left",
                idx === 0 
                  ? "bg-surface-container-high border-t-2 border-secondary shadow-[0_20px_40px_-15px_rgba(0,224,255,0.2)]" 
                  : "bg-surface-container-low hover:bg-surface-container-high border-t-2 border-transparent"
              )}
            >
              <span className={cn(
                "block font-headline text-xs uppercase mb-2",
                idx === 0 ? "text-secondary" : "text-on-surface-variant"
              )}>
                {idx === 0 ? "Today" : "Upcoming"}
              </span>
              <span className={cn(
                "block text-2xl font-black tracking-tight",
                idx > 4 ? "opacity-30" : "opacity-100"
              )}>
                {day}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Release Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
        {releases.map((anime, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative flex flex-col"
          >
            <div className="relative aspect-[2/3] overflow-hidden rounded-xl mb-4 shadow-2xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={anime.image} alt={anime.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-60"></div>
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {anime.exclusive && (
                  <span className="bg-tertiary text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">Exclusive</span>
                )}
                {anime.meta && (
                  <span className="bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{anime.meta}</span>
                )}
              </div>
              <div className="absolute bottom-4 left-4 right-4 backdrop-blur-md bg-black/40 p-4 rounded-lg border border-white/5">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn("w-2 h-2 rounded-full bg-secondary", anime.progress > 0 && "animate-pulse")}></span>
                  <span className="text-secondary text-[10px] font-bold uppercase tracking-widest">Countdown: {anime.countdown}</span>
                </div>
                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full transition-all duration-1000" style={{ width: `${anime.progress}%` }}></div>
                </div>
              </div>
            </div>

            <div className="px-2">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">{anime.title}</h3>
                <span className="text-on-surface-variant font-headline font-bold text-sm shrink-0">{anime.ep}</span>
              </div>
              <div className="flex gap-3 text-xs text-on-surface-variant font-medium">
                {anime.genres.map((g, i) => (
                  <span key={g}>{g}{i < anime.genres.length - 1 && " •"}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="text-sm font-bold">{anime.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Filter Chips */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40">
        <div className="glass-effect bg-surface-container-high/60 px-6 py-4 rounded-full border border-white/10 shadow-2xl flex items-center gap-4">
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest hidden md:block">Filter:</span>
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap no-scrollbar max-w-[80vw]">
            {["All", "Action", "Mystery", "Horror", "Music"].map((filter, idx) => (
              <button 
                key={filter}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all",
                  idx === 0 ? "bg-secondary text-on-secondary-container" : "hover:bg-white/10"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAB */}
      <div className="fixed bottom-32 right-8 z-50">
        <button className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary-fixed shadow-[0_10px_25px_rgba(223,142,255,0.4)] hover:scale-110 active:scale-95 transition-all">
          <CalendarIcon className="w-6 h-6" />
        </button>
      </div>
    </main>
  );
}
