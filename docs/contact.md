---
layout: manual
title: "不具合・不明点のお問い合わせ"
nav_label: "お問い合わせ"
description: "Discordでの質問・不具合の連絡先、問い合わせチャンネルの場所と報告用テンプレート。"
lead: "ワールドで遊ぶ方も制作者の方も、Discord「あらまあ素敵なショップ」でご相談いただけます。"
nav_order: 4
permalink: /contact/
icon: chat
copy: true
---

<div class="contact-guide">
  <section>
    <h2>Discordで問い合わせる</h2>
    <ol>
      <li>下のボタンからサーバーに参加します。</li>
      <li>チャンネル一覧で「交流・お問い合わせ」を開きます。</li>
      <li><strong>「📩┃問い合わせ┃」</strong>に質問や不具合の内容を投稿してください。</li>
    </ol>
    <a class="button play" href="{{ site.discord_url }}" target="_blank" rel="noopener noreferrer">Discordを開く（別タブ） {% include icon.html name="external" %}</a>
    <p>質問は短い文章だけでも大丈夫です。不具合の報告には、下のテンプレートをご利用ください。</p>
  </section>
  {% include shot.html file="discord-contact.webp" w=322 h=472 alt="Discordの「交流・お問い合わせ」の下にある「問い合わせ」チャンネル" caption="画像を選ぶと別タブで拡大できます。" %}
</div>

## 不具合の報告テンプレート

分かる項目だけ残してお使いください。スクリーンショットやエラーの内容があると、状況を確認しやすくなります。個人情報やほかの人の名前など、公開したくない情報は隠してください。

<div class="report">
  <pre id="report-text">【起きたこと】
【期待していた動き】
【再現する手順】
【モード】
【環境】Desktop／PCVR／Quest／モバイルなど
【ギミックのバージョン】
【制作者の方】Unity・Worlds SDKのバージョン
【導入方法】
【エラー表示・画像など】</pre>
  {% include copy.html target="report-text" label="テンプレートをコピー" %}
</div>

ギミックのバージョンはワールド内の操作パネル下部にある「v」から始まる番号です。制作者の方は、Unityで本体を選択し、Inspectorからも確認できます。

<div class="related">
  <a href="{{ '/play/' | relative_url }}#trouble">遊ぶときに困ったら {% include icon.html name="right" %}</a>
  <a href="{{ '/install/' | relative_url }}">導入・更新の手順 {% include icon.html name="right" %}</a>
</div>
