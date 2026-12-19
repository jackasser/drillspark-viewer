<p align="right"><a href="README.en.md">English</a></p>

<h1 align="center"><img src="media/mark.svg" alt="" width="30" height="30"> DrillSpark Viewer</h1>

<p align="center">
  <strong>Claude CodeやCodexと業務フローを作り、作業時間を集計。</strong><br>
  返信案の作成に12分。そのうち、注文の確認に5分。工程を開くと、時間の内訳までわかります。
</p>

<p align="center">
  <strong><a href="https://jackasser.github.io/drillspark-viewer/reply.html">3階層の図を試す</a></strong> · <a href="https://jackasser.github.io/drillspark-viewer/chat.mp4">▶ AIに「12分の内訳は？」と聞いてみる（28秒）</a> · <a href="AI.md">AIへの頼み方</a> · <a href="CONTRIBUTING.md">開発に参加</a>
</p>

<p align="center">
  <a href="https://jackasser.github.io/drillspark-viewer/chat.mp4">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="media/depth.png">
      <img width="420" src="media/depth.gif" alt="「返信案を作る」の中の「注文を確認」を開くと「発送状況を確認」が見える3階層の図">
    </picture>
  </a>
</p>

## 返信のどこに時間がかかる？

[図と工程表で作業時間を記録する動画（22秒）](https://jackasser.github.io/drillspark-viewer/levels.mp4)

1. [問い合わせ対応の図](https://jackasser.github.io/drillspark-viewer/reply.html)で、紫の **「返信案を作る」→「注文を確認」** の順に開きます。
2. **「発送状況を確認」** をダブルクリックして、作業時間を3分から8分に変更。「反映する」を押すと、工程表にも8分と表示されます。
3. 「注文を確認」の合計が **5分から10分** に変わります。ひとつ戻ると「返信案を作る」も **12分から17分** に更新されています。
4. **「HTMLで保存」** を押すと、3階層の図と記録した時間をまとめて持ち帰れます。

[3階層のサンプルをダウンロード](https://jackasser.github.io/drillspark-viewer/reply.zip) · [送信前に人の確認を加える動画（27秒）](https://jackasser.github.io/drillspark-viewer/agent-demo.mp4)

Claude、ChatGPT、Geminiなど、Mermaidを書けるAIに手順を `.mmd` で出してもらえば、自分の業務でも同じように図を編集してAIに返せます。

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
