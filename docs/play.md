---
layout: manual
title: "遊び方"
description: "抱っこする・される許可、DesktopとVRの操作、固定の解除、投げ方、トンネリングの設定。"
lead: "まず相手に声をかけて、抱っこしてもよいか確認しましょう。アバターへの導入は不要です。"
nav_order: 2
permalink: /play/
icon: game
toc:
  - [start, 抱っこの始め方]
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
        <dt>Desktop</dt><dd><kbd>P</kbd> キーを<strong>1秒長押し</strong></dd>
        <dt>VR</dt><dd><strong>右スティックを下に約1秒</strong>倒す</dd>
        <dt>モバイル</dt><dd>非VRは常設パネルを使う</dd>
      </dl>
    </div>
  </section>
  <section>
    <img class="switch" src="{{ '/assets/img/permission.webp' | relative_url }}" alt="" width="64" height="64">
    <div>
      <h3><span class="step">2</span>それぞれの許可を確認する</h3>
      <p>自分は<strong>「抱っこする」をON</strong>に。相手には<strong>「抱っこされる」をON</strong>にしてもらいます。</p>
      <p>2つの許可は別々に切り替えられます。自分が抱っこするだけなら「抱っこされる」はOFFのままで大丈夫です。</p>
    </div>
  </section>
  <section id="2-抱っこする">
    <img src="{{ '/assets/img/grab.webp' | relative_url }}" alt="相手の腰に手を伸ばす" width="256" height="192">
    <div>
      <h3><span class="step">3</span>近づいて、相手の腰をつかむ</h3>
      <p><strong>Desktop</strong>では視線の中心を相手の腰に合わせてPickup。<strong>VR</strong>では腰に手を伸ばしてGrab / Pickupします。取っ手は見えません。</p>
      <p>Desktopは1人、VRは左右の手で1人ずつ抱っこできます。手を離したときの動きは<a href="#modes">モード</a>によって変わります。</p>
    </div>
  </section>
</div>

<details>
  <summary>パネルの閉じ方・呼び直し方と設定の保存</summary>
  <p>いったんキーやスティックを戻してから再び長押しするか、「閉じる」を押します。本人用パネルの位置と向きは開いた場所に固定されるので、移動したら開き直すと目の前に戻ります。</p>
  <p>全4モードで、Desktop・VRでもワールドに置かれた常設パネルを使えます。常設パネルは閉じません。開閉だけでは許可は変わりません。許可の選択は次の訪問には引き継がれません。</p>
</details>

<h2 id="release">抱っこや固定を解除したいとき</h2>

<div class="note">
  <strong>自分が降りたいとき</strong>
  <p>だこちて・組体操では、抱っこ中も固定中も自分で<strong>ジャンプ</strong>すると解除できます。投げ合いではジャンプ解除は使えません。</p>
  <p>今後も抱っこされたくないときは<strong>「抱っこされる」をOFF</strong>にします。今の抱っこや固定も解除されます。スイッチが押せない場合は<a href="#locked">「変更不可」と出るとき</a>をご覧ください。</p>
</div>

- **相手を投げずに降ろしたい**ときは、手を離す前に「抱っこする」をOFFにします。すでに固定した相手や、投げた相手は戻りません。
- **相手の固定を解きたい**ときは、腰をつかみ直してすぐに離します（標準では0.5秒以内）。固定を解く前にも、相手に声をかけましょう。

<h2 id="modes"><span id="3-モード別の遊び方">モード別の遊び方</span></h2>

ここでは **{{ site.manual_version }} の標準設定**を紹介します。設定やバージョンによって動きが違うときは、ワールド内の案内をご確認ください。

<section class="mode dako" id="mode-dako">
  <h3><img alt="" width="256" height="192" loading="lazy" src="{{ '/assets/img/release.webp' | relative_url }}">だこちてモード</h3>
  <p>相手を抱っこして、好きな場所で手を離すと<strong>その位置と姿勢で固定</strong>できます。VRでは、相手をつかんだまま手首を回すと相手の角度も変えられます。</p>
  <p>降りるときは、抱っこされた人がジャンプします。</p>
  {% include old-panel.html file="mode-dako.webp" mode="だこちて" %}
</section>

<section class="mode gym" id="mode-gymnastics">
  <h3><img alt="" width="256" height="192" loading="lazy" src="{{ '/assets/img/chain.webp' | relative_url }}">組体操モード</h3>
  <p>2人でお互いを抱っこしたり、<strong>抱っこしている人をさらに抱っこ</strong>したりできます。3人でつながるときは、真ん中の人が「抱っこする」「抱っこされる」を両方ONにしましょう。</p>
  <p>手を離すとその場所で固定されます。降りたい人がジャンプすると、自分の抱っこや固定を解除できます。</p>
  {% include old-panel.html file="mode-gymnastics.webp" mode="組体操" %}
</section>

<section class="mode battle" id="mode-battle">
  <h3><img alt="" width="256" height="192" loading="lazy" src="{{ '/assets/img/throw.webp' | relative_url }}">投げ合いモード</h3>
  <p>抱っこして、<strong>手を離す瞬間に見ている方向</strong>へ投げます。先に投げたい方向を向きましょう。</p>
  <ul>
    <li><strong>Desktop</strong>では抱っこが成立してからUseを長押しして力をため、Useを離すと投げます。</li>
    <li><strong>VR</strong>では抱っこしている手を動かして力をため、手を離すと投げます。手を振る方向は投げる向きに影響しません。</li>
  </ul>
  <p>ゲージが0%でも投げます。固定とジャンプ解除は無効です。<a href="#release">投げずに降ろす方法</a></p>
  {% include old-panel.html file="mode-battle.webp" mode="投げ合い" %}
</section>

### カスタムモード

抱っこや投げ、ジャンプでの解除はワールドの設定によって変わります。固定と投げが両方ONなら、手を離すと固定されます。抱っこ中のジャンプ解除がOFFでも、固定された後は自分のジャンプで解除できます。

<h2 id="tunneling"><span id="抱っこ中のトンネリングvr専用">抱っこ中のトンネリング（VR専用）</span></h2>

抱っこされている間、自分の視野の周辺を暗くできます。全4モードで、本人用または常設パネルの「抱っこ中のトンネリング」の左右の矢印で選びます。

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

<h3 id="locked">「抱っこされる」が「変更不可」になっている</h3>

ワールド側で許可が固定されています。この項目は本人が切り替えられません。降りたいときは相手に伝え、必要ならリスポーンしてください。「抱っこする」は個別に操作できます。

### Pキーが効かない・設定が見つからない

DesktopでPキーをいったん離してから、改めて1秒間押し続けてください。常設パネルでも操作できます。パネル下部に表示されるバージョンも確認してください。古いワールドではPキーやトンネリングに対応していない場合があります。

{% include support.html %}
