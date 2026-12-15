import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ApprovalEffect } from './ApprovalEffect.js';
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

export namespace ProviderEffect {
  export type PropertyKeys =
    | 'createdAt'
    | 'declaredAt'
    | 'effectType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'invocationCount'
    | 'isPureEntry'
    | 'providerEffectId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvalEffects: ApprovalEffect.ObjectSet;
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
     *   display name: 'DeclaredAt'
     */
    readonly declaredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectType'
     */
    readonly effectType: $PropType['string'] | undefined;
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
     *   display name: 'InvocationCount'
     */
    readonly invocationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPureEntry'
     */
    readonly isPureEntry: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderEffectId'
     */
    readonly providerEffectId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProviderEffect, ProviderEffect.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderEffect.Props = keyof ProviderEffect.Props,
  > = $Osdk.Instance<ProviderEffect, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderEffect.Props = keyof ProviderEffect.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProviderEffect extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProviderEffect';
  primaryKeyApiName: 'providerEffectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProviderEffect.ObjectSet;
    props: ProviderEffect.Props;
    linksType: ProviderEffect.Links;
    strictProps: ProviderEffect.StrictProps;
    requiredProps: 'providerEffectId';
    apiName: 'ProviderEffect';
    description: 'A native provider effect (network, keychain, file) declared in the app entry and consumed by the kotoba-shell host.';
    displayName: 'Provider Effect';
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
      approvalEffects: $ObjectMetadata.Link<ApprovalEffect, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'providerEffectId';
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
       *   display name: 'DeclaredAt'
       */
      declaredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectType'
       */
      effectType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InvocationCount'
       */
      invocationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPureEntry'
       */
      isPureEntry: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderEffectId'
       */
      providerEffectId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.ProviderEffect';
    status: 'ACTIVE';
    titleProperty: 'providerEffectId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProviderEffect = {
  type: 'object',
  apiName: 'ProviderEffect',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'providerEffectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProviderEffect',
  },
} satisfies ProviderEffect & { internalDoNotUseMetadata: { rid: string } } as ProviderEffect;
