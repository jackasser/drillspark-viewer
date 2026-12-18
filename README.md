<p align="right"><a href="README.en.md">English</a></p>

<h1 align="center"><img src="media/mark.svg" alt="" width="30" height="30"> DrillSpark Viewer</h1>

<p align="center">
  <strong>いつものAIと、業務フローをつくる。</strong><br>
  仕事の流れを伝えて、図で確認。気づいたことをAIと一緒に直せます。
</p>

<p align="center">
  <strong><a href="AI.md">AIと試す</a></strong> · <a href="https://jackasser.github.io/drillspark-viewer/quote.html">図を編集する</a> · <a href="CONTRIBUTING.md">開発に参加</a>
</p>

<a href="https://jackasser.github.io/drillspark-viewer/quote.html">
  <picture>
    <source media="(max-width: 600px)" srcset="media/ai-mobile.png">
    <source media="(prefers-reduced-motion: reduce)" srcset="media/ai-review.png">
    <img width="100%" src="media/ai-review.gif" alt="上司の承認後に見積を送る図をAIと作り、差し戻されたら見積作成に戻る矢印を追加する例">
  </picture>
</a>

## いつものAIに頼んでみる

> 見積を作り、上司の承認後に顧客へ送ります。この流れをMermaidのフローチャートにして、`quote.mmd` に保存できるコードだけを返してください。

Claude、ChatGPT、Geminiなど、**Mermaidを書けるAI** なら、返ってきたコードを `quote.mmd` に保存して[エディタ](https://jackasser.github.io/drillspark-viewer/)で開けます。図を見て「差し戻されたら？」と気づいたら、同じ会話で修正を頼んでみてください。

**Claude CodeやCodex** なら、MCPやCLIで手元のファイルを直接編集し、確認用のHTMLまで作れます。

[依頼文と修正前後のサンプル](AI.md) · [Claude Code・Codexの設定](LOCAL.md)

## 自分で直して、チームに渡す

図の **＋** で工程を追加。作業時間や備考は、図と工程表のどちらからでも編集できます。**「HTMLで保存」** で、受け取った人もオフラインで編集できるファイルを作れます。

[31秒で見る表と図の編集](https://jackasser.github.io/drillspark-viewer/demo.mp4) · [操作ガイド](GUIDE.md)

## コントリビューター募集中

「この操作で迷った」という[ご報告](https://github.com/jackasser/drillspark-viewer/issues/new?template=feedback-ja.yml)も歓迎します。初めての方には、次の2件がおすすめです。

- [#1　ショートカットの早見表を作る](https://github.com/jackasser/drillspark-viewer/issues/1)　ブラウザだけで参加できます。
- [#2　時間とコストの入力テストを追加する](https://github.com/jackasser/drillspark-viewer/issues/2)　テストファイル1つで完結します。

**[参加の手順](CONTRIBUTING.md)** · [募集中の作業一覧](https://github.com/jackasser/drillspark-viewer/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)

## 関連リンク

- [オフライン版](https://github.com/jackasser/drillspark-viewer/releases/latest/download/DrillSpark-Viewer.html) · [リリース一覧](https://github.com/jackasser/drillspark-viewer/releases) · [DrillSpark 本体](https://drillspark.io/ja)

[Apache-2.0 ライセンス](LICENSE) · [第三者ライセンスの表示](NOTICE)
