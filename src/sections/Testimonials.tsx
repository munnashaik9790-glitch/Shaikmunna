import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import { TESTIMONIALS } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";

export function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container-px">
        <SectionHeading eyebrow="Testimonials" title="What people say" />
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          className="!pb-14"
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.quote}>
              <div className="glass h-full p-8">
                <FaQuoteLeft className="mb-4 text-2xl text-primary/60" />
                <p className="text-slate-300">{t.quote}</p>
                <div className="mt-6">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-slate-400">{t.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
