<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-toritsugi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-toritsugi-v1`
- **Display Name**: Toritsugi Procedure Concierge
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `toritsugiProcedureConciergeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `toritsugiProcedureConciergeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MemberRelayRecord` (PK: `entityId`) — A consented member's relay session through a government procedure, tracking the member's identity, consent scope, and relay status.
- `ProcedureDefinition` (PK: `entityId`) — A coded government or municipal procedure including its authority, required documents, and step-by-step guidance.
- `DocumentChecklistItem` (PK: `entityId`) — An individual required document or form (必要書類/様式) associated with a procedure, tracking its status and format requirements.
- `EligibilityAssessment` (PK: `entityId`) — An assessment of a member's eligibility for a specific procedure or benefit, including matched criteria and confidence.
- `RelaySubmission` (PK: `entityId`) — A submission relayed on behalf of a member through a government procedure, tracking the submission lifecycle and governance gates.
- `GuidancePublication` (PK: `entityId`) — A self-published guidance or relay record drafted by the toritsugi actor, tracked through dry-run and signed publication states.
