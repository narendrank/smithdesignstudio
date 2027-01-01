import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import vat from '../../assets/images/Collaborate1.jpg';
import consultation from '../../assets/images/Collaborate2.jpg';
import design from '../../assets/images/Collaborate3.jpg';
import dyeing from '../../assets/images/Collaborate4.jpg';

const services = [
  { title: 'Share Our Vat', copy: 'Reserve supervised access to the living fermented indigo vat.', image: vat, alt: 'Two makers lifting indigo yarn from a vat' },
  { title: 'Consultations', copy: 'Discuss craft sourcing, natural dye setup, and small-batch production.', image: consultation, alt: 'A studio team discussing textiles around a worktable' },
  { title: 'Design Solutions', copy: 'Work with our Chennai studio on art direction, bespoke handwoven textiles, and made-to-order garments.', image: design, alt: 'Cotton, yarn, fabric swatches, and an indigo colour palette' },
  { title: 'Dyeing', copy: 'Ask about custom natural dyeing in Chennai for small batches of yarn, fabric, or finished garments.', image: dyeing, alt: 'A maker lifting blue fabric from an indigo dye bath' },
];

export function EnquirySection() {
  return (
    <section id="collaborate" className="enquiry-section page-section">
      <p className="eyebrow">Collaborate With Us</p>
      <h2>Co-create with our weavers, designers &amp; living vats.</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ title, copy, image, alt }) => (
          <article className="flex flex-col border border-stone-300 bg-white" key={title}>
            <img src={image} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="flex flex-1 flex-col items-start p-5">
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="flex-1">{copy}</p>
            <Link to="/#contact" className="text-button mt-4" aria-label={`Enquire about ${title}`}>
              Enquire <ArrowRight size={14} />
            </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
