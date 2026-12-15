import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeRelaySession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedTimestamp: {
      displayName: 'CompletedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isSelfSubmitMode: {
      displayName: 'IsSelfSubmitMode';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relayDepth: {
      displayName: 'RelayDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sessionStatus: {
      displayName: 'SessionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedTimestamp: {
      displayName: 'StartedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Mark a relay session as completed after the member has successfully submitted their procedure.
   */
  export interface Params {
    readonly completedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfSubmitMode?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relayDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sessionStatus: ActionParam.PrimitiveType<'string'>;

    readonly startedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a relay session as completed after the member has successfully submitted their procedure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeRelaySession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeRelaySession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a relay session as completed after the member has successfully submitted their procedure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfSubmitMode]
 * @param {ActionParam.PrimitiveType<"integer">} [relayDepth]
 * @param {ActionParam.PrimitiveType<"string">} sessionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeRelaySession extends ActionDefinition<completeRelaySession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeRelaySession';
    description: 'Mark a relay session as completed after the member has successfully submitted their procedure.';
    displayName: 'Complete Relay Session';
    modifiedEntities: {
      RelaySession: {
        created: true;
        modified: false;
      };
    };
    parameters: completeRelaySession.ParamsDefinition;
    rid: 'ri.action.complete-relay-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-relay-session';

    signatures: completeRelaySession.Signatures;
  };
  apiName: 'completeRelaySession';
  type: 'action';
  unsanitizedApiName: 'complete-relay-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeRelaySession: completeRelaySession = {
  apiName: 'completeRelaySession',
  type: 'action',
  unsanitizedApiName: 'complete-relay-session',
  osdkMetadata: $osdkMetadata,
};
