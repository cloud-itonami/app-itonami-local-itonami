import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateEffect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectKind: {
      displayName: 'EffectKind';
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
    isAwaitingDecision: {
      displayName: 'IsAwaitingDecision';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originActor: {
      displayName: 'OriginActor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerEffectId: {
      displayName: 'ProviderEffectId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
    workspaceId: {
      displayName: 'WorkspaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Escalate a pending effect to a higher authority when risk exceeds threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId: ActionParam.PrimitiveType<'string'>;

    readonly effectKind: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAwaitingDecision?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originActor: ActionParam.PrimitiveType<'string'>;

    readonly providerEffectId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a pending effect to a higher authority when risk exceeds threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateEffect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateEffect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a pending effect to a higher authority when risk exceeds threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectId
 * @param {ActionParam.PrimitiveType<"string">} effectKind
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAwaitingDecision]
 * @param {ActionParam.PrimitiveType<"string">} originActor
 * @param {ActionParam.PrimitiveType<"string">} [providerEffectId]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workspaceId]
 */
export interface escalateEffect extends ActionDefinition<escalateEffect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateEffect';
    description: 'Escalate a pending effect to a higher authority when risk exceeds threshold.';
    displayName: 'Escalate Effect';
    modifiedEntities: {
      ApprovalEffect: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateEffect.ParamsDefinition;
    rid: 'ri.action.escalate-effect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-effect';

    signatures: escalateEffect.Signatures;
  };
  apiName: 'escalateEffect';
  type: 'action';
  unsanitizedApiName: 'escalate-effect';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateEffect: escalateEffect = {
  apiName: 'escalateEffect',
  type: 'action',
  unsanitizedApiName: 'escalate-effect',
  osdkMetadata: $osdkMetadata,
};
