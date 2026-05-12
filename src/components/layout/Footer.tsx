import { MapPin, Clock, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/constants";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Brand */}
          <div>
            <div className="mb-4">
              <span className="text-white font-black text-2xl tracking-wider block">
                RAJA BAJA
              </span>
              <span className="text-brand-orange text-sm font-medium tracking-widest uppercase">
                Bengkel Fusan
              </span>
            </div>
            <p className="text-brand-silver text-sm leading-relaxed mb-6">
              Spesialis bengkel las dan konstruksi besi profesional. Menghadirkan
              solusi fabrikasi besi berkualitas dengan pengerjaan rapi dan material
              terbaik untuk hunian dan komersial Anda.
            </p>
            <div className="flex gap-3">
              <a
                href={`https://instagram.com/${SITE.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center text-brand-silver hover:text-white hover:border-brand-orange transition-colors duration-200"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center text-brand-silver hover:text-white hover:border-brand-orange transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 uppercase tracking-wider">
              Informasi Kontak
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="text-brand-silver text-xs uppercase tracking-wide mb-1">
                    WhatsApp
                  </p>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-brand-orange transition-colors font-medium"
                  >
                    {SITE.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="text-brand-silver text-xs uppercase tracking-wide mb-1">
                    Alamat
                  </p>
                  <p className="text-white">{SITE.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="text-brand-silver text-xs uppercase tracking-wide mb-1">
                    Jam Operasional
                  </p>
                  <p className="text-white">{SITE.hours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="text-brand-silver text-xs uppercase tracking-wide mb-1">
                    Instagram
                  </p>
                  <a
                    href={`https://instagram.com/${SITE.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-brand-orange transition-colors"
                  >
                    @{SITE.instagram}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Map */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 uppercase tracking-wider">
              Lokasi Kami
            </h3>
            <div className="rounded-xl overflow-hidden border border-brand-border">
              <iframe
                src={SITE.mapsEmbedSrc}
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Raja Baja Bengkel Fusan"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-brand-silver text-sm">
            © {currentYear} {SITE.name}. Semua hak dilindungi.
          </p>
          <p className="text-brand-silver text-sm">
            Bengkel Las & Konstruksi Besi Profesional
          </p>
        </div>
      </div>
    </footer>
  );
}
