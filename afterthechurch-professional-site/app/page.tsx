import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/seo";
import { getApprovedStories } from "@/lib/stories";
import type { PublicStory } from "@/lib/types";
import ResourceCardGrid from "./resources/ResourceCardGrid";

export const metadata: Metadata = {
  title: { absolute: "AfterTheChurch | Articles and survivor stories" },
  description: "Read about church leadership, spiritual abuse and life after church through research and first-person accounts.",
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    title: "AfterTheChurch | Articles and survivor stories",
    description: "Research and personal stories about faith, power and religious harm.",
    url: SITE_URL + "/",
    siteName: "AfterTheChurch",
    type: "website"
  }
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let stories: PublicStory[] = [];
  let unavailable = false;
  try {
    stories = await getApprovedStories(3);
  } catch (error) {
    console.error("Could not load homepage stories", error);
    unavailable = true;
  }

  return (
    <div className="journal">
      <section className="journalWidth" aria-labelledby="articles-title">
        <div className="journalHeading">
          <h1 id="articles-title">Read articles</h1>
          <Link href="/resources">All resources <ArrowRight size={17} aria-hidden /></Link>
        </div>
        <ResourceCardGrid limit={4} />
      </section>

      <section className="storyEdition" aria-labelledby="stories-title">
        <div className="journalWidth">
          <div className="journalHeading">
            <h2 id="stories-title">Read survivor stories</h2>
            <Link href="/stories">All stories <ArrowRight size={17} aria-hidden /></Link>
          </div>
          {stories.map(story => (
            <Link href={"/stories/" + story.id} className="journalStory" key={story.id}>
              <span>{story.readingMinutes} min read</span>
              <h3>{story.title}</h3>
              <span>{story.contentIntensity} intensity</span>
              <ArrowRight size={20} aria-hidden />
            </Link>
          ))}
          {!stories.length && <p>{unavailable ? "Stories are temporarily unavailable." : "No stories published yet."}</p>}
          <div className="journalActions">
            <Link href="/share">Share your story</Link>
            <Link href="/safety">Find support</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
