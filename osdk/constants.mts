export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toritsugi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toritsugi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toritsugiprocedureconcierge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToritsugi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toritsugi Procedure Concierge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the toritsugi actor that relays consenting members through government and municipal procedures, tracking eligibility, document checklists, and relay sessions across jurisdictions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/toritsugi-procedure-concierge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberProfile": "entityId",
  "ProcedureDefinition": "entityId",
  "DocumentChecklist": "entityId",
  "RelaySession": "entityId",
  "EligibilityAssessment": "entityId",
  "GuidanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-relay-session": {
    "objectType": "RelaySession",
    "primaryKey": "entityId"
  },
  "assess-member-eligibility": {
    "objectType": "EligibilityAssessment",
    "primaryKey": "entityId"
  },
  "assemble-document-checklist": {
    "objectType": "DocumentChecklist",
    "primaryKey": "entityId"
  },
  "publish-guidance-record": {
    "objectType": "GuidanceRecord",
    "primaryKey": "entityId"
  },
  "complete-relay-session": {
    "objectType": "RelaySession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
