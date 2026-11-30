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

export default function ResourceCardGrid({ limit }: { limit?: number }) {
  const visibleResources = limit === undefined ? allResources : allResources.slice(0, limit - 1);
  return (

  );
}
