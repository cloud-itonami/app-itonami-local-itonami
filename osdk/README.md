<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-local-itonami — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-local-itonami-v1`
- **Display Name**: Itonami Shinzou Approval Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiShinzouToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiShinzouToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProviderEffect` (PK: `effectId`) — A native provider effect (network, Keychain, file) awaiting human approval or already dispatched by the governor.
- `ApprovalEffect` (PK: `approvalId`) — A human decision record attached to a ProviderEffect — approve, reject, defer, or escalate.
- `SkinProfile` (PK: `skinId`) — A design-system skin (DADS or liquid-glass) that can be activated for a workspace.
- `SigninSession` (PK: `sessionId`) — An organisation sign-in session initiated from the native approval surface.
- `WorkspaceContext` (PK: `workspaceId`) — A workspace grouping that scopes provider effects, skin profiles, and sign-in sessions.
- `DecisionRecord` (PK: `recordId`) — An immutable audit trail entry capturing the full decision chain for a provider effect.
