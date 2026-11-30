import { describe, expect, test } from 'bun:test'
import { file } from 'bun'

type PackageJson = {
  scripts?: Record<string, string>
  devDependencies?: Record<string, string>
}

describe('OpenSpec repository contract', () => {
  test('repository-localのOpenSpecをexact pinしtelemetry無効で実行する', async () => {
    const packageJson = (await file(
      new URL('../../package.json', import.meta.url),
    ).json()) as PackageJson

    // exact pin (range 記号なし) であること自体が契約。版そのものは package.json が SoT
    expect(packageJson.devDependencies?.['@fission-ai/openspec']).toMatch(/^\d+\.\d+\.\d+$/)
    expect(packageJson.scripts?.spec).toBe('OPENSPEC_TELEMETRY=0 openspec')
    expect(packageJson.scripts?.['spec:validate']).toBe(
      'OPENSPEC_TELEMETRY=0 openspec validate --all --strict --no-interactive',
    )
  })

  test('OpenSpec projectはspec-driven schemaと段階導入境界を宣言する', async () => {
    const [config, workflowSpec, packageJson] = await Promise.all([
      file(new URL('../../openspec/config.yaml', import.meta.url)).text(),
      file(
        new URL('../../openspec/specs/change-specification-workflow/spec.md', import.meta.url),
      ).text(),
      file(new URL('../../package.json', import.meta.url)).json() as Promise<PackageJson>,
    ])
    const openspecVersion = packageJson.devDependencies?.['@fission-ai/openspec']

    expect(config).toContain('schema: spec-driven')
    expect(config).toContain('一度限りのcurated baseline')
    expect(config).toContain('その後はdelta specだけを蓄積する')
    expect(workflowSpec).toContain('API contract')
    expect(workflowSpec).toContain('依存関係だけの更新')
    expect(workflowSpec).toContain(`OpenSpec ${openspecVersion}`)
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
