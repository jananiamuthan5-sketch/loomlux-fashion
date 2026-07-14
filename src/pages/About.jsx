import React from 'react';
import { FiAward, FiHeart, FiScissors, FiCompass } from 'react-icons/fi';

const About = () => {
  return (
    <div className="w-full pb-10">
      
      {/* 1. Header Banner */}
      <section className="relative h-[45vh] bg-stone-900 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595959183075-c1d09e519826?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
        <div className="relative z-20 text-center max-w-2xl px-4 text-white">
          <span className="text-xs uppercase font-extrabold tracking-[0.3em] text-secondary mb-3.5 block">
            Our Legacy
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wider mb-3">
            The LoomLux Story
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
            Crafting a timeless blend of regal Indian heritage and minimalist Western design since 2020.
          </p>
        </div>
      </section>

      {/* 2. Brand Story Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-5">
          <span className="text-xs text-secondary font-bold tracking-widest uppercase">
            A Journey of Elegance
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
            Whispers of Silk & Gold
          </h2>
          <p className="text-sm text-stone-605 dark:text-stone-300 leading-relaxed font-light">
            LoomLux was born out of a desire to create a fashion house where traditional craftsmanship could gracefully co-exist with modern minimalist silhouettes. Inspired by the rich looms of Varanasi, the delicate embroidery of Lucknow, and the clean geometric tailoring of European high-street fashion, we curated a brand that speaks to the modern woman.
          </p>
          <p className="text-sm text-stone-605 dark:text-stone-300 leading-relaxed font-light">
            Every garment we produce is a celebration of texture, color, and fit. From hand-spun linen trousers designed for breezy summer afternoons to heavy bridal lehengas detailing months of meticulous hand-embroidery, LoomLux stands for absolute quality, authenticity, and confidence.
          </p>
        </div>
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md bg-bgWarm">
          <img 
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80" 
            alt="Artisanal handweaving" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 3. Mission, Vision, and Philosophy */}
      <section className="bg-stone-100 dark:bg-stone-950/40 py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-8 rounded-2xl shadow-sm text-center">
              <FiCompass className="text-3xl text-secondary mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-3">Our Mission</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                To preserve and support authentic handloom weaving communities while offering modern women premium garments that inspire regal poise.
              </p>
            </div>

            <div className="bg-white dark:bg-stone-900 border border-stone-155 dark:border-stone-850 p-8 rounded-2xl shadow-sm text-center">
              <FiHeart className="text-3xl text-secondary mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-3">Our Vision</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                To establish a global luxury brand recognized for combining classical Indian textile arts with contemporary global design.
              </p>
            </div>

            <div className="bg-white dark:bg-stone-900 border border-stone-155 dark:border-stone-850 p-8 rounded-2xl shadow-sm text-center">
              <FiScissors className="text-3xl text-secondary mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-3">Fashion Philosophy</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                Fashion should feel premium, comfortable, and conscious. We reject micro-trends in favor of heirloom quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sustainability section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md order-2 lg:order-1 bg-bgWarm">
          <img 
            src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80" 
            alt="Eco-friendly fashion" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-5 order-1 lg:order-2">
          <span className="text-xs text-secondary font-bold tracking-widest uppercase">
            Conscious Luxury
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
            Commitment To Sustainability
          </h2>
          <p className="text-sm text-stone-605 dark:text-stone-300 leading-relaxed font-light">
            Luxury shouldn't come at the cost of our planet. LoomLux is committed to creating clothes responsibly. We use 100% biodegradable organic silks, French linen, and organic cotton. Our dyes are chemical-free and vegetable-based.
          </p>
          <p className="text-sm text-stone-605 dark:text-stone-300 leading-relaxed font-light font-medium text-primary dark:text-secondary">
            By avoiding overproduction and offering a complimentary adjustments policy, we ensure every piece fits perfectly and is treasured in your wardrobe for generations, reducing carbon waste.
          </p>
        </div>
      </section>

      {/* 5. Brand Timeline */}
      <section className="bg-stone-100 dark:bg-stone-950/40 py-16 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
              Milestones
            </span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
              Brand Journey Timeline
            </h2>
          </div>

          <div className="relative border-l-2 border-stone-250 dark:border-stone-800 ml-4 md:ml-32 pl-8 space-y-12">
            {[
              { year: '2020', title: 'Boutique Founding', desc: 'LoomLux was founded by a collective of textile researchers and designers in New York, launching our first micro-catalog of Varanasi handloom silk sarees.' },
              { year: '2022', title: 'Sustainable Fabric Expansion', desc: 'Introduced organic linen and vegetable-dyed cotton collections. Established direct fair-trade partnerships with 40+ rural weaver families.' },
              { year: '2024', title: 'Bespoke Custom Fitting', desc: 'Launched our complimentary tailoring and bridal customization services. Opened flagship physical experience showrooms in New York and New Delhi.' },
              { year: '2026', title: 'LoomLux Digital Global Boutique', desc: 'Created our premium responsive e-commerce web platform to bring boutique luxury items directly to fashion lovers worldwide.' }
            ].map((milestone) => (
              <div key={milestone.year} className="relative">
                {/* Year tag left aligned on desktop */}
                <div className="absolute -left-[5.5rem] top-0 hidden md:block w-16 text-right">
                  <span className="font-heading font-bold text-lg text-primary dark:text-secondary">{milestone.year}</span>
                </div>
                {/* Timeline circle badge */}
                <div className="absolute -left-[2.65rem] top-1.5 w-4 h-4 rounded-full bg-secondary border-4 border-bgWarm dark:border-stone-900" />
                
                <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-sm">
                  <span className="font-heading font-bold text-sm text-primary dark:text-secondary block md:hidden mb-1">{milestone.year}</span>
                  <h3 className="font-heading font-semibold text-sm md:text-base text-textDark dark:text-white mb-1.5">{milestone.title}</h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
