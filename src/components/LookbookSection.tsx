import { STUDIO_CONFIG } from '../config/studioConfig';
import { EditorialImage } from './EditorialImage';

export function LookbookSection() {
  return (
    <section
      id="gallery"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Minimal Editorial Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[#1A1A1A]/12">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#7F6332]">
              Visual Proof
            </p>
            <h2
              className="mt-3 font-serif font-normal tracking-[-0.02em] text-[#1A1A1A] text-balance"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                lineHeight: 1.08,
              }}
            >
              The Studio Lookbook
            </h2>
          </div>

          <p className="max-w-[360px] text-sm leading-relaxed text-[#5A5650]">
            Real editorial finishes crafted inside our {STUDIO_CONFIG.city} studio—never filtered, never overstated.
          </p>
        </div>

        {/* 4-Column Asymmetric Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7 items-start">
          {STUDIO_CONFIG.lookbook.map((item) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden rounded-[2px] border border-[#1A1A1A]/10 bg-[#EFECE5] ${item.offsetClass}`}
            >
              <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                <EditorialImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle Editorial Caption Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#111111]/88 via-[#111111]/45 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#F7F5F0]">
                  <span className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#DFC28B]">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-serif text-xl font-normal leading-snug text-[#F7F5F0]">
                    {item.title}
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
