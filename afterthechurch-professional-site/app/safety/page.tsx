import type { Metadata } from "next";
import { ArrowUpRight, ChevronDown, Globe2, Phone, MessageCircle, ShieldCheck, FileText, LockKeyhole, PhoneCall } from "lucide-react";
import styles from "./support.module.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Safety and Urgent Help",
  description:
    "Practical safety planning and verified survivor-support contacts for the UK, Norway, the United States and other countries."
};

type SupportContact = {
  name: string;
  purpose: string;
  phone?: string;
  phoneHref?: string;
  text?: string;
  textHref?: string;
  availability?: string;
  href: string;
  linkLabel: string;
};

const planningAreas = [
  {
    title: "People and communication",
    text: "Choose one or two trusted contacts, agree on a safer way to communicate and decide what a code word should mean."
  },
  {
    title: "Documents and records",
    text: "Consider identification, medical information, financial records, important messages and contact details. Store copies only where discovery will not increase risk."
  },
  {
    title: "Health and medication",
    text: "Identify independent medical care, necessary medication, prescriptions and any health decision that should not depend on a religious leader’s permission."
  },
  {
    title: "Money, housing and transport",
    text: "Map what you can access now, what the organisation controls, where you could stay briefly and how you could travel without relying on the same authority."
  }
];

const ukContacts: SupportContact[] = [
  {
    name: "National Domestic Abuse Helpline",
    purpose: "Confidential support, options and refuge referrals for women, run by Refuge.",
    phone: "0808 2000 247",
    phoneHref: "tel:08082000247",
    availability: "Free, 24 hours a day",
    href: "https://www.nationaldahelpline.org.uk/",
    linkLabel: "Call, chat or plan online"
  },
  {
    name: "Men’s Advice Line",
    purpose: "Specialist domestic-abuse support for men, including trans and non-binary people.",
    phone: "0808 801 0327",
    phoneHref: "tel:08088010327",
    href: "https://mensadviceline.org.uk/",
    linkLabel: "Check current opening times and webchat"
  },
  {
    name: "Galop",
    purpose: "Domestic-abuse support for LGBT+ people, plus specialist help with hate crime and conversion practices.",
    phone: "0800 999 5428",
    phoneHref: "tel:08009995428",
    href: "https://galop.org.uk/get-help/helplines/",
    linkLabel: "Check helpline hours and online options"
  },
  {
    name: "Rape Crisis England & Wales",
    purpose: "Specialist support if something sexual happened without consent, or you are unsure.",
    phone: "0808 500 2222",
    phoneHref: "tel:08085002222",
    availability: "Free phone and online chat, 24 hours a day; ages 16+",
    href: "https://rapecrisis.org.uk/get-help/want-to-talk/",
    linkLabel: "Open the support line"
  },
  {
    name: "NHS urgent mental-health help",
    purpose: "Urgent assessment and connection to a local mental-health professional.",
    phone: "111",
    phoneHref: "tel:111",
    availability: "Call 111 and select the mental-health option",
    href: "https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/",
    linkLabel: "Read NHS urgent-help guidance"
  },
  {
    name: "Samaritans",
    purpose: "A listening service for distress, despair or suicidal thoughts.",
    phone: "116 123",
    phoneHref: "tel:116123",
    availability: "Free, day or night",
    href: "https://www.samaritans.org/how-we-can-help/contact-samaritan/talk-us-phone/",
    linkLabel: "See what happens when you call"
  },
  {
    name: "Childline and NSPCC",
    purpose: "Childline supports anyone under 19. Adults worried about a child can contact the NSPCC.",
    phone: "Childline: 0800 1111",
    phoneHref: "tel:08001111",
    text: "NSPCC: 0808 800 5000",
    textHref: "tel:08088005000",
    href: "https://www.nspcc.org.uk/keeping-children-safe/reporting-abuse/nspcc-helpline/",
    linkLabel: "Report a concern or get advice"
  },
  {
    name: "Housing, benefits, debt and legal routes",
    purpose: "Shelter can help with homelessness and housing rights. Citizens Advice can help map benefits, debt, employment, family and consumer options.",
    href: "https://www.citizensadvice.org.uk/",
    linkLabel: "Find your local Citizens Advice service"
  }
];

const norwayContacts: SupportContact[] = [
  {
    name: "VO-linjen",
    purpose: "Norway’s national helpline for anyone affected by domestic violence or abuse, including concerned relatives.",
    phone: "116 006",
    phoneHref: "tel:116006",
    availability: "Free, anonymous if preferred, 24 hours a day; Norwegian and English",
    href: "https://dinutvei.no/en/english/the-vo-helpline-116-006/",
    linkLabel: "Call, chat or find local services"
  },
  {
    name: "Legevakt",
    purpose: "Immediate medical or mental-health help that cannot wait for your GP. Call 113 when life or health is in immediate danger.",
    phone: "116 117",
    phoneHref: "tel:116117",
    availability: "Free to call, 24 hours a day",
    href: "https://www.helsenorge.no/en/help-services-in-the-municipalities/out-of-hours-medical-service/",
    linkLabel: "Read official medical guidance"
  },
  {
    name: "Mental Helse",
    purpose: "Anonymous emotional support when you need someone to talk to.",
    phone: "116 123",
    phoneHref: "tel:116123",
    availability: "Free; phone and chat are open around the clock",
    href: "https://www.helsenorge.no/en/healthcare/",
    linkLabel: "See Helsenorge’s support options"
  },
  {
    name: "Children, young people and sexual abuse",
    purpose: "The emergency helpline for children and young people is 116 111. Dinutvei lists sexual-abuse support, crisis shelters and local services.",
    phone: "116 111",
    phoneHref: "tel:116111",
    href: "https://dinutvei.no/en/",
    linkLabel: "Find a specialist service"
  }
];

const usContacts: SupportContact[] = [
  {
    name: "National Domestic Violence Hotline",
    purpose: "Live advocates for relationship abuse, safety planning and local referrals.",
    phone: "800-799-7233",
    phoneHref: "tel:18007997233",
    text: "Text START to 88788",
    textHref: "sms:88788?body=START",
    availability: "Free and confidential, 24 hours a day",
    href: "https://www.thehotline.org/get-help/",
    linkLabel: "Chat with a live advocate"
  },
  {
    name: "RAINN National Sexual Assault Hotline",
    purpose: "Specialist support for sexual assault and connection to local services.",
    phone: "800-656-4673",
    phoneHref: "tel:18006564673",
    text: "Text HOPE to 64673",
    textHref: "sms:64673?body=HOPE",
    availability: "Free and confidential, 24 hours a day; English and Spanish",
    href: "https://rainn.org/help-and-healing/hotline/",
    linkLabel: "Open the hotline and chat"
  },
  {
    name: "988 Suicide & Crisis Lifeline",
    purpose: "A crisis counsellor for suicidal thoughts, emotional distress or concern about another person.",
    phone: "Call or text 988",
    phoneHref: "tel:988",
    availability: "Free and confidential, 24 hours a day",
    href: "https://988lifeline.org/",
    linkLabel: "Chat with 988"
  },
  {
    name: "211 local essentials",
    purpose: "Local referrals for housing, food, healthcare, bills and other essential services.",
    phone: "211",
    phoneHref: "tel:211",
    href: "https://www.211.org/",
    linkLabel: "Search local 211 services"
  }
];


const regions = [
  { id: "uk-support", title: "United Kingdom", contacts: ukContacts },
  { id: "norway-support", title: "Norway", contacts: norwayContacts },
  { id: "us-support", title: "United States", contacts: usContacts }
];

const emergencies = [
  ["UK", "999"], ["European Union", "112"], ["Norway police", "112"],
  ["Norway medical", "113"], ["US & Canada", "911"]
];

function ContactCard({ contact: c }: { contact: SupportContact }) {
  return <article className={styles.service}>
    <h3>{c.name}</h3>
    <p>{c.purpose}</p>
    {c.availability && <small>{c.availability}</small>}
    <div className={styles.calls}>
      {c.phoneHref && <a href={c.phoneHref}><Phone size={16} aria-hidden />{c.phone}</a>}
      {c.textHref && <a href={c.textHref}>{c.textHref.startsWith("sms") ? <MessageCircle size={16} aria-hidden /> : <Phone size={16} aria-hidden />}{c.text}</a>}
    </div>
    <a href={c.href} target="_blank" rel="noreferrer">{c.linkLabel} ↗</a>
  </article>;
}

export default function SafetyPage() {
  return (
    <div className={styles.page}>
      <h1>Safety &amp; support</h1>
      <section className={styles.urgent} aria-label="Emergency calls">
        <h2><PhoneCall size={21} aria-hidden /> In immediate danger?</h2>
        <div className={styles.numbers}>
          {emergencies.map(([region, number]) =>
            <a key={region} href={"tel:" + number}><span>{region}</span><b>{number}</b></a>
          )}
        </div>
        <details>
          <summary>What to say on an emergency call <ChevronDown aria-hidden /></summary>
          <p>Give your location first. Say what’s happening, whether anyone is hurt, if there are weapons and if children or dependent adults are involved.</p>
          <p>In the UK, if you can’t speak on a mobile call to 999, listen and press 55 when prompted to reach police. Elsewhere, follow the operator’s instructions.</p>
        </details>
      </section>
      <div className={styles.columns}>
        <section>
          <h2>Find support</h2>
          {regions.map(({id,title,contacts}) =>
            <details key={id} id={id} className={styles.region}>
              <summary>{title}<ChevronDown aria-hidden /></summary>
              {contacts.map(c => <ContactCard key={c.name} contact={c} />)}
              {id === "uk-support" && <p>Services vary across the UK. <a href="https://england.shelter.org.uk/get_help/helpline" target="_blank" rel="noreferrer">Housing help in England ↗</a></p>}
              {id === "norway-support" && <p>You can ask a shelter for advice even if you don’t need accommodation. <a href="https://dinutvei.no/en/" target="_blank" rel="noreferrer">Find a shelter ↗</a></p>}
            </details>
          )}
          <details id="international-support" className={styles.region}>
            <summary><Globe2 size={19} aria-hidden />Other countries<ChevronDown aria-hidden /></summary>
            <div className={styles.directory}>
          <a href="https://lila.help/" target="_blank" rel="noreferrer">
            <strong>Lila.help</strong>
            <span>Vetted gender-based violence helplines and organisations in almost every country.</span>
          </a>
          <a href="https://nomoredirectory.org/" target="_blank" rel="noreferrer">
            <strong>NO MORE Global Directory</strong>
            <span>Domestic and sexual violence services searchable by country and region.</span>
          </a>
          <a href="https://findahelpline.com/" target="_blank" rel="noreferrer">
            <strong>Find A Helpline</strong>
            <span>Verified crisis and emotional-support services in more than 150 countries.</span>
          </a>
          <a href="https://childhelplineinternational.org/helplines/" target="_blank" rel="noreferrer">
            <strong>Child Helpline International</strong>
            <span>Local child and young-person helplines by country.</span>
          </a>

            </div>
          </details>
          <p className={styles.note}>AfterTheChurch is not an emergency service. Check local availability with each provider.</p>
        </section>
        <section className={styles.guide}>
          <h2>Plan your next step</h2>
          <details id="contact-script">
            <summary><MessageCircle aria-hidden />What can I say?<ChevronDown aria-hidden /></summary>
            <blockquote>“I’m worried about what’s happening in my church. I need help staying safe. Before I give my name, can you tell me what you’ll keep private and when you have to share information?”</blockquote>
            <p>Tell them if it’s safe to call back, text or leave a message. Ask for an interpreter or other support if you need it.</p>
          </details>
          <details id="safety-plan">
            <summary><ShieldCheck aria-hidden />Make a safety plan<ChevronDown aria-hidden /></summary>
            <p>What would make the next 24 hours safer? Think about who might be at risk and whether asking for help could lead to threats or punishment.</p>
            {planningAreas.map(a => <p key={a.title}><strong>{a.title}</strong><br/>{a.text}</p>)}
            <p>Avoid confrontation if it could put you at risk. You can ask an independent adviser about fees, confidentiality and referrals before sharing personal details.</p>
          </details>
          <details>
            <summary><FileText aria-hidden />Keep records safely<ChevronDown aria-hidden /></summary>
            <p>Only keep notes if it’s safe. Record dates, messages and what you witnessed separately from what others told you. Keep copies somewhere the person or organisation cannot access.</p>
          </details>
          <details id="quick-exit">
            <summary><LockKeyhole aria-hidden />Privacy and Quick Exit<ChevronDown aria-hidden /></summary>
            <p>Quick Exit opens Google immediately. It won’t erase browsing history, downloads, synced tabs or network logs.</p>
            <p>Private browsing can’t hide activity from monitoring software. Shared accounts, location settings and message previews can reveal activity. Changing settings may alert someone. Use a safer device if possible.</p>
            <Link href="/privacy">Read our privacy policy</Link>
          </details>
          <Link className={styles.more} href="/resources/supporting-someone-still-inside?guide=1">Help someone else <ArrowUpRight aria-hidden /></Link>
          <Link className={styles.more} href="/resources">Browse resources <ArrowUpRight aria-hidden /></Link>
        </section>
      </div>
    </div>
  );
}
