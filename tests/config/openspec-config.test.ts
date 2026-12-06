import { describe, expect, test } from 'bun:test'
import { file } from 'bun'

type PackageJson = {
  scripts?: Record<string, string>
  devDependencies?: Record<string, string>
}

describe('OpenSpec repository contract', () => {
  test('CI は配布宣言の exact 版を使い、開発機は共有 CLI を使う', async () => {
    const packageJson = (await file(
      new URL('../../package.json', import.meta.url),
    ).json()) as PackageJson

    expect(packageJson.devDependencies?.['@fission-ai/openspec']).toBeUndefined()
    const pin = (await file(new URL('../../.config/openspec-ci.json', import.meta.url)).json()) as {
      version?: string
    }
    expect(pin.version).toMatch(/^\d+\.\d+\.\d+$/)
    expect(packageJson.scripts?.spec).toBe('./.config/openspec-ci')
    expect(packageJson.scripts?.['spec:validate']).toBe(
      './.config/openspec-ci validate --all --strict --no-interactive',
    )
  })

  test('OpenSpec projectはspec-driven schemaと段階導入境界を宣言する', async () => {
    const [config, workflowSpec] = await Promise.all([
      file(new URL('../../openspec/config.yaml', import.meta.url)).text(),
      file(
        new URL('../../openspec/specs/change-specification-workflow/spec.md', import.meta.url),
      ).text(),
    ])

    expect(config).toContain('schema: spec-driven')
    expect(config).toContain('一度限りのcurated baseline')
    expect(config).toContain('その後はdelta specだけを蓄積する')
    expect(workflowSpec).toContain('API contract')
    expect(workflowSpec).toContain('依存関係だけの更新')
    expect(workflowSpec).toContain('`.config/openspec-ci.json` の exact 版を bunx')
  })

  test('strict validationは全部入りCIに置き、pre-pushは版照合だけにする', async () => {
    const [lefthook, workflow] = await Promise.all([
      file(new URL('../../.config/lefthook.yml', import.meta.url)).text(),
      file(new URL('../../.github/workflows/ci.yml', import.meta.url)).text(),
    ])

    const prePush = lefthook.split('\npre-push:')[1]
    expect(prePush).toBeDefined()
    expect(prePush).toContain('check-release-version')
    expect(prePush).not.toContain('openspec-validate:')
    expect(prePush).not.toContain('full-test:')
    expect(workflow).toContain('- name: Validate OpenSpec')
    expect(workflow).toContain('run: bun run spec:validate')
    expect(workflow).toContain('run: bun run lint')
  })

  test('Lefthook は書き換え後に post-rewrite を使う', async () => {
    const lefthook = await file(new URL('../../.config/lefthook.yml', import.meta.url)).text()
    expect(lefthook).toContain('post-rewrite:')
    expect(lefthook).not.toContain('post-rebase:')
  })
})
