import { ArrowUpRight, BookOpen, HandHeart, PenLine, MessagesSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { allResources } from "@/lib/resource-list";
import { reportingGraphicDataUri } from "@/lib/reporting-graphic";

const headlines: Record<string, string> = {
  "toxicity-in-clergy-leadership": "How personal power shapes Pentecostal leadership",
  "sex-education-in-church": "Sex education in church",
  "gossip-in-church-leadership": "When church gossip becomes harmful"
};

export default function ResourceCardGrid({ limit }: { limit?: number }) {
  const articles = limit === undefined ? allResources : allResources.slice(0, Math.max(0, limit - 2));

  return (
    <div className="articleEdition">
      <Link className="editionLead portraitLead" href="/resources/what-happened-to-our-man-of-god">
        <div className="editionPhoto">
          <Image src="/images/what-happened-to-our-man-of-god.png" alt="Three portraits side by side"
            fill priority sizes="(max-width: 680px) 92vw, 520px"
            style={{ objectPosition: "center top" }} />
        </div>
        <div className="leadCopy">
          <time dateTime="2026-12-17">17 December 2026</time>
          <h2>What happened to our ‘man of God?’</h2>
          <span>Read article <ArrowUpRight size={17} aria-hidden /></span>
        </div>
      </Link>
      {limit && (
        <div className="readerLinks">
          <Link href="/resources"><BookOpen aria-hidden />All resources</Link>
          <Link href="/stories"><MessagesSquare aria-hidden />Survivor stories</Link>
          <Link href="/share"><PenLine aria-hidden />Share your story</Link>
          <Link href="/safety"><HandHeart aria-hidden />Find support</Link>
        </div>
      )}
      <div className="editionList">
        <Link className="editionItem" href="/resources/how-can-love-abound-after-clerical-abuse">
          <div className="editionPhoto">
            <Image src="/images/uebert-angel-stage-edited.jpg" alt="Uebert Angel on stage" fill sizes="(max-width: 680px) 28vw, 160px" style={{objectPosition:"center top"}} />
          </div>
          <div>
            <h2>How can love abound when the man of God is accused of sexual assault?</h2>
            <span>30 November 2026</span>
          </div>
        </Link>
        {articles.map(resource => {
          const slug = resource.slug;
          const href = "/resources/" + slug + (slug === "supporting-someone-still-inside" ? "?guide=1" : "");
          const reporting = slug === "preparing-to-report-harm-in-a-church-charity";
          const image = reporting ? reportingGraphicDataUri : resource.image;
          return (
            <Link className="editionItem" href={href} key={slug}>
              <div className="editionPhoto">
                <Image src={image} alt={reporting ? "" : resource.imageAlt} fill
                  unoptimized={image.startsWith("data:") || image.endsWith(".svg") || slug === "toxicity-in-clergy-leadership"}
                  sizes="(max-width: 680px) 28vw, 160px" />
              </div>
              <div>
                <h2>{headlines[slug] || resource.title}</h2>
                <span>{resource.readingTime} min read · {resource.intensity} intensity</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
