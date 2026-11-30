import type { Metadata } from "next";
import Image from "next/image";
import ResourceCardGrid from "./ResourceCardGrid";

export const metadata: Metadata = { title: "Educational Resources" };

export default function ResourcesPage() {
  return (
    <>
      <section className="pageHero splitHero">
        <div>
          <p className="eyebrow">Educational resources</p>

          <h1>Understand more, at your own pace.</h1>

          <p className="lead">
            Evidence-informed articles using peer-reviewed research, statistics and
            primary guidance. Start with a brief overview and continue into more detail
            when you feel ready.
          </p>
        </div>
        <Image
          src="/images/reading.jpg"
          alt="A person reading quietly."
          width={750}
          height={460}
          priority
        />
      </section>

      <section className="resourceArchive editorialSection">
        <ResourceCardGrid />
      </section>
    </>
  );
}
