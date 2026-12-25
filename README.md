# だこちてギミック【ワールド版】Web説明書

[公開サイト](https://aramaa-vr.github.io/player-carry-and-throw-pages/)は `docs/` 以下をGitHub PagesでビルドするJekyllサイトです。通常版の番号と外部リンクは [`docs/_config.yml`](docs/_config.yml) で管理します。

## ページと更新箇所

| ページ | 役割 |
| --- | --- |
| [トップ](docs/index.md) | 遊び方・導入・更新の入口、モード別のリンク、よくある質問 |
| [遊び方](docs/play.md) | 端末ごとの操作、許可、解除、各モード、VRの視野設定、困ったとき |
| [ワールドへの導入](docs/install.md) | VCCへの登録、Unityでの配置、動作確認、生成AIの利用申告、更新・削除 |
| [詳細設定・カスタマイズ](docs/customize.md) | モード別の設定（`_includes/custom-modes.md`）、共通の詳細設定（`_includes/custom-details.md`）、解除位置、管理権限・効果音 |
| [UdonSharpで抱っこ許可を切り替える](docs/udonsharp.md) | 外部連携の実装例、設定の優先順位、戻り値 |
| [お問い合わせ](docs/contact.md) | Discordの窓口と報告テンプレート |
| [404](docs/404.md) | URLが変わった場合の案内 |

- 共通レイアウトは [`manual.html`](docs/_layouts/manual.html)、配色・余白・レスポンシブ表示は [`custom.css`](docs/assets/css/custom.css) にあります。外部テーマや外部フォントを必要としません。
- `nav_order` があるページがヘッダーに並びます。長いページの `toc` は各見出しのIDと表示名の組です。本文へのリンクには `relative_url` を使い、既存のURL・見出しIDは残します。特に `/install/#unity-setup`、`/install/#package-update`、`/play/#mode-…`、両ページの `#contact` は外部からも参照される可能性があります。
- [`copy.js`](docs/assets/js/copy.js) はVCCの配布元URLと報告テンプレートのコピー用です。JavaScriptを無効にしても本文を読んで選択できます。
- ヘッダーの「VCC導入手順」は説明書内の `/install/#vcc` に案内します。外部のVCC登録ページは手順1から別タブで開きます。狭い画面では遊び方・導入ページのヘッダーに「目次」も表示します。
- 版を更新するときは `manual_version` を変更し、該当する通常版のパッケージの `package.json`、README、CHANGELOG、Prefab・操作UI、同じ版の導入・仕様資料と本文を照合します。利用規約と第三者素材の通知は配布リポジトリの原文へリンクします。
- 生成AIの利用例を更新するときは、ワールド・ギミックの制作実態とVRChatの公式ガイドを確認します。フッターは `/install/#ai-usage` を参照し、旧URL `/ai-usage/` も同じ節に転送します。

## 画像と動画

タイトル画像 `manual-title*.webp` は幅640・960・1280・1672pxを表示環境に応じて読み分けます。VCC・Unity・Discordの画像は [`shot.html`](docs/_includes/shot.html) から拡大できます。`vcc-settings-repo-added-q75.webp` は元画像下部の「プロジェクトに入っています」という注記が不正確なため、警告部分だけ表示します。

画面例と図解は [`docs/assets/img/`](docs/assets/img/) にあります。

- `mode-dako.webp`、`mode-gymnastics.webp`、`mode-battle.webp`、`mode-custom.webp` は配布版PrefabをUnityで描画した常設パネルです。許可が両方ONの表示を再現しています。折りたたみの共通部分は [`mode-panel.html`](docs/_includes/mode-panel.html) です。
- `mode-dako-vr.webp` は同じPrefabでVR用の視野設定欄を表示した例です。実機撮影ではありません。差し替え時はスイッチの状態、Pキーの案内、VR専用設定の有無、版番号、画像寸法を確認します。
- `permission-pair.svg` は2人の許可の対応、`tunneling-comparison.svg` は視野の模式図です。視野の設定が変わったら、通常版のトンネリング処理とシェーダーに合わせて更新します。
- `dako-hierarchy.svg` はだこちてモードの階層の抜粋です。更新時はPrefabの親子関係を照合します。
- `unity-mode-settings.webp` と `unity-safe-release.webp` はUnity 2022.3.22f1で開発版0.1.4-alpha.2のカスタムモードのInspectorを撮影したものです。前者は初期設定、後者は予備地点に `Spawn` を指定した例です。通常版の更新時に項目名と設定例を照合します。

### YouTube動画の掲載案

操作のタイミングや実際の動きが分かる短い動画を想定しています。URLが決まったものから、該当の説明の直後に内容の分かるテキストリンクを置きます。動画を開かなくても手順を追える構成を維持します。

| 優先順 | 掲載位置 | 映像で伝えたいこと |
| --- | --- | --- |
| 1 | [抱っこの始め方](docs/play.md#start) | DesktopのPキーとVRの右スティック長押し、2人の許可設定、見えない腰の取っ手を狙う位置、ジャンプで降りるまでを両者の視点で見せる。 |
| 2 | [投げ合い](docs/play.md#mode-battle) | VRの手の動きとDesktopのUse長押しでゲージがたまる様子、離す瞬間の視線と投げる方向の関係を見せる。 |
| 3 | [組体操](docs/play.md#mode-gymnastics) | 3人で真ん中の人が両方の許可をONにし、順に抱っこしてつながり、固定を解く様子を引きの画面で見せる。 |
| 4 | [Unityで配置](docs/install.md#unity-setup) | VCCのInstalled Version確認からモードを1つ選び、常設パネルだけを移動・複製してシーンを保存するまでを見せる。 |

## ローカル確認

`docs/` に移動し、初回は `bundle install` で依存関係を用意します。

```sh
bundle exec jekyll build --strict_front_matter
bundle exec jekyll serve
```

[ローカルの説明書](http://localhost:4000/player-carry-and-throw-pages/)を開きます。`baseurl` は公開サイトと同じ設定で確認します。ビルド出力の `docs/_site/` は生成物です。

公開前にPC幅とスマホ幅で、メニュー、目次・ページ内リンク、画像の拡大、折りたたみ、コピー操作、VCC・Discord・規約のリンク先を確認してください。
