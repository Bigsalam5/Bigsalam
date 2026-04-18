import { motion } from 'motion/react';
import { Play, Plus, Star, ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function HomePage() {
  const trendingAnime = [
    { title: "Demon Slayer", studio: "Ufotable", duration: "24m", tag: "4K", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAULcft1N6pGQJqHZJgvLn61Bk3741AQkARLeQ4RYUjGtr43BwUo3B5RLwWoHYEGZC06V0vHgGStcBx-sqrYp68i0ybrEd28dVwuZ074KDzyd3bs0auRl0gb0lqIjQun_4hpo9DD-en5PEYyb9dJOm1FdE7WKreIpdtqjuMa2RZyyMas_222dolJ_4WH9cyDjCIslbwgz7-p6J7UW2NjK8gfR2n4kRjRgBTdzn1RhTn4cBx_Hjknc7KjQguLRN5LfmPyjpxP6INqK0" },
    { title: "Jujutsu Kaisen", studio: "MAPPA", duration: "23m", tag: "Sub", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuEyoH6tSFSa3KcXxPYEzlV1QVz-lrE6sP6T8TXwVOFaYI12Q708jej-sF7sVQrcF2LVXhAnhkmvmc5574Db78PjNCBh_OeuYE5LCZVS8zRSLW8uEYWB4kOYGeWWswk9QBeTaRqW1MpdrbUiP8M1FAFM9r29f5yfmg3UwROXFcmfzV58kPwu7S79BCRTfdsjLdIepvOB2yIPsrBPDmT5dNBRpA56-i3uezo7V2jhTPPJ7BpM5yfsubguKK9v5jjY-3SzdU4zf6NYI" },
    { title: "Genesis 01", studio: "Studio Sunrise", duration: "24m", tag: null, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTkIIkkafomNM4lALrTkP4w6yGVy5eHs1Q38vDlu9BKfJpzyOq3qpv8nD29ZmxO54VyZuwxhOdjJbHBJejoaJ5mczW5sM7wuEiSZo8NDupqx8aOqW80GLfCjB34LEWJuqY8PNd1drfu5XcUfWuSjXA-0bzQvEJEaJZUMEjduYN6HQ4uki31SDtqx6WJu7oYYFfb8XCUVGYHIpkgWWamBBMKNSyEartLYGTGT00j1qxKSUE4OYG7SQZXdhAW1bbBntaKtnNc4G-uMQ" },
    { title: "Hell's Paradise", studio: "MAPPA", duration: "2h 12m", tag: "Hot", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBL9T-6VgS3nomOdXSUUUP1EVNDO22oUA_TnhyVjcApudLK9THGEmKE-CLScyjsG30OJ7YGE2rVRF8pFlfXiRxvsDERLbX1kPafRwP33__FPTV3dEJ_u-3CCzVrQVQxV9JtRkxW-X76uFFlev4KrS78qs8uViVY50rOpvzpY_ZZKjIgymOQYFrRrBKoqOMxvNqZAr3L3czqs-GRgU8Yjm6z4erAifzi4omOn-PjPF8W2H9TwTL_-GUx3SJQMteoEH8J0CmwQXpYGTw" },
    { title: "Beyond the Rift", studio: "Madhouse", duration: "24m", tag: null, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8oApcNOwpHPpsCyCCEaaBWuUbzbJM6SkqHb-dM8NruwLqzl5WNzW1wyZuco5Qj0kuUuhBqpqF8zDJYTQA0GqMSEsgP4YCiK5njaTSs-M3IRdzpLeYTTAdnTrWRDxTI-CvCsDqUyWtTE9K_tQwaQVdzPcHj6N6FnpA2DnR-t21L56CMnZF-D35bBQbpD81Y5N6fZYylc7GCd_LdQkyLvqa1sfWZdJMXjD3u_B5bNUTl_dZAnnqEXPv4_vjMKgUAh27YX5O2my6I2o" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[870px] w-full overflow-hidden bg-surface-container-lowest">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-60 hero-mask" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdNWeLLfizn8fW91jtuaUrkhBymnRhOTcg3ju0U3C4o78A7zGi9JLDMgnyNKecd6qMiO4ZTKqsgdT5gBa_389raYPjD4oxFVk07Lqem_c9vK9cfv_tgf_qU_PF-p8EhS0uFEeNkPm2p5ngUHLtzY4QxbGMJSKBeEKR9Wp-H1Uve23ufjDpPkh1bIYu_6FHXMNbwXElwEaL3d9A3tNsf-fE5221d6RRrYv-Ux61hV6ojw-O3ANX86p0ErOKLEWR4IK5RVsJu1plB2k" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-3"
          >
            <span className="bg-tertiary-container text-on-tertiary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Seasonal Exclusive</span>
            <span className="text-secondary flex items-center gap-1 text-sm font-bold">
              <Star className="w-4 h-4 fill-current" /> 9.8 Rating
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="font-headline text-6xl md:text-8xl font-bold leading-none mb-6 tracking-tighter text-on-surface"
          >
            SHADOW OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">THE RONIN</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="font-body text-on-surface-variant text-lg max-w-xl mb-8 leading-relaxed"
          >
            In a neo-Edo period where steel meets silicon, one disgraced warrior must reclaim his honor by dismantling the Shogunate's cybernetic army. High-octane action meets high-art philosophy.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link to="/watch/1" className="kinetic-gradient text-on-primary-fixed px-8 py-4 rounded-full font-headline font-bold uppercase tracking-widest text-sm flex items-center gap-3 active:scale-95 transition-all shadow-[0_0_30px_rgba(223,142,255,0.4)]">
              <Play className="w-5 h-5 fill-current" />
              Watch S1 E1 Now
            </Link>
            <button className="bg-surface-bright/10 backdrop-blur-md text-on-surface px-8 py-4 rounded-full font-headline font-bold uppercase tracking-widest text-sm border border-outline-variant/20 hover:bg-surface-bright/20 transition-all">
              Add to Watchlist
            </button>
            <div className="ml-4 flex gap-2">
              <span className="bg-surface-container-high px-2 py-1 rounded text-[10px] font-black text-on-surface-variant border border-outline-variant/10">SUB | DUB</span>
              <span className="bg-surface-container-high px-2 py-1 rounded text-[10px] font-black text-secondary border border-secondary/20 uppercase">4K ULTRA HD</span>
            </div>
          </motion.div>
        </div>
        
        {/* Indicators */}
        <div className="absolute bottom-12 right-16 flex gap-4 items-center">
          <span className="text-primary font-headline text-sm font-bold">01</span>
          <div className="w-32 h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary w-1/3"></div>
          </div>
          <span className="text-on-surface-variant font-headline text-sm font-bold">04</span>
        </div>
      </section>

      {/* Continue Watching Section */}
      <section className="px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-headline text-3xl font-bold tracking-tight">CONTINUE WATCHING</h2>
          <a className="text-primary text-sm font-bold uppercase tracking-widest hover:text-secondary transition-colors" href="#">View History</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ContinueWatchingCard 
            title="Cyber-Geisha: Protocol X"
            subtitle="S2 • E08: The Digital Tea Ceremony"
            progress={75}
            timeLeft="12:45 LEFT"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAoB_WkZ4jqKc3uQ6HozL5NMqiBZy0of28CXF1eoTtMitzf7tfaF--hlRm_RE3iZR57PQbS6bS2rB0hDfQ9Dr7eCN_Teof3_OnOyqm4LNk0N01Z0SZTfKziQwrxB-Hdg-jmzd569Gd7uq_vOL4otxoMyhoYT-NfHikL4tdSoESy704VXqA1AXzxyTZApunA9jxVzJJY4AlyRgXxkSjkXBy1JRsmphyORXZvZYgxL2NhdLWZ3Qh_JP9iA2xVi2jSe0bu0mNSLJbz9Mk"
          />
          <ContinueWatchingCard 
            title="Soul Reaver: Unleashed"
            subtitle="S1 • E03: Blade of the Fallen"
            progress={20}
            timeLeft="19:12 LEFT"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBcaa2eZKHAKcLTT51vYroIYfpmdQdTgCY85clOhK72Ux25EcsQjSrnWzgtrAHHlsWyysEwXmMn49nrlNRx7MTH3o911n1Zd0e-yx0UGd_RS1EM-vKSeOdKrjbAGrIPHqe2BDpgXFjaGMyl0YsH5kT0j-qBMxJBhNoYWJ4SSKKD1OeoTWQjzJvi1eMj4A5JHOCprWQ_cnvkd6dacLsZoccJy0e84JWsLQV181j3Yzelo7y-xfADokvtgjbahT_hNjLnv1IaiT9sHuQ"
          />
          <ContinueWatchingCard 
            title="Silent Petals of Zen"
            subtitle="Movie: The Last Bloom"
            progress={95}
            timeLeft="02:30 LEFT"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDTQP6YvksWdp2neaT2h-Sy_XsLN_xWIUaz6qW0_SiQ3HYZ4vGQPDc8ISA9Pktc2B-X474nUvYu2WBA8AD7BOUrK1VKGhrxXJ2MNS3lsqgxkdm_Yg_vT2FunvFEdPWZBDsicCHyfQsF0LG1KnjMce7T-F1UKeUkxNP4ETrcxyBYMMMNcvw-Lx3j0Jz_Rt3sYRPuikKj4Qgc0guXkj0UxTPM3ZD6Ah5cLIm5jJJrIqJxK5JWwj7JTL04bJOwaHbsiaMxFRuh3OQwPWw"
            className="hidden lg:block"
          />
        </div>
      </section>

      {/* Trending Section */}
      <section className="px-8 py-16 bg-surface-container-low">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight mb-2">TRENDING THIS SEASON</h2>
            <p className="text-on-surface-variant text-sm">Most watched titles globally in the last 24 hours</p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-primary transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-primary transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {trendingAnime.map((anime, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-4 shadow-lg transition-all duration-300">
                <img className="w-full h-full object-cover" src={anime.image} alt={anime.title} />
                {anime.tag && (
                  <div className="absolute top-2 right-2">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded uppercase",
                      anime.tag === 'Hot' ? "bg-tertiary-container text-on-tertiary-container" : "bg-primary text-on-primary"
                    )}>
                      {anime.tag}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 poster-shroud flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="kinetic-gradient w-full py-2 rounded font-bold text-xs uppercase mb-2">Watch Now</button>
                  <div className="flex justify-between text-[10px] text-white/80">
                    <span>Action • Shonen</span>
                    <span>S3 • E12</span>
                  </div>
                </div>
              </div>
              <h3 className="font-bold text-base group-hover:text-primary transition-colors truncate">{anime.title}</h3>
              <p className="text-on-surface-variant text-xs">{anime.studio} • {anime.duration}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Curated Categories */}
      <section className="px-8 py-24">
        <h2 className="font-headline text-3xl font-bold tracking-tight mb-12 text-center">CURATED CATEGORIES</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
          <CategoryCard 
            title="MECHA"
            subtitle="Metal spirits, giant hearts."
            className="md:col-span-2 md:row-span-2 text-secondary"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCAknblStur2V-y1GjDqEELjMw4impFVPpV7vMBGKzWq1DciVCcrHEhJ9hCHtLDeQPWYNIyWRV3c10kPPzdo90SdXbI747r_FjWv1H3sduuytfDunvlFErmS5-XfSTqAdp3u9OBfIwn0JaDRvtB9mCAs3gxueO32m1SshWaf6BuFvp8dxQVvH_aS2Qu5sCs6ufiuUZinRqv0gjlUsaO6254_wS4nJ2Wv_MXgwg4oMdYe2d0KXLJmd2OR0CRlTbhedOdK6xKMZqQqBs"
          />
          <CategoryCard 
            title="ISEKAI"
            subtitle="New worlds, second chances."
            className="md:col-span-2 md:row-span-1 text-primary"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDR8p19K__LsCnFM2nbYTsJwv6bMBLWO-rIn4LgMk6l4EUX-t2GHQBT3AK39GFtGrU0fzHJs5sDDwJ-CmyRoZfsdwmoh99vhruFCgrishYtHCb6jWRM3lowwg4PxPi_dnEBMRmSND9CIv_wVKc9UD8g9s-eOWL4j9NjM6Pm-FS66g4qkZlteui9NtL6p4h_ASPjmvua_dfTTChEiDxB-ABphb2TO-6YDXiWO8zSO1l36ICGb1dQKP_Jwm5u_tx-uSoyn_ealQKDs5U"
            small
          />
          <CategoryCard 
            title="SAMURAI"
            className="md:col-span-1 md:row-span-1 text-tertiary"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuB8TLj0bFtiUFFr0UnKeYKecuJE2yUUDPfc0FypdR_dOmKEzWywPHYx45sdOjsIoqdVDXHHpR1VyO4FKsWMyYsxgBlH3KqfSeveoHGj1cHKtqh8UgFw46GCJKa_N29BUK4voMyzXlART2ySmYwAzYc4eHkK7Buh2yqydUbX6tSnFUJopT1XL9mAcn9dGdOw7mWR71YYlRwlpEo7gknAM7nV4jAH3vBmGlwVf4dJDtgt8cUU8r4aUHSKjMNhZmG8I8XJFYyQgz9quRo"
            small
          />
          <CategoryCard 
            title="CYBERPUNK"
            className="md:col-span-1 md:row-span-1 text-on-surface"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBYkJhDW93L-tpr0A9YWVbAIj5pRHfQ4kIvE61lHmvDBwrb3uKzVGzo8tnfMeUKTZgxlwvmTXF98J4OoIAS5kULrGDOsQt8dZqvxW1yYbU_PfUenjFvWCWbN49vuq5Ni1DJrulvqAKK5949aQ2DJ4YVpzK54FCAGGs7qJXIOcUhVECUfTJ9vdVI30vTFBlypga-zHLdFp4I2p4ZHBJV3DjXPWhWZZxc6DwBH-f0hTgqkAckC_4bJYNKtnJ1y7fiWaBPUIkxOb9CUrk"
            small
          />
        </div>
      </section>
    </div>
  );
}

function ContinueWatchingCard({ title, subtitle, progress, timeLeft, image, className }: any) {
  return (
    <div className={cn("group relative bg-surface-container rounded-xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-all duration-300", className)}>
      <div className="relative aspect-video">
        <img className="w-full h-full object-cover" src={image} alt={title} />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <PlayCircle className="w-16 h-16 text-white" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container-highest">
          <div className="h-full bg-secondary" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
      <div className="p-5 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg leading-tight mb-1">{title}</h3>
          <p className="text-on-surface-variant text-xs font-medium">{subtitle}</p>
        </div>
        <span className="text-secondary text-[10px] font-bold border border-secondary/30 px-2 py-0.5 rounded shrink-0">{timeLeft}</span>
      </div>
    </div>
  );
}

function CategoryCard({ title, subtitle, image, className, small }: any) {
  return (
    <div className={cn("relative rounded-2xl overflow-hidden group cursor-pointer border border-outline-variant/10", className)}>
      <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={image} alt={title} />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      <div className={cn("absolute left-8", small ? "bottom-6" : "bottom-8")}>
        <h3 className={cn("font-headline font-black italic tracking-tighter", small ? "text-2xl md:text-3xl" : "text-4xl")}>{title}</h3>
        {subtitle && <p className="text-on-surface-variant font-medium text-sm md:text-base">{subtitle}</p>}
      </div>
    </div>
  );
}
