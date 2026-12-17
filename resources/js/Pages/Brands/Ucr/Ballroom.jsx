import React from 'react';
import { Head } from '@inertiajs/react';
import UcrLayout from '@/Layouts/Brands/UcrLayout';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function Ballroom({ brand }) {

    const imgPath = "/images/ballroom";
    const heroImage = `${imgPath}/cover1.webp`;

    // Data gambar untuk Ballroom Gallery Carousel
    // Tiap foto punya 2 ukuran: `name-800.webp` (mobile) & `name.webp` (1600px, desktop/retina)
    const ballroomImages = [
        { name: "ballroom4", w: 1600, h: 898, alt: "Grand Ballroom" },
        { name: "ballroom3", w: 1600, h: 898, alt: "Corporate Gathering" },
        { name: "ballroom1", w: 1600, h: 1200, alt: "Birthday Celebration" },
        { name: "ballroom6", w: 1600, h: 898, alt: "Photography Exhibition" },
        { name: "ballroom5", w: 1600, h: 1200, alt: "Ballroom Setup" }
    ];

    // Lebar slide: 1.2 slide/view (<640px), 1.5 (640px+), 2.5 (1024px+)
    const gallerySizes = "(min-width: 1024px) 40vw, (min-width: 640px) 67vw, 83vw";

    return (
        <div className="bg-white">
            <Head title={`Ballroom - ${brand?.name || 'Umara Cipta Rasa'}`} />

            <main>
                {/* --- HERO SECTION --- */}
                <section id="hero" className="hero-card">
                    <div className="container-hero-fluid w-full">
                        <div className="hero-media relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
                            <img
                                src={heroImage}
                                alt="Umara Ballroom"
                                width={1280}
                                height={853}
                                fetchPriority="high"
                                decoding="async"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/30"></div>
                        </div>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="hero-text pt-16 pb-20 text-center max-w-4xl mx-auto">
                            <h1 className="headline text-4xl md:text-5xl lg:text-6xl font-playfair text-[#C5A859] mb-6 tracking-wider">
                                Ballroom
                            </h1>
                            <p className="text-lg text-gray-700 tracking-wide leading-relaxed font-light">
                                Spanning 600 m², the Umara Ballroom brings four ballrooms together in one grand space. Each room can host its own occasion, from birthdays and seminars to intimate reunions, or open into a single grand hall for weddings and corporate gatherings. Equipped with a stage, projector and screen, sound system, air conditioning, a prayer room, and ample parking, every event is supported by Umara's signature cuisine and attentive service, so you can focus on the moments that matter.
                            </p>
                        </div>
                    </div>
                </section>

                {/* --- BALLROOM GALLERY (SWIPER CAROUSEL) --- */}
                <section id="ballroom-gallery" className="py-20 overflow-hidden bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
                        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-[#C5A859] tracking-wider mb-4">
                            Ballroom Gallery
                        </h2>
                        <p className="text-gray-600 text-lg font-light">
                            Four ballrooms, one grand space, set for weddings, gatherings, exhibitions, and celebrations.
                        </p>
                    </div>

                    <div className="relative max-w-[100vw] mx-auto px-4">
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            spaceBetween={24}
                            slidesPerView={1.2}
                            centeredSlides={true}
                            loop={true}
                            autoplay={{ delay: 3500, disableOnInteraction: false }}
                            breakpoints={{
                                640: { slidesPerView: 1.5 },
                                1024: { slidesPerView: 2.5 },
                            }}
                            navigation={{
                                prevEl: '.ballroom-prev',
                                nextEl: '.ballroom-next',
                            }}
                            className="w-full pb-16"
                        >
                            {ballroomImages.map((image, index) => (
                                <SwiperSlide key={index}>
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-md group">
                                        <img
                                            src={`${imgPath}/${image.name}.webp`}
                                            srcSet={`${imgPath}/${image.name}-800.webp 800w, ${imgPath}/${image.name}.webp 1600w`}
                                            sizes={gallerySizes}
                                            width={image.w}
                                            height={image.h}
                                            alt={image.alt}
                                            loading="lazy"
                                            decoding="async"
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        {/* Overlay teks judul foto saat dihover */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                            <p className="text-white p-6 font-medium tracking-wide">
                                                {image.alt}
                                            </p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Custom Navigation Buttons */}
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 flex items-center justify-center gap-4 bg-white/80 backdrop-blur-sm border border-[#E1D5A6] rounded-full px-4 py-2 z-10 shadow-lg">
                            <button className="ballroom-prev w-10 h-10 flex items-center justify-center text-[#C5A859] hover:bg-[#C5A859] hover:text-white rounded-full transition-colors cursor-pointer" aria-label="Previous">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            </button>
                            <button className="ballroom-next w-10 h-10 flex items-center justify-center text-[#C5A859] hover:bg-[#C5A859] hover:text-white rounded-full transition-colors cursor-pointer" aria-label="Next">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </button>
                        </div>
                    </div>
                </section>

                {/* --- CTA SECTION --- */}
                <section id="cta-action" className="py-24 bg-[#FCFBF7] border-t border-[#E1D5A6]">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[#C5A859] mb-6 leading-tight">
                            Let's Plan Your Event
                        </h2>
                        <p className="text-gray-600 mb-10 text-lg font-light leading-relaxed">
                            Our team will help tailor the space, capacity, and package to your needs. Pricing varies by package and date, so reach out for a personalized quote.
                        </p>
                        <a
                            href="https://wa.me/6281212008700"
                            target="_blank" rel="noreferrer"
                            className="inline-block px-8 py-4 border-2 border-[#C5A859] bg-[#C5A859] text-white hover:bg-transparent hover:text-[#C5A859] font-medium tracking-widest uppercase transition-colors shadow-lg hover:shadow-none"
                        >
                            Request a Quote
                        </a>
                    </div>
                </section>

            </main>
        </div>
    );
}

// Pasang Layout UCR
Ballroom.layout = page => <UcrLayout children={page} brand={page.props.brand} />;
