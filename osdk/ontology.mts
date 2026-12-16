import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberRelayRecord = defineObject({
  apiName: "MemberRelayRecord",
  displayName: "Member Relay Record",
  pluralDisplayName: "Member Relay Records",
  description: "A consented member's relay session through a government procedure, tracking the member's identity, consent scope, and relay status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberDid: str(),
    consentScope: str(),
    relayStatus: str(),
    initiatedAt: ts(),
    completedAt: ts(),
    isSelfSubmit: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureDefinition = defineObject({
  apiName: "ProcedureDefinition",
  displayName: "Procedure Definition",
  pluralDisplayName: "Procedure Definitions",
  description: "A coded government or municipal procedure including its authority, required documents, and step-by-step guidance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureCode: str(),
    jurisdictionCode: str(),
    procedureName: str(),
    issuingAuthority: str(),
    legalBasis: str(),
    estimatedDurationDays: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentChecklistItem = defineObject({
  apiName: "DocumentChecklistItem",
  displayName: "Document Checklist Item",
  pluralDisplayName: "Document Checklist Items",
  description: "An individual required document or form (必要書類/様式) associated with a procedure, tracking its status and format requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentName: str(),
    documentFormat: str(),
    isMandatory: bool(),
    submissionMethod: str(),
    isSubmitted: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityAssessment = defineObject({
  apiName: "EligibilityAssessment",
  displayName: "Eligibility Assessment",
  pluralDisplayName: "Eligibility Assessments",
  description: "An assessment of a member's eligibility for a specific procedure or benefit, including matched criteria and confidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    isEligible: bool(),
    confidenceScore: dbl(),
    matchedCriteria: str(),
    unmatchedCriteria: str(),
    sourceProcedureCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelaySubmission = defineObject({
  apiName: "RelaySubmission",
  displayName: "Relay Submission",
  pluralDisplayName: "Relay Submissions",
  description: "A submission relayed on behalf of a member through a government procedure, tracking the submission lifecycle and governance gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submissionDate: ts(),
    submissionChannel: str(),
    governanceGateLevel: int(),
    isProxySubmission: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuidancePublication = defineObject({
  apiName: "GuidancePublication",
  displayName: "Guidance Publication",
  pluralDisplayName: "Guidance Publications",
  description: "A self-published guidance or relay record drafted by the toritsugi actor, tracked through dry-run and signed publication states.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    isSigned: bool(),
    isDryRun: bool(),
    sourceCitations: str(),
    meshTopic: str(),
    publicationStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberRelayProcedure = defineLink({
  apiName: "memberRelayProcedure",
  one: {
    object: objMemberRelayRecord,
    metadata: {
      apiName: "procedureDefinition",
      displayName: "procedureDefinition",
      pluralDisplayName: "procedureDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureDefinition,
    metadata: {
      apiName: "memberRelayRecords",
      displayName: "memberRelayRecords",
      pluralDisplayName: "memberRelayRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureChecklistItems = defineLink({
  apiName: "procedureChecklistItems",
  one: {
    object: objProcedureDefinition,
    metadata: {
      apiName: "checklistItems",
      displayName: "checklistItems",
      pluralDisplayName: "checklistItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentChecklistItem,
    metadata: {
      apiName: "procedureDefinition",
      displayName: "procedureDefinition",
      pluralDisplayName: "procedureDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureEligibilityAssessments = defineLink({
  apiName: "procedureEligibilityAssessments",
  one: {
    object: objProcedureDefinition,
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
      apiName: "procedureDefinition",
      displayName: "procedureDefinition",
      pluralDisplayName: "procedureDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberRelaySubmissions = defineLink({
  apiName: "memberRelaySubmissions",
  one: {
    object: objMemberRelayRecord,
    metadata: {
      apiName: "relaySubmissions",
      displayName: "relaySubmissions",
      pluralDisplayName: "relaySubmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelaySubmission,
    metadata: {
      apiName: "memberRelayRecord",
      displayName: "memberRelayRecord",
      pluralDisplayName: "memberRelayRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureGuidancePublications = defineLink({
  apiName: "procedureGuidancePublications",
  one: {
    object: objProcedureDefinition,
    metadata: {
      apiName: "guidancePublications",
      displayName: "guidancePublications",
      pluralDisplayName: "guidancePublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuidancePublication,
    metadata: {
      apiName: "procedureDefinition",
      displayName: "procedureDefinition",
      pluralDisplayName: "procedureDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "toritsugiProcedureConciergeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "toritsugiProcedureConciergeGovernedRecords",
      displayName: "toritsugiProcedureConciergeGovernedRecords",
      pluralDisplayName: "toritsugiProcedureConciergeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberRelayRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "toritsugiProcedureConciergeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "toritsugiProcedureConciergeDomainItems",
      displayName: "toritsugiProcedureConciergeDomainItems",
      pluralDisplayName: "toritsugiProcedureConciergeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberRelayRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateMemberRelay = defineCreateObjectAction({
  objectType: objMemberRelayRecord,
  apiName: "initiate-member-relay",
  displayName: "Initiate Member Relay",
  description: "Creates a new relay record for a consenting member, establishing consent scope and linking to the target procedure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberDid: reqStr(),
    consentScope: reqStr(),
    relayStatus: reqStr(),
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
  description: "Runs an eligibility assessment for a member against a procedure's criteria, producing a confidence-scored determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    isEligible: reqBool(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRelayDocumentSubmission = defineCreateObjectAction({
  objectType: objRelaySubmission,
  apiName: "relay-document-submission",
  displayName: "Relay Document Submission",
  description: "Relays a member's document submission through the appropriate procedure channel, applying governance gate checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submissionDate: reqTs(),
    submissionChannel: reqStr(),
    governanceGateLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftGuidancePublication = defineCreateObjectAction({
  objectType: objGuidancePublication,
  apiName: "draft-guidance-publication",
  displayName: "Draft Guidance Publication",
  description: "Creates a dry-run guidance publication draft with source citations, pending Council-level signing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    isSigned: reqBool(),
    isDryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignGuidancePublication = defineCreateObjectAction({
  objectType: objGuidancePublication,
  apiName: "sign-guidance-publication",
  displayName: "Sign Guidance Publication",
  description: "Cryptographically signs a dry-run guidance publication using the actor's self-custodied mesh-runtime key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    isSigned: reqBool(),
    isDryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMemberRelay = defineCreateObjectAction({
  objectType: objMemberRelayRecord,
  apiName: "complete-member-relay",
  displayName: "Complete Member Relay",
  description: "Marks a member relay record as completed, recording the completion timestamp and final status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberDid: reqStr(),
    consentScope: reqStr(),
    relayStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
