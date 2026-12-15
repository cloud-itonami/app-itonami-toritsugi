import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessMemberEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedTimestamp: {
      displayName: 'AssessedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    benefitName: {
      displayName: 'BenefitName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceProcedureId: {
      displayName: 'SourceProcedureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluate a member's eligibility for a specific benefit or procedure based on jurisdiction and profile data.
   */
  export interface Params {
    readonly assessedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly benefitName: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceProcedureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate a member's eligibility for a specific benefit or procedure based on jurisdiction and profile data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessMemberEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessMemberEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate a member's eligibility for a specific benefit or procedure based on jurisdiction and profile data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} benefitName
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEligible
 * @param {ActionParam.PrimitiveType<"string">} [sourceProcedureId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessMemberEligibility extends ActionDefinition<assessMemberEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessMemberEligibility';
    description: "Evaluate a member's eligibility for a specific benefit or procedure based on jurisdiction and profile data.";
    displayName: 'Assess Member Eligibility';
    modifiedEntities: {
      EligibilityAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: assessMemberEligibility.ParamsDefinition;
    rid: 'ri.action.assess-member-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-member-eligibility';

    signatures: assessMemberEligibility.Signatures;
  };
  apiName: 'assessMemberEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-member-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessMemberEligibility: assessMemberEligibility = {
  apiName: 'assessMemberEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-member-eligibility',
  osdkMetadata: $osdkMetadata,
};
