import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startSigninSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessLevel: {
      displayName: 'AccessLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authMethod: {
      displayName: 'AuthMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAuthenticated: {
      displayName: 'IsAuthenticated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Initiate a new authentication session for the native approval surface.
   */
  export interface Params {
    readonly accessLevel: ActionParam.PrimitiveType<'string'>;

    readonly authMethod: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthenticated: ActionParam.PrimitiveType<'boolean'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new authentication session for the native approval surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startSigninSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startSigninSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new authentication session for the native approval surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessLevel
 * @param {ActionParam.PrimitiveType<"string">} authMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAuthenticated
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startSigninSession extends ActionDefinition<startSigninSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startSigninSession';
    description: 'Initiate a new authentication session for the native approval surface.';
    displayName: 'Start Sign-in Session';
    modifiedEntities: {
      SigninSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startSigninSession.ParamsDefinition;
    rid: 'ri.action.start-signin-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-signin-session';

    signatures: startSigninSession.Signatures;
  };
  apiName: 'startSigninSession';
  type: 'action';
  unsanitizedApiName: 'start-signin-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startSigninSession: startSigninSession = {
  apiName: 'startSigninSession',
  type: 'action',
  unsanitizedApiName: 'start-signin-session',
  osdkMetadata: $osdkMetadata,
};
