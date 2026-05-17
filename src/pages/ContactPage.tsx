import { ContactForm } from '../components/forms/ContactForm';
import { PageLayout } from '../components/layout/PageLayout';
import { CONTACT } from '../data/content';
import { INFO_EMAIL, PHONE, PHONE_HREF, PRESS_EMAIL } from '../data/footer';

export function ContactPage() {
  return (
    <PageLayout label="Contact" title="Get in touch">
      <div className="grid gap-16 lg:grid-cols-2">
        <div className="space-y-8 font-serif text-lg leading-relaxed text-neutral-700">
          <div>
            <p className="label-caps mb-2">Address</p>
            <p>{CONTACT.address}</p>
          </div>
          <div>
            <p className="label-caps mb-2">General Enquiries</p>
            <a href={`mailto:${INFO_EMAIL}`} className="hover:opacity-70">
              {INFO_EMAIL}
            </a>
            <br />
            <a href={PHONE_HREF} className="hover:opacity-70">
              {PHONE}
            </a>
          </div>
          <div>
            <p className="label-caps mb-2">Press</p>
            <a href={`mailto:${PRESS_EMAIL}`} className="hover:opacity-70">
              {PRESS_EMAIL}
            </a>
          </div>
        </div>
        <div>
          <p className="label-caps mb-6">Send a message</p>
          <ContactForm />
        </div>
      </div>
    </PageLayout>
  );
}
