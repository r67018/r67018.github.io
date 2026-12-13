// デザイン・ブランド・出版・広告分野の有名書体カタログ（欧文・和文 × 2 モード = 計 40 書体）

export const CATEGORIES = {
  latin: {
    id: "latin",
    label: "欧文",
    defaultSize: 42,
    presets: [
      {
        id: "pangram",
        label: "短文",
        text: "The quick brown fox jumps over the lazy dog.",
      },
      {
        id: "chars",
        label: "特徴文字",
        text: "Aa Bb Ee Gg Jj Qq Rr Ww & 0123456789",
      },
      {
        id: "paragraph",
        label: "長文",
        text: "Typography is the craft of endowing human language with a durable visual form. Good letterforms balance proportion, rhythm, and contrast.",
      },
    ],
  },
  japanese: {
    id: "japanese",
    label: "和文",
    defaultSize: 38,
    presets: [
      {
        id: "pangram",
        label: "短文",
        text: "美しい書体は、言葉の輪郭を静かに整える。",
      },
      {
        id: "chars",
        label: "特徴文字",
        text: "永字八法 あいうえお カタカナ 明朝とゴシック 0123",
      },
      {
        id: "paragraph",
        label: "長文",
        text: "文字の形には設計者の思想が宿る。線幅の抑揚、はらいのカーブ、懐の広さを観察すると、書体ごとの個性が見えてくる。",
      },
    ],
  },
};

export const MODES = {
  famous: {
    id: "famous",
    label: "超有名なフォント",
    descriptions: {
      latin:
        "世界的なブランドロゴ・ファッション誌・書籍・ポスターで誰もが一度は目にする絶対定番。",
      japanese:
        "企業の公式書体・看板・書籍・テレビなど、日常のあらゆる場面で目にする代表的な日本語書体。",
    },
  },
  essential: {
    id: "essential",
    label: "知っておきたいフォント",
    descriptions: {
      latin:
        "映画ポスター・装丁・広告・ブランディングなど、デザインの現場で押さえておきたい名書体。",
      japanese:
        "アンチック体・装飾明朝・特太見出し・毛筆など、装丁やポスター制作で武器になる書体。",
    },
  },
};

export const FONTS = [
  // =========================================================
  // 欧文 × 超有名なフォント（10 書体）
  // =========================================================
  {
    id: "eb-garamond",
    category: "latin",
    mode: "famous",
    name: "EB Garamond",
    family: "EB Garamond",
    googleSpec: "EB+Garamond:ital,wght@0,400..800;1,400..800",
    classification: "オールドスタイル・セリフ",
    designer: "Georg Duffner（原典: Claude Garamond, 1592）",
    year: 2011,
    weightInfo: "Variable 400–800",
    usage: "書籍本文・Apple 旧スローガン・Rolex 等の高級ブランド系譜",
    previewText: "Classic Renaissance — Aa Ee Gg Qq",
    features:
      "16 世紀の活字設計家クロード・ギャラモンの名作を忠実に復刻した古典セリフ。書籍やラグジュアリー広告の王道として 400 年以上愛される骨格です。",
    watchPoints: [
      {
        glyph: "e",
        label: "高い横棒と小さな目",
        note: "上の空間（目）が小さく横棒が高いのは、ルネサンス古典セリフの象徴。",
      },
      {
        glyph: "a",
        label: "小ぶりな小文字と斜め軸",
        note: "線の細い部分が左に傾く斜めストレスで、柔らかさと気品がある。",
      },
      {
        glyph: "Q",
        label: "長く優雅に伸びる尾",
        note: "カリグラフィー由来の長い尾が、古典活字らしい品格を演出する。",
      },
    ],
    memorizeTip:
      "セリフ体の中で「小文字が小ぶり」「e の目が小さく横棒が高い」「線の太細差が穏やかで古典的」なら EB Garamond。",
  },
  {
    id: "bodoni-moda",
    category: "latin",
    mode: "famous",
    name: "Bodoni Moda",
    family: "Bodoni Moda",
    googleSpec:
      "Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900",
    classification: "モダン（ディドニ）・セリフ",
    designer: "Indestructible Type（原典: Giambattista Bodoni, 1798）",
    year: 2020,
    weightInfo: "Variable 400–900",
    usage: "VOGUE・Calvin Klein・Valentino 等のファッション誌・ラグジュアリー系譜",
    previewText: "VOGUE & Luxury — Aa Bb Oo Qq",
    features:
      "イタリアの巨匠ジャンバティスタ・ボドニによるモダンセリフの復刻。鋭い極細の水平セリフと強い太細コントラストが、ハイファッションの世界観を象徴します。",
    watchPoints: [
      {
        glyph: "O",
        label: "垂直軸の極端な太細差",
        note: "左右が太く上下が針のように細い。傾きのない真っすぐ垂直な強弱。",
      },
      {
        glyph: "T",
        label: "まっすぐ薄い直線セリフ",
        note: "付け根のカーブ（ブラケット）がほぼない、シャープな水平ヘアラインセリフ。",
      },
      {
        glyph: "Q",
        label: "端正で幾何学的な尾",
        note: "GFS Didot よりわずかに力強く、モダンで端正なシルエット。",
      },
    ],
    memorizeTip:
      "「縦画が極太・横画とセリフが針のように細い直線」のハイファッション書体。Playfair Display より幾何学的で鋭い印象なら Bodoni Moda。",
  },
  {
    id: "gfs-didot",
    category: "latin",
    mode: "famous",
    name: "GFS Didot",
    family: "GFS Didot",
    googleSpec: "GFS+Didot",
    classification: "モダン（ディドニ）・セリフ",
    designer: "Greek Font Society（原典: Firmin Didot, 1784）",
    year: 2006,
    weightInfo: "400（単一ウェイト）",
    usage: "Harper's BAZAAR・Giorgio Armani・ZARA 等のファッション・ブランド系譜",
    previewText: "Parisian Couture — Aa Ee Gg Qq",
    features:
      "フランスのディド家が確立したディドニ体の正統復刻。Bodoni と双璧をなす高級ファッション・美容・雑誌の象徴的な書体です。",
    watchPoints: [
      {
        glyph: "O",
        label: "繊細で優雅な垂直コントラスト",
        note: "Bodoni と同じ極細ヘアラインを持つが、全体がさらに軽やかで繊細。",
      },
      {
        glyph: "a",
        label: "細身で優雅な涙滴・丸端",
        note: "横幅がややスリムで、フランス活字らしい上品な気品が漂う。",
      },
      {
        glyph: "R",
        label: "しなやかに反る優美な脚",
        note: "直立した骨格に優雅なカーブが添えられ、高級ブランドロゴの佇まいになる。",
      },
    ],
    memorizeTip:
      "Bodoni と並ぶハイブランドの王道ディドニ体。単一ウェイトで極めて繊細・スリム、パリ風の軽やかな気品があれば GFS Didot。",
  },
  {
    id: "libre-baskerville",
    category: "latin",
    mode: "famous",
    name: "Libre Baskerville",
    family: "Libre Baskerville",
    googleSpec: "Libre+Baskerville:ital,wght@0,400;0,700;1,400",
    classification: "トランジショナル・セリフ",
    designer: "Impallari Type（原典: John Baskerville, 1757）",
    year: 2012,
    weightInfo: "400 / 700",
    usage: "高級ブランド・出版・知的な新聞・文芸誌（Baskerville 系譜）",
    previewText: "Editorial Authority — Aa Ee Gg Qq",
    features:
      "18 世紀英国のジョン・バスカヴィルによる名作セリフの復刻。オールドスタイルとモダンの中間に位置し、知性と信頼感を兼ね備えます。",
    watchPoints: [
      {
        glyph: "g",
        label: "下が開いた二層の g",
        note: "下ループの左下がわずかに開いて流れる、Baskerville 最大の代名詞。",
      },
      {
        glyph: "Q",
        label: "優雅に波打つ長い尾",
        note: "底部から柔らかく外へたなびく尾が知的な品格を感じさせる。",
      },
      {
        glyph: "O",
        label: "垂直に近い安定した強弱",
        note: "EB Garamond より縦横コントラストが明快で、Bodoni より温かみがある。",
      },
    ],
    memorizeTip:
      "まず小文字の「g」を見る。下ループがわずかに開いた知的なトランジショナル・セリフなら Libre Baskerville。",
  },
  {
    id: "libre-caslon-text",
    category: "latin",
    mode: "famous",
    name: "Libre Caslon Text",
    family: "Libre Caslon Text",
    googleSpec: "Libre+Caslon+Text:ital,wght@0,400;0,700;1,400",
    classification: "オールドスタイル・セリフ",
    designer: "Impallari Type（原典: William Caslon, 1722）",
    year: 2014,
    weightInfo: "400 / 700",
    usage: "米国独立宣言・英国出版・雑誌エディトリアル（Caslon 系譜）",
    previewText: "When in doubt, use Caslon — Aa Gg",
    features:
      "「迷ったら Caslon を使え」という格言を生んだ英国の伝説的活字を復刻。力強くも親しみやすい、王道のエディトリアル・セリフです。",
    watchPoints: [
      {
        glyph: "A",
        label: "頭頂にちょこんと乗るへこみ",
        note: "大文字 A の頂点がわずかに左へくぼむ Caslon ならではの味わい。",
      },
      {
        glyph: "C",
        label: "上下の両端に付く力強いセリフ",
        note: "大文字 C の上端・下端ともにしっかりしたセリフ（ハーフセリフ）が付く。",
      },
      {
        glyph: "a",
        label: "EB Garamond よりどっしりした骨格",
        note: "小文字が大きめで太みがあり、新聞や雑誌の本文で揺るがない存在感。",
      },
    ],
    memorizeTip:
      "EB Garamond より一回りどっしり力強く、Libre Baskerville よりクラシックで温かいオールドスタイルなら Libre Caslon Text。",
  },
  {
    id: "playfair-display",
    category: "latin",
    mode: "famous",
    name: "Playfair Display",
    family: "Playfair Display",
    googleSpec: "Playfair+Display:ital,wght@0,400..900;1,400..900",
    classification: "ハイコントラスト・セリフ",
    designer: "Claus Eggers Sørensen",
    year: 2011,
    weightInfo: "Variable 400–900",
    usage: "ファッション誌・コスメ・ホテル・ウェディング・カフェの見出し定番",
    previewText: "Editorial & Beauty — Aa Bb Gg Qq",
    features:
      "18 世紀末のトランジショナル〜モダン過渡期に着想を得た華やかな見出し書体。豊かな装飾性と高い視認性で、現代のデザイン全般で圧倒的に使われます。",
    watchPoints: [
      {
        glyph: "a",
        label: "丸いボールターミナル",
        note: "a・c・f・r の先端が丸玉状に膨らむ華やかな装飾がひと目で分かる。",
      },
      {
        glyph: "O",
        label: "豊かな太細コントラスト",
        note: "Bodoni よりブラケット（セリフ付け根の曲線）が柔らかく、親しみやすい華やかさ。",
      },
      {
        glyph: "Q",
        label: "くるんと巻く優美な尾",
        note: "大きく華麗にカーブする尾が雑誌タイトルらしい表情を生む。",
      },
    ],
    memorizeTip:
      "Bodoni / Didot より丸みと愛嬌があり、「a・c・r の先の丸玉（ボールターミナル）」と高い小文字が目立ったら Playfair Display。",
  },
  {
    id: "montserrat",
    category: "latin",
    mode: "famous",
    name: "Montserrat",
    family: "Montserrat",
    googleSpec: "Montserrat:ital,wght@0,100..900;1,100..900",
    classification: "ジオメトリック・サンセリフ",
    designer: "Julieta Ulanovsky",
    year: 2011,
    weightInfo: "Variable 100–900",
    usage: "ブランドロゴ・アパレル・イベントポスター・街の看板（Gotham と並ぶ定番）",
    previewText: "Brand & Signage — Aa Gg Mm Ww",
    features:
      "ブエノスアイレスの古い街角の看板に着想を得た幾何学サンセリフ。横幅がゆったり広く、ブランドロゴや見出しで抜群の存在感を放ちます。",
    watchPoints: [
      {
        glyph: "G",
        label: "はっきりした横棒（あご）",
        note: "真円に近い輪郭に水平のバーがくっきり入る幾何学的な大文字 G。",
      },
      {
        glyph: "M",
        label: "広い幅と鋭く尖る頂点",
        note: "左右に広く堂々と開き、M や W の先端が鋭く尖る。",
      },
      {
        glyph: "a",
        label: "二層の a（Poppins との違い）",
        note: "同じ幾何学サンセリフでも、a が二層なら Montserrat、一層なら Poppins。",
      },
    ],
    memorizeTip:
      "横幅がゆったり広い幾何学サンセリフ。小文字「a」が二層で「M」「W」の頂点が鋭く尖っていれば Montserrat。",
  },
  {
    id: "poppins",
    category: "latin",
    mode: "famous",
    name: "Poppins",
    family: "Poppins",
    googleSpec:
      "Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700",
    classification: "ジオメトリック・サンセリフ",
    designer: "Indian Type Foundry",
    year: 2014,
    weightInfo: "100–900",
    usage: "モダンブランドロゴ・パッケージ・広告・アプリ全般の超定番",
    previewText: "Pure Geometric — Aa Bb Oo Gg",
    features:
      "コンパスで描いたような純粋な円と直線で構成された幾何学サンセリフ。明るくモダンな印象で、現代のブランディングやパッケージの定番です。",
    watchPoints: [
      {
        glyph: "a",
        label: "一層（1 階建て）の丸い a",
        note: "上のフックがない「真円＋縦棒」の形。最も見分けやすい決定的ポイント。",
      },
      {
        glyph: "o",
        label: "ほぼ完全な真円",
        note: "o・b・d・p・q がすべて均一な線幅の真円を描く。",
      },
      {
        glyph: "g",
        label: "真円ベースの一層 g",
        note: "a も g もシンプルな一層構造で、ポップで幾何学的な統一感がある。",
      },
    ],
    memorizeTip:
      "まず小文字の「a」を見る。1 階建ての丸い「a」と真円の「o」が並んでいたら迷わず Poppins。",
  },
  {
    id: "bebas-neue",
    category: "latin",
    mode: "famous",
    name: "Bebas Neue",
    family: "Bebas Neue",
    googleSpec: "Bebas+Neue",
    classification: "コンデンスド・ディスプレイ（大文字専用）",
    designer: "常松涼一（Dharma Type）",
    year: 2010,
    weightInfo: "400（単一ウェイト）",
    usage: "Netflix 初期ロゴ・映画ポスター・スポーツ広告・雑誌カバーの超定番",
    previewText: "CINEMA POSTER & HEADLINE 0123",
    features:
      "日本人書体デザイナー常松涼一氏が生み出し、世界中で大ヒットした大文字専用の長体サンセリフ。映画・スポーツ・広告見出しの「顔」として定着しています。",
    watchPoints: [
      {
        glyph: "A",
        label: "すべて大文字（オールキャップス）",
        note: "小文字を入力してもすべて大文字で組まれる、見出し特化の潔い設計。",
      },
      {
        glyph: "O",
        label: "極端に縦長でスリムな輪郭",
        note: "左右が真っすぐ縦に落ち、文字を詰めて並べると迫力ある帯になる。",
      },
      {
        glyph: "R",
        label: "無駄のないシャープな脚",
        note: "装飾を削ぎ落としたクリーンな骨格で、ロゴやポスターで強烈に映える。",
      },
    ],
    memorizeTip:
      "「すべて大文字」かつ「極端に縦長なサンセリフ」なら即 Bebas Neue。映画ポスターやスポーツ広告の定番。",
  },
  {
    id: "roboto",
    category: "latin",
    mode: "famous",
    name: "Roboto",
    family: "Roboto",
    googleSpec: "Roboto:ital,wdth,wght@0,75..100,100..900;1,75..100,100..900",
    classification: "ネオグロテスク・サンセリフ",
    designer: "Christian Robertson",
    year: 2011,
    weightInfo: "Variable 100–900",
    usage: "Android・YouTube・Google 製品・案内サインなど日常で最も目にする定番",
    previewText: "Everyday Modern — Aa Gg Rr 0123",
    features:
      "スマートフォンや動画サービス、街のデジタルサイネージなど日常で最も目に触れる現代の定番サンセリフ。機械的骨格に自然なカーブを融合しています。",
    watchPoints: [
      {
        glyph: "R",
        label: "まっすぐ斜めに伸びる脚",
        note: "曲線ではなく直線的に右下へスッと伸びる脚が分かりやすい目印。",
      },
      {
        glyph: "g",
        label: "二層（2 階建て）の g",
        note: "下に閉じたループと右上の小さな耳がある。幾何学系（Montserrat・Poppins）とはここが違う。",
      },
      {
        glyph: "a",
        label: "やや縦長で均整の取れた二層 a",
        note: "Montserrat より横幅が締まり、ニュースや案内表示に馴染む端正な幅。",
      },
    ],
    memorizeTip:
      "超有名サンセリフの中で「二層の g」＋「まっすぐな R の脚」＋「やや締まった自然な幅」なら Roboto。",
  },

  // =========================================================
  // 欧文 × 知っておきたいフォント（10 書体）
  // =========================================================
  {
    id: "jost",
    category: "latin",
    mode: "essential",
    name: "Jost",
    family: "Jost",
    googleSpec: "Jost:ital,wght@0,100..900;1,100..900",
    classification: "ジオメトリック・サンセリフ（Futura 系譜）",
    designer: "Owen Earl（原典思想: Paul Renner / Futura, 1927）",
    year: 2017,
    weightInfo: "Variable 100–900",
    usage: "Louis Vuitton・Supreme・OMEGA・VW 等で有名な Futura の造形を学ぶ定番",
    previewText: "Futura Heritage — Aa Gg M N V W",
    features:
      "20 世紀最高峰の幾何学サンセリフ「Futura」の設計思想を現代向けに再構築した書体（旧名 Futura Renner）。高級ブランドや建築・ロゴの王道造形を学べます。",
    watchPoints: [
      {
        glyph: "a",
        label: "Futura 譲りの一層 a",
        note: "真円と直線だけで作る 1 階建ての a。高いアセンダーと相まって洗練された印象。",
      },
      {
        glyph: "A",
        label: "鋭く尖る三角形の頂点",
        note: "A・M・N・V・W の先端が平らに切られず、針のように鋭く尖る。",
      },
      {
        glyph: "j",
        label: "まっすぐ降りて曲がらない j",
        note: "余計な飾りを削いだバウハウス的な幾何学美学が細部に宿る。",
      },
    ],
    memorizeTip:
      "「一層 a」「真円の o」「A・M・N・W が鋭く尖る」Futura 譲りの王道幾何学サンセリフなら Jost。",
  },
  {
    id: "cinzel",
    category: "latin",
    mode: "essential",
    name: "Cinzel",
    family: "Cinzel",
    googleSpec: "Cinzel:wght@400..900",
    classification: "碑文セリフ（Trajan 系譜）",
    designer: "Natanael Gama",
    year: 2012,
    weightInfo: "Variable 400–900",
    usage: "映画ポスター・高級ホテル・美術館・ファンタジー作品のタイトル（Trajan 系譜）",
    previewText: "IMPERIAL ROMAN INSCRIPTION",
    features:
      "古代ローマのトラヤヌス帝記念柱の碑文（Trajan）に着想を得た威厳あるセリフ体。映画タイトルや高級ブランドのロゴで王道の「荘厳さ」を生みます。",
    watchPoints: [
      {
        glyph: "Q",
        label: "石碑に刻んだような長い尾",
        note: "ローマ碑文（キャピタリス・モヌメンタリス）の象徴である雄大な Q の尾。",
      },
      {
        glyph: "A",
        label: "すべて大文字（スモールキャップス）",
        note: "小文字も小型の大文字で組まれ、荘厳でクラシカルな見出しになる。",
      },
      {
        glyph: "O",
        label: "ゆったり広がる真円プロポーション",
        note: "現代的な縦長ではなく、古典ローマ比率に基づく堂々とした丸み。",
      },
    ],
    memorizeTip:
      "「すべて大文字のローマ碑文セリフ」＋「雄大な Q の尾」が見えたら即 Cinzel（映画ポスター定番 Trajan の系譜）。",
  },
  {
    id: "abril-fatface",
    category: "latin",
    mode: "essential",
    name: "Abril Fatface",
    family: "Abril Fatface",
    googleSpec: "Abril+Fatface",
    classification: "ファットフェイス・セリフ",
    designer: "TypeTogether",
    year: 2011,
    weightInfo: "400（極太単一ウェイト）",
    usage: "ファッション誌表紙・ポスター・広告キャッチ・エディトリアル見出し",
    previewText: "Bold Poster Headline — Aa Gg Qq",
    features:
      "19 世紀の英国・フランスの広告ポスターで使われた「ファットフェイス」を現代化した極太ディスプレイ書体。圧倒的な太さと極細ヘアラインの対比が鮮烈です。",
    watchPoints: [
      {
        glyph: "O",
        label: "極太の縦画 × 極細の横画",
        note: "ウェイト 400 の標準状態からすでに極太で、紙面を一瞬で支配する迫力。",
      },
      {
        glyph: "a",
        label: "巨大な丸玉（ボールターミナル）",
        note: "a・c・r の先端がふくよかに膨らみ、艶やかでポップな華がある。",
      },
      {
        glyph: "Q",
        label: "ボリューム満点の曲線尾",
        note: "太い塊と細い線が劇的に切り替わるポスター書体の醍醐味。",
      },
    ],
    memorizeTip:
      "標準状態からいきなり「極太＋極細ヘアライン＋大きな丸玉」の雑誌表紙系ファットフェイスなら Abril Fatface。",
  },
  {
    id: "cormorant-garamond",
    category: "latin",
    mode: "essential",
    name: "Cormorant Garamond",
    family: "Cormorant Garamond",
    googleSpec: "Cormorant+Garamond:ital,wght@0,300..700;1,300..700",
    classification: "ディスプレイ・オールドスタイル",
    designer: "Christian Thalmann",
    year: 2015,
    weightInfo: "300–700",
    usage: "ラグジュアリーブランド・ブライダル・香水・美術館ポスターの定番",
    previewText: "Delicate Luxury — Aa Ee Gg Qq",
    features:
      "Garamond に着想を得つつ、大きな見出しで最も美しく見えるよう極めて繊細に再設計されたディスプレイ書体。優美で洗練された高級感を演出します。",
    watchPoints: [
      {
        glyph: "e",
        label: "細身で繊細な古典フォルム",
        note: "通常の本文セリフより線が細く引き締まり、優雅な縦長感がある。",
      },
      {
        glyph: "R",
        label: "鋭く伸びるセリフと長い脚",
        note: "アセンダー・ディセンダーが長く、余白のある上品な組版に映える。",
      },
      {
        glyph: "a",
        label: "繊細な強弱とシャープな先端",
        note: "Lora や Fraunces より明らかに細身で、香水やブライダルのような気品がある。",
      },
    ],
    memorizeTip:
      "セリフ体の中で「一際細身で繊細・長い縦の伸び・優雅な高級感」があれば Cormorant Garamond。",
  },
  {
    id: "raleway",
    category: "latin",
    mode: "essential",
    name: "Raleway",
    family: "Raleway",
    googleSpec: "Raleway:ital,wght@0,100..900;1,100..900",
    classification: "エレガント・ジオメトリック・サンセリフ",
    designer: "Matt McInerney / Pablo Impallari",
    year: 2010,
    weightInfo: "Variable 100–900",
    usage: "ブランドロゴ・建築・ファッション・イベント見出しの定番",
    previewText: "Architectural Elegance — Ww Mm Aa",
    features:
      "もともとは極細のディスプレイ書体として設計された、上品で個性的な幾何学サンセリフ。独特の「W」がデザイナーの間で有名です。",
    watchPoints: [
      {
        glyph: "W",
        label: "中央が交差する独特の W",
        note: "2 つの V が重なってクロスする W は Raleway 最大のサイン。一発で見抜ける。",
      },
      {
        glyph: "l",
        label: "足元がわずかに跳ねる小文字 l",
        note: "単純な縦棒ではなく、右下に小さなカーブのしっぽが付く。",
      },
      {
        glyph: "a",
        label: "シャープで端正な二層 a",
        note: "Jost（一層 a）や Josefin Sans より現代的で、薄いウェイトが特に美しい。",
      },
    ],
    memorizeTip:
      "まず「W / w」を見る。真ん中で 2 本の線がクロスする交差型の W が見えたら 100% Raleway。",
  },
  {
    id: "josefin-sans",
    category: "latin",
    mode: "essential",
    name: "Josefin Sans",
    family: "Josefin Sans",
    googleSpec: "Josefin+Sans:ital,wght@0,100..700;1,100..700",
    classification: "ヴィンテージ・ジオメトリック",
    designer: "Santiago Orozco",
    year: 2010,
    weightInfo: "Variable 100–700",
    usage: "カフェ・コスメ・雑貨・1920 年代アール・デコ調ブランディング",
    previewText: "Art Deco Vintage — Aa Ee Gg Mm",
    features:
      "1920 年代の Kabel や Futura に着想を得た、ヴィンテージ感あふれる幾何学サンセリフ。小文字が低く、独特の軽やかさとレトロな上品さがあります。",
    watchPoints: [
      {
        glyph: "e",
        label: "斜めに傾いた横棒の e",
        note: "水平ではなく右上がりに傾く e のクロスバーは、Kabel 譲りの象徴的ディテール。",
      },
      {
        glyph: "a",
        label: "極端に低い小文字（エックスハイト）",
        note: "大文字に対して小文字がかなり小さく、レトロで優雅なリズムを生む。",
      },
      {
        glyph: "M",
        label: "鋭く尖るアール・デコ風の頂点",
        note: "Jost より軽やかで装飾的なヴィンテージ感が漂う。",
      },
    ],
    memorizeTip:
      "幾何学サンセリフで「小文字 e の横棒が右上がりに傾いている」＋「小文字がとても低い」なら Josefin Sans。",
  },
  {
    id: "oswald",
    category: "latin",
    mode: "essential",
    name: "Oswald",
    family: "Oswald",
    googleSpec: "Oswald:wght@200..700",
    classification: "コンデンスド・ゴシック",
    designer: "Vernon Adams",
    year: 2011,
    weightInfo: "Variable 200–700",
    usage: "新聞見出し・スポーツ・音楽ポスター・雑誌タイトル（Alternate Gothic 系）",
    previewText: "Condensed News & Sport — Aa Oo Gg",
    features:
      "クラシックな新聞・ポスター書体 Alternate Gothic をデジタル向けに再設計した長体サンセリフ。小文字も揃う実用的なコンデンスドの定番です。",
    watchPoints: [
      {
        glyph: "O",
        label: "極端に縦長・直線的な側面",
        note: "左右の線がほぼ垂直に落ちる狭い横幅。他書体より明らかにスリム。",
      },
      {
        glyph: "a",
        label: "小文字も使える長体（Bebas との違い）",
        note: "Bebas Neue と違い小文字がしっかりあり、a は二層、g は一層。",
      },
      {
        glyph: "e",
        label: "縦に長い狭いカウンター",
        note: "狭いスペースに見出しを力強く詰め込めるポスター向きの骨格。",
      },
    ],
    memorizeTip:
      "知っておきたいモードの中で「圧倒的に細長いコンデンスド・サンセリフ（小文字あり）」なら即 Oswald。",
  },
  {
    id: "arvo",
    category: "latin",
    mode: "essential",
    name: "Arvo",
    family: "Arvo",
    googleSpec: "Arvo:ital,wght@0,400;0,700;1,400;1,700",
    classification: "ジオメトリック・スラブセリフ",
    designer: "Anton Koovit",
    year: 2010,
    weightInfo: "400 / 700",
    usage: "看板・雑誌見出し・スポーツ・アウトドア・クラフト系ブランド（Rockwell 系譜）",
    previewText: "Geometric Slab Serif — Aa Hh Rr",
    features:
      "Rockwell や Clarendon に連なる、均等な厚みの四角いスラブ（板状）セリフ書体。力強く親しみやすい、ポスターや見出しの重要ジャンルです。",
    watchPoints: [
      {
        glyph: "H",
        label: "四角く均等な板状セリフ",
        note: "足元に長方形のブロックのような分厚いスラブセリフがしっかり付く。",
      },
      {
        glyph: "O",
        label: "ほぼ均一な線幅（低コントラスト）",
        note: "Abril や Cormorant と違い、縦画と横画の太さの差がほとんどない。",
      },
      {
        glyph: "a",
        label: "幾何学的で力強い骨格",
        note: "丸みのあるボウルと直線的な板セリフの組み合わせがモダンで実直。",
      },
    ],
    memorizeTip:
      "「線幅がほぼ均一」＋「四角く分厚い板状セリフ（スラブ）」が見えたら即 Arvo。",
  },
  {
    id: "lora",
    category: "latin",
    mode: "essential",
    name: "Lora",
    family: "Lora",
    googleSpec: "Lora:ital,wght@0,400..700;1,400..700",
    classification: "カリグラフィック・セリフ",
    designer: "Cyreal",
    year: 2011,
    weightInfo: "Variable 400–700",
    usage: "雑誌記事・ブランドストーリー・エッセイ・書籍エディトリアル定番",
    previewText: "Contemporary Editorial — Aa Ee Gg",
    features:
      "筆致を感じさせる柔らかなカーブと端正なセリフを組み合わせた現代的セリフ体。上品で読みやすく、エディトリアルデザインの定番として広く使われます。",
    watchPoints: [
      {
        glyph: "a",
        label: "筆で払ったような涙滴の先端",
        note: "Abril のような大きな丸玉ではなく、滑らかで落ち着いた涙滴型。",
      },
      {
        glyph: "g",
        label: "伸びやかなカリグラフィー曲線",
        note: "左右非対称の柔らかなカーブが、現代的で知的な温かみを生む。",
      },
      {
        glyph: "e",
        label: "本文向けの自然な太さと強弱",
        note: "Cormorant より本文向きにしっかり太く、Fraunces より端正でクセが少ない。",
      },
    ],
    memorizeTip:
      "セリフ体の中で「最もバランス良く端正で、Cormorant よりしっかり、Fraunces より素直」な現代エディトリアル書体なら Lora。",
  },
  {
    id: "fraunces",
    category: "latin",
    mode: "essential",
    name: "Fraunces",
    family: "Fraunces",
    googleSpec: "Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900",
    classification: "ソフト・オールドスタイル・セリフ",
    designer: "Undercase Type",
    year: 2020,
    weightInfo: "Variable 100–900",
    usage: "クラフト食品・コスメ・現代パッケージ・カフェロゴ（Cooper Black / Windsor 系譜）",
    previewText: "Soft Retro Branding — Aa Bb Gg Qq",
    features:
      "Cooper Black や Windsor といった愛嬌ある名作ソフトセリフの系譜を引く現代書体。丸みを帯びたセリフと温かな揺らぎが、近年のブランディングで大流行しています。",
    watchPoints: [
      {
        glyph: "a",
        label: "ぽってり丸みを帯びたソフトな曲線",
        note: "セリフの角が尖らずふっくら丸まっており、温かく愛嬌がある。",
      },
      {
        glyph: "e",
        label: "表情豊かな揺らぎとコントラスト",
        note: "ウェイトを上げると Cooper Black のようなレトロでポップな迫力が出る。",
      },
      {
        glyph: "g",
        label: "ふくよかで個性的な二層 g",
        note: "端正な Lora や繊細な Cormorant と比べ、明らかに有機的で親しみやすい造形。",
      },
    ],
    memorizeTip:
      "セリフの角がふっくら丸く、レトロで温かみのある「ソフトセリフ」（太くすると Cooper Black 風）なら Fraunces。",
  },

  // =========================================================
  // 和文 × 超有名なフォント（10 書体）
  // =========================================================
  {
    id: "noto-sans-jp",
    category: "japanese",
    mode: "famous",
    name: "Noto Sans JP",
    family: "Noto Sans JP",
    googleSpec: "Noto+Sans+JP:wght@100..900",
    classification: "標準角ゴシック体",
    designer: "Google · Adobe",
    year: 2014,
    weightInfo: "Variable 100–900",
    usage: "Web・アプリ・印刷・映像字幕まで幅広く使われる標準角ゴシック（源ノ角ゴシック系）",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "国内外のあらゆる媒体で最も広く使われる定番角ゴシック。クセが少なく均整の取れた字形が、和文ゴシックを見分ける基準になります。",
    watchPoints: [
      {
        glyph: "あ",
        label: "基準になる標準かな",
        note: "懐が適度に広く、Zen Kaku Gothic New よりわずかにふっくらした均整。",
      },
      {
        glyph: "永",
        label: "均一で素直な角ゴシック",
        note: "装飾のない直線的な先端で、ウェイト 100–900 を滑らかに変化させられる。",
      },
      {
        glyph: "が",
        label: "調和重視の自然な濁点",
        note: "BIZ UDPGothic ほど濁点が強調されず、全体になじむバランス。",
      },
    ],
    memorizeTip:
      "角ゴシックの基準。「クセがなく見慣れた標準バランス＋100〜900 まで滑らかに太さが変わる」なら Noto Sans JP。",
  },
  {
    id: "noto-serif-jp",
    category: "japanese",
    mode: "famous",
    name: "Noto Serif JP",
    family: "Noto Serif JP",
    googleSpec: "Noto+Serif+JP:wght@200..900",
    classification: "標準明朝体",
    designer: "Google · Adobe",
    year: 2017,
    weightInfo: "Variable 200–900",
    usage: "書籍・記事・企業サイト・広告全般の定番明朝（源ノ明朝系）",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "モダンで端正な標準明朝体。横画とうろこのバランスが現代的に整理され、画面でも紙面でも安定した読みやすさを持ちます。",
    watchPoints: [
      {
        glyph: "永",
        label: "整った現代的なうろこ",
        note: "均質に整理された三角うろこ。BIZ UDPMincho より横画が繊細で細い。",
      },
      {
        glyph: "あ",
        label: "漢字と大きさが揃うモダンかな",
        note: "Shippori Mincho ほど小ぶり・古典的ではなく、すっきり現代的な大きさ。",
      },
      {
        glyph: "明",
        label: "広く均整の取れた懐",
        note: "200〜900 のウェイト変化が滑らかで、記事から見出しまで万能に使える。",
      },
    ],
    memorizeTip:
      "明朝体 3 種のうち「横画はしっかり細く、かなは古典すぎず現代的で均整がある」なら Noto Serif JP。",
  },
  {
    id: "biz-udpgothic",
    category: "japanese",
    mode: "famous",
    name: "BIZ UDPGothic",
    family: "BIZ UDPGothic",
    googleSpec: "BIZ+UDPGothic:wght@400;700",
    classification: "UD ゴシック体",
    designer: "モリサワ",
    year: 2018,
    weightInfo: "400 / 700",
    usage: "Windows 標準搭載・自治体・ビジネス資料・公共サインの超定番",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "国内最大手フォントメーカー・モリサワが開発したユニバーサルデザイン（UD）ゴシック。誤読しにくさと視認性を最優先した実直な設計です。",
    watchPoints: [
      {
        glyph: "が",
        label: "大きくはっきりした濁点",
        note: "濁点・半濁点が大きく離れて配置され、小サイズでも判読しやすい。",
      },
      {
        glyph: "永",
        label: "広く開いた懐と隙間",
        note: "画同士の間隔にゆとりがあり、文字が黒く潰れにくい UD 構造。",
      },
      {
        glyph: "あ",
        label: "端正で機能的な UD かな",
        note: "はらいの端がすっきり切られ、ビジネス資料らしい誠実な印象。",
      },
    ],
    memorizeTip:
      "角ゴシックで「懐が広く、濁点がはっきり大きく、機能的で実直な印象（400 / 700）」なら BIZ UDPGothic。",
  },
  {
    id: "biz-udpmincho",
    category: "japanese",
    mode: "famous",
    name: "BIZ UDPMincho",
    family: "BIZ UDPMincho",
    googleSpec: "BIZ+UDPMincho:wght@400;700",
    classification: "UD 明朝体",
    designer: "モリサワ",
    year: 2018,
    weightInfo: "400 / 700",
    usage: "Windows 標準搭載・プレゼン・公共案内・画面向け文書の定番 UD 明朝",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "モリサワによるユニバーサルデザイン明朝。従来の明朝体より横画を太めに設計し、画面や小さいサイズでもかすれにくくしています。",
    watchPoints: [
      {
        glyph: "永",
        label: "太めに設計された横画",
        note: "Noto Serif JP や Shippori Mincho より横線がはっきり太く、縦横差が穏やか。",
      },
      {
        glyph: "あ",
        label: "うろこ・装飾を抑えたかな",
        note: "過度な装飾を削ぎ落とし、視認性を優先した明快なフォルム。",
      },
      {
        glyph: "が",
        label: "明瞭で大きな濁点",
        note: "明朝体ながら UD 設計らしく濁点・半濁点がくっきり見やすい。",
      },
    ],
    memorizeTip:
      "明朝体の中で「横画が明らかに太く、うろこが控えめでかすれない」のが BIZ UDPMincho の決定的な目印。",
  },
  {
    id: "line-seed-jp",
    category: "japanese",
    mode: "famous",
    name: "LINE Seed JP",
    family: "LINE Seed JP",
    googleSpec: "LINE+Seed+JP:wght@100;400;700;800",
    classification: "ブランド・コーポレート書体",
    designer: "LINE · フォントワークス",
    year: 2022,
    weightInfo: "100 / 400 / 700 / 800",
    usage: "LINE 公式ブランドフォント・現代コーポレートデザインの代表格",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "LINE が公式ブランド書体としてフォントワークスと共同開発したコーポレートフォント。幾何学的な明快さに、角をほんのり丸めた親しみやすさを併せ持ちます。",
    watchPoints: [
      {
        glyph: "永",
        label: "角にわずかな丸みのある幾何学骨格",
        note: "丸ゴシックほど丸くなく、角ゴシックほど硬くない絶妙な角の丸み。",
      },
      {
        glyph: "あ",
        label: "大きく明るく現代的なかな",
        note: "LINE のブランドロゴと同じ幾何学的なカーブと親しみやすさがある。",
      },
      {
        glyph: "の",
        label: "すっきり均整の取れたカーブ",
        note: "サイズを上げて角を見ると、ほんのり丸まった現代ブランド書体らしさが分かる。",
      },
    ],
    memorizeTip:
      "角ゴシックと丸ゴシックのちょうど中間。「幾何学的ですっきりしているのに、角がわずかに丸く親しみやすい」なら LINE Seed JP。",
  },
  {
    id: "shippori-mincho",
    category: "japanese",
    mode: "famous",
    name: "Shippori Mincho",
    family: "Shippori Mincho",
    googleSpec: "Shippori+Mincho:wght@400;500;600;700;800",
    classification: "オールド明朝体",
    designer: "Fontdasu",
    year: 2020,
    weightInfo: "400–800",
    usage: "小説・映画ポスター・エッセイ・和モダン広告で圧倒的人気の築地体明朝",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "東京築地活版製造所の五号系活字をベースにした「しっぽり明朝」。文芸書のような情緒と柔らかな品格で、近年のデザイン界で定番化しました。",
    watchPoints: [
      {
        glyph: "あ",
        label: "小ぶりで優雅なオールドかな",
        note: "漢字に対してかなが少し小ぶりで、丸みと抑揚が豊かな築地体風の字形。",
      },
      {
        glyph: "の",
        label: "筆の入りと抜きを感じる曲線",
        note: "始まりと終わりの線に温かな抑揚があり、小説の紙面のような情緒が出る。",
      },
      {
        glyph: "永",
        label: "活版印刷の温もりが残るうろこ",
        note: "Noto Serif JP より角が穏やかで、古典活字の優しい味わいが漂う。",
      },
    ],
    memorizeTip:
      "明朝体の中で「かなが少し小ぶりで情緒があり、活版印刷のような柔らかさ」があれば Shippori Mincho。",
  },
  {
    id: "m-plus-rounded-1c",
    category: "japanese",
    mode: "famous",
    name: "M PLUS Rounded 1c",
    family: "M PLUS Rounded 1c",
    googleSpec: "M+PLUS+Rounded+1c:wght@100;300;400;500;700;800;900",
    classification: "丸ゴシック体",
    designer: "森下浩司 (M+ FONTS)",
    year: 2016,
    weightInfo: "100–900",
    usage: "動画テロップ・アプリ・カフェ看板・案内表示の超定番丸ゴシック",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "日本のオープンソース書体 M+ をベースにした定番丸ゴシック。文字のふところが広く、明るくポップで親しみやすい丸みが特徴です。",
    watchPoints: [
      {
        glyph: "あ",
        label: "広い懐とコロンとした丸み",
        note: "Zen Maru Gothic より横幅・懐が広く、可愛く親しみやすい丸み。",
      },
      {
        glyph: "永",
        label: "しっかり丸い終端",
        note: "ウェイトを太くすると、丸ゴシック特有のぽってりした存在感が際立つ。",
      },
      {
        glyph: "の",
        label: "大きく開いた明るいカーブ",
        note: "動画テロップや広告でよく見かける、カジュアルで親近感のある形。",
      },
    ],
    memorizeTip:
      "丸ゴシック 2 種のうち「懐が広くコロンと明るくポップ（特に太字でぽってり）」なら M PLUS Rounded 1c。",
  },
  {
    id: "zen-kaku-gothic-new",
    category: "japanese",
    mode: "famous",
    name: "Zen Kaku Gothic New",
    family: "Zen Kaku Gothic New",
    googleSpec: "Zen+Kaku+Gothic+New:wght@300;400;500;700;900",
    classification: "モダン角ゴシック体",
    designer: "吉本嘉喜男",
    year: 2021,
    weightInfo: "300–900",
    usage: "企業ブランド・広告・雑誌見出し・ファッション系デザインの定番角ゴシック",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "すっきりと端正な現代的角ゴシック。Noto Sans JP よりやや引き締まった洗練された骨格で、都会的で軽快なリズムを作ります。",
    watchPoints: [
      {
        glyph: "あ",
        label: "やや締まった洗練かな",
        note: "Noto Sans JP や BIZ UDPGothic より懐がわずかに締まり、スタイリッシュ。",
      },
      {
        glyph: "永",
        label: "クリーンな起筆・終筆",
        note: "余計な出っ張りを抑えたシャープで直線的な角ゴシック。",
      },
      {
        glyph: "の",
        label: "軽やかで都会的なカーブ",
        note: "文章で並べると、標準ゴシックよりすっきり洗練された印象になる。",
      },
    ],
    memorizeTip:
      "角ゴシックで Noto Sans JP より「かなが少し締まって洗練され、都会的にシャープ」なら Zen Kaku Gothic New。",
  },
  {
    id: "zen-maru-gothic",
    category: "japanese",
    mode: "famous",
    name: "Zen Maru Gothic",
    family: "Zen Maru Gothic",
    googleSpec: "Zen+Maru+Gothic:wght@300;400;500;700;900",
    classification: "上品な丸ゴシック体",
    designer: "吉本嘉喜男",
    year: 2021,
    weightInfo: "300–900",
    usage: "雑貨・美容・ライフスタイル誌・パッケージの定番丸ゴシック",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "画の角や先端を自然に丸めた上品な丸ゴシック。丸みがありながらも骨格がスマートで、落ち着いた大人っぽい柔らかさを保ちます。",
    watchPoints: [
      {
        glyph: "あ",
        label: "細身でスマートな丸み",
        note: "M PLUS Rounded 1c より骨格が締まっており、上品で落ち着いた丸ゴシック。",
      },
      {
        glyph: "永",
        label: "控えめに丸められた先端",
        note: "丸みがありつつも文字の形がスマートで、子どもっぽくなりすぎない。",
      },
      {
        glyph: "の",
        label: "しなやかで優雅な曲線",
        note: "ポップさより優しさ・繊細さが前に出る丸ゴシック。",
      },
    ],
    memorizeTip:
      "丸ゴシックで「M PLUS Rounded 1c より細身で懐が締まり、上品で大人っぽい」なら Zen Maru Gothic。",
  },
  {
    id: "klee-one",
    category: "japanese",
    mode: "famous",
    name: "Klee One",
    family: "Klee One",
    googleSpec: "Klee+One:wght@400;600",
    classification: "教科書体・硬筆楷書",
    designer: "フォントワークス",
    year: 2020,
    weightInfo: "400 / 600",
    usage: "教科書・手紙・絵本・映画字幕・和雑貨パッケージの定番",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "鉛筆やペンで丁寧に書いたような手書きの温もりを持つ教科書体風フォント。自然な筆致がひと目で伝わります。",
    watchPoints: [
      {
        glyph: "あ",
        label: "手書きの筆順が伝わるかな",
        note: "硬筆で書いたような自然な入りと抜き、柔らかな傾きがある。",
      },
      {
        glyph: "永",
        label: "はね・とめ・はらいの筆致",
        note: "ゴシックでも明朝でもない、教科書体（楷書）ならではの伸びやかな運筆。",
      },
      {
        glyph: "り",
        label: "軽やかに抜ける終筆",
        note: "機械的な直線ではなく、人の手の温もりを感じる筆跡。",
      },
    ],
    memorizeTip:
      "超有名モードの中で唯一の教科書体。「はね・はらいの筆致と自然な右上がり」が見えたら即 Klee One。",
  },

  // =========================================================
  // 和文 × 知っておきたいフォント（10 書体）
  // =========================================================
  {
    id: "zen-old-mincho",
    category: "japanese",
    mode: "essential",
    name: "Zen Old Mincho",
    family: "Zen Old Mincho",
    googleSpec: "Zen+Old+Mincho:wght@400;500;600;700;900",
    classification: "オールド明朝体",
    designer: "吉本嘉喜男",
    year: 2021,
    weightInfo: "400–900",
    usage: "文芸書の装丁・高級ブランド広告・新聞見出しの正統オールド明朝",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "伝統的な金属活字の筆致を受け継ぐオールド系明朝。鋭いうろこと緊張感ある抑揚が、古典的で凛とした佇まいを作ります。",
    watchPoints: [
      {
        glyph: "永",
        label: "鋭く引き締まったうろこ",
        note: "Kaisei Decol のような丸玉はなく、伝統活字らしいシャープな三角うろこ。",
      },
      {
        glyph: "あ",
        label: "凛と端正なオールドかな",
        note: "古典的な抑揚を保ちつつ、洗練された緊張感がある。",
      },
      {
        glyph: "明",
        label: "太字でも崩れない強い抑揚",
        note: "ウェイト 400–900 まで幅広く対応し、本文から見出しまで堂々と決まる。",
      },
    ],
    memorizeTip:
      "装飾のない正統派オールド明朝。Kaisei Decol の丸玉や Kaisei Tokumin の極太感ではなく「凛と鋭い古典明朝」なら Zen Old Mincho。",
  },
  {
    id: "kaisei-decol",
    category: "japanese",
    mode: "essential",
    name: "Kaisei Decol",
    family: "Kaisei Decol",
    googleSpec: "Kaisei+Decol:wght@400;500;700",
    classification: "装飾明朝体（解星デコル）",
    designer: "Fontdasu",
    year: 2021,
    weightInfo: "400 / 500 / 700",
    usage: "カフェ・コスメ・文芸装丁・女性誌・雑貨パッケージで人気の装飾明朝",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "明朝体のうろこや線の先端に小さな丸いドット飾りをあしらったデザイン明朝「解星デコル」。レトロで可憐な華やかさが魅力です。",
    watchPoints: [
      {
        glyph: "永",
        label: "うろこの先端に付く丸い飾り",
        note: "横画の右端や払いの先にコロンとした丸玉状のドットが付く最大の目印。",
      },
      {
        glyph: "あ",
        label: "レトロで愛らしい装飾かな",
        note: "かなの起筆・終筆にも丸いアクセントがあり、アンティーク雑貨のような雰囲気。",
      },
      {
        glyph: "明",
        label: "サイズを上げると一目で分かるドット",
        note: "少し拡大して画の端を見れば、他の明朝体と瞬時に区別できる。",
      },
    ],
    memorizeTip:
      "サイズを少し上げて画の先端を見る。うろこや払いの先に「小さな丸いドット飾り」が付いていれば即 Kaisei Decol。",
  },
  {
    id: "kaisei-opti",
    category: "japanese",
    mode: "essential",
    name: "Kaisei Opti",
    family: "Kaisei Opti",
    googleSpec: "Kaisei+Opti:wght@400;500;700",
    classification: "モダン見出し明朝（解星オプティ）",
    designer: "Fontdasu",
    year: 2021,
    weightInfo: "400 / 500 / 700",
    usage: "雑誌見出し・ファッション広告・ブランドロゴ・書籍タイトル",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "伝統的な明朝体にモダンなエッジと広がりを加えた見出し明朝「解星オプティ」。洗練された広告・エディトリアルに映えます。",
    watchPoints: [
      {
        glyph: "永",
        label: "大きく伸びやかなうろことハネ",
        note: "Kaisei Decol の丸玉はなく、Zen Old Mincho よりモダンで張りのあるシルエット。",
      },
      {
        glyph: "あ",
        label: "ゆったり明るく伸びるかな",
        note: "懐が広めで軽やかな曲線を描き、広告見出しに華を添える。",
      },
      {
        glyph: "の",
        label: "しなやかで現代的な太細の対比",
        note: "Kaisei Tokumin ほど極太ではなく、上品なメリハリがある。",
      },
    ],
    memorizeTip:
      "解星シリーズ 3 種のうち「丸玉（Decol）がなく、特太（Tokumin）ほど重くない、モダンで伸びやかな見出し明朝」なら Kaisei Opti。",
  },
  {
    id: "kaisei-tokumin",
    category: "japanese",
    mode: "essential",
    name: "Kaisei Tokumin",
    family: "Kaisei Tokumin",
    googleSpec: "Kaisei+Tokumin:wght@400;500;700;800",
    classification: "特太見出し明朝（解星特太ミン）",
    designer: "Fontdasu",
    year: 2021,
    weightInfo: "400 / 500 / 700 / 800",
    usage: "書籍の帯・映画タイトル・ポスター・強いキャッチコピーの定番スタイル",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "強いインパクトを生む特太見出し明朝「解星特太ミン」。重厚な縦画と力強いうろこが、映画タイトルや書籍帯のような存在感を放ちます。",
    watchPoints: [
      {
        glyph: "永",
        label: "どっしり重厚なうろこと縦画",
        note: "ウェイトを 700–800 に上げると、圧倒的な迫力の極太明朝になる。",
      },
      {
        glyph: "明",
        label: "黒みが強く力強い漢字の塊",
        note: "Zen Old Mincho や Kaisei Opti より紙面での黒み・重厚感が強い。",
      },
      {
        glyph: "あ",
        label: "太さの中に品格を残すかな",
        note: "太くてもゴシックにならず、明朝らしい鋭い入りと抑揚が際立つ。",
      },
    ],
    memorizeTip:
      "ウェイトを 700–800 に上げてみる。書籍帯や映画ポスターのように重厚な「特太明朝」の迫力が出たら Kaisei Tokumin。",
  },
  {
    id: "shippori-antique",
    category: "japanese",
    mode: "essential",
    name: "Shippori Antique",
    family: "Shippori Antique",
    googleSpec: "Shippori+Antique",
    classification: "アンチック体",
    designer: "Fontdasu",
    year: 2021,
    weightInfo: "400（単一ウェイト）",
    usage: "漫画のセリフ・絵本・レトロ広告・見出し（和文特有の重要ジャンル）",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "「漢字はゴシック体、かなは明朝体」で組む日本独自の伝統書体・アンチック体。漫画の吹き出しや絵本で誰もが親しんでいる重要ジャンルです。",
    watchPoints: [
      {
        glyph: "永",
        label: "漢字は太めのゴシック体",
        note: "漢字部分にはうろこがなく、均一な線幅の角ゴシックになっている。",
      },
      {
        glyph: "あ",
        label: "かなは柔らかな明朝体",
        note: "漢字と対照的に、ひらがな・カタカナには明朝の抑揚と柔らかな筆致がある。",
      },
      {
        glyph: "の",
        label: "しっぽり系の小ぶりで優しいかな",
        note: "Zen Antique よりかなが柔らかく温かみがあり、絵本や漫画に馴染む。",
      },
    ],
    memorizeTip:
      "「漢字＝ゴシック、かな＝明朝」のアンチック体。Zen Antique より角や曲線が柔らかく穏やかなら Shippori Antique。",
  },
  {
    id: "zen-antique",
    category: "japanese",
    mode: "essential",
    name: "Zen Antique",
    family: "Zen Antique",
    googleSpec: "Zen+Antique",
    classification: "アンチック体",
    designer: "吉本嘉喜男",
    year: 2021,
    weightInfo: "400（単一ウェイト）",
    usage: "漫画・昭和レトロポスター・書籍見出し・和風パッケージ",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "漢字がゴシック・かなが明朝の伝統的アンチック体。Shippori Antique に比べ、よりキリッとした金属活字風の硬質感と古典味があります。",
    watchPoints: [
      {
        glyph: "永",
        label: "引き締まったゴシック漢字",
        note: "漢字はゴシック、かなは明朝というアンチック構造がひと目で分かる。",
      },
      {
        glyph: "あ",
        label: "キリッと鋭いオールド明朝かな",
        note: "Shippori Antique よりかなの起筆や折れがシャープで、古典的な緊張感がある。",
      },
      {
        glyph: "の",
        label: "メリハリの効いた伝統カーブ",
        note: "昭和レトロな印刷物や引き締まった見出しによく似合う。",
      },
    ],
    memorizeTip:
      "「漢字＝ゴシック、かな＝明朝」のアンチック体のうち、Shippori Antique より「かなの筆致がキリッとシャープで古典的」なら Zen Antique。",
  },
  {
    id: "dela-gothic-one",
    category: "japanese",
    mode: "essential",
    name: "Dela Gothic One",
    family: "Dela Gothic One",
    googleSpec: "Dela+Gothic+One",
    classification: "極太デザイン・ゴシック",
    designer: "Artakana",
    year: 2021,
    weightInfo: "400（極太単一ウェイト）",
    usage: "ポスター・SNS バナー・広告キャッチ・動画サムネイルの超定番",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "極限まで太くフラットに設計されたインパクト抜群の極太ゴシック。現代のポスター・広告キャッチコピー・動画サムネイルで絶大な人気を誇ります。",
    watchPoints: [
      {
        glyph: "永",
        label: "圧倒的な黒みと極太の直線",
        note: "標準状態から超極太で、平たい（やや横長の）力強いプロポーション。",
      },
      {
        glyph: "あ",
        label: "隙間を極限まで詰めた太かな",
        note: "RocknRoll One のような飛び跳ねた装飾はなく、重厚なブロック感がある。",
      },
      {
        glyph: "の",
        label: "どっしり安定した太帯カーブ",
        note: "1 行に並べるだけで広告ポスターの主役になる圧倒的存在感。",
      },
    ],
    memorizeTip:
      "最初から「圧倒的に超極太・やや横長でフラットなゴシック」なら即 Dela Gothic One。",
  },
  {
    id: "kiwi-maru",
    category: "japanese",
    mode: "essential",
    name: "Kiwi Maru",
    family: "Kiwi Maru",
    googleSpec: "Kiwi+Maru:wght@300;400;500",
    classification: "手書き風丸ゴシック（キウイ丸）",
    designer: "Newglyph",
    year: 2021,
    weightInfo: "300 / 400 / 500",
    usage: "カフェ・ナチュラル雑貨・女性誌・手芸・クラフト系パッケージ",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "手書きの柔らかな揺らぎを取り入れたナチュラル系丸ゴシック「キウイ丸」。ほっこりとした温かみと上品な可愛らしさが魅力です。",
    watchPoints: [
      {
        glyph: "あ",
        label: "わずかに揺らぐ手書き感",
        note: "通常の丸ゴシックより線が有機的に揺らいでおり、優しい手仕事感がある。",
      },
      {
        glyph: "永",
        label: "丸い先端と柔らかな払い",
        note: "画の角が丸く、直線の硬さが抜けたナチュラルな漢字。",
      },
      {
        glyph: "の",
        label: "のびやかでほっこりした曲線",
        note: "明朝でも極太でも毛筆でもない、柔らかく軽やかな丸ゴシック。",
      },
    ],
    memorizeTip:
      "知っておきたい和文の中で唯一の「軽やかで手書き感のある丸ゴシック」。ほっこりした雑貨・カフェ感があれば即 Kiwi Maru。",
  },
  {
    id: "yuji-syuku",
    category: "japanese",
    mode: "essential",
    name: "Yuji Syuku",
    family: "Yuji Syuku",
    googleSpec: "Yuji+Syuku",
    classification: "毛筆・楷書体（佑字 肅）",
    designer: "片岡佑之（Kinuta Font Factory）",
    year: 2021,
    weightInfo: "400（単一ウェイト）",
    usage: "日本酒ラベル・和食ブランド・老舗ロゴ・和風ポスター・年賀状",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "書家・片岡佑之氏の直筆をもとに制作された本格的な筆文字書体。凛とした品格と自然な筆の抑揚で、和食・酒ラベル・和風ブランディングに欠かせません。",
    watchPoints: [
      {
        glyph: "永",
        label: "本物の毛筆ならではの強弱とリズム",
        note: "筆圧の変化・とめ・はね・はらいが生きた、本格的な書家の筆致。",
      },
      {
        glyph: "あ",
        label: "気品ある流れるような筆かな",
        note: "均質な活字とは一線を画す、墨の勢いとリズムがある。",
      },
      {
        glyph: "の",
        label: "すっと抜ける毛筆の払い",
        note: "和風ブランドや老舗の暖簾を思わせる、凛とした佇まい。",
      },
    ],
    memorizeTip:
      "本格的な「毛筆・筆文字」の書体。墨の勢いと筆圧の強弱が見えたら即 Yuji Syuku。",
  },
  {
    id: "rocknroll-one",
    category: "japanese",
    mode: "essential",
    name: "RocknRoll One",
    family: "RocknRoll One",
    googleSpec: "RocknRoll+One",
    classification: "ポップ・ディスプレイ書体",
    designer: "フォントワークス",
    year: 2021,
    weightInfo: "400（単一ウェイト）",
    usage: "テレビテロップ・イベントポスター・音楽・エンタメ・広告見出し",
    previewText: "美しい書体は、言葉の輪郭を整える。永字八法",
    features:
      "フォントワークスによるリズム感あふれるポップ書体「ロックンロール」。元気よく跳ねる画端と勢いのある造形で、テレビやエンタメ広告で定番です。",
    watchPoints: [
      {
        glyph: "永",
        label: "勢いよく飛び出す角とハネ",
        note: "画の終端がスパッと斜めに切れたり跳ねたりする、躍動感あるポップ造形。",
      },
      {
        glyph: "あ",
        label: "リズムよく弾むポップかな",
        note: "Dela Gothic One より細身で動きがあり、楽しげでエンタメ感が強い。",
      },
      {
        glyph: "の",
        label: "勢いのある斜めカットと強弱",
        note: "テレビのバラエティテロップやライブ告知を思わせる軽快なエネルギー。",
      },
    ],
    memorizeTip:
      "Dela Gothic One ほど超極太ではなく「角が元気よく跳ねて躍動感のあるポップ・テロップ書体」なら RocknRoll One。",
  },
];

export function getFontsByPool(categoryId, modeId) {
  return FONTS.filter(
    (font) => font.category === categoryId && font.mode === modeId
  );
}

const loadedStylesheets = new Map();

export function ensureFontStylesheet(font) {
  if (typeof document === "undefined") return Promise.resolve();
  if (loadedStylesheets.has(font.id)) {
    return loadedStylesheets.get(font.id);
  }
  const promise = new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${font.googleSpec}&display=swap`;
    link.dataset.fontId = font.id;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
  loadedStylesheets.set(font.id, promise);
  return promise;
}

export async function loadFontFace(
  font,
  { text = "", weight = 400, style = "normal", timeoutMs = 4000 } = {}
) {
  await ensureFontStylesheet(font);
  if (typeof document === "undefined" || !document.fonts?.load) return;
  const descriptor = `${style} ${weight} 40px "${font.family}"`;
  try {
    await Promise.race([
      document.fonts.load(descriptor, text || undefined),
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    // 読み込みに失敗してもゲーム進行を止めない
  }
}
