import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, GraduationCap, Microscope } from "lucide-react";
import { LAB } from "@/lib/site-data";
import { Reveal, SectionTitle, Doodle } from "@/components/site/reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact & Join",
      "Find the Protein Dynamics Laboratory (B103, Coral Building, IIT Kharagpur) and learn how to join as a PhD student or postdoc through IIT Kharagpur.",
    ),
  component: Contact,
});

const PHD = [
  "Check eligibility: M.Sc. in Chemistry or a related field with a valid national fellowship or test (CSIR/UGC-NET JRF, GATE, INSPIRE, etc.).",
  "Apply online through the IIT Kharagpur Rolling PhD Admissions, choosing the Department of Chemistry.",
  "Shortlisted candidates take the department's written test and/or interview.",
];
const PDF = [
  "Look at IIT Kharagpur's Institute Post-Doctoral Fellowship calls, or national schemes such as the ANRF National Post-Doctoral Fellowship.",
  "Email Prof. Taraphder with your CV and a short research statement before applying.",
  "Apply through the scheme's official process with the lab as host.",
];

function Contact() {
  // The yellow doodle carries the room/building; keep the rest of the postal
  // address as normal text underneath it.
  const addressRest = LAB.address.split(", ").slice(2).join(", ");

  return (
    <div className="mx-auto max-w-6xl px-5 pt-32">
      <SectionTitle kicker="Contact & Join" title="Visit Us" />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="glass space-y-5 rounded-[2rem] p-6">
          <div className="flex gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-semibold">Lab address</p>
              <Doodle className="mt-2">Lab B103 · Coral Building</Doodle>
              <p className="mt-3 text-muted-foreground">{addressRest}</p>
              <a
                href={LAB.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block text-sm font-semibold text-primary underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Mail className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-semibold">Email</p>
              <a href={`mailto:${LAB.email}`} className="text-primary underline">
                {LAB.email}
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal className="glass overflow-hidden rounded-[2rem]">
          <iframe
            title="Map of the Department of Chemistry, IIT Kharagpur"
            loading="lazy"
            className="h-80 w-full lg:h-full lg:min-h-80"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps/embed?pb=!1m4!2m1!1s${LAB.mapLatLng}!5e0!6i18`}
          />
        </Reveal>
      </div>

      <section className="mt-20">
        <SectionTitle
          kicker="Join us"
          title="Want to work with us?"
          sub="Prospective PhD students and postdocs join through IIT Kharagpur's official process."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              t: "PhD students",
              i: GraduationCap,
              s: PHD,
              link: "https://erp.iitkgp.ac.in/SoapRegistration/",
              l: "IIT KGP PhD admissions",
            },
            {
              t: "Postdoctoral fellows",
              i: Microscope,
              s: PDF,
              link: "https://www.iitkgp.ac.in/",
              l: "IIT Kharagpur website",
            },
          ].map((b) => (
            <Reveal key={b.t} className="glass rounded-[2rem] p-6">
              <h3 className="flex items-center gap-2 text-2xl font-bold">
                <b.i className="size-6 text-primary" /> {b.t}
              </h3>
              <ol className="mt-4 space-y-3">
                {b.s.map((x, k) => (
                  <li key={x} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-accent-foreground">
                      {k + 1}
                    </span>
                    <span className="text-sm">{x}</span>
                  </li>
                ))}
              </ol>
              <a
                href={b.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block font-semibold text-primary"
              >
                {b.l} →
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
