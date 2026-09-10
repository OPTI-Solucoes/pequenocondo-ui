---
title: CI/CD Workflow Specification - Publish npm package
version: 1.0
date_created: 2026-09-10
last_updated: 2026-09-10
owner: DevOps Team
tags: [process, cicd, github-actions, automation, npm, release, ui-kit]
---

## Workflow Overview

**Purpose**: Build and publish the `@goopti/pequenocondo-ui` component library to the npm registry when a GitHub Release is published.
**Trigger Events**: GitHub Release published; manual dispatch (optionally in dry-run mode).
**Target Environments**: npm public registry (scoped package `@goopti`).

## Execution Flow Diagram

```mermaid
graph TD
    A[Release published / workflow_dispatch] --> B[Checkout]
    B --> C[Setup Node + npm registry auth]
    C --> D[Install dependencies]
    D --> E[Typecheck]
    E --> F[Lint]
    F --> G{Triggered by release?}
    G -->|Yes| H[Verify package.json version == release tag]
    G -->|No, manual dispatch| I[Skip version check]
    H --> J[Build library]
    I --> J[Build library]
    J --> K[Verify package contents - npm pack dry-run]
    K --> L{dry-run input true?}
    L -->|No| M[Publish to npm with provenance]
    L -->|Yes| N[End - no publish]
    M --> O[End]

    style A fill:#e1f5fe
    style O fill:#e8f5e8
    style N fill:#e8f5e8
    style H fill:#f3e5f5
```

## Jobs & Dependencies

| Job Name | Purpose | Dependencies | Execution Context |
|----------|---------|--------------|-------------------|
| publish | Typecheck, lint, build, and publish the package to npm | None (single job, sequential steps) | `ubuntu-latest` GitHub-hosted runner |

## Requirements Matrix

### Functional Requirements
| ID | Requirement | Priority | Acceptance Criteria |
|----|-------------|----------|----------------------|
| REQ-001 | Workflow builds a distributable library (ESM + CJS + type declarations + stylesheet) from source | High | Build step produces library output consumable via package `exports` map |
| REQ-002 | Workflow publishes the built package to the npm registry under the `@goopti` scope | High | Package appears on npm registry at the version matching the release tag |
| REQ-003 | Workflow supports a dry-run mode that performs all steps except the actual publish | Medium | Manual dispatch with dry-run input skips the publish step; all prior steps still execute |
| REQ-004 | Workflow rejects publishing when the source version and the release tag disagree | High | Version-mismatch on a release trigger fails the workflow before build/publish |

### Security Requirements
| ID | Requirement | Implementation Constraint |
|----|-------------|---------------------------|
| SEC-001 | npm publish credential is never exposed in logs or to forked-repo workflow runs | Credential supplied only via repository secret, consumed as an environment variable in the publish step |
| SEC-002 | Published package includes provenance attestation | Requires `id-token: write` permission and a publish command that requests provenance |
| SEC-003 | Workflow requests the minimum permissions necessary | Default `contents: read`; `id-token: write` scoped to the publish job only |

### Performance Requirements
| ID | Metric | Target | Measurement Method |
|----|-------|--------|---------------------|
| PERF-001 | End-to-end workflow duration | Under 10 minutes | GitHub Actions run duration |

## Input/Output Contracts

### Inputs

```yaml
# Workflow Dispatch Inputs
dry-run: boolean   # Purpose: when true, skip the final npm publish step

# Repository Triggers
release_types: [published]
```

### Outputs

```yaml
# Job Outputs
npm_package: package   # Description: published tarball available on the npm registry at the release version
```

### Secrets & Variables

| Type | Name | Purpose | Scope |
|------|------|---------|-------|
| Secret | NPM_TOKEN | Authenticates `npm publish` against the npm registry | Workflow (repository secret) |

## Execution Constraints

### Runtime Constraints

- **Timeout**: Default GitHub Actions job timeout (no explicit override configured).
- **Concurrency**: Single concurrency group (`publish-npm`); concurrent runs queue rather than cancel in-flight publishes.
- **Resource Limits**: Standard GitHub-hosted `ubuntu-latest` runner resources.

### Environmental Constraints

- **Runner Requirements**: Linux runner with Node.js 22 toolchain.
- **Network Access**: Outbound access to the npm registry required for install and publish.
- **Permissions**: `contents: read` at workflow level; `id-token: write` added at job level for provenance.

## Error Handling Strategy

| Error Type | Response | Recovery Action |
|------------|----------|------------------|
| Typecheck Failure | Workflow fails before build/publish | Fix type errors, push a fix, re-run via a new release or manual dispatch |
| Lint Failure | Workflow fails before build/publish | Fix lint violations, push a fix, re-run |
| Version Mismatch | Workflow fails with explicit error annotation before build | Align `package.json` version with the intended release tag, re-tag/re-release |
| Build Failure | Workflow fails before publish | Investigate build output/config, fix, re-run |
| Publish Failure (registry/auth) | Workflow fails at publish step; no partial package state on npm | Verify `NPM_TOKEN` validity/scope, re-run workflow |

## Quality Gates

### Gate Definitions

| Gate | Criteria | Bypass Conditions |
|------|----------|--------------------|
| Typecheck | Zero TypeScript errors (`tsc --noEmit`) | None |
| Lint | Zero ESLint errors | None |
| Version Consistency | `package.json` version matches release tag (`vX.Y.Z`) | Only bypassed on manual `workflow_dispatch` runs, which have no release tag to compare |
| Package Content Sanity | `npm pack --dry-run` completes successfully | None |

## Monitoring & Observability

### Key Metrics

- **Success Rate**: Target 100% for tagged releases (failures indicate a real defect, not flakiness).
- **Execution Time**: Target under 10 minutes per run.
- **Resource Usage**: Not explicitly monitored; standard GitHub Actions runner metrics apply.

### Alerting

| Condition | Severity | Notification Target |
|-----------|----------|----------------------|
| Workflow run failure | High | GitHub Actions run status (email/UI notification to repository watchers per GitHub defaults) |

## Integration Points

### External Systems

| System | Integration Type | Data Exchange | SLA Requirements |
|--------|-------------------|----------------|-------------------|
| npm registry (registry.npmjs.org) | Package publish (push) | Tarball + package metadata over HTTPS | Availability of npmjs.org at publish time |
| GitHub Releases | Trigger source | Release tag name consumed for version validation | N/A |

### Dependent Workflows

| Workflow | Relationship | Trigger Mechanism |
|----------|---------------|---------------------|
| None | This workflow has no upstream/downstream workflow dependencies | N/A |

## Compliance & Governance

### Audit Requirements

- **Execution Logs**: Retained per GitHub Actions repository log retention policy.
- **Approval Gates**: None automated; publishing is gated by the human act of creating a GitHub Release with a version-matching tag.
- **Change Control**: Changes to this workflow follow standard PR review on the repository.

### Security Controls

- **Access Control**: Only users with permission to publish a GitHub Release can trigger a real publish; `workflow_dispatch` is restricted to users with write access to the repository.
- **Secret Management**: `NPM_TOKEN` is a repository secret; rotation is a manual operational task outside this workflow's scope.
- **Vulnerability Scanning**: Not performed by this workflow (out of scope).

## Edge Cases & Exceptions

### Scenario Matrix

| Scenario | Expected Behavior | Validation Method |
|----------|---------------------|----------------------|
| Release tag does not start with `v` or omits patch version (e.g. `1.0`) | Version-check step fails due to string mismatch against `package.json`'s `vX.Y.Z` form | Manual test release with malformed tag |
| Manual dispatch with `dry-run: true` | All steps run except publish; workflow ends successfully without touching the registry | Manual dispatch run inspection |
| `NPM_TOKEN` missing or invalid | Publish step fails with registry authentication error | Observed in workflow run logs |
| Re-publishing an already-published version | `npm publish` fails (npm rejects duplicate versions) | Observed in workflow run logs |

## Validation Criteria

### Workflow Validation

- **VLD-001**: A release tagged `vX.Y.Z` where `package.json` version is `X.Y.Z` results in a successful publish of that exact version to npm.
- **VLD-002**: A release tagged with a version that does not match `package.json` fails before any build or publish step executes.
- **VLD-003**: A manual dispatch with `dry-run: true` completes all steps except `npm publish` and exits successfully.

### Performance Benchmarks

- **PERF-001**: Workflow completes in under 10 minutes on a standard GitHub-hosted runner under normal registry conditions.

## Change Management

### Update Process

1. **Specification Update**: Modify this document first.
2. **Review & Approval**: Standard pull request review by a repository maintainer.
3. **Implementation**: Apply corresponding changes to `.github/workflows/publish-npm.yml`.
4. **Testing**: Validate via `workflow_dispatch` with `dry-run: true` before relying on a real release trigger.
5. **Deployment**: Merge to the default branch; the workflow becomes active for the next published release.

### Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-09-10 | Initial specification | Sofia (AI agent) |

## Related Specifications

- None yet — this is the first CI/CD workflow specification for this repository.
