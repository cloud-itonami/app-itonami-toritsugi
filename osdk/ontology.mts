import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-toritsugi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberProfile = defineObject({
  apiName: "MemberProfile",
  displayName: "Member Profile",
  pluralDisplayName: "Member Profiles",
  description: "A consenting member whose identity and eligibility context are relayed through toritsugi procedures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    jurisdictionCode: str(),
    consentTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureDefinition = defineObject({
  apiName: "ProcedureDefinition",
  displayName: "Procedure Definition",
  pluralDisplayName: "Procedure Definitions",
  description: "A coded government procedure sourced from lex/ EDN files, containing name, authority, required documents, and legal basis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureName: str(),
    issuingAuthority: str(),
    legalBasis: str(),
    jurisdictionScope: str(),
    estimatedDurationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentChecklist = defineObject({
  apiName: "DocumentChecklist",
  displayName: "Document Checklist",
  pluralDisplayName: "Document Checklists",
  description: "A checklist of required documents (必要書類) assembled for a specific procedure and member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentName: str(),
    documentType: str(),
    isObtained: bool(),
    obtainedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelaySession = defineObject({
  apiName: "RelaySession",
  displayName: "Relay Session",
  pluralDisplayName: "Relay Sessions",
  description: "An active relay session where toritsugi guides a member through a procedure (案内 + 伴走 + 本人提出支援).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStatus: str(),
    startedTimestamp: ts(),
    completedTimestamp: ts(),
    isSelfSubmitMode: bool(),
    relayDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityAssessment = defineObject({
  apiName: "EligibilityAssessment",
  displayName: "Eligibility Assessment",
  pluralDisplayName: "Eligibility Assessments",
  description: "An assessment of whether a member may be eligible for a specific benefit or procedure (制度/給付).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benefitName: str(),
    isEligible: bool(),
    confidenceScore: dbl(),
    assessedTimestamp: ts(),
    sourceProcedureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuidanceRecord = defineObject({
  apiName: "GuidanceRecord",
  displayName: "Guidance Record",
  pluralDisplayName: "Guidance Records",
  description: "A source-cited aggregate guidance or relay record published by the toritsugi actor (self-publication backlog).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordContent: str(),
    isPublished: bool(),
    publishedTimestamp: ts(),
    sourceCitations: str(),
    isSigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberProcedureRelay = defineLink({
  apiName: "memberProcedureRelay",
  one: {
    object: objMemberProfile,
    metadata: {
      apiName: "procedureDefinitions",
      displayName: "procedureDefinitions",
      pluralDisplayName: "procedureDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureDefinition,
    metadata: {
      apiName: "memberProfiles",
      displayName: "memberProfiles",
      pluralDisplayName: "memberProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureDocumentChecklist = defineLink({
  apiName: "procedureDocumentChecklist",
  one: {
    object: objProcedureDefinition,
    metadata: {
      apiName: "documentChecklists",
      displayName: "documentChecklists",
      pluralDisplayName: "documentChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentChecklist,
    metadata: {
      apiName: "procedureDefinition",
      displayName: "procedureDefinition",
      pluralDisplayName: "procedureDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberRelaySession = defineLink({
  apiName: "memberRelaySession",
  one: {
    object: objMemberProfile,
    metadata: {
      apiName: "relaySessions",
      displayName: "relaySessions",
      pluralDisplayName: "relaySessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelaySession,
    metadata: {
      apiName: "memberProfile",
      displayName: "memberProfile",
      pluralDisplayName: "memberProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionEligibilityAssessment = defineLink({
  apiName: "sessionEligibilityAssessment",
  one: {
    object: objRelaySession,
    metadata: {
      apiName: "eligibilityAssessments",
      displayName: "eligibilityAssessments",
      pluralDisplayName: "eligibilityAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityAssessment,
    metadata: {
      apiName: "relaySession",
      displayName: "relaySession",
      pluralDisplayName: "relaySession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureGuidanceRecord = defineLink({
  apiName: "procedureGuidanceRecord",
  one: {
    object: objProcedureDefinition,
    metadata: {
      apiName: "guidanceRecords",
      displayName: "guidanceRecords",
      pluralDisplayName: "guidanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuidanceRecord,
    metadata: {
      apiName: "procedureDefinition",
      displayName: "procedureDefinition",
      pluralDisplayName: "procedureDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateRelaySession = defineCreateObjectAction({
  objectType: objRelaySession,
  apiName: "initiate-relay-session",
  displayName: "Initiate Relay Session",
  description: "Start a new relay session for a member, surfacing eligible procedures and beginning the 案内 + 伴走 flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStatus: reqStr(),
    startedTimestamp: reqTs(),
    completedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessMemberEligibility = defineCreateObjectAction({
  objectType: objEligibilityAssessment,
  apiName: "assess-member-eligibility",
  displayName: "Assess Member Eligibility",
  description: "Evaluate a member's eligibility for a specific benefit or procedure based on jurisdiction and profile data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benefitName: reqStr(),
    isEligible: reqBool(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssembleDocumentChecklist = defineCreateObjectAction({
  objectType: objDocumentChecklist,
  apiName: "assemble-document-checklist",
  displayName: "Assemble Document Checklist",
  description: "Generate the 必要書類 checklist for a member based on the selected procedure definition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentName: reqStr(),
    documentType: reqStr(),
    isObtained: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGuidanceRecord = defineCreateObjectAction({
  objectType: objGuidanceRecord,
  apiName: "publish-guidance-record",
  displayName: "Publish Guidance Record",
  description: "Sign and emit a guidance record to the mesh (gated at Council Lv6+; R0 = dry-run only).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordContent: reqStr(),
    isPublished: reqBool(),
    publishedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRelaySession = defineCreateObjectAction({
  objectType: objRelaySession,
  apiName: "complete-relay-session",
  displayName: "Complete Relay Session",
  description: "Mark a relay session as completed after the member has successfully submitted their procedure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStatus: reqStr(),
    startedTimestamp: reqTs(),
    completedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
