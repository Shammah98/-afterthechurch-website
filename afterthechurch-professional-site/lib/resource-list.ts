import { reviewedResources } from "@/lib/reviewed-resources";
import { faithHealingResource } from "@/lib/faith-healing-resource";
import { coerciveControlResource } from "@/lib/coercive-control-resource";
import { lgbtqChurchResource } from "@/lib/lgbtq-church-resource";
import { gossipChurchResource } from "@/lib/gossip-church-resource-live";
import { sexEducationChurchResource } from "@/lib/sex-education-church-resource";
import { bullyingChurchResource } from "@/lib/bullying-church-resource-live";
import { toxicClergyLeadershipResource } from "@/lib/toxic-clergy-leadership-resource";

const faithHealingSlug = "faith-healing-and-medical-decisions";
const coerciveControlSlug = "recognising-coercive-control";
export const allResources = [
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
