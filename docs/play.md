---
layout: manual
title: "遊び方"
description: "抱っこする・される許可、Desktop・VR・モバイルの操作、固定の解除、投げ方、トンネリングの設定。"
lead: "まず相手に声をかけて、抱っこしてもよいか確認しましょう。アバターへの導入は不要です。"
nav_order: 2
permalink: /play/
icon: game
toc:
  - [start, 抱っこの始め方]
  - [quick-menu, クイックメニューで個人設定]
  - [release, 抱っこ・固定の解除]
  - [modes, モード別の遊び方]
  - [tunneling, VRの視野設定]
  - [trouble, 困ったとき]
---

<h2 id="start"><span id="1-抱っこの許可を設定する">抱っこの始め方</span></h2>

<div class="how">
  <section>
    <img src="{{ '/assets/img/stick.webp' | relative_url }}" alt="右スティックを下に倒す" width="256" height="192">
    <div>
      <h3><span class="step">1</span>自分の操作パネルを開く</h3>
      <dl class="pairs">
        <dt>Desktop</dt><dd><kbd>P</kbd> キーを<strong>0.5秒長押し</strong></dd>
        <dt>VR</dt><dd><strong>右スティックを下に長押し</strong><br>標準は0.5秒。ワールドごとに変更可能</dd>
        <dt>モバイル</dt><dd>非VRではワールドの常設パネルを使う</dd>
      </dl>
      <p>Desktop・PCVRでは、<a href="#quick-menu">クイックメニューから個人設定を変える</a>こともできます。</p>
    </div>
  </section>
  <section class="permissions">
    <h3><span class="step">2</span>ふたりの許可を確認する</h3>
    <p>あなたが相手を抱っこするときは、それぞれ自分のパネルで次のボタンを確認します。</p>
    <div class="permission-pair">
      <div>
        <strong>あなたのパネル（左のボタン）</strong>
        <img src="{{ '/assets/img/allow-carry.webp' | relative_url }}" width="948" height="224" alt="手のイラストの「抱っこする」がON">
      </div>
      <div>
        <strong>相手のパネル（右のボタン）</strong>
        <img src="{{ '/assets/img/allow-held.webp' | relative_url }}" width="948" height="224" alt="両手を広げたイラストの「抱っこされる」がON">
      </div>
    </div>
    <p>あなたは「抱っこする」を、相手は「抱っこされる」を<strong>ON</strong>にすれば準備完了です。あなたの「抱っこされる」はOFFのままで大丈夫です。</p>
    <details>
      <summary>パネルのどこを確認する？</summary>
      <p>上部のスイッチで「抱っこする」「抱っこされる」を確認します。「準備中」のときは表示が変わるまで待ちましょう。</p>
      {% include shot.html file="mode-dako-vr.webp" w=1440 h=1216 alt="だこちてモードのVR用常設パネル。左が「抱っこする」、右が「抱っこされる」。下部にトンネリングの設定" caption="VR用の常設パネルです。Desktop・非VRのモバイルでは下部の視野設定は表示されません。" %}
    </details>
  </section>
  <section id="2-抱っこする">
    <img src="{{ '/assets/img/grab.webp' | relative_url }}" alt="相手の腰に手を伸ばす" width="256" height="192">
    <div>
      <h3><span class="step">3</span>近づいて、相手の腰をつかむ</h3>
      <p>腰の取っ手は見えません。手放したときの動きは<a href="#modes">モード</a>によって変わります。</p>
      <dl class="pairs">
        <dt>Desktop</dt><dd>画面中央を相手の腰に合わせて<strong>左クリック</strong>（Pickup）。押し続ける必要はありません。手放すときは<strong>右クリック</strong>（Drop）です。抱っこできるのは1人です。</dd>
        <dt>VR</dt><dd>腰へ手を伸ばしてつかみます（Grab / Pickup）。左右の手で1人ずつ抱っこできます。</dd>
        <dt>モバイル</dt><dd>画面中央を相手の腰に合わせ、タッチ設定に応じて腰をタップするか、照準で選びます。手放すときは画面のドロップ操作を使います。</dd>
      </dl>
      <p class="hint">マウス操作は標準設定の例です。<a href="https://help.vrchat.com/hc/en-us/articles/19659443577491-VRChat-Mobile-Controls">モバイルの操作設定（VRChat公式・英語）</a></p>
    </div>
  </section>
</div>

<details>
  <summary>パネルの閉じ方・呼び直し方と設定の保存</summary>
  <p>いったんキーやスティックを戻してから再び長押しするか、「閉じる」を押します。本人用パネルの位置と向きは開いた場所に固定されるので、移動したら開き直すと目の前に戻ります。</p>
  <p>全4モードで、Desktop・VRでもワールドに置かれた常設パネルを使えます。常設パネルは閉じません。開閉だけでは許可は変わりません。許可の選択は次の訪問には引き継がれません。</p>
</details>

<h2 id="quick-menu"><span>クイックメニューで個人設定<wbr><span style="white-space: nowrap">（試験機能）</span></span></h2>

対応ワールドでは、VRChatのクイックメニューの上に個人設定が表示されます。常設パネルや長押しで開くパネルと同じ設定を変更できます。

### Desktop（Windows）

<kbd>Esc</kbd> キーで開き、「抱っこする」または「抱っこされる」をクリックします。開いていたPキーのパネルは一時的に隠れ、クイックメニューを閉じると戻ります。

{% include shot.html file="quick-desktop.webp" w=1920 h=452 alt="Desktopの個人設定。左の「抱っこする」がON、右の「抱っこされる」がOFF" caption="Desktopの表示例。「抱っこする」だけをONにした状態です。" %}

### PCVR（Windows）

左右どちらかの手で開き、変更したい項目を選びます。右端の「切り替え」で[トンネリングの強さ](#tunneling)も選べます。パネルの位置と大きさはアバターの視点の高さに合わせて変わります。

{% include shot.html file="quick-pcvr.webp" w=2860 h=452 alt="PCVRの個人設定。左から「抱っこする」がON、「抱っこされる」がOFF、トンネリングが「なし」" caption="PCVRの表示例。画像をタップまたはクリックすると拡大できます。" %}

### ボタンが押せない・表示されないとき

「準備中」の間は少し待ってください。「抱っこされる」が[変更不可](#locked)でも、「抱っこする」は切り替えられます。

PCVRで待機から復帰した直後やアバターのサイズ変更後に表示がずれたり、Desktopで表示が間に合わなかったりしたら、一度閉じて開き直してください。表示されない場合は[長押し操作](#start)か常設パネルを使えます。ワールドの設定で無効な場合や、Quest単体・モバイルでは表示されません。

<h2 id="release">抱っこや固定を解除したいとき</h2>

<div class="note">
  <strong>自分が降りたいとき</strong>
  <p>だこちて・組体操では、抱っこ中も固定中も自分で<strong>ジャンプ</strong>すると解除できます。投げ合いではジャンプ解除は使えません。</p>
  <p>今後も抱っこされたくないときは<strong>「抱っこされる」をOFF</strong>にします。今の抱っこや固定も解除されます。スイッチが押せない場合は<a href="#locked">「変更不可」と出るとき</a>をご覧ください。</p>
</div>

- **相手の固定を解きたい**ときは、腰をつかみ直してすぐに離します（標準では0.5秒以内）。固定を解く前にも、相手に声をかけましょう。

<h2 id="modes"><span id="3-モード別の遊び方">モード別の遊び方</span></h2>

ここでは **{{ site.manual_version }} の標準設定**を紹介します。設定やバージョンによって動きが違うときは、ワールド内の案内をご確認ください。

{% capture mode_start %}<p class="mode-start">まずは相手に声をかけて、<a href="#start">ふたりの許可とつかみ方を確認</a>しましょう。</p>{% endcapture %}

<section class="mode dako" id="mode-dako">
  <h3><img alt="" width="256" height="192" loading="lazy" src="{{ '/assets/img/release.webp' | relative_url }}">だこちてモード</h3>
  {{ mode_start }}
  <p>相手を抱っこして、好きな場所で手を離すと<strong>その位置と姿勢で固定</strong>できます。VRでは、相手をつかんだまま手首を回すと相手の角度も変えられます。</p>
  <p>降りるときは、抱っこされた人がジャンプします。</p>
  {% include mode-panel.html file="mode-dako.webp" mode="だこちて" %}
</section>

<section class="mode gym" id="mode-gymnastics">
  <h3><img alt="" width="256" height="192" loading="lazy" src="{{ '/assets/img/chain.webp' | relative_url }}">組体操モード</h3>
  {{ mode_start }}
  <p>2人でお互いを抱っこしたり、<strong>抱っこしている人をさらに抱っこ</strong>したりできます。3人でつながるときは、真ん中の人が「抱っこする」「抱っこされる」を両方ONにしましょう。</p>
  <p>手を離すとその場所で固定されます。降りたい人がジャンプすると、自分の抱っこや固定を解除できます。</p>
  {% include mode-panel.html file="mode-gymnastics.webp" mode="組体操" %}
</section>

<section class="mode battle" id="mode-battle">
  <h3><img alt="" width="256" height="192" loading="lazy" src="{{ '/assets/img/throw.webp' | relative_url }}">投げ合いモード</h3>
  {{ mode_start }}
  <p>抱っこして、<strong>手を離す瞬間に見ている方向</strong>へ投げます。先に投げたい方向を向きましょう。</p>
  <ul>
    <li><strong>Desktop</strong>では抱っこが成立してから、もう一度マウスの左ボタンを押し続けます（Use）。力がたまったら、投げたい方向を向いてボタンを離します。</li>
    <li><strong>VR</strong>では抱っこしている手を動かして力をため、手を離すと投げます。手を振る方向は投げる向きに影響しません。</li>
    <li><strong>モバイル</strong>では抱っこした後、持っている物を使う操作（Use）を長押しします。ゲージを見ながら、投げたい方向を向いて指を離します。</li>
  </ul>
  <p>ゲージが0%でも投げます。固定とジャンプ解除は無効です。<a href="#release">投げずに降ろす方法</a></p>
  {% include mode-panel.html file="mode-battle.webp" mode="投げ合い" %}
</section>

### カスタムモード

{{ mode_start }}

抱っこや投げ、ジャンプでの解除はワールドの設定によって変わります。固定と投げが両方ONなら、手を離すと固定されます。抱っこ中のジャンプ解除がOFFでも、固定された後は自分のジャンプで解除できます。

{% include mode-panel.html file="mode-custom.webp" mode="カスタム" h=806 %}

<h2 id="tunneling"><span id="抱っこ中のトンネリングvr専用">抱っこ中のトンネリング（VR専用）</span></h2>

抱っこされている間、自分の視野の周辺を暗くできます。全4モードで、本人用または常設パネルの「抱っこ中のトンネリング」の左右の矢印で選びます。

<figure class="guide-diagram vision">
  <img src="{{ '/assets/img/tunneling-comparison.svg' | relative_url }}" alt="同じ景色での比較。なしでは全体が見え、低、高の順に正面の明るい範囲が狭くなります。" width="636" height="224" loading="lazy">
  <figcaption>見え方のイメージです。実際に見える範囲はVR機器によって異なります。</figcaption>
</figure>

<dl class="pairs options">
  <dt>なし（初期値）</dt><dd>視野をそのままにします。</dd>
  <dt>低</dt><dd>正面を円形に残し、周辺を徐々に暗くします。</dd>
  <dt>高</dt><dd>「低」よりも正面の明るい範囲を狭くします。</dd>
</dl>

抱っこ中は止まっていても効果が続きます。固定・解除されたときや「なし」に戻したときに消えます。設定はその訪問中のみ有効です。

PCVR・QuestなどのVR利用時に表示されます。Desktop・非VRのモバイルには表示されません。VRChat本体のトンネリングとは別に設定できます。

<h2 id="trouble"><span id="困ったとき">困ったとき</span></h2>

<h3 id="cannot-grab">相手をつかめない</h3>

1. 自分の「抱っこする」と相手の「抱っこされる」が両方ONか確認します。「準備中」と出たら切り替わるまで待ちます。
2. もう少し近づき、相手の腰に視線や手を合わせ直します。まずは誰も抱っこしていない相手と試しましょう。
3. ワールド独自の参加条件や、機能の制限がないか確認します。

<h3 id="known-issues-013">旧版0.1.3で抱っこが成立しない・解除できない</h3>

- 素早く交互につかむと、次の抱っこが成立しない場合があります。
- VRで手を離した際に、保持状態が残る場合があります。

0.1.4で交互につかむときの不具合を修正し、VRで手を離した後に抱っこが残った場合の解除処理を追加しました。降りられないときは相手に伝え、必要ならリスポーンしてください。ワールド制作者の方は[更新の手順]({{ '/install/' | relative_url }}#package-update)をご覧ください。

<h3 id="locked">「抱っこされる」が「変更不可」になっている</h3>

ワールド側で許可が固定されています。この項目は本人が切り替えられません。降りたいときは相手に伝え、必要ならリスポーンしてください。「抱っこする」は個別に操作できます。

### Pキーが効かない・設定が見つからない

VRChatのカメラが稼働中（Spout配信中を含む）は、Pキーや右スティックの長押しで本人用パネルを開閉できません。クイックメニューの個人設定が表示されている間も、長押しは使えません。

カメラやクイックメニューを閉じたら、Pキーを離すか右スティックを中央に戻してから、もう一度長押ししてください。Desktopでは0.5秒、旧版0.1.3では1秒です。カメラを使い続けたいときは常設パネルで変更できます。

古いワールドではPキーやトンネリングに対応していない場合があります。パネル下部のバージョンを確認してください。

{% include support.html %}
