---
title: "遊び方"
description: "許可設定・抱っこ・固定・投げ合いの操作"
nav_order: 3
permalink: /play/
---

# 遊び方

ギミックが設置されたワールドに入ったら、まず<strong>自分と相手の許可を確認</strong>してから遊びましょう。

ワールドに導入されているギミックのバージョンによっては、一部の操作や設定が異なる場合があります。

## 1. 抱っこの許可を設定する

本人用UIの開閉操作は、カスタムを含む全4モード共通です。

- **Desktop**では、キーボードの **Pキーを1秒間長押し**すると本人用UIが開きます。いったんキーを離し、もう一度1秒間長押しすると閉じます。
- **VR**では、**右スティックを下に約1秒間長押し**すると本人用UIが開きます。スティックを戻して、もう一度長押しすると閉じます。

<div class="guide-grid two-columns">
  <div class="guide"><img src="{{ '/assets/img/stick.webp' | relative_url }}" alt="右スティックを下に倒すイラスト"><b>VR：右スティックを下へ約1秒長押し</b><small>スティックを戻して再度長押しすると閉じる</small></div>
  <div class="guide"><img src="{{ '/assets/img/permission.webp' | relative_url }}" alt="許可スイッチのイラスト"><b>UIのスイッチで許可を選択</b><small>「抱っこする」と「抱っこされる」をそれぞれ設定</small></div>
</div>

本人用UIは現在の目の前に表示され、開いている間はワールド内で位置と向きが固定されます。次に開くと、そのときの目の前に表示されます。UIの「閉じる」でも閉じられます。

Desktop・VRとも、ワールドに置かれた常設UIからも許可を設定できます。非VRのモバイル操作では常設UIを使います。長押しで開閉するのは本人用UIだけです。常設UIは表示されたままで、許可はUI内のスイッチで変更します。

- **「抱っこする」**：自分が相手を抱っこするかどうかを選びます。
- **「抱っこされる」**：相手が自分を抱っこしてよいかを選びます。

2つの設定は独立しています。「抱っこされる」をOFFにしても、「抱っこする」がONなら許可している相手を抱っこできます。**これらの選択は、次回のワールド訪問には保存されません。** ワールド側で「抱っこされる」が強制設定されている場合、そのスイッチは操作できません。

### 抱っこ中のトンネリング（VR専用）

VRで抱っこされるときに、正面の視野を円形に残して周辺を暗くする設定です。カスタムを含む全4モードで、本人用の呼び出しUIとワールドの常設UIのどちらからでも、「抱っこ中のトンネリング」の左右の矢印で設定を選べます。

- **なし**（初期設定）は、追加の視野制限を行いません。
- **低**は、正面の視野を残し、周辺を徐々に暗くします。
- **高**は、「低」より正面に残る透明な範囲が狭くなります。

抱っこされている間だけ、本人の視野に作用します。抱っこされたまま静止していても作用し、固定されたとき、抱っこが解除されたとき、または「なし」に変更したときに消えます。設定はその訪問中のみ有効です。

設定欄はPCVRやQuestなどでVRを利用しているときに表示されます。Desktopや非VRのモバイルでは表示されません。VRChat本体のトンネリング設定とは別の機能です。

## 2. 抱っこする

<div class="guide-grid two-columns">
  <div class="guide"><img src="{{ '/assets/img/grab.webp' | relative_url }}" alt="腰付近をつかむイラスト"><b>相手の腰付近をつかむ</b><small>VRはGrab / Pickup、Desktopは腰付近を狙ってPickup</small></div>
  <div class="guide"><img src="{{ '/assets/img/release.webp' | relative_url }}" alt="手を離すイラスト"><b>手を離す</b><small>モードに応じて固定・投げ・通常の解除</small></div>
</div>

**VRでは両手で別々の相手を抱っこできます。Desktopは一度に1人です。** 腰の取っ手は見えないため、相手の腰付近を狙ってください。

## 3. モード別の遊び方

主要3モードの標準設定での操作です。ワールド制作者が設定を変更している場合は、そのワールドの案内に従ってください。旧版の操作画面例は**クリックすると拡大**できます。「準備中」の部分は、ワールド内では本人の許可状態に応じて更新されます。

<section class="mode-guide" id="mode-dako">
  <h3>だこちてモード</h3>
  <p>相手の腰をつかんで抱っこ。<strong>VRでは手首を回して相手の角度も調整</strong>できます。手を離すとその位置・姿勢で固定され、抱っこされた人は<strong>ジャンプ入力で解除</strong>できます。固定した相手を掴み直し、すぐ離して解除することもできます。</p>
  <figure>
    <a href="{{ '/assets/img/mode-dako.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="だこちてモードの旧版の操作画面例を拡大">
      <img src="{{ '/assets/img/mode-dako.webp' | relative_url }}" width="1200" height="900" loading="lazy" decoding="async" alt="だこちてモードの旧版の操作画面。許可スイッチと、抱っこ・固定・ジャンプ解除の案内。">
    </a>
    <figcaption>旧版の操作画面例です。現在のUIとは一部異なります。Pキー操作とトンネリング設定は上の説明をご覧ください。</figcaption>
  </figure>
</section>

<section class="mode-guide" id="mode-gymnastics">
  <h3>組体操モード</h3>
  <p>抱っこを<strong>連鎖</strong>させて、3人以上でもつながれます。手を離すと固定され、抱っこされた人は<strong>ジャンプ入力で解除</strong>できます。固定した相手を掴み直し、すぐ離して解除することもできます。</p>
  <figure>
    <a href="{{ '/assets/img/mode-gymnastics.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="組体操モードの旧版の操作画面例を拡大">
      <img src="{{ '/assets/img/mode-gymnastics.webp' | relative_url }}" width="1200" height="900" loading="lazy" decoding="async" alt="組体操モードの旧版の操作画面。許可スイッチと、抱っこを連鎖させる操作の案内。">
    </a>
    <figcaption>旧版の操作画面例です。現在のUIとは一部異なります。Pキー操作とトンネリング設定は上の説明をご覧ください。</figcaption>
  </figure>
</section>

<section class="mode-guide" id="mode-battle">
  <h3>投げ合いモード</h3>
  <p>相手の腰をつかんで抱っこし、手を離すと<strong>視線方向へ投げます</strong>。VRは手の動き、Desktopは<strong>Use長押し</strong>で投げる力をためます。<strong>このモードでは固定・ジャンプ解除は無効</strong>です。手を振った方向ではなく、<strong>離した瞬間に見ている方向</strong>へ投げます。</p>
  <figure>
    <a href="{{ '/assets/img/mode-battle.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="投げ合いモードの旧版の操作画面例を拡大">
      <img src="{{ '/assets/img/mode-battle.webp' | relative_url }}" width="1200" height="900" loading="lazy" decoding="async" alt="投げ合いモードの旧版の操作画面。許可スイッチと、視線方向へ投げる操作の案内。">
    </a>
    <figcaption>旧版の操作画面例です。現在のUIとは一部異なります。Pキー操作とトンネリング設定は上の説明をご覧ください。</figcaption>
  </figure>
</section>

**カスタムモード：** 抱っこ・固定・投げなどの動きは、ワールド制作者の設定によって異なります。

## 困ったとき

- **相手を掴めない**：自分の「抱っこする」と相手の「抱っこされる」がONか確認します。ワールド側で機能や参加資格が制限されている場合もあります。
- **抱っこされたくない・解除したい**：「抱っこされる」をOFFにすると、抱っこや固定を解除できます。だこちて・組体操の標準設定ではジャンプ入力でも解除できます。
- **自分が抱っこするのをやめたい**：「抱っこする」をOFFにすると、現在抱っこしている相手を投げずに離します。すでに離して固定した相手の固定は、この操作では解除されません。

<div class="note"><strong>遊ぶときは相手の同意を大切に。</strong> 許可スイッチだけでなく、その場での相手の意思も確認してください。</div>

<div class="action-row" id="contact"><a href="{{ '/install/' | relative_url }}">ワールドへの導入方法</a><a href="{{ '/contact/' | relative_url }}">不具合・不明点のお問い合わせ</a><a href="{{ '/' | relative_url }}">トップへ戻る</a></div>
