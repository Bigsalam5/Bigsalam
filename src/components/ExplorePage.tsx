import { motion } from 'motion/react';
import { Search, Flame, Award, Heart, LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ExplorePage() {
  const genres = ["Action", "Adventure", "Comedy", "Drama", "Fantasy", "Mystery", "Psychological", "Romance", "Sci-Fi", "Slice of Life", "Sports", "Supernatural"];
  const spotlight = [
    { title: "KAIJU NO. 8", meta: "Season 1 • Action", color: "secondary", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYF9VfO51-B8NlRErZ8Y9V0Y9p6g7Jvz0m6_K1R4B7I6uYvj-x-O3k9f0m7n6c5b5a4z3y2x1w0v9u8t7s6r5q4p3o2n1m" },
    { title: "WIND BREAKER", meta: "Season 1 • Shonen", color: "primary", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYF9VfO51-B8NlRErZ8Y9V0Y9p6g7Jvz0m6_K1R4B7I6uYvj-x-O3k9f0m7n6c5b5a4z3y2x1w0v9u8t7s6r5q4p3o2n1m" }
  ];

  return (
    <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto min-h-screen">
      <section className="mb-20 text-center space-y-8">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-7xl md:text-9xl font-headline font-black tracking-tighter uppercase italic leading-none"
        >
          EXPLORE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary">ARCHIVES</span>
        </motion.h1>
        
        <div className="relative max-w-3xl mx-auto group">
          <input 
            className="w-full bg-surface-container-high/40 backdrop-blur-3xl border-2 border-outline-variant/10 rounded-full py-6 px-10 text-xl font-headline font-bold focus:border-secondary/50 focus:ring-4 focus:ring-secondary/10 transition-all outline-none placeholder:text-outline-variant/50" 
            placeholder="Search by title, genre, or studio..." 
            type="text"
          />
          <button className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-on-secondary shadow-lg shadow-secondary/20 hover:scale-110 active:scale-95 transition-all">
            <Search className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="mb-20">
        <div className="flex flex-wrap justify-center gap-4">
          <FilterChip icon={<Flame className="w-4 h-4" />} label="Hottest Arrivals" active />
          <FilterChip icon={<Award className="w-4 h-4" />} label="Award Winning" />
          <FilterChip icon={<Heart className="w-4 h-4" />} label="Community Gems" />
        </div>
      </section>

      {/* Grid Display */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Genre Sidebar */}
        <aside className="md:col-span-3 space-y-10">
          <div>
            <h3 className="text-sm font-headline font-bold uppercase tracking-widest text-primary mb-6">Master Genres</h3>
            <div className="space-y-2">
              {genres.map(genre => (
                <button key={genre} className="w-full text-left py-2 px-4 rounded-lg hover:bg-surface-container hover:text-secondary transition-all font-body text-sm font-medium text-on-surface-variant">
                  {genre}
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/10">
            <h4 className="text-sm font-headline font-bold uppercase tracking-widest text-secondary mb-4">Pro Filter</h4>
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase">
                <span className="text-on-surface-variant">Year</span>
                <span>2020 - 2024</span>
              </div>
              <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden flex">
                <div className="w-1/4 h-full"></div>
                <div className="w-1/2 h-full bg-secondary"></div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div className="md:col-span-9 space-y-16">
          <div className="flex flex-col md:flex-row gap-8">
            <FeaturedBox 
              title="KAIJU NO. 8" 
              subtitle="The transformation begins." 
              image="https://picsum.photos/seed/kaiju/800/600"
              color="secondary"
            />
            <FeaturedBox 
              title="SOLO LEVELING" 
              subtitle="Arise from the shadows." 
              image="https://picsum.photos/seed/solo/800/600"
              color="primary"
            />
          </div>

          <div className="space-y-10">
            <div className="flex justify-between items-center border-b border-outline-variant/10 pb-6">
              <h3 className="text-2xl font-headline font-bold uppercase tracking-tight italic">Global Catalog</h3>
              <div className="flex gap-2">
                <button className="p-2 bg-surface-container-high rounded text-secondary"><LayoutGrid className="w-5 h-5" /></button>
                <button className="p-2 text-on-surface-variant"><List className="w-5 h-5" /></button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[1,2,3,4,5,6,7,8].map(i => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[2/3] rounded-xl overflow-hidden bg-surface-container shadow-xl mb-4 relative ring-1 ring-white/5">
                    <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src={`https://picsum.photos/seed/${i * 10}/400/600`} alt="show" />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="kinetic-gradient text-[10px] font-black uppercase tracking-widest py-2 rounded">Quick Add</button>
                    </div>
                  </div>
                  <h4 className="font-bold text-sm truncate uppercase tracking-tight">Classic Title R-0{i}</h4>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Studio Ghibli • Movie</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FilterChip({ icon, label, active }: any) {
  return (
    <button className={cn(
      "flex items-center gap-3 px-8 py-3 rounded-full font-headline font-bold text-sm tracking-widest uppercase transition-all shadow-lg active:scale-95",
      active 
        ? "bg-secondary text-on-secondary-container shadow-secondary/20" 
        : "bg-surface-container border border-outline-variant/20 hover:border-secondary/50 text-on-surface-variant hover:text-on-surface"
    )}>
      {icon}
      {label}
    </button>
  );
}

function FeaturedBox({ title, subtitle, image, color }: any) {
  return (
    <div className="flex-1 relative aspect-[4/3] rounded-3xl overflow-hidden group border border-white/5 cinematic-shadow">
      <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src={image} alt={title} />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
      <div className="absolute bottom-10 left-10">
        <h4 className={cn("text-4xl font-headline font-black italic tracking-tighter mb-2", color === 'secondary' ? "text-secondary" : "text-primary")}>{title}</h4>
        <p className="text-on-surface-variant font-medium text-sm tracking-wide">{subtitle}</p>
      </div>
    </div>
  );
}
