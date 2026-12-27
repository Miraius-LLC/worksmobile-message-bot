#!/bin/sh
# CI の setup-bun / setup-node に渡す版を repo の宣言から読み、version=x.y.z を出力する。
# bun は .config/mise.toml と .tool-versions の片方だけでもよく、両方あれば一致を求める。
# node は .config/mise.toml だけを読む。
set -eu

fail() {
  printf '%s\n' "ci-tool-version: $*" >&2
  exit 1
}

case "${1:-}" in
  bun | node) tool=$1 ;;
  *) fail 'bun または node を指定してください' ;;
esac

mise=
if [ "$tool" = node ] || [ -e .config/mise.toml ]; then
  command -v yq >/dev/null 2>&1 || fail 'yq が見つからない'
  if ! mise=$(CI_TOOL="$tool" yq -p toml -o yaml -er '
    .tools[strenv(CI_TOOL)] | select(tag == "!!str" and test("^[0-9]+[.][0-9]+[.][0-9]+$"))
  ' .config/mise.toml); then
    fail ".config/mise.toml の [tools].$tool に固定した x.y.z の文字列を指定してください"
  fi
  # yq は重複した宣言を後勝ちで通すため、ここで拒否する。
  if ! awk -v tool="$tool" '
    /^[ \t]*\[/ {
      in_tools = /^[ \t]*\[[ \t]*tools[ \t]*\]/
      if (in_tools && tables++) exit 1
      next
    }
    in_tools && $0 ~ ("^[ \t]*[\"\047]?" tool "[\"\047]?[ \t]*=") && keys++ { exit 1 }
  ' .config/mise.toml; then
    fail ".config/mise.toml の [tools].$tool が重複している"
  fi
fi

legacy=
if [ "$tool" = bun ] && [ -e .tool-versions ]; then
  if [ ! -f .tool-versions ] || [ ! -r .tool-versions ]; then
    fail '.tool-versions を読めない'
  fi
  if ! legacy=$(tr '\r' '\n' <.tool-versions | awk '
    { sub(/#.*/, "") }
    $1 != "bun" { next }
    NF != 2 || $2 !~ /^[0-9]+[.][0-9]+[.][0-9]+$/ || seen++ { exit 1 }
    { print $2 }
  '); then
    fail '.tool-versions の bun は固定した x.y.z を 1 つだけ書いてください'
  fi
fi

if [ -z "$mise$legacy" ]; then
  fail "$tool の版が .config/mise.toml にも .tool-versions にも無い"
fi
if [ -n "$mise" ] && [ -n "$legacy" ] && [ "$mise" != "$legacy" ]; then
  fail "$tool の版が食い違う: .config/mise.toml=$mise .tool-versions=$legacy"
fi

printf 'version=%s\n' "${mise:-$legacy}"
