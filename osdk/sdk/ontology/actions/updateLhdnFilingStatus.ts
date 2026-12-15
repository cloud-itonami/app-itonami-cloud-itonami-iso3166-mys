import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLhdnFilingStatus {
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
    filingStatus: {
      displayName: 'FilingStatus';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    outstandingAmount: {
      displayName: 'OutstandingAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    taxIdentificationNumber: {
      displayName: 'TaxIdentificationNumber';
      multiplicity: false;
      nullable: false;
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
   * Record a new tax filing or payment event and update filingStatus and lastFilingDate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFilingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly outstandingAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly taxIdentificationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new tax filing or payment event and update filingStatus and lastFilingDate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLhdnFilingStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLhdnFilingStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new tax filing or payment event and update filingStatus and lastFilingDate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastFilingDate
 * @param {ActionParam.PrimitiveType<"double">} [outstandingAmount]
 * @param {ActionParam.PrimitiveType<"string">} taxIdentificationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLhdnFilingStatus extends ActionDefinition<updateLhdnFilingStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLhdnFilingStatus';
    description: 'Record a new tax filing or payment event and update filingStatus and lastFilingDate.';
    displayName: 'Update LHDN Filing Status';
    modifiedEntities: {
      LhdnTaxStatus: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLhdnFilingStatus.ParamsDefinition;
    rid: 'ri.action.update-lhdn-filing-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-lhdn-filing-status';

    signatures: updateLhdnFilingStatus.Signatures;
  };
  apiName: 'updateLhdnFilingStatus';
  type: 'action';
  unsanitizedApiName: 'update-lhdn-filing-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLhdnFilingStatus: updateLhdnFilingStatus = {
  apiName: 'updateLhdnFilingStatus',
  type: 'action',
  unsanitizedApiName: 'update-lhdn-filing-status',
  osdkMetadata: $osdkMetadata,
};
