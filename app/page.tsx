export default function TheBinDoctorLandingPage() {
  const plans = [
    {
      title: 'One-Time Cleaning',
      price: '$30+',
      description: 'A deep cleaning, sanitizing, and deodorizing service for dirty residential trash cans.',
      features: ['Pressure washed', 'Sanitized', 'Deodorized', 'Quick turnaround'],
    },
    {
      title: 'Recurring Service',
      price: '$30+/visit',
      description: 'Keep your bins clean and fresh year-round with scheduled service.',
      features: ['Recurring service', 'Odor control', 'Text reminders', 'Priority booking'],
    },
    {
      title: 'Commercial Service',
      price: 'Custom',
      description: 'Reliable bin cleaning for apartment buildings, restaurants, HOAs, and businesses.',
      features: ['Flexible scheduling', 'Bulk pricing', 'Sanitation focused', 'Custom quote'],
    },
  ];

  const steps = [
    'We arrive at your location on your scheduled day.',
    'We clean, sanitize, and deodorize each bin.',
    'You get back a cleaner, fresher trash can with less odor and less mess.',
  ];

  const testimonials = [
    {
      name: 'Local Homeowner',
      quote: 'Fast, professional, and my bins smelled way better after just one visit.',
    },
    {
      name: 'Property Manager',
      quote: 'Reliable service and a great way to keep the property cleaner and fresher.',
    },
    {
      name: 'Busy Parent',
      quote: 'I never realized how much I needed this until I booked it.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="bg-gradient-to-b from-sky-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-sky-200 bg-white px-4 py-1 text-sm font-medium text-sky-700 shadow-sm">
                The Bin Doctor
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Dirty bins? We’ve got the treatment.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                The Bin Doctor provides professional trash can cleaning for homes and businesses in Broward County. We clean,
                sanitize, and deodorize dirty bins so your home smells fresher and your cans look better.
              </p>
              <div className="mt-4 inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                The doctor is in for dirty bins.
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#quote"
                  className="rounded-2xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                >
                  Get a Free Quote
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm"
                >
                  View Services
                </a>
              </div>
            </div>

            <div>
              <div className="rounded-[2rem] border border-sky-100 bg-white p-8 shadow-2xl">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-2xl">
                    🩺
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Why people book us</h2>
                    <p className="text-slate-600">Simple, sanitary, and convenient.</p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-semibold">Odor Removal</h3>
                    <p className="mt-2 text-sm text-slate-600">Helps get rid of built-up smells from food waste and grime.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-semibold">Sanitized Finish</h3>
                    <p className="mt-2 text-sm text-slate-600">A cleaner surface with less residue and less mess.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-semibold">Convenient Service</h3>
                    <p className="mt-2 text-sm text-slate-600">We come to you, so there’s no hauling, scrubbing, or stress on your part.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-semibold">Homes & Businesses</h3>
                    <p className="mt-2 text-sm text-slate-600">Ideal for homeowners, rentals, restaurants, apartment properties, and HOAs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Services</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Cleaning plans built for your needs</h2>
          <p className="mt-4 text-slate-600">
            Choose a one-time cleaning or recurring service to keep your trash cans fresh all year.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold">{plan.title}</h3>
              <p className="mt-2 text-3xl font-semibold text-sky-600">{plan.price}</p>
              <p className="mt-4 text-slate-600">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">How it works</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Fast, simple, and mess-free</h2>
              <div className="mt-8 space-y-4">
                {steps.map((step, index) => (
                  <div key={step} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700">
                      {index + 1}
                    </div>
                    <p className="pt-2 text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-lg" id="quote">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Free Quote</p>
              <h3 className="mt-2 text-2xl font-bold">Ready to book with The Bin Doctor?</h3>
              <p className="mt-3 text-slate-600">Call, text, or send your info here to get started.</p>

              <div className="mt-8 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">Name</label>
                  <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Phone</label>
                  <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="754-204-2103" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Address / Area</label>
                  <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Broward County" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Service Type</label>
                  <select className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none">
                    <option>One-Time Cleaning</option>
                    <option>Recurring Service</option>
                    <option>Commercial Service</option>
                  </select>
                </div>
                <button className="w-full rounded-2xl bg-sky-600 px-6 py-3 font-semibold text-white shadow-lg">
                  Request My Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Testimonials</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What customers will love about your service</h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-slate-700">“{item.quote}”</p>
              <p className="mt-6 font-semibold text-slate-900">— {item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-semibold text-slate-900">The Bin Doctor</p>
            <p>The doctor is in for dirty bins.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <span>Phone: 754-204-2103</span>
            <span>Email: freshbinbro@gmail.com</span>
            <span>Service Area: Broward County</span>
          </div>
        </div>
      </footer>
    </div>
  );
}