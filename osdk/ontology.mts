import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-local-itonami under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objApprovalEffect = defineObject({
  apiName: "ApprovalEffect",
  displayName: "Approval Effect",
  pluralDisplayName: "Approval Effects",
  description: "A pending effect awaiting human decision in the approval queue, originating from a vertical actor or workspace kind.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    effectKind: str(),
    originActor: str(),
    riskLevel: str(),
    submittedAt: ts(),
    isAwaitingDecision: bool(),
    workspaceId: str(),
    providerEffectId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkspaceContext = defineObject({
  apiName: "WorkspaceContext",
  displayName: "Workspace Context",
  pluralDisplayName: "Workspace Contexts",
  description: "A workspace or tenant context that scopes approval effects and determines which effects are visible.",
  primaryKeyPropertyApiName: "workspaceId",
  titlePropertyApiName: "workspaceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workspaceId: str(),
    workspaceKind: str(),
    displayName: str(),
    isActive: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionRecord = defineObject({
  apiName: "DecisionRecord",
  displayName: "Decision Record",
  pluralDisplayName: "Decision Records",
  description: "A human decision made on an approval effect, capturing the outcome and rationale.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    isOverridden: bool(),
    effectId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkinProfile = defineObject({
  apiName: "SkinProfile",
  displayName: "Skin Profile",
  pluralDisplayName: "Skin Profiles",
  description: "A design-system skin profile that maps shared vocabulary tokens to a concrete visual system (kotoba-ui or DADS).",
  primaryKeyPropertyApiName: "skinId",
  titlePropertyApiName: "skinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    skinId: str(),
    skinFamily: str(),
    tokenBridge: str(),
    isEnabled: bool(),
    lastSyncedAt: ts(),
    workspaceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderEffect = defineObject({
  apiName: "ProviderEffect",
  displayName: "Provider Effect",
  pluralDisplayName: "Provider Effects",
  description: "A native provider effect (network, keychain, file) declared in the app entry and consumed by the kotoba-shell host.",
  primaryKeyPropertyApiName: "providerEffectId",
  titlePropertyApiName: "providerEffectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerEffectId: str(),
    effectType: str(),
    isPureEntry: bool(),
    declaredAt: ts(),
    invocationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSigninSession = defineObject({
  apiName: "SigninSession",
  displayName: "Sign-in Session",
  pluralDisplayName: "Sign-in Sessions",
  description: "An authentication session for the native approval surface, tracking org sign-in and access state.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    authMethod: str(),
    accessLevel: str(),
    isAuthenticated: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkspaceContainsEffect = defineLink({
  apiName: "workspaceContainsEffect",
  one: {
    object: objWorkspaceContext,
    metadata: {
      apiName: "effects",
      displayName: "effects",
      pluralDisplayName: "effects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalEffect,
    metadata: {
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workspaceId",
});

export const linkEffectHasDecision = defineLink({
  apiName: "effectHasDecision",
  one: {
    object: objApprovalEffect,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecisionRecord,
    metadata: {
      apiName: "effect",
      displayName: "effect",
      pluralDisplayName: "effect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "effectId",
});

export const linkSessionAccessesWorkspace = defineLink({
  apiName: "sessionAccessesWorkspace",
  one: {
    object: objSigninSession,
    metadata: {
      apiName: "workspaces",
      displayName: "workspaces",
      pluralDisplayName: "workspaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceContext,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkWorkspaceUsesSkin = defineLink({
  apiName: "workspaceUsesSkin",
  one: {
    object: objWorkspaceContext,
    metadata: {
      apiName: "skins",
      displayName: "skins",
      pluralDisplayName: "skins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkinProfile,
    metadata: {
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workspaceId",
});

export const linkProviderEffectTriggersApproval = defineLink({
  apiName: "providerEffectTriggersApproval",
  one: {
    object: objProviderEffect,
    metadata: {
      apiName: "approvalEffects",
      displayName: "approvalEffects",
      pluralDisplayName: "approvalEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalEffect,
    metadata: {
      apiName: "providerEffect",
      displayName: "providerEffect",
      pluralDisplayName: "providerEffect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerEffectId",
});

export const actionApproveEffect = defineCreateObjectAction({
  objectType: objApprovalEffect,
  apiName: "approve-effect",
  displayName: "Approve Effect",
  description: "Approve a pending effect in the approval queue, creating a DecisionRecord with outcome 'approve'.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    effectKind: reqStr(),
    originActor: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectEffect = defineCreateObjectAction({
  objectType: objApprovalEffect,
  apiName: "reject-effect",
  displayName: "Reject Effect",
  description: "Reject a pending effect, recording the rationale and creating a DecisionRecord with outcome 'reject'.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    effectKind: reqStr(),
    originActor: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeferEffect = defineCreateObjectAction({
  objectType: objApprovalEffect,
  apiName: "defer-effect",
  displayName: "Defer Effect",
  description: "Defer a pending effect for later review without making a final decision.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    effectKind: reqStr(),
    originActor: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSkinProfile = defineCreateObjectAction({
  objectType: objSkinProfile,
  apiName: "activate-skin-profile",
  displayName: "Activate Skin Profile",
  description: "Set a skin profile as the active design system for the current workspace.",
  status: "active",
  parameterConfiguration: {
    skinId: reqStr(),
    skinFamily: reqStr(),
    tokenBridge: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartSigninSession = defineCreateObjectAction({
  objectType: objSigninSession,
  apiName: "start-signin-session",
  displayName: "Start Sign-in Session",
  description: "Initiate a new authentication session for the native approval surface.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    authMethod: reqStr(),
    accessLevel: reqStr(),
    isAuthenticated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateEffect = defineCreateObjectAction({
  objectType: objApprovalEffect,
  apiName: "escalate-effect",
  displayName: "Escalate Effect",
  description: "Escalate a pending effect to a higher authority when risk exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    effectKind: reqStr(),
    originActor: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
