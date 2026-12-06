## Why

子 repo の依存と共有 OpenSpec に別々の固定版があると、開発機と CI の検証で実行版がずれる。12月6日の決定に沿って、開発機と CI で develop-meta が宣言する同じ版を使う。

## What Changes

- OpenSpec の開発依存と lock の該当項目を外す。
- 開発機は共有 CLI を使い、CI は配布された exact 版を bunx の Bun 起動で取得する。
- telemetry 無効、strict、非対話、全件検証の契約を保つ。

## Capabilities

### New Capabilities

なし。

### Modified Capabilities

- `change-specification-workflow` の OpenSpec 実行経路を共有版へ切り替える。

## Impact

OpenSpec の版宣言、検証スクリプトとその CI・hook からの呼び出し。
