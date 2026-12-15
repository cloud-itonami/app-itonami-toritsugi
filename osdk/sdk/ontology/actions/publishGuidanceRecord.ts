import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishGuidanceRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedTimestamp: {
      displayName: 'PublishedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recordContent: {
      displayName: 'RecordContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCitations: {
      displayName: 'SourceCitations';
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
   * Sign and emit a guidance record to the mesh (gated at Council Lv6+; R0 = dry-run only).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished: ActionParam.PrimitiveType<'boolean'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly recordContent: ActionParam.PrimitiveType<'string'>;

    readonly sourceCitations?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sign and emit a guidance record to the mesh (gated at Council Lv6+; R0 = dry-run only).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishGuidanceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishGuidanceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sign and emit a guidance record to the mesh (gated at Council Lv6+; R0 = dry-run only).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPublished
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} recordContent
 * @param {ActionParam.PrimitiveType<"string">} [sourceCitations]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishGuidanceRecord extends ActionDefinition<publishGuidanceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishGuidanceRecord';
    description: 'Sign and emit a guidance record to the mesh (gated at Council Lv6+; R0 = dry-run only).';
    displayName: 'Publish Guidance Record';
    modifiedEntities: {
      GuidanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishGuidanceRecord.ParamsDefinition;
    rid: 'ri.action.publish-guidance-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-guidance-record';

    signatures: publishGuidanceRecord.Signatures;
  };
  apiName: 'publishGuidanceRecord';
  type: 'action';
  unsanitizedApiName: 'publish-guidance-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishGuidanceRecord: publishGuidanceRecord = {
  apiName: 'publishGuidanceRecord',
  type: 'action',
  unsanitizedApiName: 'publish-guidance-record',
  osdkMetadata: $osdkMetadata,
};
