---
name: domain-modeling
description: 正規語と domain model を研ぎ、CONTEXT.md と ADR へ反映するときに使う。
---

# Domain Modeling

Actively build and sharpen the project's domain model as you design. This is the *active* discipline: challenging terms, inventing edge-case scenarios, and writing the glossary and decisions down the moment they crystallise. (Merely *reading* `GLOSSARY.md` for vocabulary is not this skill: that's a one-line habit any skill can do. This skill is for when you're changing the model, not just consuming it.)

## File structure

Most repos have a single [bounded context](https://martinfowler.com/bliki/BoundedContext.html), in the DDD sense:

```
/
├── GLOSSARY.md
├── docs/
│   └── adr/
│       ├── 0001-event-sourced-orders.md
│       └── 0002-postgres-for-write-model.md
└── src/
```

If a `GLOSSARY-MAP.md` exists at the root, the repo has multiple contexts. The map points to where each one lives:

```
/
├── GLOSSARY-MAP.md
├── docs/
│   └── adr/                          ← system-wide decisions
├── src/
│   ├── ordering/
│   │   ├── GLOSSARY.md
│   │   └── docs/adr/                 ← context-specific decisions
│   └── billing/
│       ├── GLOSSARY.md
│       └── docs/adr/
```

Create files lazily: only when you have something to write. If no `GLOSSARY.md` exists, create one when the first term is resolved. If no `docs/adr/` exists, create it when the first ADR is needed.

## During the session

### Challenge against the glossary

When the user uses a term that conflicts with the existing language in `GLOSSARY.md`, call it out immediately. "Your glossary defines 'cancellation' as X, but you seem to mean Y. Which is it?"

### Sharpen fuzzy language

When the user uses vague or overloaded terms, propose a precise canonical term. "You're saying 'account': do you mean the Customer or the User? Those are different things."

### Discuss concrete scenarios

When domain relationships are being discussed, stress-test them with specific scenarios. Invent scenarios that probe edge cases and force the user to be precise about the boundaries between concepts.

### Cross-reference with code

When the user states how something works, check whether the code agrees. If you find a contradiction, surface it: "Your code cancels entire Orders, but you just said partial cancellation is possible. Which is right?"

### Update GLOSSARY.md inline

When a term is resolved, update `GLOSSARY.md` right there. Don't batch these up: capture them as they happen. Use the format in [GLOSSARY-FORMAT.md](./GLOSSARY-FORMAT.md).

`GLOSSARY.md` should be totally devoid of implementation details. Do not treat `GLOSSARY.md` as a spec, a scratch pad, or a repository for implementation decisions. It is a glossary and nothing else.

### Offer ADRs sparingly

Only offer to create an ADR when all three are true:

1. **Hard to reverse**: the cost of changing your mind later is meaningful
2. **Surprising without context**: a future reader will wonder "why did they do it this way?"
3. **The result of a real trade-off**: there were genuine alternatives and you picked one for specific reasons

If any of the three is missing, skip the ADR. Use the format in [ADR-FORMAT.md](./ADR-FORMAT.md).

<fujii-notes>

## 運用メモ（DevelopのADR標準）

- ADRの本質は`architecture-decision-record/architecture-decision-record`、Markdown形式はMADRを基礎とする。
- ADRを作成する直前に、対象repoの`docs/adr/README.md`と`docs/adr/adr-template.md`を**毎回直接読む**。`ADR-FORMAT.md`のupstream例、モデル記憶、既存legacy ADRから形式を再構成せず、repo内テンプレートを複製する。
- テンプレートが欠落・driftしている場合は作成を止め、`~/Develop/develop-meta/bin/sync-adr-template`のdry-run結果を報告する。
- 最大番号+1を使って欠番を再利用せず、同じ変更でREADME索引を更新する。Accepted後の判断変更は新しいADRで行い、旧ADRを`superseded by ADR-NNNN`へ更新する。

- `CONTEXT.md` に領域ごとの用語集（例: `docs/domain/glossary-*.md`）への地図がある場合は、作業に関わる領域の用語集も地図からたどって読む。
- その場合、用語の追加・修正はその語の領域の用語集に書き、`CONTEXT.md` には地図と領域をまたぐ語だけを置く。地図が無い場合は用語を `CONTEXT.md` に書く。上流本文の `GLOSSARY.md` の作成・更新指示もこの正本へ読み替え、新しい用語集を別に作らない。

</fujii-notes>
