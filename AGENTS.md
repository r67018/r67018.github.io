# Repository Guidelines

## UI デザインルール

- **UI コンポーネントの周りに枠線（`border`）を絶対に引かないこと。**
  - カード・パネル・ボタン・入力欄・ピル・セクションなどの周囲に `border` や区切り線（`border-top` / `border-bottom` 等）を引かない。
  - 要素の階層や領域の分離は、枠線ではなく背景色の濃淡（例: `--bg-input` / `--bg` / `--panel` / `--bg-tertiary`）と余白（padding・gap）で表現する。
  - 共有 UI（`r67018.com/ui`）の `.panel`・`.btn-outline`・`.text-input.bordered` など枠線を描画するクラスは避け、使う場合は `border: none` で枠線を除去する。
- **文字と同じ色（同系色の薄いティント・透過背景を含む）の背景を絶対に付けないこと。**
  - 例: 青・緑・赤などのアクセント文字に対して同じ色を薄めた背景（`color-mix` / `--accent-dim` / `rgba` ティント等）を敷いたり、暗い文字色と同じ暗い背景を重ねたりしない。
  - 色付きテキスト（アクセント・成功・エラー等）はニュートラルな背景（`--bg-input` / `--panel` 等）の上に置き、色付き背景（バッジ・プライマリボタン等）を使う場合は文字色に高コントラストな反転色（例: `--bg-input`）を使う。
  - 共有 UI の `--accent-dim` / `--accent-alt-dim` や `.banner.*`・`.chip.special` など文字と同系色の背景を敷くパターンは避ける。

## アプリ追加

- 新しいアプリを `apps/` に追加する際の手順・サムネイル仕様は `apps/README.md` に従うこと。
