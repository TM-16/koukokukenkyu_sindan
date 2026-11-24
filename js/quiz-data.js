const quizData = [
  {
    number: "Q1",
    question: "普段の買い物や外出時の「エコ意識」について、一番近いのは？",
    options: [
      { text: "エコバッグやマイボトルをほぼ毎日持ち歩いている。", points: 4 },
      { text: "たまに気が向いた時や、家にあったら持っていく。", points: 3 },
      { text: "レジ袋を買うことが多くあまり意識していない。", points: 2 },
      { text: "全く意識したことがない。", points: 1 }
    ]
  },
  {
    number: "Q2",
    question: "学校や大学で飲み物を買うとき、マイボトルを持っている。あなたなら？",
    options: [
      { text: "マイボトルを持っているので、使っている。", points: 4 },
      { text: "荷物になるので使わないこともある。", points: 3 },
      { text: "忘れないように持っていく。", points: 2 },
      { text: "飲みたいものが無いので、容器は気にしない。", points: 1 }
    ]
  },
  {
    number: "Q3",
    question: "出かける予定で、近くの場所までなら歩いて行けそう！",
    options: [
      { text: "天気が良ければ歩く。", points: 4 },
      { text: "自転車で行く。", points: 3 },
      { text: "電車やバスを使う。", points: 2 },
      { text: "車で行く。", points: 1 }
    ]
  },
  {
    number: "Q4",
    question: "スマホの充電器が壊れた。あなたなら？",
    options: [
      { text: "修理できるか調べる／専用BOXに回収してもらう。", points: 4 },
      { text: "新品を買う。", points: 3 },
      { text: "机の奥にしまう。", points: 2 },
      { text: "友達に貸し借りする。", points: 1 }
    ]
  },
  {
    number: "Q5",
    question: "家の中に使っていないものが増えてきた！",
    options: [
      { text: "売ったり寄付したりする。", points: 4 },
      { text: "まだ使えるものは誰かに譲る。", points: 3 },
      { text: "とりあえず置いておく。", points: 2 },
      { text: "まとめて捨てる。", points: 1 }
    ]
  },
  {
    number: "Q6",
    question: "「もったいない！」と思うのはどんなとき？",
    options: [
      { text: "壊れてもないのに捨てられているのを見たとき。", points: 4 },
      { text: "食べ物を残したとき。", points: 3 },
      { text: "新品に買い替えたとき。", points: 2 },
      { text: "あまり意識していない。", points: 1 }
    ]
  },
  {
    number: "Q7",
    question: "将来、自分や家族が家を建てたり買ったりする時の選択肢として「太陽光パネル」はどう思う？",
    options: [
      { text: "環境にもいいし、ぜひ自宅に設置したい！", points: 4 },
      { text: "将来の選択肢として、前向きに検討してみたい。", points: 3 },
      { text: "興味はあるけど、考えることが多そうでめんどくさそう…", points: 2 },
      { text: "特に興味はない。", points: 1 }
    ]
  },
  {
    number: "Q8",
    question: "太陽光パネルの「寿命」や「廃棄問題（2030年代問題）」について知っていますか？",
    options: [
      { text: "廃棄費用の積み立て義務化や、産業廃棄物としての適正処理ルールをある程度把握している。", points: 4 },
      { text: "廃棄問題について少し知っている。", points: 3 },
      { text: "言葉は聞いたことがあるが、自分がどう処分すればいいかは正直わからない。", points: 2 },
      { text: "全く知らなかった。", points: 1 }
    ]
  },
  {
    number: "Q9",
    question: "もし今後、自分が太陽光パネルに関わる（持つ・管理する）ことになったら？",
    options: [
      { text: "導入する最初の段階から、将来の撤去・処分費用までセットで計画を立てたい。", points: 4 },
      { text: "少し手間がかかっても、100%に近い確率でリサイクルしてくれる業者を選びたい。", points: 3 },
      { text: "リサイクルの仕組みをしっかり理解してから導入したい。", points: 2 },
      { text: "あまり意識していない。", points: 1 }
    ]
  },
  {
    number: "Q10",
    question: "太陽光パネルのリサイクルを広めるために、自分ができそうなことは？",
    options: [
      { text: "自ら行動して模範となる。", points: 4 },
      { text: "リサイクルに関する情報を調べる・伝える。", points: 3 },
      { text: "まずは自分が正しい知識を身につける。", points: 2 },
      { text: "あまり意識していない・わからない。", points: 1 }
    ]
  }
];