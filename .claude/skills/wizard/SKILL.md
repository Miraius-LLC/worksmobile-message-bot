---
name: wizard
description: 人間しかできない手順（dashboard・credential・CI secret・cutover）を対話 bash wizard にするときに使う。agent が行える手順には使わない。
---

# Wizard

A **wizard** is a bash script that walks a human, step by step, through a manual procedure that's tedious to do by hand and tedious to re-explain to an AI every time. It opens each URL, says exactly what to click and copy, captures the values, writes them where they belong (`.env`, GitHub secrets), confirms at every stage, and shows how many stages are left. It might configure third-party services, run a one-off migration, or move the project from one state to another.

The delightful UX is already solved by [template.sh](template.sh): stage-by-stage progress, confirmation gates, cross-platform URL opening (including WSL), hidden secret entry, idempotent `.env` upserts, `gh secret`/`gh variable` writes, and a closing summary. **Your job is only to scope the procedure and author its stages.** The library above the `STAGES` marker is identical in every wizard; that consistency is the point: never hand-edit it.

A wizard is ephemeral by default: built for one run, saved to a scratch or `scripts/` path, deleted when the job's done. Commit it only when the user wants a repeatable setup path that should live in the repo.

## Process

### 1. Scope the procedure

Work out every manual step the human must take and every value that gets captured along the way. Read the repo first, don't ask cold:

- For setup: `.env`, `.env.example`, `.env.*`, `README`, `docker-compose*`, framework config, and `.github/workflows/*` (every `secrets.*` / `vars.*` reference is a value the wizard must produce).
- For a migration or transition: the current state, the target state, and the irreversible actions between them.

Then show the user the ordered list of stages and the values each produces, and confirm: they may add, drop, or reorder.

**Done when:** every stage is named in order, and for each captured value you know (a) where the human gets it, (b) where it's written (`.env`, a GitHub secret, both, or nowhere; some stages are pure actions), and (c) whether it's secret (hidden entry) or public.

### 2. Map each stage's journey

For each stage, write the precise path a human follows: which URL to open, what to do there, where a value is shown, which variable it fills: e.g. "Dashboard → Developers → API keys → Reveal test key → copy". Where you don't actually know the current UI or the exact command, say so and ask the user or check the docs: never invent steps that may not exist.

**Done when:** every stage traces to concrete instructions a stranger could follow.

### 3. Author the wizard

Copy `template.sh` to the target path. Replace the example stage with one `stage` per step, in dependency order. Use the library helpers: `stage`, `say`/`step`, `open_url`, `ask`/`ask_secret`, `write_env`, `set_secret`/`set_var`, `pause`/`confirm`. Set `TOTAL_STAGES` to the number of stages you wrote.

Hold the bar the template sets: open the URL before asking for its value, use `ask_secret` for anything secret, `write_env` every persisted value, `set_secret` only the values CI actually needs, and `confirm` before any irreversible action. Each `stage` clears the screen so only the current step is visible: keep a stage to one focused task so nothing the human needs scrolls away. Don't touch the library above the marker.

### 4. Verify and hand off

- `bash -n <script>`; run `shellcheck` if available.
- `chmod +x <script>`.
- Don't run it end-to-end yourself: it opens browsers and blocks on human input. Trace it statically instead: every value from step 1 is captured and lands where step 1 said, and every `set_secret` name exactly matches a `secrets.*` reference in CI.
- Tell the user how to run it. If it's a repeatable setup path, commit it and link it from the README so the next person runs the script instead of asking an AI.

<fujii-notes>

## Develop で生成する wizard の補正

上流の `template.sh` は取得元として保持する。Develop でコピーした wizard には以下を適用する。この補正に限り「library を変更しない」より優先する。

- `write_env` はローカルへの保存で、GitHub への送信の承認ではない。すべての `set_secret` / `set_var` の直前に、確認済みの対象 repo と名前を示した `confirm` を置く。値は表示しない。拒否した項目は `SKIPPED` に入れ、送信しない。
- たとえば Stripe の例の `set_secret` 行は次に置き換える。`github_repo` は事前に確認した送信先で、`gh` が使用する repo と一致させる。認証できなければ個人アカウントへの自動ログインは行わない。

~~~bash
if confirm "Set GitHub secret STRIPE_SECRET_KEY in $github_repo?"; then
  set_secret STRIPE_SECRET_KEY "$STRIPE_SECRET_KEY"
else
  SKIPPED+=("GitHub secret STRIPE_SECRET_KEY (not approved)")
fi
~~~

- コピーした library の `finish` は次へ置き換える。`gh` の未導入・未認証・送信失敗・確認拒否があれば未完了の項目を返し、完了と表示しない。再開時はその項目の対象と現在の状態を確認し、送信直前の確認から進める。

~~~bash
finish() {
  _clear
  if (( ${#SKIPPED[@]} )); then
    warn "Setup incomplete; still to do:"
    for s in "${SKIPPED[@]}"; do note "  - $s"; done
    return 1
  fi
  printf '\n%s%s  ✓ Setup complete%s\n' "$BOLD" "$GREEN" "$RESET"
  if (( ${#WRITTEN_ENV[@]} )); then
    note "wrote ${#WRITTEN_ENV[@]} value(s) to $ENV_FILE: ${WRITTEN_ENV[*]}"
  fi
  if (( ${#WRITTEN_SECRET[@]} )); then
    note "set ${#WRITTEN_SECRET[@]} GitHub secret(s): ${WRITTEN_SECRET[*]}"
  fi
}
~~~

生成後は `bash -n` と静的な経路確認で、送信前の確認・拒否時の未送信・未完了表示を確かめる。実際の secret や外部 API を試験に使わない。

</fujii-notes>
