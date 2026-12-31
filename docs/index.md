---
layout: manual
title: "遊び方と導入ガイド"
nav_label: "トップ"
nav_order: 1
permalink: /
---

<section class="cover">
  <div class="wrap welcome">
    <img class="title-art" src="{{ '/assets/img/manual-title-960.webp' | relative_url }}"
         srcset="{{ '/assets/img/manual-title-640.webp' | relative_url }} 640w,
                 {{ '/assets/img/manual-title-960.webp' | relative_url }} 960w,
                 {{ '/assets/img/manual-title-1280.webp' | relative_url }} 1280w,
                 {{ '/assets/img/manual-title.webp' | relative_url }} 1672w"
         sizes="(min-width: 1160px) 616px, (min-width: 851px) 52vw, (min-width: 680px) 640px, 92vw"
         alt="だこちてギミック【ワールド版】説明書" width="1672" height="941" fetchpriority="high">
    <div class="welcome-text">
      <div class="edition"><span>最新版 {{ site.manual_version }}</span><a href="{{ site.changelog_url }}">変更履歴 {% include icon.html name="external" %}</a></div>
      <h1>{{ page.title }}</h1>
      <p>VRChatのワールドで、抱っこ・組体操・投げ合いを楽しめます。アバターへの導入は不要です。</p>
      <a class="button play" href="{{ '/play/' | relative_url }}">{% include icon.html name="game" %}遊び方を見る {% include icon.html name="arrow" %}</a>
      <a class="button install" href="{{ '/install/' | relative_url }}">{% include icon.html name="box" %}ワールドに導入する {% include icon.html name="arrow" %}</a>
      <a class="update" href="{{ '/install/' | relative_url }}#package-update">{% include icon.html name="refresh" %}導入済みの方へ　更新手順を見る</a>
    </div>
  </div>
</section>

<div class="wrap home">
  <section aria-labelledby="配置するだけで遊べる3つのモード">
    <h2 id="配置するだけで遊べる3つのモード">モード別の遊び方</h2>
    <div class="modes">
      <a class="dako" href="{{ '/play/' | relative_url }}#mode-dako">
        <img src="{{ '/assets/img/grab.webp' | relative_url }}" alt="" width="256" height="192">
        <span><strong>だこちて</strong>抱っこして、離した場所でぴたっと固定。</span>{% include icon.html name="right" %}
      </a>
      <a class="gym" href="{{ '/play/' | relative_url }}#mode-gymnastics">
        <img src="{{ '/assets/img/chain.webp' | relative_url }}" alt="" width="256" height="192">
        <span><strong>組体操</strong>お互いに抱っこしたり、3人以上でつながったり。</span>{% include icon.html name="right" %}
      </a>
      <a class="battle" href="{{ '/play/' | relative_url }}#mode-battle">
        <img src="{{ '/assets/img/throw.webp' | relative_url }}" alt="" width="256" height="192">
        <span><strong>投げ合い</strong>力をためて、手を離したときの視線方向へ投げる。</span>{% include icon.html name="right" %}
      </a>
    </div>
    <div class="custom-line">
      <span>本体は1シーンに1つ。動作を調整したい制作者の方へ</span>
      <a href="{{ '/customize/' | relative_url }}">{% include icon.html name="settings" %}詳細設定・カスタマイズ {% include icon.html name="right" %}</a>
    </div>
  </section>
  <section class="shortcuts">
    <h2>よくある質問</h2>
    <div class="questions">
      <a href="{{ '/play/' | relative_url }}#quick-menu">クイックメニューで許可を変えるには？ {% include icon.html name="right" %}</a>
      <a href="{{ '/customize/' | relative_url }}#quick-menu">クイックメニューの表示をOFFにするには？ {% include icon.html name="right" %}</a>
      <a href="{{ '/play/' | relative_url }}#release">抱っこや固定を解除するには？ {% include icon.html name="right" %}</a>
      <a href="{{ '/install/' | relative_url }}#missing-package">VCCにパッケージが出てこない {% include icon.html name="right" %}</a>
      <a href="{{ '/play/' | relative_url }}#cannot-grab">相手をつかめないときは？ {% include icon.html name="right" %}</a>
      <a href="{{ '/install/' | relative_url }}#unity-setup">Unityでどこから配置するの？ {% include icon.html name="right" %}</a>
      <a href="{{ '/play/' | relative_url }}#tunneling">VRで抱っこ中の視野を調整したい {% include icon.html name="right" %}</a>
      <a href="{{ '/install/' | relative_url }}#ui-setup">常設の操作パネルを増やすには？ {% include icon.html name="right" %}</a>
    </div>
  </section>
  {% include support.html %}
</div>
