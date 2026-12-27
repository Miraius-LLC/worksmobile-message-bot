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

<!-- BEGIN develop-tools:AGENTS.md v1 sha256=f5a0921dbbe9e9a42e27ff0f332846a2be300a7e4c5630224775f2a9db73f111 -->
### 1.1 Develop で共通の開始と記録
<!-- island -->

- 禁止・承認・commit は `~/.agents/AGENTS.md`。具体的な repo 規約を優先。
- 開発・commit・push は `~/Develop/develop-meta/config/developer-hosts.json` の開発機（未宣言なら主機）。全 repo への配布・定期実行は主機のみ。切替は別承認、他機は `git pull --ff-only`。
- 用語は CONTEXT.md、決定は ADR、残件は TODO、完了は CHANGELOG / git log。TODO は実物で閉じ、依頼・決定・完了条件を残す。
- OpenSpec は、他の repo や外の利用者から見える契約を変えるときだけ置く。守りを外す変更と、使われていないコードの削除には要らない。docs 探索・作成前に `~/Develop/develop-meta/docs/reference/docs-folders.md`。
- **handoff は `~/Develop/.handoffs/<repo>/<YYYY-MM-DD-HHMM>_<誰の・何の>_handoff.md` のみに置く。**
- 作業の前に `~/Develop/develop-meta/docs/agents/develop-common-rules.md` の該当節を読む。

### 2.1 Subagent の使い分け
<!-- island -->

- Claude / Codex は、新機能・原因未確定のバグ・複数ファイル・DB・権限・外部API・状態管理・UI・設計判断・複数観点レビューで subagent を使ってよい。typo・1ファイル数行・設定値だけ、または owner が不要と言えば省く。委任は狭く切り、統合判断と最終diffは親が持つ。委任と独立レビューは `~/Develop/develop-meta/docs/collaboration.md`。

### hook / headless
<!-- island -->

- hook / headlessは `.zshrc` を前提にせず `with-dev-env` を通す。zshで `status` / `path` を変数名にしない。

### 3.1 目的に対して過不足なく
<!-- island -->

- repo の状態・CI の時間と費用・文書の残り・依存の滞り・クラウドの台帳を知りたいときは develop-island-cli skill（island / infra の読み取り）を使う。
- 範囲内で原因を直す。範囲外の refactoring は承認後。依存は日数で止めず検査・review で判断。
- 責務の骨格（module・package・domain）は、5 年使える土台として設計し、遠回りしても今後の汎用に効く形に踏み固める。要らなくなった実装は断捨離して消し、削除は実装と同じ価値の仕事として扱う。どちらも中身は詳細の「美しく作る」。
- 道具の実装・review 前に `~/Develop/develop-meta/docs/develop-tool-design.md`。正本1か所、性能は前後実測、安全の検査を維持。
- 道具・script・試験の fixture・測定は sh・TS（Bun）・Rust で書く（develop-meta ADR-0040 §6）。`.py` は CI の `develop-docs-check` が落とし、例外は `.config/develop-tools.json` の `python.allowed` に path と reason を足す。他の言語（とくに全機で runtime を保証しない Python）は、用途と目的が絞られ理由がある時（連携先の言語に合わせる等）と外来 skill の同梱物に限る。
- データ・権限・本番・配布の判定は壊してテストで落とす。既存で証明済み・文言や表示のみなら試験追加不要。
- review の blocker は範囲内の誤動作（再現・コード・仕様）か、詳細の「美しく作る」違反（`file:line`）。他は理由付きで閉じる。再 review は修正と影響範囲、解決済みは新根拠がある時だけ。判定が割れたら owner へ。
- lint・整形は repo の宣言に従う。CSS は Biome。

### 3.2 秘密の引き方
<!-- island -->

- `op` はサービスアカウント。SSH 鍵は1Password の vault `ssh` のみ。引き方は詳細の §3.2。

### 3.3 守りは修正コストで選ぶ
<!-- island -->

この節は、過去の失敗を繰り返さないための判断基準を定める。

- 守る対象は、利用者（社内の職員を含む）とそのデータ・権限・本番・配布・秘密・物理の機材・取り返しのつかない操作。守りを足す前に、このどれを守るかを言う。言えない守りは足さない。
- 守りの重さは、操作の頻度と取り返しのつかなさで決める。めったに無く影響の大きい操作は狭く守り、毎日の操作は既にある権限や文脈から導いて、手順を増やさない。
- 調査・監査の指摘は、正しいだけでは採らない（差分の review は §3.1）。実害（再現できる誤動作を含む）か実測の効き目がある物、要らない物を消せる物を、保つ物が増えすぎない範囲で採る。守る対象に関わる指摘は実例を待たずに判断し、ほかは実例が出てから決める。見送りは理由を 1 行残す。
- 1 か所を変えると別の所も直す守り（台帳、hash・SHA の写し、期待値の一覧、二重の記録）は避ける。変更に自動で追従する守りは歓迎。
- 早い・安い・美味いで作る。製品 repo も同じ軸で、版や release notes など製品として要る事を整え、使う人の手間・待ち・後で広げる費用も数える。
  - 早い: 作る速さ（実装の手間と手順）と、動く速さ（レイテンシー）の両方を指す。CI・試験・表示・挙動の速さを意識し、実測で確かめ、常に改善する。
  - 並列の数は機械ごとに決め、repo は従う: 開発に使う機械で流す試験・build は、重複した起動・書き込みを減らして単一の列を速くする。今ある並列は、この規則だけを理由に変えない。GitHub Actions と、DB の枠など資源で決まる上限は対象外。詳細は「並列は機械が決める」。
  - 安い: 最小のコスト（省メモリ・省コスト）で目的を得ることを優先し、常に改善する。コストには、人や他の agent の手を煩わせないことと、最小の実装で実現することを含む。今後も使う幹をしっかりさせるための遠回りはしてよい。
  - 美味い: 利用者とエージェントの体験を第一にする。それが本当に利用者・他の agent の利益になり、体験を良くするかで決める。過剰な守り・過剰な実装は不味い。自動化できる物は自動化して動く手間を下げ、守る対象はしっかり守る。
  - 削ってよいのは、手続きのための関所と、人が手で回す転記の手順。拒否と検査は、守る対象を実害から守る物に絞る。実験や測定の受入条件と、その判定に要る観測・停止条件は、目的の定義として残す。
- 関所 1 つ・部品 1 つの故障で全体が止まる形は、不具合として直す。

### クラウド resource の変更
<!-- island -->

- クラウドresource（Cloudflare DNS / Tunnel / API tokenを含む）の新設・変更・削除・権限変更は `provision-infra-safely` から入り、`~/Develop/develop-meta/bin/check-infra-ownership` を通す。

### 4.1 配布物を直接直さない
<!-- island -->

- 子 repo の配布物を直す前に `~/Develop/develop-meta/docs/operations/child-repos.md` の「子 repo の配布物と宣言」を読み、配布元を直す。

### 5.1 Git と worktree
<!-- island -->

- 編集は `.claude/worktrees/<name>`。直後に `git rev-parse --show-toplevel`。既存 dirty・他 session の worktree・未確定 asset を保護する。作業用 worktree は branch なしで作り、名前付き branch は統合先と意図のある物（PR・受け渡し・長期）に限る。
- 一時領域は repo・lane を特定して記録。テストは共通 helper。Cargo target は `/tmp` 禁止。
- `git merge --ff-only`。統合先は `~/Develop/develop-meta/config/projects.json` と `.config/develop-tools.json` の `integrationBranch`（未指定は main）。develop があれば main は Release 時だけ。
- 個人 private は検証後に統合・push・cleanup 可。Miraius-LLC 所有・共同開発は統合前確認（CI 緑の Renovate patch/minor automerge は例外）。major は owner 承認。
- push は集約。CI 先行も許可先のみ、本番連動は所定の事前承認後。Release 前 dispatch は各 commit 1 回、通常 PR なし。
- 版の上げ方: 互換に関わる変更は minor、bug 修正・依存の更新・軽微な修正は patch。通常の進行は patch（線引きは詳細の §5.1）。

### 6.1 review と完走
<!-- island -->

- 設計と出荷の review は、量はリスクに比例させ、観点は常に誤動作と 4 点（保守コスト・必要性・後の実装者・責務。中身は詳細の「美しく作る」）を見る。
- member（委任先）は検証・commit・報告まで。統合・push・回収は依頼した側。完走は `shimekukuri`、後戻りしにくい判断は owner。
- 共有の連絡の道具（司令塔・窓の連絡と Task）に関することで一時 script を作らない（受信の見回り・知らせ直し・報告の集め直し・窓の巡回など）。使いたくなったら、その道具の仕組みの欠陥として、道具の司令塔へ伝える（詳細の §6.1）。
<!-- END develop-tools:AGENTS.md -->
