import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProviderEffect = defineObject({
  apiName: "ProviderEffect",
  displayName: "Provider Effect",
  pluralDisplayName: "Provider Effects",
  description: "A native provider effect (network, Keychain, file) awaiting human approval or already dispatched by the governor.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    effectKind: str(),
    riskScore: dbl(),
    statusLabel: str(),
    workspaceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalEffect = defineObject({
  apiName: "ApprovalEffect",
  displayName: "Approval Effect",
  pluralDisplayName: "Approval Effects",
  description: "A human decision record attached to a ProviderEffect — approve, reject, defer, or escalate.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    decision: str(),
    decidedBy: str(),
    rationale: str(),
    decidedAt: ts(),
    effectId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkinProfile = defineObject({
  apiName: "SkinProfile",
  displayName: "Skin Profile",
  pluralDisplayName: "Skin Profiles",
  description: "A design-system skin (DADS or liquid-glass) that can be activated for a workspace.",
  primaryKeyPropertyApiName: "skinId",
  titlePropertyApiName: "skinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    skinId: str(),
    skinName: str(),
    isActive: bool(),
    tokenBridgeVersion: str(),
    activatedAt: ts(),
    workspaceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSigninSession = defineObject({
  apiName: "SigninSession",
  displayName: "Sign-In Session",
  pluralDisplayName: "Sign-In Sessions",
  description: "An organisation sign-in session initiated from the native approval surface.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    orgId: str(),
    status: str(),
    startedAt: ts(),
    expiresAt: ts(),
    workspaceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkspaceContext = defineObject({
  apiName: "WorkspaceContext",
  displayName: "Workspace Context",
  pluralDisplayName: "Workspace Contexts",
  description: "A workspace grouping that scopes provider effects, skin profiles, and sign-in sessions.",
  primaryKeyPropertyApiName: "workspaceId",
  titlePropertyApiName: "workspaceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workspaceId: str(),
    workspaceKind: str(),
    displayName: str(),
    isicRev5Code: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionRecord = defineObject({
  apiName: "DecisionRecord",
  displayName: "Decision Record",
  pluralDisplayName: "Decision Records",
  description: "An immutable audit trail entry capturing the full decision chain for a provider effect.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    chainDepth: int(),
    outcome: str(),
    recordedAt: ts(),
    approvalId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    object: objProviderEffect,
    metadata: {
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workspaceId",
});

export const linkEffectHasApproval = defineLink({
  apiName: "effectHasApproval",
  one: {
    object: objProviderEffect,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalEffect,
    metadata: {
      apiName: "effect",
      displayName: "effect",
      pluralDisplayName: "effect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "effectId",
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

export const linkWorkspaceHasSession = defineLink({
  apiName: "workspaceHasSession",
  one: {
    object: objWorkspaceContext,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSigninSession,
    metadata: {
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workspaceId",
});

export const linkApprovalChainsToRecord = defineLink({
  apiName: "approvalChainsToRecord",
  one: {
    object: objApprovalEffect,
    metadata: {
      apiName: "records",
      displayName: "records",
      pluralDisplayName: "records",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecisionRecord,
    metadata: {
      apiName: "approval",
      displayName: "approval",
      pluralDisplayName: "approval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiShinzouToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiShinzouGovernedRecords",
      displayName: "itonamiShinzouGovernedRecords",
      pluralDisplayName: "itonamiShinzouGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderEffect,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiShinzouToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiShinzouDomainItems",
      displayName: "itonamiShinzouDomainItems",
      pluralDisplayName: "itonamiShinzouDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderEffect,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveEffect = defineCreateObjectAction({
  objectType: objApprovalEffect,
  apiName: "approve-effect",
  displayName: "Approve Effect",
  description: "Records a human approval decision on a provider effect, transitioning it to VALIDATE_AND_EXECUTE.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decision: reqStr(),
    decidedBy: reqStr(),
    rationale: reqStr(),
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
  description: "Records a human rejection decision, blocking the provider effect from execution.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decision: reqStr(),
    decidedBy: reqStr(),
    rationale: reqStr(),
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
  description: "Defers the approval decision, keeping the effect in a pending state for later review.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decision: reqStr(),
    decidedBy: reqStr(),
    rationale: reqStr(),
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
  description: "Escalates the effect to a higher-authority decision chain, incrementing chain depth.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decision: reqStr(),
    decidedBy: reqStr(),
    rationale: reqStr(),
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
  description: "Activates a skin profile for the current workspace, setting isActive to true.",
  status: "active",
  parameterConfiguration: {
    skinId: reqStr(),
    skinName: reqStr(),
    isActive: reqBool(),
    tokenBridgeVersion: reqStr(),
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
  displayName: "Start Sign-In Session",
  description: "Initiates a new organisation sign-in session from the native approval surface.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    orgId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
