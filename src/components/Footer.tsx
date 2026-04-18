import { Globe, MessageSquare, Share2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#000000] w-full py-12 transition-colors duration-200">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8 max-w-7xl mx-auto">
        <div className="col-span-2 md:col-span-1">
          <h4 className="text-lg font-bold text-[#df8eff] font-headline mb-6">AniStream</h4>
          <p className="font-body text-sm tracking-wide text-slate-500 mb-4">
            © 2024 AniStream. Treating anime as high art.
          </p>
          <div className="flex gap-4">
            <Globe className="w-5 h-5 text-slate-500 hover:text-primary cursor-pointer transition-colors" />
            <MessageSquare className="w-5 h-5 text-slate-500 hover:text-primary cursor-pointer transition-colors" />
            <Share2 className="w-5 h-5 text-slate-500 hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h5 className="text-white font-bold mb-6 uppercase text-xs tracking-widest font-headline">Discover</h5>
          <ul className="space-y-4 font-body text-sm">
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Genres</a></li>
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Studios</a></li>
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Top 100</a></li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-bold mb-6 uppercase text-xs tracking-widest font-headline">Connect</h5>
          <ul className="space-y-4 font-body text-sm">
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">MAL Integration</a></li>
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">AniList Integration</a></li>
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Discord Community</a></li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-bold mb-6 uppercase text-xs tracking-widest font-headline">Legal</h5>
          <ul className="space-y-4 font-body text-sm">
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Terms of Service</a></li>
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Privacy Policy</a></li>
            <li><a className="text-slate-500 hover:text-purple-300 underline underline-offset-4 transition-all" href="#">Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
