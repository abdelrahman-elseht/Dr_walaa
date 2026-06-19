import type { Testimonial } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="section section--soft" id="testimonials">
      <div className="container">
        <SectionHeader eyebrow="آراء المرضى" title="تجربة المريض جزء من جودة الرعاية" intro="مساحة مخصصة لعرض التقييمات الموثقة بعد الحصول على موافقة أصحابها." />
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.displayName}>
              <div className="testimonial-top"><span className="avatar"><Icon name="user" size={30} /></span><span className="quote-mark">“</span></div>
              <p>{testimonial.text}</p>
              <div aria-label={`${testimonial.rating} نجوم`} className="stars">
                {Array.from({ length: testimonial.rating }).map((_, index) => <Icon name="star" size={18} key={index} />)}
              </div>
              <div className="reviewer"><strong>{testimonial.displayName}</strong><span>{testimonial.source}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
