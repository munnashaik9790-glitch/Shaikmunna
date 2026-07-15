import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FiMessageSquare } from 'react-icons/fi'
import 'swiper/css'
import 'swiper/css/pagination'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { testimonials } from '../data/portfolio'

export const Testimonials = () => (
  <section className="section section--testimonials">
    <div className="section-shell">
      <SectionTitle
        eyebrow="07 / Collaboration"
        title="Strong work feels effortless to everyone else."
        description="Representative feedback placeholders illustrating the collaborative standard brought to product and client engagements."
      />
      <Reveal>
        <Swiper
          className="testimonials-slider"
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={24}
          loop
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.quote}>
              <article className="testimonial-card glass-card">
                <FiMessageSquare />
                <blockquote>“{testimonial.quote}”</blockquote>
                <div>
                  <span>{testimonial.name.charAt(0)}</span>
                  <p>
                    <strong>{testimonial.name}</strong>
                    {testimonial.role}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </div>
  </section>
)
