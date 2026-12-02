/**
 * 水鳥真美さんからの応援メッセージ（SPECIAL MESSAGE セクション）。
 * 本文は英語が正文。日本語は対訳として小さく添えます。
 * 写真を載せる場合は public/message/ に画像を置き、photo に
 * "/message/ファイル名.jpg" と指定してください。photo がある時だけ
 * 写真と photoCaption が表示されます。
 */
export const messageData = {
  nameEn: "Mami Mizutori",
  nameJa: "水鳥 真美",
  /** 英語の肩書き（署名欄・正文どおり） */
  titlesEn: [
    "Managing Director of AAR Japan",
    "Specially Appointed Professor and Strategic Management Advisor at Tohoku University",
  ],
  /** 英語本文。段落ごとに1要素 */
  paragraphsEn: [
    "The world is surrounded by disaster risks that continue to impact all of us: earthquakes, tsunamis, climate change, COVID-19, and many more. The list is so long that at times we despair.",
    "But, there is a way out. We can stop risks from turning into disasters with better prevention and preparedness. This is the essence of disaster risk reduction, and we need to tackle the challenge through a ‘whole of society approach’ with youth at the front and centre.",
    "For this reason, the importance of the Model World Conference on Disaster Risk Reduction 2027, which will be organised by the Japan Youth Resilience Action Consortium (JYRAC), cannot be overemphasized. As the former Special Representative of the UN Secretary General for Disaster Risk Reduction, I would like to express my complete support to JYRAC and its activities.",
    "You are the generation who can implement fundamental changes in our world toward a sustainable and safe future.",
  ],
  /** 日本語対訳。段落ごとに1要素 */
  paragraphsJa: [
    "世界は、地震、津波、気候変動、新型コロナウイルス感染症など、私たちすべてに影響を及ぼし続ける数多くの災害リスクに取り囲まれています。その数はあまりにも多く、時として私たちは絶望を感じることさえあります。",
    "しかし、そこから抜け出す道はあります。より良い予防と備えによって、リスクが災害へと転化することを防ぐことができます。",
    "これこそが防災・災害リスク削減の本質であり、私たちは若者を最前線かつ中心に据えた「社会全体でのアプローチ」によって、この課題に取り組む必要があります。",
    "だからこそ、日本若者防災復興協会（JYRAC）が主催する「模擬国連防災世界会議2027」の重要性は、いくら強調してもしすぎることはありません。",
    "元国連事務総長特別代表（防災担当）として、私はJYRACとその活動に対し、全面的な支持を表明したいと思います。",
    "皆さんこそが、持続可能で安全な未来に向けて、私たちの世界に根本的な変革をもたらすことのできる世代です。",
  ],
  /** 日本語訳のクレジット（対訳の下に小さく表示） */
  translationCredit: "※日本語訳：模擬国連防災世界会議2027実行委員会",
  /** 写真（任意）。例: "/message/mizutori.jpg" */
  photo: "/message/mizutori-shiga.jpg" as string | undefined,
  /** 写真のキャプション（写真がある時だけ表示） */
  photoCaption:
    "仮設住宅団地の状況についてAAR職員から説明を受ける様子＝志賀町で2025年3月19日",
};
