import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ApprovalEffect } from './ApprovalEffect.js';
import type { SigninSession } from './SigninSession.js';
import type { SkinProfile } from './SkinProfile.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WorkspaceContext {
  export type PropertyKeys =
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest'
    | 'workspaceId'
    | 'workspaceKind';

  export interface Links {
    readonly effects: ApprovalEffect.ObjectSet;
    readonly session: $SingleLinkAccessor<SigninSession>;
    readonly skins: SkinProfile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkspaceId'
     */
    readonly workspaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'WorkspaceKind'
     */
    readonly workspaceKind: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkspaceContext, WorkspaceContext.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkspaceContext.Props = keyof WorkspaceContext.Props,
  > = $Osdk.Instance<WorkspaceContext, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkspaceContext.Props = keyof WorkspaceContext.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkspaceContext extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkspaceContext';
  primaryKeyApiName: 'workspaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkspaceContext.ObjectSet;
    props: WorkspaceContext.Props;
    linksType: WorkspaceContext.Links;
    strictProps: WorkspaceContext.StrictProps;
    requiredProps: 'workspaceId';
    apiName: 'WorkspaceContext';
    description: 'A workspace or tenant context that scopes approval effects and determines which effects are visible.';
    displayName: 'Workspace Context';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      effects: $ObjectMetadata.Link<ApprovalEffect, true>;
      session: $ObjectMetadata.Link<SigninSession, false>;
      skins: $ObjectMetadata.Link<SkinProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'workspaceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkspaceId'
       */
      workspaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkspaceKind'
       */
      workspaceKind: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkspaceContext';
    status: 'ACTIVE';
    titleProperty: 'workspaceId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkspaceContext = {
  type: 'object',
  apiName: 'WorkspaceContext',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'workspaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkspaceContext',
  },
} satisfies WorkspaceContext & { internalDoNotUseMetadata: { rid: string } } as WorkspaceContext;
