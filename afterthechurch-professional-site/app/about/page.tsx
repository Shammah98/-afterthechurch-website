import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About AfterTheChurch" };

export default function AboutPage() {
  return (
    <>
      <section className="pageHero splitHero">
        <div>
          <h1>About AfterTheChurch</h1>
          <p className="lead">
            We started AfterTheChurch so people hurt in church could hear from others who’ve been through it.
            You’re welcome here whether you’ve left, stayed or are still deciding.
          </p>
        </div>
        <Image
          src="/images/group-field.jpg"
          alt="A group walking together along a path through a field."
          width={760}
          height={500}
        />
      </section>

      <section className="aboutContent editorialSection">
        <div>
          <h2>What we publish</h2>
          <p>
            Survivors share their stories in their own words. Our articles explore faith, power and abuse in churches.
            Our guides cover practical questions, from reporting harm to supporting a friend.
          </p>
        </div>
        <div>
          <h2>Who we are</h2>
          <p>
            Survivors and advocates run AfterTheChurch independently of churches, ministries and political organisations.
          </p>
          <p>
            We have yet to publish our leadership details, funding sources, safeguarding policies and complaints procedure.
          </p>
        </div>
      </section>
    </>
  );
}
