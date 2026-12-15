import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSkinProfile {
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    skinFamily: {
      displayName: 'SkinFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    skinId: {
      displayName: 'SkinId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tokenBridge: {
      displayName: 'TokenBridge';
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
    workspaceId: {
      displayName: 'WorkspaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Set a skin profile as the active design system for the current workspace.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly skinFamily: ActionParam.PrimitiveType<'string'>;

    readonly skinId: ActionParam.PrimitiveType<'string'>;

    readonly tokenBridge: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a skin profile as the active design system for the current workspace.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSkinProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSkinProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a skin profile as the active design system for the current workspace.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} skinFamily
 * @param {ActionParam.PrimitiveType<"string">} skinId
 * @param {ActionParam.PrimitiveType<"string">} tokenBridge
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workspaceId]
 */
export interface activateSkinProfile extends ActionDefinition<activateSkinProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSkinProfile';
    description: 'Set a skin profile as the active design system for the current workspace.';
    displayName: 'Activate Skin Profile';
    modifiedEntities: {
      SkinProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSkinProfile.ParamsDefinition;
    rid: 'ri.action.activate-skin-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-skin-profile';

    signatures: activateSkinProfile.Signatures;
  };
  apiName: 'activateSkinProfile';
  type: 'action';
  unsanitizedApiName: 'activate-skin-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSkinProfile: activateSkinProfile = {
  apiName: 'activateSkinProfile',
  type: 'action',
  unsanitizedApiName: 'activate-skin-profile',
  osdkMetadata: $osdkMetadata,
};
