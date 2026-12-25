---
layout: manual
title: "UdonSharpで抱っこ許可を切り替える"
description: "試合参加者だけが抱っこされるように設定し、退出時に本人の選択に戻す方法。"
lead: "試合中は参加者の抱っこを許可し、観戦者の抱っこは禁止する例です。試合が終わったら、それぞれが選んでいた設定に戻せます。"
permalink: /udonsharp/
toc:
  - [setup, 本体との接続]
  - [example, 試合と観戦の切り替え]
  - [priority, 設定の優先順位]
  - [result, 戻り値と状態の確認]
---

<h2 id="setup">本体との接続</h2>

1. [ワールドに本体を1つ配置]({{ '/install/' | relative_url }}#unity-setup)します。プレイヤーごとに許可を変える場合は、ワールド全体の抱っこ許可を「個別に選択」にします。
2. ワールド側に `BattleCarryPermission.cs` を作り、下のコードを保存して、シーン内のオブジェクトに追加します。
3. Inspectorの `Carry System` 欄に、Hierarchyにある本体のルートをドラッグします。

**各プレイヤーの端末で、本人に対して呼び出します。** 試合の参加状態はワールド側で共有し、各端末で自分の役割を判定します。管理者の端末から他のプレイヤーを直接指定しても変更できません。

<h2 id="example">試合と観戦の切り替え</h2>

以下のメソッドは、ワールド側の処理から呼び出してください。参加時に `_OnLocalBattleJoin`、観戦開始時に `_OnLocalSpectatorJoin`、試合終了時や退出時に `_OnLocalBattleLeave` を使います。**設定に有効期限はありません。** 観戦者にも解除処理を実行してください。

```csharp
using UdonSharp;
using VRC.SDKBase;
using Aramaa.PlayerCarryAndThrow;

public class BattleCarryPermission : UdonSharpBehaviour
{
    public CarrySystem carrySystem;

    public void _OnLocalBattleJoin()
    {
        carrySystem.TryForceAllowCarryPermission(Networking.LocalPlayer); // 強制許可
    }

    public void _OnLocalSpectatorJoin()
    {
        carrySystem.TryForceDenyCarryPermission(Networking.LocalPlayer);  // 強制不可
    }

    public void _OnLocalBattleLeave()
    {
        carrySystem.TryClearForcedCarryPermission(Networking.LocalPlayer); // 解除：本人の選択へ戻す
    }
}
```

<h2 id="priority">設定の優先順位</h2>

- ワールド全体で許可または禁止を固定している場合は、全体の設定が優先されます。
- 個別に選べる場合、強制許可中は抱っこされるようになり、強制不可中は抱っこされなくなります。許可が無効になると、成立待ち・抱っこ中・固定中の状態を投げずに解除します。
- 強制中もメニューを開閉できますが、本人は許可を変更できません。本人の選択は保存され、強制設定を解除すると元に戻ります。適用した状態は途中参加者にも同期されます。

この例で切り替えるのは、本人が**抱っこされる**許可です。本人が抱っこする操作も含めて端末内で一時停止する場合は、`carrySystem.SetLocalCarryEnabled(false)` を使い、再開時に `true` を渡します。

<h2 id="result">戻り値と状態の確認</h2>

3つのAPIは、本人側で指定の状態になれば `true` を返します。`false` の場合は対象が `Networking.LocalPlayer` か確認してください。参加直後でプレイヤーの初期化が終わっていない場合は、初期化後に再試行します。

`CarryPlayerState` の `HasForcedCarryPermission` は強制許可と強制不可のどちらでも `true` です。`ForcedCarryPermissionMode` は解除が `0`、強制許可が `1`、強制不可が `2` です。`ForcedCarryPermission` は強制許可のときだけ `true` になります。

旧APIの `TrySetForcedCarryPermission(player, false)` は強制設定を解除します。抱っこを禁止する場合は `TryForceDenyCarryPermission` を使ってください。旧APIで `true` を渡すと強制許可になります。

[管理権限と効果音に戻る]({{ '/customize/' | relative_url }}#admin)
