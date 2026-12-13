---
layout: manual
title: "生成AIの利用について"
description: "VRChatの「だこちてワールド」で使っている、だこちてギミック【ワールド版】の制作における生成AIの利用例。"
lead: "VRChatの「だこちてワールド」で使っている、だこちてギミック【ワールド版】の制作における生成AIの利用例です。"
permalink: /ai-usage/
---

## 制作での利用例

- **画像素材（AI Assets）**　ワールド内の操作パネルに表示する、VRコントローラーのスティック操作などのイラストの作成・編集に使用しました。
- **コード（AI Code）**　抱っこの動作などを制御するUdonSharpスクリプトの一部の実装・修正に、生成AIの支援を利用しました。
- **その他（Other AI）**　ギミックの開発時に、テストの作成や動作検証の補助に使用しました。

## ご自身のワールドに導入する方へ

ワールドのアップロード前に、同梱のイラストやスクリプトを含め、実際に使う素材・コードとご自身の制作工程を確認してください。Worlds SDK 3.10.7以降では、Builderタブの「Description」の下にある「AI Usage」で、該当する項目をすべて選択します。

{% include shot.html file="vrchat-sdk-ai-usage.webp" w=561 h=539 small=true alt="VRChat SDKのBuilderタブ。Descriptionの下にあるAI Usage欄で、だこちてワールドのAI Assets、AI Code、Other AIを選択した例。" caption="だこちてワールドの入力例です。画像を選ぶと別タブで拡大できます。" %}

詳細欄「AI Usage Details」は任意です。既存ワールドでは、アップロード前に「Save Changes」で選択内容を保存します。詳しくは[VRChat公式のAI利用開示ガイド（英語）](https://creators.vrchat.com/worlds/ai-usage-disclosure/)をご覧ください。
