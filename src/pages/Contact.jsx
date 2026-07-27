import { useState } from 'react';
import Button from '../components/Button';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClasses =
    'font-body text-sm text-ink bg-bone border border-line py-3 px-3.5 resize-y focus:outline-none';
  const labelClasses = 'flex flex-col gap-2 text-xs tracking-wide text-ink-soft uppercase';

  return (
    <main className="flex-1">
      <section className="max-w-[700px] mx-auto py-[clamp(48px,8vw,80px)] px-4 md:px-8 pt-[clamp(48px,8vw,80px)] pb-2 text-center">
        <p className="m-0 mb-3.5 text-xs uppercase tracking-[0.12em] text-moss">Get in touch</p>
        <h2 className="font-display font-medium italic text-[clamp(28px,4.5vw,42px)] m-0 mb-3.5">
          Questions, fit help, repairs
        </h2>
        <p className="text-[15px] leading-relaxed text-ink-soft mx-auto max-w-[520px]">
          Reach out for sizing help, a repair, or anything else — this is a demo form and
          doesn't send anywhere yet.
        </p>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 max-sm:py-10 grid grid-cols-[1fr_1.4fr] md:grid-cols-[1fr_1.4fr] max-md:grid-cols-1 gap-12">
        <div className="flex flex-col gap-6 text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-ink m-0 mb-1">Email</p>
            <a href="mailto:hello@fernandfold.studio" className="text-ink">
              hello@fernandfold.studio
            </a>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-ink m-0 mb-1">Studio hours</p>
            <span className="text-ink-soft">Mon–Fri, 9am–5pm</span>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-ink m-0 mb-1">Workshop</p>
            <span className="text-ink-soft">14 Mill Row, Studio 3</span>
          </div>
        </div>

        <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit}>
          {sent ? (
            <p className="text-[15px] text-moss py-5 border border-line bg-bone">
              Thanks — we'll get back to you shortly.
            </p>
          ) : (
            <>
              <label className={labelClasses}>
                Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                />
              </label>
              <label className={labelClasses}>
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                />
              </label>
              <label className={labelClasses}>
                Message
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                />
              </label>
              <Button type="submit" fullWidth>
                Send message
              </Button>
            </>
          )}
        </form>
      </section>
    </main>
  );
}
