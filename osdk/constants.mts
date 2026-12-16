export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toritsugi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toritsugi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toritsugiprocedureconcierge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToritsugi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toritsugi Procedure Concierge" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the toritsugi actor that relays consenting members through government and municipal procedures, tracking eligibility, document checklists, and relay submissions across jurisdictions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "toritsugiProcedureConciergeToRepositoryAnchor",
    "fromObject": "MemberRelayRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "toritsugiProcedureConciergeToCanonicalParent",
    "fromObject": "MemberRelayRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/toritsugi-procedure-concierge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberRelayRecord": "entityId",
  "ProcedureDefinition": "entityId",
  "DocumentChecklistItem": "entityId",
  "EligibilityAssessment": "entityId",
  "RelaySubmission": "entityId",
  "GuidancePublication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-member-relay": {
    "objectType": "MemberRelayRecord",
    "primaryKey": "entityId"
  },
  "assess-member-eligibility": {
    "objectType": "EligibilityAssessment",
    "primaryKey": "entityId"
  },
  "relay-document-submission": {
    "objectType": "RelaySubmission",
    "primaryKey": "entityId"
  },
  "draft-guidance-publication": {
    "objectType": "GuidancePublication",
    "primaryKey": "entityId"
  },
  "sign-guidance-publication": {
    "objectType": "GuidancePublication",
    "primaryKey": "entityId"
  },
  "complete-member-relay": {
    "objectType": "MemberRelayRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
