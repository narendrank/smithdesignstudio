import { Link } from 'react-router-dom';
import { SectionHeading } from '../../components/ui/SectionHeading';

const milestones = [
  ['2018', 'The First Vat', 'A natural dye experiment began with a single earthenware indigo vat in Chennai.'],
  ['2020', 'Cholamandal Studio', 'The studio moved to Cholamandal Artists’ Village and welcomed its first resident weavers.'],
  ['2023', 'Workshops & Community', 'The studio opened its doors for indigo, weaving, and crochet workshops.'],
  ['Today', 'Slow Fashion Archive', 'One-of-a-kind garments and collaborations with artists, architects, and independent brands.'],
];

export function AboutSection() {
  return (
    <section id="about" className="page-section bg-white" aria-label="About Us">
      <SectionHeading eyebrow="About Us" title="Honour the thread, respect the maker, dye with the earth." copy="Smith Design Studio is an independent textile design studio in Chennai, Tamil Nadu, led by a designer who graduated from the National Institute of Fashion Technology (NIFT). We make textiles by hand, working with handspun cotton, handwoven fabric, and natural indigo." />
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <article className="border border-stone-200 p-6">
          <p className="eyebrow">Our speciality</p>
          <h3 className="mb-3 text-2xl font-light">Fermented Indigo &amp; 80s Count Weaving</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li>Living natural indigo vats without synthetic fixatives</li>
            <li>Fine handspun khadi woven on traditional pit and frame looms</li>
            <li>Hand-crocheted accents and zero-waste garment finishes</li>
          </ul>
        </article>
        <article className="border border-stone-200 p-6">
          <p className="eyebrow">About the team</p>
          <h3 className="mb-3 text-2xl font-light">We Employ Weavers Directly</h3>
          <p>Our weavers, natural dyers, and pattern makers work together at Cholamandal Artists’ Village in Chennai.</p>
          <Link className="text-button mt-5" to="/#contact">Visit the studio</Link>
        </article>
      </div>
      <h3 className="eyebrow mt-14 border-t border-stone-200 pt-9 sm:mt-20 sm:pt-12">History of Smith Studio</h3>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {milestones.map(([year, title, text]) => (
          <li key={year} className="border-t border-stone-200 pt-4">
            <p className="eyebrow">{year}</p>
            <h4 className="mb-2 font-semibold">{title}</h4>
            <p className="text-sm">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
