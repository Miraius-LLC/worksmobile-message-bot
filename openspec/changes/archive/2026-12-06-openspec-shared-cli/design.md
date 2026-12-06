## Decisions

develop-meta の版の正本から生成した `.config/openspec-ci.json` を CI で読み、既存の検証入口から固定版を起動する。開発機の同じ入口は PATH 上の共有 CLI を呼ぶ。旧 pin を外す差分と検証入口の切替は一体で取り込む。

## Risks / Trade-offs

hosted CI に共有 checkout は要らない。宣言の欠落・不正は取得前に検出する。切り戻す場合は pin、lock、検証入口をまとめて以前の版へ戻す。
