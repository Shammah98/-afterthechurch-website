import type { Metadata } from "next";
import ResourceCardGrid from "./ResourceCardGrid";

export const metadata: Metadata = {
  title: "Resources",
  description: "Articles and practical guides on church leadership, religious harm, safeguarding and support."
};

export default function ResourcesPage() {
  return (
    <div className="journal">
      <section className="journalWidth" aria-labelledby="resources-title">
        <div className="journalHeading">
          <h1 id="resources-title">Resources</h1>
        </div>
        <ResourceCardGrid />
      </section>
    </div>
  );
}
