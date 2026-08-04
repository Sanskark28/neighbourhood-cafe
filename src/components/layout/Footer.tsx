import { Link } from 'react-router-dom';
import { Camera, Users, MessageCircle, MapPin } from 'lucide-react';
import { CoffeeMark, MapRouteDivider } from '@/components/ui/SignatureArt';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <MapRouteDivider className="absolute -top-6 left-0 h-16 w-full text-cream" />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <CoffeeMark className="h-9 w-9 text-clay-soft" />
              <span className="font-display text-2xl font-semibold">Neighbourhood</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              Where every cup feels like home. A small-batch roastery and kitchen for the
              people who live, work, and linger nearby.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Camera, Users, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-clay hover:text-clay-soft"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-cream/50">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li><Link to="/menu" className="transition-colors hover:text-clay-soft">Menu</Link></li>
              <li><Link to="/story" className="transition-colors hover:text-clay-soft">Our Story</Link></li>
              <li><Link to="/gallery" className="transition-colors hover:text-clay-soft">Gallery</Link></li>
              <li><Link to="/order" className="transition-colors hover:text-clay-soft">Order Online</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-cream/50">Visit</h4>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-clay-soft" /> 24 Church Street, Bengaluru</li>
              <li>Mon–Fri, 7:30am – 10pm</li>
              <li>Sat–Sun, 8am – 11pm</li>
              <li>hello@neighbourhood.cafe</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/45 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Neighbourhood Coffee Co. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream/70">Privacy</a>
            <a href="#" className="hover:text-cream/70">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
