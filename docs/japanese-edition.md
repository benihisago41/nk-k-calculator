# 日本版の作りと運用

Web版は日本語専用です。デスクトップ版と自動テストは、原作どおり英語・米ドルのままです。

## 仕組み

`apps/web/astro.config.ts` の `__OC_WEB_LOCALE__` が `"ja"` のとき、次が切り替わります。

| 対象 | 場所 |
|---|---|
| 日本語の文言 | `packages/i18n/src/ja/`（英語と同じキーと差し込み記号が必要） |
| 円（1円単位） | `packages/calculators/src/numeric/money.ts` |
| 初期値 | 各計算機の `regional(英語版の値, 日本版の値)` |
| 解説の例題 | `packages/content/src/` の `forRegion(...)` |
| 和暦・曜日・年度の補助表示 | `packages/dom-ui/src/topics/date-input.ts` |

日本向けに加えた計算機は、消費税、社会保険料、営業日、鋼材の重量、土量の5種です。木材には立方メートル、単位換算には尺・坪・畳を加えました。

## 検査

```
bun run generate
bun run generate:web-topics
bun run check:generated
bun run check:web-topics
bun run content-check
bun run check:japanese
bun run test
bun run typecheck
bun run lint
bun run build:web
```

`check:japanese` は、日本版のビルドで使う円の値、例題、日本語の文言を確かめます。

## 公開

`PUBLIC_SITE_URL` に公開先のURLを設定してから `bun run deploy` を実行します。未設定のときは途中で止まります。このURLは、正規URL、サイトマップ、共有用の画像のリンクに使います。Worker の名前は `wrangler.jsonc` の `name` です。

現在の公開先は `https://calc.nk-k-support.com` です（2026年12月20日に公開）。ドメインは `wrangler.jsonc` の `routes` で指定し、DNS と証明書は Cloudflare が自動で作ります。workers.dev のURLは止めています。ドメインを変えたときは、`PUBLIC_SITE_URL` も変えて公開し直します。

同じドメインを別のサイトと共用しているため、次の2つは消さないでください。

- **`wrangler.jsonc` の `calc.nk-k-support.com/*`**：別のサイトがサブドメインも含めて受けるため、この指定がないと計算機の代わりに別のサイトが表示されます。
- **`apps/web/public/_headers` の `Content-Security-Policy`**：別のサイト用のアクセス解析が計算機のページにも差し込まれるため、外部スクリプトの読み込みを止めています。

共有用の画像は、開発サーバーを起動した状態で作り直します。

```
bun run generate:og --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
```

## 定期的な更新

- **祝日（毎年2月ごろ）**：内閣府の一覧に翌年分が加わったら、`packages/calculators/src/business-days/holidays.ts` に追加します。文言にある対応期間（2027年まで）も直します。
- **消費税**：飲食料品の1%は2027年4月1日から2029年3月31日までの予定です。期間の前後に国税庁の説明を確かめ、税率の選択肢と解説を直します。
- **社会保険料（毎年2～3月）**：次の表のとおり、`packages/calculators/src/japan-payroll/rates.ts` の値を直します。

| 変わる時期 | 確かめるもの | 出典 |
|---|---|---|
| 3月分から | 協会けんぽの都道府県別の健康保険料率、介護保険料率、等級表 | 協会けんぽ「都道府県毎の保険料額表」 |
| 4月分から | 子ども・子育て支援金率 | こども家庭庁、協会けんぽ |
| 4月1日から | 雇用保険料率 | 厚生労働省「雇用保険料率について」 |
| 2027年9月 | 厚生年金の標準報酬月額の上限が65万円から68万円へ（2028年9月に71万円、2029年9月に75万円） | [厚生労働省](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html) |

社会保険料の更新は、次の順に行います。

1. `rates.ts` の値、適用期間（`appliesFrom`、`appliesTo`）、出典を直す。
2. 新しい東京支部の保険料額表を見て、`japan-payroll/insurance.test.ts` と `social-insurance/index.test.ts` の期待値を直す。先に計算結果を写さない。
3. 画面の年度と確認日（`packages/i18n/src/topics/social-insurance.ts` と `ja/topics/` の同名ファイル）、解説の例題の答え（`packages/content/src/social-insurance/index.ts`）を直す。支援金の0.115%と厚生年金の9.15%、等級の上限は解説の文と式にも書いてある。
4. 「検査」のコマンドをすべて流す。

料率は今日の日付では切り替わりません。値を直して公開した時点で切り替わります。

## 対象外

所得税、住民税、給与の手取りは含みません。年度ごとに率や控除が変わるため、次の段階で扱います。
