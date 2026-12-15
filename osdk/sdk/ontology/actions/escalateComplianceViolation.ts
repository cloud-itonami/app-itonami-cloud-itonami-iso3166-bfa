import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateComplianceViolation {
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
    ifuNumber: {
      displayName: 'IfuNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Records a new violation and triggers governor directive review for the associated entity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ifuNumber: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new violation and triggers governor directive review for the associated entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateComplianceViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateComplianceViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new violation and triggers governor directive review for the associated entity.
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
 * @param {ActionParam.PrimitiveType<"string">} ifuNumber
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} lastVerifiedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface escalateComplianceViolation extends ActionDefinition<escalateComplianceViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateComplianceViolation';
    description: 'Records a new violation and triggers governor directive review for the associated entity.';
    displayName: 'Escalate Compliance Violation';
    modifiedEntities: {
      StatuteCompliance: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateComplianceViolation.ParamsDefinition;
    rid: 'ri.action.escalate-compliance-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-compliance-violation';

    signatures: escalateComplianceViolation.Signatures;
  };
  apiName: 'escalateComplianceViolation';
  type: 'action';
  unsanitizedApiName: 'escalate-compliance-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateComplianceViolation: escalateComplianceViolation = {
  apiName: 'escalateComplianceViolation',
  type: 'action',
  unsanitizedApiName: 'escalate-compliance-violation',
  osdkMetadata: $osdkMetadata,
};
