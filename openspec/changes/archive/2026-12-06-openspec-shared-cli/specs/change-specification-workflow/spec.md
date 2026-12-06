## RENAMED Requirements

- FROM: `### Requirement: OpenSpecをrepository-localに検証する`
- TO: `### Requirement: OpenSpec の共有版で検証する`

## MODIFIED Requirements

### Requirement: OpenSpec の共有版で検証する

worksmobile-message-bot は開発機の共有 CLI と、develop-meta が配布する `.config/openspec-ci.json` の exact 版を bunx で取得する CI を使い、telemetry を無効化して strict validation を実行できなければならない（SHALL）。

#### Scenario: 仕様を検証する

- **WHEN** 開発者、pre-push hook、またはCIが`bun run spec:validate`を実行する
- **THEN** OpenSpec の共有版が telemetry 無効で全 active change と current spec を strict validation する
