import { Link } from 'react-router-dom';
import { SectionHeading } from '../../components/ui/SectionHeading';
import indigo from '../../assets/images/Indigo-Workshop.jpg';
import weaving from '../../assets/images/Weaving-Workshop.jpg';
import crochet from '../../assets/images/Crochet1Workshop.jpg';

const workshops = [
  ['Indigo Workshop', '2 days · ₹3,800 · up to 8 seats', 'Learn fermented indigo dyeing, shibori and how to care for naturally dyed textiles.', indigo, 'Indigo-dyed yarn hanging to dry'],
  ['Weaving Workshop', '2 days · ₹4,200 · up to 6 seats', 'Explore the loom, prepare a warp, and weave a cotton sampler.', weaving, 'Workshop participants weaving at handlooms'],
  ['Crochet Workshop', '1 day · ₹2,400 · up to 8 seats', 'Learn foundational stitches using natural cotton and studio-dyed yarn.', crochet, 'Hands crocheting a square with natural cotton yarn'],
];

export function WorkshopSection() {
  return (
    <section id="workshop" className="page-section bg-stone-100">
      <SectionHeading eyebrow="Workshop" title="Learn the Rhythm of Slow Craft" copy="Join hands-on textile workshops in Chennai, from natural indigo dyeing and shibori to handloom weaving and crochet. Ask the studio about upcoming dates." />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {workshops.map(([title, details, copy, image, alt]) => (
          <article className="flex flex-col border border-stone-200 bg-white" key={title}>
            <img src={image} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="flex flex-1 flex-col items-start p-6">
            <p className="eyebrow">{details}</p>
            <h3 className="mb-2 text-xl">{title}</h3>
            <p className="flex-1">{copy}</p>
            <Link className="text-button mt-5" to="/#contact">Enquire</Link>
            </div>
          </article>
        ))}
      </div>
      <details className="mt-8 border-t border-stone-300 pt-4">
        <summary className="cursor-pointer font-semibold">Workshop Guidelines</summary>
        <p className="mt-3">Confirm your dates with the studio before visiting. Cotton swatches, dye-vat access, tools, aprons, and gloves are provided. You may bring one small natural-fibre garment for a test dye.</p>
      </details>
    </section>
  );
}
