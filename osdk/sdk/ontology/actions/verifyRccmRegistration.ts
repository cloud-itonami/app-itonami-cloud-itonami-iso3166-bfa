import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRccmRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capitalAmount: {
      displayName: 'CapitalAmount';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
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
   * Validates an RCCM registration against the commercial registry and updates its active status.
   */
  export interface Params {
    readonly capitalAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates an RCCM registration against the commercial registry and updates its active status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRccmRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRccmRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates an RCCM registration against the commercial registry and updates its active status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [capitalAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyRccmRegistration extends ActionDefinition<verifyRccmRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRccmRegistration';
    description: 'Validates an RCCM registration against the commercial registry and updates its active status.';
    displayName: 'Verify RCCM Registration';
    modifiedEntities: {
      RccmRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRccmRegistration.ParamsDefinition;
    rid: 'ri.action.verify-rccm-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-rccm-registration';

    signatures: verifyRccmRegistration.Signatures;
  };
  apiName: 'verifyRccmRegistration';
  type: 'action';
  unsanitizedApiName: 'verify-rccm-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRccmRegistration: verifyRccmRegistration = {
  apiName: 'verifyRccmRegistration',
  type: 'action',
  unsanitizedApiName: 'verify-rccm-registration',
  osdkMetadata: $osdkMetadata,
};
