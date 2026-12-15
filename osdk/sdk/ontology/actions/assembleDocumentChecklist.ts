import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assembleDocumentChecklist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentName: {
      displayName: 'DocumentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isObtained: {
      displayName: 'IsObtained';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    obtainedTimestamp: {
      displayName: 'ObtainedTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Generate the 必要書類 checklist for a member based on the selected procedure definition.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentName: ActionParam.PrimitiveType<'string'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isObtained: ActionParam.PrimitiveType<'boolean'>;

    readonly obtainedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate the 必要書類 checklist for a member based on the selected procedure definition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assembleDocumentChecklist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assembleDocumentChecklist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate the 必要書類 checklist for a member based on the selected procedure definition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentName
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isObtained
 * @param {ActionParam.PrimitiveType<"timestamp">} [obtainedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assembleDocumentChecklist extends ActionDefinition<assembleDocumentChecklist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assembleDocumentChecklist';
    description: 'Generate the 必要書類 checklist for a member based on the selected procedure definition.';
    displayName: 'Assemble Document Checklist';
    modifiedEntities: {
      DocumentChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: assembleDocumentChecklist.ParamsDefinition;
    rid: 'ri.action.assemble-document-checklist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assemble-document-checklist';

    signatures: assembleDocumentChecklist.Signatures;
  };
  apiName: 'assembleDocumentChecklist';
  type: 'action';
  unsanitizedApiName: 'assemble-document-checklist';
  osdkMetadata: typeof $osdkMetadata;
}

export const assembleDocumentChecklist: assembleDocumentChecklist = {
  apiName: 'assembleDocumentChecklist',
  type: 'action',
  unsanitizedApiName: 'assemble-document-checklist',
  osdkMetadata: $osdkMetadata,
};
