<p align="right"><a href="AI.en.md">English</a></p>

# いつものAIと見積承認フローを作る

[トップ](README.md) · [エディタを開く](https://jackasser.github.io/drillspark-viewer/) · [Claude Code・Codexの設定](LOCAL.md)

Claude、ChatGPT、Geminiなど、Mermaid形式で図を書けるAIを使います。AIとの会話はいつものチャットで、図の確認と編集はDrillSpark Viewerで行います。ビューアからAIへの自動送信はありません。

**[初稿を開く](https://jackasser.github.io/drillspark-viewer/quote-draft.html)　→　[差し戻しを加えた図を開く](https://jackasser.github.io/drillspark-viewer/quote.html)**

どちらもブラウザで編集できます。元のファイルは [draft.mmd](walkthrough/draft.mmd) と [revised.mmd](walkthrough/revised.mmd) です。

## 1. 仕事の流れを伝える

次の依頼文をコピーして、いつものAIに送ります。

```text
見積を作成し、上司が承認したら顧客に送ります。
この業務をMermaidのフローチャートにしてください。
flowchart LR で始め、工程のIDは draft、review、send にしてください。
工程名は日本語で、1行に矢印を1本ずつ書いてください。
説明やコードフェンスを付けず、.mmd に保存できるコードだけを返してください。
```

返ってきた `flowchart LR` から始まる部分をテキストファイルに保存します。ファイル名は `quote.mmd`、文字コードはUTF-8です。[エディタ](https://jackasser.github.io/drillspark-viewer/)の **「ファイルを開く」** で選択します。

## 2. 抜けている分岐を見つける

「上司が承認しなかったら、見積はどこへ戻る？」と考えてみます。初稿に戻り先がなければ、同じ会話でこう頼みます。

```text
上司の判断を「上司が承認？」というひし形の分岐にしてください。
「承認」は顧客に送付、「差し戻し」は見積を作成に戻してください。
工程IDを維持して、修正後のMermaidコード全体を返してください。
```

新しいファイル `quote-v2.mmd` に保存して開きます。「差し戻し」の矢印が **見積を作成** に戻り、承認された見積だけが顧客に届くことを確認します。

![承認なら顧客に送付、差し戻しなら見積作成に戻る図](media/ai-review.png)

## 3. 自分の修正も次の会話に引き継ぐ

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
