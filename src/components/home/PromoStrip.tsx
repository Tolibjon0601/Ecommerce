import { BadgePercent, Boxes, CreditCard, Headphones } from 'lucide-react';

const promos = [
  {
    icon: BadgePercent,
    title: 'Discount zones',
    description: 'Highlight steep markdowns first, just like a promo-heavy marketplace homepage.',
  },
  {
    icon: Boxes,
    title: 'Wide categories',
    description: 'Beauty, tech, furniture, groceries, and more pulled directly from the API.',
  },
  {
    icon: CreditCard,
    title: 'Clean checkout prep',
    description: 'Cart state is persisted in localStorage so the flow survives refreshes.',
  },
  {
    icon: Headphones,
    title: 'Responsive support',
    description: 'Built for mobile-first browsing with collapsible filters and touch-friendly cards.',
  },
];

const PromoStrip = () => {
  return (
    <section className="section-shell pt-0">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {promos.map(({ icon: Icon, title, description }) => (
          <article className="surface-card p-5" key={title}>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-orange-50 text-amber-600">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PromoStrip;
