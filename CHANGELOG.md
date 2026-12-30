# Changelog

LINE WORKS Bot Webhook サーバーの整備履歴。完了の節目だけを残し、commit 単位の詳細は `git log` を参照する。

> 古い分は git 履歴に任せる。

## 2026-12

- **Bun 1.5.x + Cloud Run の実行環境を揃えた（2026-12-30/⏳）**: mise・Docker・Cloud Build を Bun 1.5.0 に揃え、型宣言を `@types/bun` に移した。

- **Hono と検査・ビルドの依存を更新した（2026-12-30/⏳）**: Hono 4.13.28、`@hono/node-server` 2.2.0、`@hono/zod-validator` 0.9.3、Wrangler 4.177.0 に更新した。Biome 2.6.12 と schema を揃え、CI の Actions を同じ major 内の SHA に固定した。

- **CodeGraph と Graphify を撤去した（2026-12-01/⏳、藤井決定）**: リポジトリ固有の設定と対応する検査を撤去し、生成物の Git 除外は保持した。

## 2026-11

- **Bun とデプロイに使う依存を更新した（2026-11-26/[v0.0.2](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.2)）**: mise と Docker の Bun を 1.4.5 に揃え、Hono 4.13.22、OpenSpec 2.2.0、Biome 2.6.9、Lefthook 2.2.4、Wrangler 4.168.0 と Wrangler Action v4.1.3 に更新した。

- **依存を最新にした（2026-11-17/[v0.0.2](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.2)、藤井依頼）**: hono 4.13.19・@hono/node-server 2.1.9・Biome 2.6.8・Wrangler 4.163.0 にした（Biome の schema も）。公開からの日数で止めず上げ、検査は通した。
- **依存の minor・patch を更新した（2026-11-12/[v0.0.2](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.2)）**: @hono/node-server 2.1.7、Biome 2.6.7、OpenSpec 1.17.0 と推移依存を更新し、Biome schema と OpenSpec の仕様に記載した版を同期した。
- **Hono のセキュリティ更新を適用した（2026-11-12/[v0.0.2](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.2)）**: Hono を 4.13.17 から 4.13.18 へ更新し、入力検証の回避や本文処理のメモリ枯渇などの修正を取り込んだ。
- **JWT 秘密鍵の文書を実装に合わせた（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: config 読込時の Base64 decode と検証時点を仕様・ADR・README・agent 規約へ反映した（[OpenSpec change](./openspec/changes/archive/2026-11-09-jwt-private-key-timing/proposal.md)）。
- **README を短くして詳細を docs へ分割した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: API・環境変数・デプロイ手順を役割別の文書へ移し、送受信の[フロー図](./docs/assets/request-flow.svg)を載せた。
- **ルートの設定・テストファイルを整理した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 設定テストを `tests/config/`、gitleaks・Cloud Build・Wrangler・Dockerfile・gcloudignore を `.config/` へ移し、`.vscode/` を削除した。
- **agent 向け常駐文書を整理した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `AGENTS.md` と `CLAUDE.md` を短くし、詳細への参照を整理した。
- **テストと CI の実測を記録した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 現行の実行時間と短縮候補を[調査文書](./docs/research/test-ci-optimization-2026-11-09.md)にまとめた。実装変更はない。
- **送受信経路の性能を測定した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: ローカル計測の範囲と改善条件を[送信](./docs/research/performance-outbound-2026-11-09.md)・[受信](./docs/research/performance-inbound-2026-11-09.md)の調査文書に記録した。実装変更はない。
- **Bun・Hono の更新を調査した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: リリースとセキュリティ修正を現行版に照合し、[対応判定](./docs/research/bun-hono-release-notes-2026-11-09.md)を記録した。実装変更はない。
- **LINE WORKS API の更新を確認した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 2026-08-13 以降の告知を現行実装と照合し、即時の実装変更は不要と判定した（[調査結果](./docs/research/lineworks-api-updates-2026-11-09.md)）。
- **依存 5 件を更新した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: hono 4.13.17、@hono/node-server 2.1.6（セキュリティ修正）、Biome 2.6.6、OpenSpec 1.16.1、Wrangler 4.158.0 に更新した。
- **実装と文書のずれを直した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: ADR-0008 の Bun 版管理、routes / services 規約、README の記述を現行実装に合わせた。
- **OpenSpec の lineworks-b1-b2 を archive した（2026-11-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 完了済み change を archive し、現行仕様へ反映した。

## 2026-10

- **依存のpatch・minorを更新（2026-10-31/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: Biome 2.6.4・OpenSpec 1.16.0・Wrangler 4.156.0へ更新し、OpenSpecのexact指定とcurrent specの版、Biome schemaを同期した。

- **develop 用の軽い CI を追加（2026-10-24/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: develop / PR は lint・型検査・`test:fast`、main は OpenSpec・全テスト・Wrangler dry-run と deploy。pre-push は版照合だけとし、Renovate の宛先を develop にする。版は `release` で管理する。

- **callback転送の408を失敗扱いにした（2026-10-16/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: upstreamの408（Request Timeout）で429と同じく500を返してdedup keyを解除し、同じpayloadの再投入を受け入れる。Night Shiftの指摘と修正を取り込んだ。仕様差分は[change](openspec/changes/archive/2026-10-16-callback-forward-request-timeout/proposal.md)。
- **出荷前の全検査を `bun run check` 1本にまとめた（2026-10-12/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: CIと同じspec検証・型検査・Biome・全テストを順に実行する。`check` scriptがあると `bun check` がscriptを呼ぶため、`typecheck` は内蔵の `bun --check` にした。OpenSpecの完了change 4件をarchiveし、`attachment-upload` specを新設した。
- **callback転送の429を失敗扱いにした（2026-10-12/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: upstreamの429で500を返してdedup keyを解除し、同じpayloadの再投入を受け入れる。仕様差分は[change](openspec/changes/archive/2026-10-12-callback-forward-rate-limit/proposal.md)。
- **公開callbackの本文を署名検証前に1MiBで制限した（2026-10-12/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: Content-Lengthに依存せず実測し、超過時は残りを読まず413で拒否する。仕様差分は[change](openspec/changes/archive/2026-10-12-callback-body-limit/proposal.md)。
- **添付uploadの署名URL漏出を防いだ（2026-10-12/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: upload先のtimeout・通信例外を固定エラーへ変換し、500本文とログからURLを除く（[change](openspec/changes/archive/2026-10-12-upload-error-url-safety/proposal.md)）。
- **Cloud Runの休止と再開準備を明記した（2026-10-12/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 現在の稼働はWorkersのみとし、GCP側準備とAccess service tokenの登録・マウント手順を[README](./README.md#再開前の準備)へ追記した。
- **旧 agent-room skill の repo 内 copy を撤去（2026-10-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: user scope へ移行済み。
- **secret 注入を共通の宣言へ移した（2026-10-09/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `.develop-secrets.jsonc` に `.env.tpl` の 8 参照と `.env` 出力を定め、旧 TypeScript adapter を撤去した。必須参照の取得失敗時は共通核の all-or-nothing により `.env` を書き換えない（この repo の旧 adapter も取得失敗時は無書込）。
- **callback転送のredirectを失敗扱いにした（2026-10-04/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: redirectを自動追従せず、upstreamの3xxとopaque redirectで転送失敗としてdedup keyを解除する。仕様差分は[change](openspec/changes/archive/2026-10-12-callback-forward-redirect-safety/proposal.md)。

## 2026-09

- **不正 callback の再送が 200 で素通りしないようにした（2026-09-27/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: JSON / Zod で `400` を返すときも dedup key を `unregister` する。正常 payload の重複 skip は変えない。
- **AGENTS.md の構成記述を実装に合わせた（2026-09-27/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: Hono の生成・middleware・mount・onError は `src/app.ts`、`src/index.ts` は config 検証・serve・SIGTERM。後始末して再 throw する場合は try/catch を許す。
- **拡張手順 3 件を docs へ移した（2026-09-16/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: メッセージ型の追加、callback event type の追従、AFK-agent の有効化を各文書へ一本化した。TODO は進行中と未着手だけ。
- **secret 注入の出力を 0600 の atomic 置換にした（2026-09-02/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 失敗時は既存ファイルを残し、symlink 先は拒否する。共通契約は v4。

## 2026-08

- **secret 注入の失敗系テストが実時間で待たないようにした（2026-08-27/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `sleep` を options から渡し、失敗系には no-op を渡す。
- **Socket scanner の失敗で install ごと落ちないようにした（2026-08-27/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: scanner 由来の失敗だけ再試行し、push の CI で全滅したときだけ scanner 無しで install する。
- **deploy する wrangler の版を install 済みの実体から取るようにした（2026-08-27/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `bunx wrangler --version` の値を渡し、版として読めなければその場で止める。
- **`bun.lock` のヘッダと Biome の `$schema` を固定した（2026-08-27/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 実行表記は Cloudflare Workers / Bun 1.4.x + Cloud Run。lockfile のヘッダと CLI の schema がずれないようにした。
- **既存 ADR の現行契約を OpenSpec の baseline にした（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: ADR-0001 は独立 spec に戻さず、ADR-0010 への系譜として参照する。ADR と current spec は双方向に結ぶ。
- **OpenSpec を repository-local に入れた（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 観測できる契約の変更を active change で管理する。既存仕様の backfill は後続に残した。
- **`bun run spec:validate` を共通の検証入口にした（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: local、pre-push、CI で telemetry 無しの strict validation を走らせる。
- **CodeGraph の設定を fresh worktree でも使えるようにした（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: local DB は追跡せず、Agent 配布物は `codegraph.json` で除外する。
- **一覧 query の `count` / `cursor` を共通化した（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 空の `count` は未指定。範囲は `1..100` のまま。
- **callback を gateway の責務に限った（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 実行経路から呼ばれないローカル dispatch を削除した。署名、Bot ID、dedup、同期転送は残す。
- **Hono を 4.13.4 へ上げた（2026-08-25/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 依存を更新した。
- **`op read` が承認待ちに入れるようにした（2026-08-18/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: stdin を継承し、デスクトップアプリの承認を待てるようにした。
- **secret 取得の一時失敗を取り直すようにした（2026-08-18/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 単発の失敗は間隔を空けて直列で最大 2 回読む。認証が必要な失敗は即中断する。
- **secret 注入の共通契約を v3 にした（2026-08-18/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `read-inherits-stdin` と `resolve-transient-retry` を足した。
- **リッチメニュー画像登録を公式の JSON API に合わせた（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `fileId` / `i18nFileIds` で `204 No Content`。Bot 設定の schema も公式仕様へ合わせた。
- **リッチメニュー操作と一覧の pagination を足した（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 12 操作と、一覧の `count` / `cursor` / `nextCursor` を扱う。
- **公開 route の HTTP status を公式仕様に合わせた（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 作成系は `201`、リッチメニュー画像登録は `204`。
- **OAuth scope を選べるようにした（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `bot.message` / `bot.read` / `bot`。未設定時は `bot`。
- **Callback の Bot ID 検証と同期 await を入れた（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: Bot ID の欠落は `400`、不一致は `403`。失敗時は `500` とログ。`unregister` は手動再投入用。
- **Callback の dedup を 5 分の in-memory にした（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: raw body の SHA-256 を key にする。転送失敗時は key を外す。
- **`secrets:inject` を正規の入口にした（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `.env` のマージをこのコマンドが直接呼ぶ。`secrets:check` は書き込まない。
- **`secrets:dump` で `.env` を生成できるようにした（2026-08-13/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `.env.tpl` の `op://` を正とし、値は表示しない。のちに `secrets:inject` へ一元化した。
- **稼働監視と Cloud Run のログ監視を分けた（2026-08-11/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `setup-monitoring.sh` は HTTPS の uptime だけを扱う。ログ指標は別 script。
- **公開できない ADR を二層の digest 付き記録へ整理した（2026-08-11/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: ADR-0001 / 0004 / 0005。公開時の redaction の分界は ADR-0011。
- **`secrets:dump` の alias を現行入口から外した（2026-08-10/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 入口は `secrets:inject` と `secrets:check`。契約は v2。内部の entrypoint は残した。
- **検証済み callback を upstream へ転送するようにした（2026-08-10/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: raw body と署名を保って `FORWARD_CALLBACK_URL` へ送る。未設定なら転送せず `200`。
- **Workers と Cloud Run の両方へ deploy できるようにした（2026-08-10/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: Workers は Wrangler、Cloud Run は Docker と Cloud Build。Custom Domain は GitHub Variable から作る。
- **secret 注入契約 v1 の適合検査を固定した（2026-08-10/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: managed block の置換、失敗時の no-write、template の key 一致を、実 secret を使わず検査する。
- **Cloud Run と Hono と Bun を採用した（2026-08-10/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 環境固有値は runtime SA、Secret Manager、substitution に置き、公開 repo に残さない。

## 2026-07

- **既存 ADR 9 件を共通形式へ移した（2026-07-12/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 移行前の Markdown と SHA-256 を Original Record に残し、全 ADR を共通の監査対象にした。
- **`scripts/` を Biome と関連テストの対象にした（2026-07-01/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 関連テストの抽出を分け、監視設定の uptime config は重複して取らない。

## 2026-05

- **Callback の受信と event の振り分けを足した（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `POST /callback` で署名を検証し、event 8 種を分ける。
- **メッセージ型を schema のマップで送るようにした（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 型を 1 件足すと route が登録される。各型は Zod で起動時に検査する。
- **添付の upload と download を足した（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: upload は 10MB まで。download は 3xx の `Location` を取る。
- **server token をキャッシュし、同時取得を 1 本にした（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: JWT は RS256。route は middleware の token を使う。
- **トークルーム、ドメインメンバー、Bot の CRUD を足した（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 固定メニューとリッチメニュー、テナントとドメイン別の Bot 設定を含む。
- **health と `/callback` 以外に BASIC 認証を掛けた（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `/healthz` を正とし、`/callback` は署名検証で代替する。
- **本番 Bot の削除と Secret 再発行を確認なしでは拒否するようにした（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `?confirm=<botId>` が無い `DELETE` と `POST /secret` は 403。
- **外部 fetch に timeout を掛けた（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: upstream がハングしても待ち続けない。
- **request を 1 行で残す middleware を足した（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 全 request を 1 行にする。
- **ログを Cloud Logging の severity と trace に合わせた（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `x-cloud-trace-context` を保持し、project があるときは resource name 形式で出す。
- **Cloud Build に `bun test` を足した（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: `--no-verify` で pre-push を飛ばしても、build でテストが走る。
- **コンテナは HTTP/1.1 だけを listen するようにした（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: 公開側の HTTP/2 は Cloud Run のフロントが終端する。
- **設計記録と用語と agent 文書の土台を置いた（2026-05-23/[v0.0.1](https://github.com/Miraius-LLC/worksmobile-message-bot/releases/tag/v0.0.1)）**: ADR、`CONTEXT.md`、`docs/agents/` を置き、engineering skills を同期した。
