export const REPO_FULL_NAME = "cloud-itonami/app-itonami-local-itonami" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-local-itonami-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiapprovalsurface" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLocalItonami" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Approval Surface" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the native approval queue surface of itonami.cloud, modelling pending effects, risk classification, workspace context, and human decision records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-approval-surface-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ApprovalEffect": "effectId",
  "WorkspaceContext": "workspaceId",
  "DecisionRecord": "decisionId",
  "SkinProfile": "skinId",
  "ProviderEffect": "providerEffectId",
  "SigninSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "approve-effect": {
    "objectType": "ApprovalEffect",
    "primaryKey": "effectId"
  },
  "reject-effect": {
    "objectType": "ApprovalEffect",
    "primaryKey": "effectId"
  },
  "defer-effect": {
    "objectType": "ApprovalEffect",
    "primaryKey": "effectId"
  },
  "activate-skin-profile": {
    "objectType": "SkinProfile",
    "primaryKey": "skinId"
  },
  "start-signin-session": {
    "objectType": "SigninSession",
    "primaryKey": "sessionId"
  },
  "escalate-effect": {
    "objectType": "ApprovalEffect",
    "primaryKey": "effectId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
