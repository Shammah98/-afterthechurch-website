import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { reviewedResources } from "@/lib/reviewed-resources";
import { faithHealingResource } from "@/lib/faith-healing-resource";
import { coerciveControlResource } from "@/lib/coercive-control-resource";
import { reportingGraphicDataUri } from "@/lib/reporting-graphic";
import { lgbtqChurchResource } from "@/lib/lgbtq-church-resource";
import { gossipChurchResource } from "@/lib/gossip-church-resource-live";
import { sexEducationChurchResource } from "@/lib/sex-education-church-resource";
import { bullyingChurchResource } from "@/lib/bullying-church-resource-live";
import { toxicClergyLeadershipResource } from "@/lib/toxic-clergy-leadership-resource";

export const metadata: Metadata = { title: "Educational Resources" };

const reportingSlug = "preparing-to-report-harm-in-a-church-charity";
const supportGuideSlug = "supporting-someone-still-inside";
const gossipSlug = "gossip-in-church-leadership";
const bullyingSlug = "bullies-and-sissies";
const toxicClergySlug = "toxicity-in-clergy-leadership";
const faithHealingSlug = "faith-healing-and-medical-decisions";
const coerciveControlSlug = "recognising-coercive-control";
const allResources = [
  toxicClergyLeadershipResource,
  bullyingChurchResource,
  sexEducationChurchResource,
  gossipChurchResource,
  lgbtqChurchResource,
  ...reviewedResources.map((resource) => {
    if (resource.slug === faithHealingSlug) return faithHealingResource;
    if (resource.slug === coerciveControlSlug) return coerciveControlResource;
    return resource;
  })
];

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
        <div className="resourceCardGrid">
          <article className="resourceCard">
            <Link className="resourceCardImageLink" href="/resources/how-can-love-abound-after-clerical-abuse" aria-label="Read How can love abound when the man of God is accused of sexual assault">
              <div className="resourceCardImage">
                <Image src="/images/uebert-angel-stage-edited.jpg" alt="Uebert Angel on stage" fill sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: "center 12%" }} />
              </div>
            </Link>
            <div className="resourceCardBody">
              <p className="eyebrow">Article · 30 November 2026</p>
              <h2><Link href="/resources/how-can-love-abound-after-clerical-abuse">How can love abound when the man of God is accused of sexual assault</Link></h2>
              <p>When the accused is the person you call “Papa”, whom can you tell?</p>
              <Link href="/resources/how-can-love-abound-after-clerical-abuse">Read the article</Link>
            </div>
          </article>
          {allResources.map((resource, index) => {
            const isReportingGuide = resource.slug === reportingSlug;
            const isGossipGuide = resource.slug === gossipSlug;
            const isBullyingGuide = resource.slug === bullyingSlug;
            const isToxicClergyGuide = resource.slug === toxicClergySlug;
            const resourceHref =
              resource.slug === supportGuideSlug
                ? `/resources/${resource.slug}?guide=1`
                : `/resources/${resource.slug}`;
            const author = resource.author || "Ian Shammah";
            const reviewLabel = resource.peerReviewed
              ? "Peer-reviewed journal article"
              : "Peer-reviewed evidence synthesis";

            return (
              <article className="resourceCard" key={resource.slug}>
                <Link
                  className="resourceCardImageLink"
                  href={resourceHref}
                  aria-label={`Open ${resource.title}`}
                >
                  <div className="resourceCardImage">
                    {isReportingGuide ? (
                      <img
                        src={reportingGraphicDataUri}
                        alt="Illustrated harm-reduction graphic about reporting, support, consequences and community safety."
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : isGossipGuide || isBullyingGuide || isToxicClergyGuide ? (
                      <img
                        src={resource.image}
                        alt={resource.imageAlt}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          filter: isGossipGuide ? "contrast(1.04) saturate(1.03)" : undefined
                        }}
                      />
                    ) : (
                      <Image
                        src={resource.image}
                        alt={resource.imageAlt}
                        fill
                        sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      />
                    )}
                  </div>
                </Link>

                <div className="resourceCardBody">
                  <div className="resourceCardTopline">
                    <span className="resourceCardNumber">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      {resource.category} · {resource.readingTime} min · {resource.intensity} intensity
                    </span>
                  </div>

                  <h2>
                    <Link href={resourceHref}>
                      {resource.title}
                    </Link>
                  </h2>

                  <p>{resource.deck}</p>
                  <p className="resourceMeta">By {author} · {reviewLabel}</p>

                  <Link className="resourceCardAction" href={resourceHref}>
                    Choose Detail
                    <ArrowRight size={19} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
