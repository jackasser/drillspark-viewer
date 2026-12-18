<p align="right"><a href="AI.en.md">English</a></p>

# AIの作業手順を図で確認して直す

[トップ](README.md) · [エディタを開く](https://jackasser.github.io/drillspark-viewer/) · [Claude Code・Codexの設定](LOCAL.md)

Claude、ChatGPT、Geminiなど、Mermaid形式で図を書けるAIを使います。AIとの会話はいつものチャットで、図の確認と編集はDrillSpark Viewerで行います。ビューアからAIへの自動送信はありません。

## 一つの工程を開いて、作業時間の内訳を見る

[3階層の図を開く](https://jackasser.github.io/drillspark-viewer/reply.html) · [操作動画を見る](https://jackasser.github.io/drillspark-viewer/levels.mp4) · [Markdown ZIPを入手](https://jackasser.github.io/drillspark-viewer/reply.zip)

「返信案を作る」から「注文を確認」を開くと、注文を検索（1分）、発送状況を確認（3分）、到着日を確認（1分）に分かれます。時間は手入力した例です。図や工程表から、自分の作業にかかった時間を記録できます。

[設定](LOCAL.md)を済ませたClaude CodeやCodexなら、ダウンロードした `reply.zip` を `flows/` に置いて、こう頼めます。

> drillspark-localでreply.zipを開いて、返信案を作る（draft）から注文を確認（lookup）までたどってください。注文確認の中の作業を、時間が長い順に並べてください。未記入と0分は区別し、元のファイルはそのまま残してください。

チャットで相談する場合は、ZIPを展開し、必要な階層のMarkdownを渡します。1つのMermaidファイルが表すのは1階層です。階層間のつながりも含めて保存するには「Markdown ZIPを保存」を使います。

## お客様への返信、送信前に誰が確認する？

まず、いつものAIにこう頼みます。

> まだ送信せず、問い合わせにどう対応するか、作業手順を図にしてください。Mermaid形式で `reply.mmd` に保存してください。

[初稿を開く](https://jackasser.github.io/drillspark-viewer/reply-draft.html)と、返信案を作った次の工程はもう送信です。「お客様に送信」を選び、上の **＋** から「担当者が確認」を追加してみてください。[修正後の図を見る](https://jackasser.github.io/drillspark-viewer/reply.html)

**「Markdown ZIPを保存」** で図を保存し、「私が承認するまで送信しないで」と添えてAIに渡します。図は手順を共有するためのものです。送信を制限するには、エージェントやメール側で承認を設定してください。

[初稿のファイル](walkthrough/reply-draft.mmd) · [確認を加えた全体図のみ](walkthrough/reply.mmd)

## もう一つの例　見積承認の差し戻し

<picture>
  <source media="(max-width: 600px)" srcset="media/ai-mobile.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="media/ai-review.png">
  <img width="100%" src="media/ai-review.gif" alt="見積作成に戻る経路を追加する例">
</picture>

**[初稿を開く](https://jackasser.github.io/drillspark-viewer/quote-draft.html)　→　[差し戻しを加えた図を開く](https://jackasser.github.io/drillspark-viewer/quote.html)**

どちらもブラウザで編集できます。元のファイルは [draft.mmd](walkthrough/draft.mmd) と [revised.mmd](walkthrough/revised.mmd) です。

### 1. 仕事の流れを伝える

次の依頼文をコピーして、いつものAIに送ります。

```text
見積を作成し、上司が承認したら顧客に送ります。
この業務をMermaidのフローチャートにしてください。
flowchart LR で始め、工程のIDは draft、review、send にしてください。
工程名は日本語で、1行に矢印を1本ずつ書いてください。
説明やコードフェンスを付けず、.mmd に保存できるコードだけを返してください。
```

返ってきた `flowchart LR` から始まる部分をテキストファイルに保存します。ファイル名は `quote.mmd`、文字コードはUTF-8です。[エディタ](https://jackasser.github.io/drillspark-viewer/)の **「ファイルを開く」** で選択します。

### 2. 抜けている分岐を見つける

「上司が承認しなかったら、見積はどこへ戻る？」と考えてみます。初稿に戻り先がなければ、同じ会話でこう頼みます。

```text
上司の判断を「上司が承認？」というひし形の分岐にしてください。
「承認」は顧客に送付、「差し戻し」は見積を作成に戻してください。
工程IDを維持して、修正後のMermaidコード全体を返してください。
```

新しいファイル `quote-v2.mmd` に保存して開きます。「差し戻し」の矢印が **見積を作成** に戻り、承認された見積だけが顧客に届くことを確認します。


### 3. 自分の修正も次の会話に引き継ぐ

- 図や工程表で時間や備考を直したら、**「Markdown ZIPを保存」** で手元に残します。
- この例では、ZIPを展開した中の `root.md` が最新の図です。内容を確認してから、必要な部分を次の依頼に添えます。複数階層の図は子フローが別ファイルになります。
- チームに渡すときは **「HTMLで保存」** を選びます。共有前に、備考や子フローに機密情報が含まれていないか確認してください。

AIに送るデータは利用先の規約や社内ルールに従い、顧客名や金額は必要に応じて架空の値に置き換えてください。

## Claude CodeやCodexでファイルを直接編集する

[セットアップ](LOCAL.md)を済ませ、[初稿](walkthrough/draft.mmd)を `flows/draft.mmd` にコピーします。次の依頼では、MCPを通して元のファイルを残したまま新しい図を作ります。

```text
drillspark-local で draft.mmd を quote.zip に取り込み、review を「上司が承認？」という分岐に変えてください。
「承認」は send、「差し戻し」は draft につないでください。
両方の矢印の行き先を確認して、quote.html に書き出してください。
```

`flows/quote.html` を開いて確認します。ブラウザで直した内容をAIに渡すときは、更新したZIPを `flows/` に別名で保存し、その名前を伝えてください。
