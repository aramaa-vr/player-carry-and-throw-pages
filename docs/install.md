---
layout: manual
title: "ワールドへの導入"
nav_label: "導入"
description: "VCCでの登録・パッケージ追加、Unityでのモード選択と配置、常設UI、動作確認、既存ワールドの更新方法。"
lead: "VCCでワールドのプロジェクトに本体を追加し、Unityでモードを1つ選んで配置します。"
nav_order: 3
permalink: /install/
icon: box
copy: true
toc:
  - [prepare, 導入前の確認]
  - [vcc, 1. VCCに配布元を登録]
  - [vcc-package, 2. プロジェクトに追加]
  - [unity-setup, 3. Unityで配置]
  - [ui-setup, 4. 常設パネルの配置]
  - [check, 5. 公開前の確認]
  - [ai-usage, 生成AIの利用申告]
  - [custom, 設定を変えたいとき（任意）]
  - [package-update, 更新・削除]
---

<h2 id="prepare">導入前の確認</h2>

**Unity 2022.3のVRChat Worldsプロジェクト**を使用します。必要なパッケージはWorlds SDK 3.10.5以上・4.0.0未満、TextMesh Pro 3.0.6、uGUI 1.0.0です。

[利用規約（ライセンス）]({{ site.license_url }})を確認し、**追加・更新前にプロジェクトをバックアップ**してください。すでにシーンに本体がある場合は、重ねて配置しないでください。

### どこから始める？

<nav class="start-links" aria-label="現在の状況から手順を選ぶ">
  <a href="#vcc">初めて導入する<span>1. 配布元を登録 {% include icon.html name="right" %}</span></a>
  <a href="#vcc-package">VCCに配布元を登録済み<span>2. 本体を追加 {% include icon.html name="right" %}</span></a>
  <a href="#unity-setup">本体をプロジェクトに追加済み<span>3. Unityで配置 {% include icon.html name="right" %}</span></a>
  <a href="#package-update">旧版から更新したい<span>更新の手順 {% include icon.html name="right" %}</span></a>
</nav>

<p class="hint">この説明は {{ site.manual_version }} 向けです。画像内の版番号は撮影時の例です。スクリーンショットを選ぶと別タブで拡大できます。</p>

<h2 id="vcc"><span class="step">1</span><span id="vccでパッケージを追加する">VCCに配布元を登録する</span></h2>

VRChat Creator Companion（VCC）にパッケージの配布元を登録します。**登録は初回だけ**です。登録済みの方は[手順2](#vcc-package)へ進んでください。

<p><a class="button play" href="{{ site.vcc_url }}" target="_blank" rel="noopener noreferrer">配布元を登録（別タブ） {% include icon.html name="external" %}</a></p>

ブラウザーで確認が出たら **CreatorCompanion を開く** を選びます。

{% include shot.html file="vcc-add-repo.webp" w=1094 h=330 alt="ブラウザーの確認画面で「CreatorCompanion を開く」を選択" %}

VCCの **Add Repository** で、配布元が「あらまあ素敵なショップ」、URLが次のものと一致していることを確認します。

<div class="copy-line">
  <code id="listing-url">{{ site.listing_url }}</code>
  {% include copy.html target="listing-url" label="URLをコピー" %}
</div>

注意事項を読み、**I Understand, Add Repository** を押します。

{% include shot.html file="vcc-add-repository-confirm.webp" w=1177 h=601 alt="Add Repositoryで配布元と、Included Packagesにあるだこちてギミック【ワールド版】を確認" %}

登録が済んだら、このページに戻り、[手順2でプロジェクトに本体を追加](#vcc-package)してください。

<details>
  <summary>VCCが開かない</summary>
  <p>VCCを起動し、<strong>Settings → Packages → Add Repository</strong> に上記のURLを貼り付けます。<strong>Add</strong> を押して、配布元を確認してから登録します。</p>
</details>
<details>
  <summary>「You have already added this repository.」と表示された</summary>
  <p>配布元は登録済みです。<strong>Cancel</strong> で閉じて<a href="#vcc-package">手順2</a>へ進みます。プロジェクトに本体が入っているかどうかは、次の手順で確認できます。</p>
  <div class="repo-warning">
    <img src="{{ '/assets/img/vcc-settings-repo-added-q75.webp' | relative_url }}" alt="VCCのリポジトリ登録欄に、登録済みの警告が出ている例" loading="lazy" width="969" height="603">
  </div>
</details>

<h2 id="vcc-package"><span class="step">2</span>プロジェクトに本体を追加する</h2>

本体の追加は**ワールドのプロジェクトごと**に必要です。VCCの **Settings → Packages → Installed Repositories** で「あらまあ素敵なショップ」にチェックを入れてください。

{% include shot.html file="vcc-repository-enabled.webp" w=1174 h=602 alt="Installed Repositoriesで「あらまあ素敵なショップ」の左側にチェックが入った状態" %}

1. **Projects** に戻り、ワールドを作るプロジェクトの **Manage Project** を開きます。
2. **Manage Packages** で「**{{ site.title }}**」を検索します。
3. [必要環境と利用規約](#prepare)を確認し、追加先の**ワールド用プロジェクトをバックアップ**しておきます。
4. **Installed Version** が **Not Installed** なら、右端の「＋」を押します。確認が表示されたら、内容を確認して追加します。

{% include shot.html file="vcc-manage-packages.webp" w=1146 h=263 alt="Manage Packagesの検索結果。Not Installedの行の右端に追加用の＋ボタン" caption="Installed Version に版番号が出れば追加完了です。画像の Latest Version は撮影当時のものです。" %}

<h3 id="missing-package">VCCにパッケージが出てこないとき</h3>

[配布元にチェック](#vcc-package)が入っているか、検索欄の **Selected Repos** に「あらまあ素敵なショップ」が含まれているかを確認します。アバター用と間違えないよう、名前の末尾の「【ワールド版】」まで確認してください。

すでに版番号が表示されている場合は、[Unityでの配置](#unity-setup)か[更新の手順](#package-update)に進みます。

<h2 id="unity-setup"><span class="step">3</span>Unityでモードを1つ配置する</h2>

<h3 id="どのモードを配置する">どのモードを配置する？</h3>

| やりたいこと | 選ぶモード | 常設パネル |
|:---|:---|:---|
| 離した場所で固定 | [だこちて]({{ '/play/' | relative_url }}#mode-dako) | `DakoUI` |
| 複数人でつながる | [組体操]({{ '/play/' | relative_url }}#mode-gymnastics) | `GymnasticsUI` |
| 視線方向へ投げる | [投げ合い]({{ '/play/' | relative_url }}#mode-battle) | `BattleUI` |
| ワールド内で管理者が設定を変更 | カスタム | `CustomUI` |

1. VCCの **Open Project** からUnityを開き、配置先のシーンを開きます。
2. 再生を停止し、上部の **Tools → Aramaa → {{ site.title }}** を開きます。
3. 選んだモードの **「〜モードをワールドに配置」** を押してください。配置した本体が選択されます。

同じメニューの「説明書をWebで開く」から、この説明書を開けます。配置後は本体のInspectorの「説明書」から[詳細設定・カスタマイズ]({{ '/customize/' | relative_url }})を開けます。

{% include shot.html file="unity-placement-menu.webp" w=974 h=142 alt="UnityのToolsメニューにある、だこちて・投げ合い・組体操・カスタムの配置項目" %}

**本体は1シーンに1つだけ**です。配置できないときは、編集中のシーンと、非アクティブなものも含めて既存の本体がないかを確認します。

標準のまま使う場合は、そのまま[手順4](#ui-setup)へ進みます。投げや固定、効果音を変える場合は、導入後に[詳細設定・カスタマイズ]({{ '/customize/' | relative_url }})をご覧ください。

<details>
  <summary>「TMP Importer」が開いたとき</summary>
  <p>文字表示の初期設定です。上段の <strong>Import TMP Essentials</strong> を1回押し、読み込みが終わったら閉じます。下段の Examples &amp; Extras は不要です。</p>
  {% include shot.html file="tmp-importer.webp" w=649 h=247 alt="TMP Importerの上段にあるImport TMP Essentials" small=true %}
  <p>閉じてしまった場合は、Unityの <strong>Window → TextMeshPro → Import TMP Essential Resources</strong> から読み込めます。</p>
</details>
<details id="prefabから直接配置する場合">
  <summary>メニューを使わず、Prefabから直接配置する場合</summary>
  <p><code>Packages/jp.aramaa.player-carry-and-throw/Runtime/Prefabs/</code> から次のいずれか1つをシーンにドラッグします。</p>
  <ul>
    <li>だこちて　<code>PlayerCarryAndThrow_Dako.prefab</code></li>
    <li>組体操　<code>PlayerCarryAndThrow_Gymnastics.prefab</code></li>
    <li>投げ合い　<code>PlayerCarryAndThrow_Battle.prefab</code></li>
    <li>カスタム　<code>PlayerCarryAndThrow_Custom.prefab</code></li>
  </ul>
  <p>共通ベースの <code>PlayerCarryAndThrow_Base.prefab</code> やUI部品は本体として配置しないでください。</p>
</details>

<h2 id="ui-setup"><span class="step">4</span><span id="常設uiを配置複製する">常設パネルを配置する</span></h2>

本体直下にある[選んだモードの常設パネル](#どのモードを配置する)を、利用者の手が届く位置に移動します。たとえば、だこちてモードなら `DakoUI` を移動します。非VRのモバイルではこのパネルから許可を変更します。

<figure class="guide-diagram">
  <img src="{{ '/assets/img/dako-hierarchy.svg' | relative_url }}" alt="だこちてモードで常設パネルを増やすときは、PlayerCarryAndThrow_Dako直下のDakoUIを複製します。子のPanel単体やLocal内のDakoMenuは複製しません。" width="380" height="292" loading="lazy">
</figure>

複数の場所に置くときは、**同じ本体の下で常設パネルのルートだけ**を複製します。本体への参照はそのままにしてください。どのパネルからでも本人の同じ設定を変更できます。`Panel` 単体、本体全体、`Local` 内の呼び出し用パネルは複製しません。

カスタムモードで管理者が設定を操作する場合は、`WorldSettingsUI` と `WorldAuthorityUI` も手の届く場所に置きます。この2つは複製しません。

**ワールドに `EventSystem` が1つあること**も確認して、シーンを保存します。パネルが操作できない場合は、操作用Canvasのレイヤーが `Default` か、`VRCUiShape` と `GraphicRaycaster` があるかも確認してください。

<h2 id="check"><span class="step">5</span>公開前に確認する</h2>

### 表示と動作の確認

- **配置と表示**　パネルが読める位置にあり、変更した設定と案内文が合っているか確認します。独自の文章やプレイヤー名を表示する場合は、必要な文字を含むフォントを用意してください。
- **動作**　UdonSharpをコンパイルし、VRChat SDKでテストビルドします。使用する端末でパネルを開き、許可を切り替えます。複数人で[抱っこ・モード別の動作・解除]({{ '/play/' | relative_url }})まで確認してください。
- **クイックメニュー（試験機能）**　有効にした端末で[個人設定]({{ '/play/' | relative_url }}#quick-menu)を開き、変更が常設パネルにも反映されること、閉じた後に表示が残らないことを確認します。
- **クレジット**　同梱効果音を使う場合は、本体の `CreditsUI` を読みやすい位置に置くなど、[第三者素材の通知とクレジット]({{ site.notices_url }})に沿って表示してください。

<details>
  <summary>ワールド説明などに記載する効果音のクレジット例</summary>
  <p>効果音：OtoLogic (https://otologic.jp/) / CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)</p>
  <p>音源を改変した場合は、変更内容も表示してください。</p>
</details>

<h2 id="ai-usage">生成AIの利用申告</h2>

### SDKで申告する

ワールドのアップロード前に、同梱のイラストやスクリプトを含め、実際に使う素材・コードとご自身の制作工程を確認してください。Worlds SDK 3.10.7以降では、Builderタブの「Description」の下にある「AI Usage」で、該当する項目をすべて選択します。

{% include shot.html file="vrchat-sdk-ai-usage.webp" w=561 h=539 small=true alt="VRChat SDKのBuilderタブ。Descriptionの下にあるAI Usage欄で、だこちてワールドのAI Assets、AI Code、Other AIを選択した例。" caption="だこちてワールドの入力例です。画像を選ぶと別タブで拡大できます。" %}

詳細欄「AI Usage Details」は任意です。既存ワールドでは、アップロード前に「Save Changes」で選択内容を保存します。詳しくは[VRChat公式のAI利用開示ガイド（英語）](https://creators.vrchat.com/worlds/ai-usage-disclosure/)をご覧ください。

### このギミックの制作での利用例

「だこちてワールド」で使っている、だこちてギミック【ワールド版】の制作では、次の用途で生成AIを利用しました。

- **画像素材（AI Assets）**　ワールド内の操作パネルに表示する、VRコントローラーのスティック操作などのイラストの作成・編集に使用しました。
- **コード（AI Code）**　抱っこの動作などを制御するUdonSharpスクリプトの一部の実装・修正に、生成AIの支援を利用しました。
- **その他（Other AI）**　ギミックの開発時に、テストの作成や動作検証の補助に使用しました。

<h2 id="custom"><span id="カスタムモードを使う場合">設定を変えたいとき（任意）</span></h2>

標準の設定で使う場合、ここでの作業はありません。

- <a id="ほかのモードを調整するには" href="{{ '/customize/' | relative_url }}#modes">モード別の初期値・投げの強さ・効果音</a>
- <a id="ワールド内で管理者が設定を変更するには" href="{{ '/customize/' | relative_url }}#admin">ワールド内で管理者が設定を変更する方法</a>
- <span id="safe-release"><a id="抱っこを解除した後の位置" href="{{ '/customize/' | relative_url }}#safe-release">解除位置の調整</a></span>
- [詳細設定・カスタマイズの一覧]({{ '/customize/' | relative_url }})

<h2 id="package-update">更新・削除するとき</h2>

### 0.1.4以前から更新する方へ

0.1.5では、DesktopとPCVRのクイックメニューから個人設定を変更できるようになりました。共通Prefabでは両方ともONです。既存のシーンでは本体のInspectorを開き、[端末ごとの表示設定]({{ '/customize/' | relative_url }}#quick-menu)を確認してください。常設・呼び出し式のパネルにも同じイラストが表示されます。

VRChatのカメラ使用中やクイックメニューで個人設定を表示している間は、長押しで本人用パネルを開閉できません。

### VCCで導入した本体を更新する

0.1.3から更新すると、DesktopのPキーの長押しは0.5秒になります。VRの長押し時間は、本体のInspectorで「詳細設定」→「VRの長押し時間（秒）」を確認してください。新規配置時の初期値は0.5秒です。

1. プロジェクトをバックアップし、配置位置、Inspectorで変更した設定、外部スクリプトからの参照を控えます。
2. VCCの **Projects → Manage Project → Manage Packages** で「{{ site.title }}」の **Installed Version** を確認します。すでに **{{ site.manual_version }}** なら今回の更新は不要です。
3. 旧版の場合は対象のパッケージを **{{ site.manual_version }}** に更新し、Unityでシーンを開きます。本体のInspectorで版番号を確認します。
4. 通常の更新では既存の本体を使います。パネルや参照を確認し、[公開前の確認](#check)を行います。公開済みワールドに反映するには、更新後のワールドを改めてビルド・アップロードします。

### BOOTHのUnityPackageで導入した本体を更新する

プロジェクトをバックアップし、[BOOTHの商品ページ](https://aramaa.booth.pm/items/9089973)から対象版のZIPを入手して展開します。0.1.4から0.1.5に更新する場合は、既存の本体を残したまま `player-carry-and-throw-0.1.5.unitypackage` を全項目インポートします。Unityを再起動し、既存のシーンで本体の版番号・配置・設定・参照を確認してから、[公開前の確認](#check)を行ってください。

<p class="note">同じ本体をVCCから重ねて追加する必要はありません。導入方法の判断に迷ったら、現在の版と導入方法を添えて<a href="{{ '/contact/' | relative_url }}">お問い合わせ</a>ください。</p>

<details>
  <summary>旧構造のPrefabから置き換える場合のみ</summary>
  <p>置き換えが必要か分からない場合は、<strong>今の本体を残したまま</strong>、版番号とHierarchyの画像を添えて<a href="{{ '/contact/' | relative_url }}">お問い合わせ</a>ください。</p>
  <p>古い構造のPrefabでは、参照や独自設定が自動で引き継がれない場合があります。バックアップと設定の記録を済ませてから作業してください。</p>
  <ol>
    <li>シーンから旧本体と、別に配置した旧UIを取り除きます。</li>
    <li><a href="#unity-setup">配置メニュー</a>から新しいモードの本体を1つだけ配置します。</li>
    <li>位置と設定を戻し、外部スクリプトからの参照を新しい本体に設定し直します。</li>
    <li>本体が1つであることを確認し、シーンを保存してから動作を確認します。</li>
  </ol>
</details>
<details>
  <summary>VCCで導入した本体を削除する場合</summary>
  <p>BOOTHのUnityPackageを直接インポートした場合は対象外です。導入方法がわからない場合は、削除する前に<a href="{{ '/contact/' | relative_url }}">お問い合わせ</a>ください。</p>
  <p>先にシーン内の本体・UIと外部スクリプトからの参照を取り除き、シーンを保存します。その後、プロジェクトのパッケージをVCCで削除してください。</p>
  <p>ほかのUdonでも使うため、<strong><code>Assets/SerializedUdonPrograms</code> フォルダー全体は削除しないでください。</strong></p>
</details>

{% include support.html %}
