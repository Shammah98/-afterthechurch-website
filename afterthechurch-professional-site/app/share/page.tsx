import type { Metadata } from "next";
import StorySubmissionForm from "@/components/StorySubmissionForm";
import { contentWarningOptions, storyCategories } from "@/lib/content";

export const metadata: Metadata = { title: "Share Your Story" };

const expandedSubmissionCategories = [
  ...storyCategories,
  "Health practitioner offering support",
  "Pastor or faith leader offering support",
  "Volunteer or community member offering support"
] as const;

export default function SharePage() {
  return (
    <>
      <section style={{maxWidth:800,margin:"0 auto",padding:"clamp(18px,4vw,42px) 20px 140px"}}>
        <h1 style={{fontSize:"clamp(30px,5vw,48px)",lineHeight:1.1,margin:"0 0 10px"}}>Share your story</h1>
        <p style={{margin:"0 0 18px"}}>Write or speak. No account needed.</p>
        <StorySubmissionForm
          categories={expandedSubmissionCategories}
          warnings={contentWarningOptions}
        />
      </section>
    </>
  );
}
