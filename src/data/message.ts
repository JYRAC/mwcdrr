/**
 * 応援メッセージ（SPECIAL MESSAGE セクション）。上から順に表示されます。
 * 英語が正文の場合は paragraphsEn を大きく、paragraphsJa を対訳として
 * 小さく添えます。日本語が正文の場合は paragraphsJaMain を大きく表示します。
 * 写真は public/message/ に置き、"/message/ファイル名" と指定してください。
 */
export type SupportMessage = {
  id: string;
  /** 左カラムに出す英字ラベル（1行ごとに1要素） */
  labelEn: string[];
  nameEn: string;
  nameJa: string;
  /** 英語の肩書き（署名欄） */
  titlesEn: string[];
  /** 英語正文。段落ごとに1要素 */
  paragraphsEn?: string[];
  /** 英語正文に対する日本語対訳。段落ごとに1要素 */
  paragraphsJa?: string[];
  /** 日本語正文。段落ごとに1要素 */
  paragraphsJaMain?: string[];
  /** 日本語訳のクレジット（対訳の下に小さく表示） */
  translationCredit?: string;
  /** 署名画像（背景透過）。ある場合は署名欄に表示されます */
  signature?: string;
  /** 写真（任意）。例: "/message/mizutori.jpg" */
  photo?: string;
  /** 写真のキャプション（写真がある時だけ表示） */
  photoCaption?: string;
  /** 写真の置き方。below=本文の下に横長、side=左カラムに縦長 */
  photoPosition?: "below" | "side";
};

export const messagesData: SupportMessage[] = [
  {
    id: "mizutori",
    labelEn: [
      "Former Special Representative",
      "of the UN Secretary-General",
      "for Disaster Risk Reduction",
    ],
    nameEn: "Mami Mizutori",
    nameJa: "水鳥 真美",
    titlesEn: [
      "Managing Director of AAR Japan",
      "Specially Appointed Professor and Strategic Management Advisor at Tohoku University",
    ],
    paragraphsEn: [
      "The world is surrounded by disaster risks that continue to impact all of us: earthquakes, tsunamis, climate change, COVID-19, and many more. The list is so long that at times we despair.",
      "But, there is a way out. We can stop risks from turning into disasters with better prevention and preparedness. This is the essence of disaster risk reduction, and we need to tackle the challenge through a ‘whole of society approach’ with youth at the front and centre.",
      "For this reason, the importance of the Model World Conference on Disaster Risk Reduction 2027, which will be organised by the Japan Youth Resilience Action Consortium (JYRAC), cannot be overemphasized. As the former Special Representative of the UN Secretary General for Disaster Risk Reduction, I would like to express my complete support to JYRAC and its activities.",
      "You are the generation who can implement fundamental changes in our world toward a sustainable and safe future.",
    ],
    paragraphsJa: [
      "世界は、地震、津波、気候変動、新型コロナウイルス感染症など、私たちすべてに影響を及ぼし続ける数多くの災害リスクに取り囲まれています。その数はあまりにも多く、時として私たちは絶望を感じることさえあります。",
      "しかし、そこから抜け出す道はあります。より良い予防と備えによって、リスクが災害へと転化することを防ぐことができます。",
      "これこそが防災・災害リスク削減の本質であり、私たちは若者を最前線かつ中心に据えた「社会全体でのアプローチ」によって、この課題に取り組む必要があります。",
      "だからこそ、日本若者防災復興協会（JYRAC）が主催する「模擬国連防災世界会議2027」の重要性は、いくら強調してもしすぎることはありません。",
      "元国連事務総長特別代表（防災担当）として、私はJYRACとその活動に対し、全面的な支持を表明したいと思います。",
      "皆さんこそが、持続可能で安全な未来に向けて、私たちの世界に根本的な変革をもたらすことのできる世代です。",
    ],
    translationCredit: "※日本語訳：模擬国連防災世界会議2027実行委員会",
    photo: "/message/mizutori-shiga.jpg",
    photoCaption:
      "仮設住宅団地の状況についてAAR職員から説明を受ける様子＝志賀町で2025年3月19日",
    photoPosition: "below",
  },
  {
    id: "kohri",
    labelEn: ["Mayor of Sendai"],
    nameEn: "Kazuko Kohri",
    nameJa: "郡 和子",
    titlesEn: ["Mayor of Sendai"],
    paragraphsJaMain: [
      "「模擬国連防災世界会議2027」の開催を心よりお祝い申し上げます。また、開催にあたり、主催者の皆様をはじめ関係各位のご尽力に心より敬意を表します。",
      "仙台市は2011年に発生した東日本大震災の経験と教訓を礎に、「仙台防災枠組2015－2030」の採択都市としてその理念をまちづくりに生かしながら「防災環境都市」づくりを進めてまいりました。仙台防災枠組に示されるとおり、防災には行政のみならず市民、企業、大学など多様な主体の連携が不可欠です。若い世代の皆様も震災の記憶と教訓を次の世代へつなぎ、地域の防災を支える大切な担い手です。",
      "本大会では、各国・地域の立場を踏まえながら議論を重ね、防災・減災についての理解を一層深められるものと存じます。その学びや気づきが、皆様の今後の活動へつながることを期待しています。",
      "来年10月には国連防災機関（UNDRR）主催の2027年アジア太平洋防災閣僚級会議（APMCDRR2027）が本市で開催されます。本大会を契機として、若い世代の皆様にも、防災・減災について議論するAPMCDRR2027に関心を寄せていただければ幸いです。",
      "結びに、本大会のご成功と、参加される皆様の今後ますますのご活躍を心より祈念いたします。",
    ],
    signature: "/message/kohri-signature.png",
    photo: "/message/kohri-kazuko.jpg",
    photoPosition: "side",
  },
];
