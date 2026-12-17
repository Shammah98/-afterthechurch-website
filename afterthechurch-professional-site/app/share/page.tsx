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
      <section className="pageIntro narrowIntro">
        <h1>Share your story</h1>
        <p className="lead">
          You can also offer support or submit a resource. We review every submission privately before publication.
        </p>
      </section>

      <section className="formSection">
        <StorySubmissionForm
          categories={expandedSubmissionCategories}
          warnings={contentWarningOptions}
        />
      </section>
    </>
  );
}
