import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkspaceContext } from './WorkspaceContext.js';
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

export namespace SkinProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEnabled'
    | 'lastSyncedAt'
    | 'skinFamily'
    | 'skinId'
    | 'tokenBridge'
    | 'updatedAt'
    | 'validationDigest'
    | 'workspaceId';

  export interface Links {
    readonly workspace: $SingleLinkAccessor<WorkspaceContext>;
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
     *   display name: 'IsEnabled'
     */
    readonly isEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkinFamily'
     */
    readonly skinFamily: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkinId'
     */
    readonly skinId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TokenBridge'
     */
    readonly tokenBridge: $PropType['string'] | undefined;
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
    readonly workspaceId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SkinProfile, SkinProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SkinProfile.Props = keyof SkinProfile.Props,
  > = $Osdk.Instance<SkinProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SkinProfile.Props = keyof SkinProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SkinProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SkinProfile';
  primaryKeyApiName: 'skinId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SkinProfile.ObjectSet;
    props: SkinProfile.Props;
    linksType: SkinProfile.Links;
    strictProps: SkinProfile.StrictProps;
    requiredProps: 'skinId';
    apiName: 'SkinProfile';
    description: 'A design-system skin profile that maps shared vocabulary tokens to a concrete visual system (kotoba-ui or DADS).';
    displayName: 'Skin Profile';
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
      workspace: $ObjectMetadata.Link<WorkspaceContext, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'skinId';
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
       *   display name: 'IsEnabled'
       */
      isEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkinFamily'
       */
      skinFamily: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkinId'
       */
      skinId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenBridge'
       */
      tokenBridge: $PropertyDef<'string', 'nullable', 'single'>;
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
      workspaceId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SkinProfile';
    status: 'ACTIVE';
    titleProperty: 'skinId';
    type: 'object';
    visibility: undefined;
  };
}

export const SkinProfile = {
  type: 'object',
  apiName: 'SkinProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'skinId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SkinProfile',
  },
} satisfies SkinProfile & { internalDoNotUseMetadata: { rid: string } } as SkinProfile;
