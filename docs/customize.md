---
layout: manual
title: "詳細設定・カスタマイズ"
nav_label: "詳細設定"
nav_order: 4
permalink: /customize/
description: "各モードの初期値、つかみやすさや投げの強さ、解除位置、管理権限をワールドに合わせて調整する方法。"
lead: "すべて任意の調整です。初期設定のまま遊べます。変更したい項目だけご覧ください。"
icon: settings
toc:
  - [start, 設定を変更する前に]
  - [modes, モード別の設定]
  - [details, 詳細設定（全モード共通）]
  - [quick-menu, クイックメニューの設定]
  - [safe-release, 解除位置の調整]
  - [admin, 管理権限と効果音]
---

<h2 id="start">設定を変更する前に</h2>

初めて配置する方は、[ワールドへの導入]({{ '/install/' | relative_url }})から始めてください。表の初期値は **{{ site.manual_version }}** のPrefabを新しく配置したときの値です。

<details id="inspector-013">
  <summary>旧版0.1.3をお使いの方へ（設定の場所と項目名）</summary>
  <p>本体のInspectorで「Carry System (Script)」を開き、「主要設定」の「起動時のモード」を確認します。</p>
  <ul>
    <li><strong>カスタム</strong>を選んでいる場合は、「起動時のモード」の下に並ぶ初期値を編集します。</li>
    <li><strong>だこちて・組体操・投げ合い</strong>の場合は、「モードのプリセット」で該当するモードを開きます。「主要設定」のカスタム用初期値を変更しても、この3モードには反映されません。</li>
    <li><strong>全モード共通の設定</strong>は「詳細設定・単位」を開きます。解除位置もここで調整できます。</li>
  </ul>
  <p>このページの「抱っこを有効にする」は、0.1.3では「全体を有効にする」、「投げる力のたまりやすさ」は「蓄積感度」と表示されます。</p>
</details>

1. Hierarchyで配置した本体を選びます。カスタムモードの例では `PlayerCarryAndThrow_Custom` です。
2. Inspectorの「Carry System (Script)」で **「起動時のモード」** を確認し、そのモードの設定を調整します。下の画面例では「カスタムの設定」を開いています。
3. シーンを保存し、[パネルの案内と実際の動作]({{ '/install/' | relative_url }}#check)が合っているか確認します。

**「起動時のモード」で変わるのは、ワールドの起動時に使う設定です。** 常設パネルの案内や管理機能は、[手順3]({{ '/install/' | relative_url }}#unity-setup)で配置したPrefabによって決まります。たとえば、だこちてモードの本体で「カスタム」を選んでも、管理用のパネルは追加されません。

{% include shot.html file="unity-mode-settings.webp" w=560 h=368 small=true alt="起動時のモードがカスタムのInspector。カスタムの設定の下に、ほかのモードの設定と詳細設定があります。" caption="投げられる設定の例です。「離した位置と姿勢で固定する」をOFF、「投げを許可する」をONにします。両方がONのときは固定が優先されます。" %}

{% include custom-modes.md %}

{% include custom-details.md %}

<h2 id="safe-release"><span id="抱っこを解除した後の位置">解除位置の調整（任意）</span></h2>

安全解除は初期設定のまま使えます。床や地形が `Default`・`Environment` 以外のレイヤーにある場合や、解除時に使える予備地点を用意したい場合は、ワールドに合わせて調整してください。

Hierarchyで配置した本体（例：`PlayerCarryAndThrow_Custom`）を選び、Inspectorの「Carry System (Script)」で「詳細設定」を開きます。安全解除の設定は全モードで共通です。

- **安全解除の地形レイヤー**　初期設定は `Default` と `Environment` です。床や地形に使っているレイヤーに合わせて選びます。
- **安全解除の予備地点**　初期設定では空欄です。予備地点を使いたい場合は、安全に立てるスポーン地点などのオブジェクトをHierarchyからこの欄にドラッグします。

ジャンプで抱っこや固定を解除したときに地形などに埋まっている場合は、記録された安全な位置が空いていれば、そこに戻ります。記録がないか、記録された位置が塞がっている場合は、予備地点が設定済みで空いていれば、そこへ移動します。

{% include shot.html file="unity-safe-release.webp" w=560 h=308 small=true alt="詳細設定を開くと、関係の診断ログの下に安全解除の地形レイヤーと予備地点があります。" caption="地形レイヤーをDefaultとEnvironmentにし、予備地点にSpawnを指定した例です。" %}

<h2 id="admin">管理権限と効果音</h2>

### ワールド内で設定を変えるには

[手順3]({{ '/install/' | relative_url }}#unity-setup)で**カスタムモードのPrefab**を配置します。本体の下にある常設の `CustomUI`、ワールド設定用の `WorldSettingsUI`、管理権限用の `WorldAuthorityUI` を操作しやすい場所に移動します。複製するのは `CustomUI` だけです。

管理権限パネルで選ばれた管理者は、ワールド設定パネルで共有設定を変更できます。

- **だこちて・組体操・投げ合い** のプリセットを選ぶと、Inspectorでそのモードに設定した内容が反映されます。抱っこと投げの効果音も切り替わります。
- **「カスタム」** を押すと、現在の設定を保ったまま詳細画面が開きます。Inspectorの「カスタムの設定」には戻りません。

### 管理者の交代をロックしている場合

カスタム版の本体の子 `WorldAuthority` にある **Privileged Display Names** は初期状態では空です。ここに登録した人は、交代がロックされていても管理者になる操作ができます。表示名は大文字・小文字や空白も一致させてください。登録だけで自動的に管理者になることはありません。

### 効果音の音量を変えるには

本体の子 `CarrySuccessSound`（抱っこ）と `ThrowSuccessSound`（投げ）の **AudioSource → Volume** は、どちらも初期値が1です。値を下げると全モードで該当の音が小さくなります。モードごとに鳴らすかどうかは「効果音」で設定します。同梱音源を使う場合は[クレジットの表示]({{ '/install/' | relative_url }}#check)も確認してください。

試合中の参加者と観戦者で許可を分けたい場合は、[UdonSharpで抱っこ許可を切り替える]({{ '/udonsharp/' | relative_url }})を参照してください。

{% include support.html %}
