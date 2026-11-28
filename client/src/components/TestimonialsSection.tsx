import { Card } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Katherine',
    title: 'Managing Director - Tapbit',
    quote:
      'Ashikur has been instrumental in scaling our exchange to serve 220K+ active community members. His strategic leadership and ability to build partnerships have been game-changing for our platform.',
  },
  {
    name: 'Anndy Lian',
    title: 'Chairman - INB Blockchain',
    quote:
      'Ashikur has an exceptional ability to identify blockchain opportunities and turn them into sustainable business growth. His strategic vision in Web3 is truly remarkable.',
  },
  {
    name: 'Zenne Zheng',
    title: 'Founder - JokerManor',
    quote:
      'Working with Ashikur has been transformative for our GameFi ecosystem. His deep understanding of both business development and blockchain technology sets him apart in the industry.',
  },
  {
    name: 'Aurora Zhou',
    title: 'BDM - Hotbit Exchange',
    quote:
      'Ashikur brings a unique combination of technical expertise and business acumen. His contributions to our blockchain projects have been invaluable and consistently exceed expectations.',
  },
  {
    name: 'Rosa Wong',
    title: 'Managing Director - PlutusFi',
    quote:
      'A true visionary in the Web3 space. Ashikur\'s strategic partnerships and innovative approach to business development have helped us achieve remarkable growth in competitive markets.',
  },
  {
    name: 'Yvonne Wong',
    title: 'Managing Director - AscendEX',
    quote:
      'Ashikur\'s expertise in blockchain solutions and his proactive approach to problem-solving make him an outstanding leader. His work has significantly impacted our venture\'s success.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6" data-testid="section-testimonials">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-[#0F172A] mb-4">
          Testimonials
        </h2>
        
        <div className="h-0.5 w-16 bg-[#1E3A8A] mx-auto mb-10 sm:mb-12 rounded-full" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-5 sm:p-6 bg-white border-[#E2E8F0] shadow-sm hover:shadow-md group relative overflow-hidden transition-shadow"
              data-testid={`card-testimonial-${testimonial.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              <div className="relative">
                <Quote className="w-8 h-8 text-primary mb-4" />
                
                <p className="text-[#475569] italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                <div className="border-t border-[#E2E8F0] pt-4">
                  <p className="font-bold text-[#0F172A] text-lg">{testimonial.name}</p>
                  <p className="text-sm text-[#1E3A8A] font-medium mt-1">{testimonial.title}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
