# worksmobile-message-bot — エージェント向け指示

LINE WORKS Bot の Webhook サーバー。構成・API・環境変数・コマンドは [`README.md`](./README.md)、用語は [`CONTEXT.md`](./CONTEXT.md)、文書の役割と OpenSpec の適用基準は [`docs/conventions/documentation.md`](./docs/conventions/documentation.md) を参照する。回答は日本語で、結論先出し・簡潔に行う。

Claude Code は `CLAUDE.md` から本ファイルを読み込む。Codex / agy は本ファイルを直接読む。

## 作業に応じて読む

- HTTP route: [`.claude/rules/routes.md`](./.claude/rules/routes.md)。callback は [受信・転送仕様](./docs/reference/callback.md) も読む。API contract 等の観測可能な挙動を変えるときは、[適用基準](./docs/conventions/documentation.md)に従い実装前に OpenSpec active change を作る。
- LINE WORKS service: [`.claude/rules/services.md`](./.claude/rules/services.md)。認証・添付の注意点は同 rule にある。
- テスト: [`.claude/rules/tests-lineworks.md`](./.claude/rules/tests-lineworks.md)。共通規約は `.claude/rules/tests.md`。
- Docker / Cloud Build / Cloud Run: [ADR-0002](./docs/adr/0002-container-http1-only-no-h2c.md)、[ADR-0008](./docs/adr/0008-docker-cloud-build-constraints.md)、[ADR-0009](./docs/adr/0009-dedicated-runtime-sa-public-repo-secrets.md)。

## 壊れる注意点

- JWT の `aud` は認証 URL と一致させる。`PRIVATE_KEY` は Base64 化した PEM を渡す。詳細は [service rule](./.claude/rules/services.md) と [ADR-0003](./docs/adr/0003-jwt-node-crypto-rs256.md)。
- 添付取得の 3xx は `redirect: 'manual'` で受け、`Location` を読む。`getServerToken` のキャッシュと single-flight を迂回しない。詳細は [service rule](./.claude/rules/services.md)。
- callback の検証順、同期転送、失敗時の dedup 解除は [受信・転送仕様](./docs/reference/callback.md) と [ADR-0004](./docs/adr/0004-callback-dedup-in-memory-5min.md)・[ADR-0005](./docs/adr/0005-forward-callback-to-upstream.md) に従う。LINE WORKS の自動再送は前提にしない。
- Workers と Cloud Run の両方をサポートする。採用環境を repo 内で固定しない。

<!-- BEGIN develop-tools:AGENTS.md v1 sha256=b67e6e8fdf15a4f8eb41c0e5176fc7ea8d4d43989cffeff311381f24c9f39ee6 -->
### 1.1 Develop で共通の開始と記録
<!-- island -->

- 禁止・承認・commit は `~/.agents/AGENTS.md`。具体的な repo 規約を優先。
- 開発・commit・push は `~/Develop/develop-meta/config/developer-hosts.json` の開発機（未宣言なら主機）。全 repo への配布・定期実行は主機のみ。切替は別承認、他機は `git pull --ff-only`。
- 用語は CONTEXT.md、決定は ADR、残件は TODO、完了は CHANGELOG / git log。TODO は実物で閉じ、依頼・決定・完了条件を残す。
- OpenSpec は、他の repo や外の利用者から見える契約を変えるときだけ置く。守りを外す変更と、使われていないコードの削除には要らない。docs 探索・作成前に `~/Develop/develop-meta/docs/reference/docs-folders.md`。
- **handoff は `~/Develop/.handoffs/<repo>/<YYYY-MM-DD-HHMM>_<誰の・何の>_handoff.md` のみに置く。** `/tmp`・`.agent-room/<repo>/handoffs/` の旧記録は移す。
- 開発機・TODO・調査・実装・検証・review・Git・配布・秘密の前に `~/Develop/develop-meta/docs/agents/develop-common-rules.md` の該当節を読む。

### 2.1 Subagent の使い分け
<!-- island -->

Claude / Codex の明示許可。

- **使う**: 新機能、原因未確定のバグ、複数ファイル、DB・権限・外部API・状態管理・UI、設計判断、複数観点レビュー。
- **省略可**: typo、1ファイル数行、単純な設定値変更、または owner が不要と明示した場合。
- **分担**: 委任は狭い単位にし、親agentが統合判断と最終diffを担う。

委任・agent-room・TGLは `~/Develop/develop-meta/docs/collaboration.md` を該当時に読む。

### hook / headless
<!-- island -->

- hook / headlessは `.zshrc` を前提にせず `with-dev-env` を通す。zshで `status` / `path` を変数名にしない。

### 3.1 目的に対して過不足なく
<!-- island -->

- repo の状態・CI の時間と費用・文書の残り・依存の滞り・クラウドの台帳を知りたいときは develop-island-cli skill（island / infra の読み取り）を使う。
- 範囲内で原因を直す。範囲外の refactoring は承認後。依存は日数で止めず検査・review で判断。
- 道具の実装・review 前に `~/Develop/develop-meta/docs/develop-tool-design.md`。正本1か所、性能は前後実測、安全の検査を維持。
- データ・権限・本番・配布の判定は壊してテストで落とす。既存で証明済み・文言や表示のみなら試験追加不要。
- review の blocker は範囲内の誤動作（再現・コード・仕様）か、詳細の「美しく作る」違反（`file:line`）。他は理由付きで閉じる。再 review は修正と影響範囲、解決済みは新根拠がある時だけ。判定が割れたら owner へ。
- lint・整形は repo の宣言に従う。CSS は Biome。

### 3.2 秘密の引き方
<!-- island -->

- `op` はサービスアカウント。SSH 鍵は1Password の vault `ssh` のみ。引き方は詳細の §3.2。

### 3.3 守りは修正コストで選ぶ
<!-- island -->

オーナー自身の反省であり、繰り返してはならないこと。

- 守りを足す前に、データ・本番・秘密・取り返しのつかない操作のどれを守るかを言う。言えない守りは足さない。
- 1 か所を変えると別の所も直す守り（台帳、hash・SHA の写し、期待値の一覧、二重の記録）は避ける。変更に自動で追従する守りは歓迎。
- 製品 repo は、版や release notes など製品として要る事を製品の軸で整え、守りは増やさない。手間と修正コストも数える。
- 関所 1 つ・部品 1 つの故障で全体が止まる形は、不具合として直す。

### クラウド resource の変更
<!-- island -->

- クラウドresource（Cloudflare DNS / Tunnel / API tokenを含む）の新設・変更・削除・権限変更は `provision-infra-safely` から入り、`~/Develop/develop-meta/bin/check-infra-ownership` を通す。

### 4.1 配布物を直接直さない
<!-- island -->

- 子 repo の配布物を直す前に `~/Develop/develop-meta/docs/develop-operations.md` の「子 repo の配布物と宣言」を読み、配布元を直す。

### 5.1 Git と worktree
<!-- island -->

- 編集は `.claude/worktrees/<name>`。直後に `git rev-parse --show-toplevel`。既存 dirty・他 session の worktree・未確定 asset を保護する。
- 一時領域は repo・lane を特定して記録。テストは共通 helper。Cargo target は `/tmp` 禁止。
- `git merge --ff-only`。統合先は `~/Develop/develop-meta/config/projects.json` と `.config/develop-tools.json` の `integrationBranch`（未指定は main）。develop があれば main は Release 時だけ。
- 個人 private は検証後に統合・push・cleanup 可。Miraius-LLC 所有・共同開発は統合前確認（CI 緑の Renovate patch/minor automerge と Formation Shipper は例外）。major は owner 承認。
- push は集約。CI で次を決める変更は先に push。Release 前の dispatch は1 commit 1回。通常開発で PR を作らない。

### 6.1 review と完走
<!-- island -->

- 外部 review・調査は対象 repo で `agent-room delegate`。本文に対象、観点、`repo:<project>`、read-only/work 境界。
- review はリスクに比例。後戻りしにくい判断は owner。完走は `shimekukuri` skill の入口から進め、未回収 review・未監視 CI・未 push・残 worktree を残さない。
<!-- END develop-tools:AGENTS.md -->
