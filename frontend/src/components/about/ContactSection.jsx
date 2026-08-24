import { useId, useState } from 'react'

import Button from '@/components/ui/Button'
import KasavuLine from '@/components/ui/KasavuLine'

/**
 * Underline-style field, per the design doc's Forms & Inputs spec: transparent
 * background, 1px `--kf-sand` bottom border, shifting to gold on focus over
 * 200ms, with the label above in eyebrow style.
 */
function Field({ label, name, type = 'text', as = 'input', required = true }) {
  const id = useId()
  const Tag = as

  return (
    <p className="flex flex-col">
      <label htmlFor={id} className="text-eyebrow text-muted uppercase">
        {label}
      </label>
      <Tag
        id={id}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? 4 : undefined}
        required={required}
        className="text-body text-ink border-sand focus:border-gold mt-3 w-full border-0 border-b bg-transparent py-2 transition-colors duration-200 outline-none"
      />
    </p>
  )
}

/**
 * Contact section, folded into About Us rather than living on its own page
 * (PRD §7.4).
 *
 * The form does not submit anywhere this phase — there is no backend. It
 * short-circuits to a visible success state so the interaction can be reviewed,
 * and is wired to a real endpoint in Phase 3.
 */
export default function ContactSection() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO (Phase 3): POST to the contact endpoint. No-op for the demo.
    setSent(true)
  }

  return (
    <section
      aria-labelledby="contact-heading"
      className="bg-ivory px-gutter lg:px-gutter-lg py-section lg:py-section-lg"
    >
      <div className="max-w-grid mx-auto grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="text-eyebrow text-gold uppercase">Get in touch</p>
          <h2 id="contact-heading" className="text-h1 font-display text-ink mt-4">
            Say hello
          </h2>
          <KasavuLine className="mt-6" />

          <p className="text-body-lg text-muted mt-8">
            Questions about an order, a size, or one of the studios we work with — or you make
            kurtis and would like us to see them. Either way, this reaches us.
          </p>

          <address className="text-body text-ink mt-10 space-y-2 not-italic">
            <p>Kerala Fashion</p>
            <p className="text-muted">Kochi, Kerala, India</p>
            <p>
              <a
                href="mailto:hello@keralafashion.in"
                className="decoration-gold focus-visible:outline-gold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                hello@keralafashion.in
              </a>
            </p>
            <p>
              <a
                href="tel:+914841234567"
                className="decoration-gold focus-visible:outline-gold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                +91 484 123 4567
              </a>
            </p>
          </address>
        </div>

        <div>
          {sent ? (
            <div
              role="status"
              className="border-gold flex h-full flex-col justify-center border-l-2 pl-8"
            >
              <h3 className="text-h3 font-display text-ink">Thank you — that&apos;s reached us</h3>
              <p className="text-body text-muted mt-4">
                We read everything that comes in and usually reply within two working days.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-button text-ink decoration-gold focus-visible:outline-gold mt-8 self-start uppercase underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <Field label="Your name" name="name" />
              <Field label="Email" name="email" type="email" />
              <Field label="Message" name="message" as="textarea" />
              <Button type="submit" variant="primary" className="mt-4">
                Send message
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
