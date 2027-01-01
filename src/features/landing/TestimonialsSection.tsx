const testimonials = [
  ['Ananya R., Textile Collector', 'Walking into the indigo dye studio at Cholamandal feels like pressing pause on the world. My handwoven stole has a depth of blue no machine could imitate.'],
  ['Karthik S., Workshop Participant', 'The weekend weaving workshop taught me more patience in two days than I had learned all year. Incredible warmth from the resident artisans.'],
  ['Meera V., Architect, Chennai', 'Knowing the exact yarn count, fermented vat process, and the weaver behind my tunic makes wearing Smith Design Studio truly special.'],
];

export function TestimonialsSection() {
  return (
    <section className="page-section bg-white text-center" aria-labelledby="studio-voices">
      <h2 id="studio-voices" className="eyebrow">Voices from the Studio</h2>
      <div className="mx-auto mt-8 grid max-w-5xl gap-8 md:grid-cols-3">
        {testimonials.map(([name, quote]) => (
          <blockquote key={name}>
            <p className="mb-4 text-sm leading-relaxed italic">“{quote}”</p>
            <footer className="eyebrow">— {name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
