import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkspaceContext } from './WorkspaceContext.js';
import type { DecisionRecord } from './DecisionRecord.js';
import type { ProviderEffect } from './ProviderEffect.js';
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

export namespace ApprovalEffect {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectId'
    | 'effectKind'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAwaitingDecision'
    | 'originActor'
    | 'providerEffectId'
    | 'riskLevel'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'workspaceId';

  export interface Links {
    readonly decisions: DecisionRecord.ObjectSet;
    readonly providerEffect: $SingleLinkAccessor<ProviderEffect>;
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
     *   display name: 'EffectId'
     */
    readonly effectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EffectKind'
     */
    readonly effectKind: $PropType['string'] | undefined;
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
     *   display name: 'IsAwaitingDecision'
     */
    readonly isAwaitingDecision: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginActor'
     */
    readonly originActor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderEffectId'
     */
    readonly providerEffectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApprovalEffect, ApprovalEffect.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovalEffect.Props = keyof ApprovalEffect.Props,
  > = $Osdk.Instance<ApprovalEffect, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovalEffect.Props = keyof ApprovalEffect.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApprovalEffect extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApprovalEffect';
  primaryKeyApiName: 'effectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApprovalEffect.ObjectSet;
    props: ApprovalEffect.Props;
    linksType: ApprovalEffect.Links;
    strictProps: ApprovalEffect.StrictProps;
    requiredProps: 'effectId';
    apiName: 'ApprovalEffect';
    description: 'A pending effect awaiting human decision in the approval queue, originating from a vertical actor or workspace kind.';
    displayName: 'Approval Effect';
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
      decisions: $ObjectMetadata.Link<DecisionRecord, true>;
      providerEffect: $ObjectMetadata.Link<ProviderEffect, false>;
      workspace: $ObjectMetadata.Link<WorkspaceContext, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'effectId';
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
       *   display name: 'EffectId'
       */
      effectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectKind'
       */
      effectKind: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsAwaitingDecision'
       */
      isAwaitingDecision: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginActor'
       */
      originActor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderEffectId'
       */
      providerEffectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ApprovalEffect';
    status: 'ACTIVE';
    titleProperty: 'effectId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApprovalEffect = {
  type: 'object',
  apiName: 'ApprovalEffect',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'effectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApprovalEffect',
  },
} satisfies ApprovalEffect & { internalDoNotUseMetadata: { rid: string } } as ApprovalEffect;
