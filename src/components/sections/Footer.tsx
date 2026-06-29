import { Phone, MessageCircle, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="container-narrow px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-bold text-white mb-3">
              Green Valley <span className="text-accent">Hotel</span>
            </h3>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Your serene lakeside escape in Makindye, Kampala. Experience warm Ugandan hospitality
              with modern comforts overlooking Lake Victoria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-heading font-bold text-white mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {[
                { label: 'Rooms & Suites', href: '#rooms' },
                { label: 'Restaurant', href: '#restaurant' },
                { label: 'Amenities', href: '#amenities' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-heading font-bold text-white mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+256772508599"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                +256 772 508 599
              </a>
              <a
                href="https://wa.me/256772508599"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <div className="flex items-start gap-2 text-sm text-white/60">
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>Ggaba Bypass Road, Makindye, Kampala</span>
              </div>
              <a
                href="https://www.facebook.com/greenvalleyhotel2005/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors mt-2"
                aria-label="Visit our Facebook page"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                Follow us on Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Green Valley Hotel. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium text-white/60 hover:text-accent transition-colors"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
