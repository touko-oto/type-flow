// ─────────────────────────────────────────────
//  ローマ字 → かな 変換テーブル
//  各エントリ: [ローマ字パターン, かな]
//  長いパターンを先に書くこと。
// ─────────────────────────────────────────────
const ROMA_TABLE = [
  // 促音（っ）
  ['kk','っk'],['ss','っs'],['tt','っt'],['nn','っn'],
  ['hh','っh'],['mm','っm'],['yy','っy'],['rr','っr'],
  ['ww','っw'],['gg','っg'],['zz','っz'],['dd','っd'],
  ['bb','っb'],['pp','っp'],['cc','っc'],['ff','っf'],
  // 3文字
  ['sha','しゃ'],['shi','し'],['shu','しゅ'],['she','しぇ'],['sho','しょ'],
  ['chi','ち'],['tchi','っち'],['tchi','っち'],
  ['cha','ちゃ'],['chu','ちゅ'],['che','ちぇ'],['cho','ちょ'],
  ['tsu','つ'],['dzu','づ'],
  ['kya','きゃ'],['kyi','きぃ'],['kyu','きゅ'],['kye','きぇ'],['kyo','きょ'],
  ['gya','ぎゃ'],['gyi','ぎぃ'],['gyu','ぎゅ'],['gye','ぎぇ'],['gyo','ぎょ'],
  ['sya','しゃ'],['syi','しぃ'],['syu','しゅ'],['sye','しぇ'],['syo','しょ'],
  ['zya','じゃ'],['zyi','じぃ'],['zyu','じゅ'],['zye','じぇ'],['zyo','じょ'],
  ['jya','じゃ'],['jyi','じぃ'],['jyu','じゅ'],['jye','じぇ'],['jyo','じょ'],
  ['tya','ちゃ'],['tyi','ちぃ'],['tyu','ちゅ'],['tye','ちぇ'],['tyo','ちょ'],
  ['dya','ぢゃ'],['dyi','ぢぃ'],['dyu','ぢゅ'],['dye','ぢぇ'],['dyo','ぢょ'],
  ['nya','にゃ'],['nyi','にぃ'],['nyu','にゅ'],['nye','にぇ'],['nyo','にょ'],
  ['hya','ひゃ'],['hyi','ひぃ'],['hyu','ひゅ'],['hye','ひぇ'],['hyo','ひょ'],
  ['bya','びゃ'],['byi','びぃ'],['byu','びゅ'],['bye','びぇ'],['byo','びょ'],
  ['pya','ぴゃ'],['pyi','ぴぃ'],['pyu','ぴゅ'],['pye','ぴぇ'],['pyo','ぴょ'],
  ['mya','みゃ'],['myi','みぃ'],['myu','みゅ'],['mye','みぇ'],['myo','みょ'],
  ['rya','りゃ'],['ryi','りぃ'],['ryu','りゅ'],['rye','りぇ'],['ryo','りょ'],
  ['wyi','ゐ'],['wye','ゑ'],
  ['thi','てぃ'],['tha','てゃ'],['thu','てゅ'],['tho','てょ'],
  ['dhi','でぃ'],['dha','でゃ'],['dhu','でゅ'],['dho','でょ'],
  ['twu','とぅ'],['dwu','どぅ'],
  ['twa','とぁ'],['twi','とぃ'],['twe','とぇ'],['two','とぉ'],
  ['dwa','どぁ'],['dwi','どぃ'],['dwe','どぇ'],['dwo','どぉ'],
  ['lya','ぁ'],['xya','ぁ'],
  ['ltu','っ'],['xtu','っ'],['ltsu','っ'],['xtsu','っ'],
  ['lka','ヵ'],['xka','ヵ'],['lke','ヶ'],['xke','ヶ'],
  ['lwa','ゎ'],['xwa','ゎ'],
  ['la','ぁ'],['xa','ぁ'],['li','ぃ'],['xi','ぃ'],
  ['lu','ぅ'],['xu','ぅ'],['le','ぇ'],['xe','ぇ'],['lo','ぉ'],['xo','ぉ'],
  ['va','ヴぁ'],['vi','ヴぃ'],['vu','ヴ'],['ve','ヴぇ'],['vo','ヴぉ'],
  ['fa','ふぁ'],['fi','ふぃ'],['fu','ふ'],['fe','ふぇ'],['fo','ふぉ'],
  // 2文字
  ['ka','か'],['ki','き'],['ku','く'],['ke','け'],['ko','こ'],
  ['ga','が'],['gi','ぎ'],['gu','ぐ'],['ge','げ'],['go','ご'],
  ['sa','さ'],['si','し'],['su','す'],['se','せ'],['so','そ'],
  ['za','ざ'],['zi','じ'],['zu','ず'],['ze','ぜ'],['zo','ぞ'],
  ['ta','た'],['ti','ち'],['tu','つ'],['te','て'],['to','と'],
  ['da','だ'],['di','ぢ'],['du','づ'],['de','で'],['do','ど'],
  ['na','な'],['ni','に'],['nu','ぬ'],['ne','ね'],['no','の'],
  ['ha','は'],['hi','ひ'],['hu','ふ'],['he','へ'],['ho','ほ'],
  ['ba','ば'],['bi','び'],['bu','ぶ'],['be','べ'],['bo','ぼ'],
  ['pa','ぱ'],['pi','ぴ'],['pu','ぷ'],['pe','ぺ'],['po','ぽ'],
  ['ma','ま'],['mi','み'],['mu','む'],['me','め'],['mo','も'],
  ['ya','や'],['yu','ゆ'],['yo','よ'],
  ['ra','ら'],['ri','り'],['ru','る'],['re','れ'],['ro','ろ'],
  ['wa','わ'],['wi','ゐ'],['we','ゑ'],['wo','を'],
  ['ja','じゃ'],['ji','じ'],['ju','じゅ'],['je','じぇ'],['jo','じょ'],
  ['nn','ん'],['n\'','ん'],
  // 単独の母音
  ['a','あ'],['i','い'],['u','う'],['e','え'],['o','お'],
  // n（母音以外の前 / 文末）
  // 以下で動的に処理する
];

// 高速検索用に前方一致セットを作成
const ROMA_PREFIXES = new Set();
const ROMA_MAP = new Map(); // 完全一致パターン → かな
for (const [r, k] of ROMA_TABLE) {
  ROMA_MAP.set(r, k);
  for (let i = 1; i <= r.length; i++) ROMA_PREFIXES.add(r.slice(0, i));
}

// ローマ字文字列全体を {roma, kana} のユニット配列に貪欲変換する
function romaToUnits(roma) {
  const units = [];
  let i = 0;
  while (i < roma.length) {
    // 特殊処理: 'n' の後が母音/n以外、または文末の場合 → ん
    if (roma[i] === 'n') {
      const next = roma[i+1];
      if (!next || (!'aiueoyn'.includes(next))) {
        units.push({ roma: 'n', kana: 'ん' });
        i++; continue;
      }
    }
    // 最長一致で貪欲に変換
    let matched = false;
    for (let len = Math.min(4, roma.length - i); len >= 1; len--) {
      const chunk = roma.slice(i, i + len);
      if (ROMA_MAP.has(chunk)) {
        const kana = ROMA_MAP.get(chunk);
        // っ の前置処理: 例 'kk' → 'っk'、次のループで 'k...' を処理
        if (kana.startsWith('っ') && kana.length > 1) {
          units.push({ roma: chunk[0], kana: 'っ' });
          i++; matched = true; break;
        }
        units.push({ roma: chunk, kana });
        i += len; matched = true; break;
      }
    }
    if (!matched) {
      // そのまま通す（スペースや記号など）
      units.push({ roma: roma[i], kana: roma[i] });
      i++;
    }
  }
  return units;
}

// ─────────────────────────────────────────────
//  文章プール
// ─────────────────────────────────────────────
const SENTENCES = {
  ja: [
    { kana: 'にほんごのたいぴんぐをれんしゅうしましょう', roma: 'nihongono taipinguo renshuu shimashou' },
    { kana: 'はやくせいかくにうつことがたいせつです',     roma: 'hayaku seikakuni utsu kotoga taisetsu desu' },
    { kana: 'まいにちれんしゅうをかさねることがたいせつ', roma: 'mainichi rennshuuwo kasaneru kotoga taisetsu' },
    { kana: 'ほーむぽじしょんをいしきしてみましょう',     roma: 'ho-mupojishonnwo ishiki shite mimashou' },
    { kana: 'せいかくさをたもちながらすぴーどをあげよう', roma: 'seikakusawo tamochi nagara supi-dowo ageyou' },
    { kana: 'けいぞくはちからなり まいにちがんばろう',   roma: 'keizokuha chikara nari mainichi ganbarou' },
    { kana: 'ゆびのうごきをなめらかにするれんしゅう',    roma: 'yubino ugokiwo namerakani suru rennshu' },
    { kana: 'おはようございます きょうもいいてんきですね', roma: 'ohayougozaimasu kyoumoiitennkidesune' },
    { kana: 'こんにちはおげんきですか', roma: 'konnnichihaogennkidesuka' },
    { kana: 'おやすみなさいよいゆめを', roma: 'oyasuminasaiyoiyumewo' },
    { kana: 'いただきます ごちそうさまでした', roma: 'itadakimasu gochisousamadeshita' },
    { kana: 'ただいま おかえりなさい', roma: 'tadaima okaerinasai' },
    { kana: 'はじめまして どうぞよろしくおねがいします', roma: 'hajimemashite douzoyoroshikuonegaishimasu' },
    { kana: 'ありがとうございます たすかりました', roma: 'arigatougozaimasu tasukarimashita' },
    { kana: 'すみません ちょっとよろしいですか', roma: 'sumimasenn chottoyoroshiidesuka' },
    { kana: 'おつかれさまでした きょうもがんばりましたね', roma: 'otsukaresamadeshita kyoumogannbarimashitane' },
    { kana: 'きょうはあめがふっています かさをもってでかけましょう', roma: 'kyouhaamegafutteimasu kasawomottedekakemashou' },
    { kana: 'はるになるとさくらのはながさきます', roma: 'haruninarutosakuranohanagasakimasu' },
    { kana: 'なつはうみへいくのがたのしみです', roma: 'natsuhaumiheikunogatanoshimidesu' },
    { kana: 'あきはもみじがきれいなきせつです', roma: 'akihamomijigakireinakisetsudesu' },
    { kana: 'ふゆはゆきがつもってさむくなります', roma: 'fuyuhayukigatsumottesamukunarimasu' },
    { kana: 'かぜがつよいのでぼうしがとばれそうです', roma: 'kazegatsuyoinodeboushigatobaresoudesu' },
    { kana: 'そらにきれいなにじがかかっています', roma: 'soranikireinanijigakakatteimasu' },
    { kana: 'たいふうがちかづいているのでちゅういしましょう', roma: 'taifuugachikaduiteirunodechuuishimashou' },
    { kana: 'あさはひえるのであたたかいふくをきてください', roma: 'asahahierunodeatatakaifukuwokitekudasai' },
    { kana: 'あさごはんはぱんとたまごをたべました', roma: 'asagohannhapanntotamagowotabemashita' },
    { kana: 'ひるごはんはらーめんをちゅうもんしました', roma: 'hirugohannhara-mennwochuumonnshimashita' },
    { kana: 'ばんごはんはかぞくみんなでたべるのがすきです', roma: 'banngohannhakazokuminnnadetaberunogasukidesu' },
    { kana: 'このけーきはとてもあまくておいしいです', roma: 'konoke-kihatotemoamakuteoishiidesu' },
    { kana: 'やさいをたくさんたべるとからだにいいです', roma: 'yasaiwotakusanntaberutokaradaniiidesu' },
    { kana: 'おちゃをのみながらほんをよむのがしゅみです', roma: 'ochawonominagarahonnwoyomunogashumidesu' },
    { kana: 'すしやさしみはにほんのだいひょうてきなりょうりです', roma: 'sushiyasashimihanihonnnodaihyoutekinaryouridesu' },
    { kana: 'からいたべものがすきなひともいます', roma: 'karaitabemonogasukinahitomoimasu' },
    { kana: 'あついひにはひやしちゅうかがさいこうです', roma: 'atsuihinihahiyashichuukagasaikoudesu' },
    { kana: 'いぬとねこはにんきのどうぶつです', roma: 'inutonekohaninnkinodoubutsudesu' },
    { kana: 'うさぎはみみがながくてかわいいです', roma: 'usagihamimiganagakutekawaiidesu' },
    { kana: 'ぱんだはささをたべるのがすきです', roma: 'panndahasasawotaberunogasukidesu' },
    { kana: 'とりがそらをじゆうにとんでいます', roma: 'torigasorawojiyuunitonndeimasu' },
    { kana: 'さかなはみずのなかをすいすいすすみます', roma: 'sakanahamizunonakawosuisuisusumimasu' },
    { kana: 'やまにはたくさんのどうぶつがすんでいます', roma: 'yamanihatakusannnodoubutsugasunndeimasu' },
    { kana: 'もりのなかでことりのなきごえがきこえます', roma: 'morinonakadekotorinonakigoegakikoemasu' },
    { kana: 'ぞうはとてもおおきいどうぶつです', roma: 'zouhatotemoookiidoubutsudesu' },
    { kana: 'かめはゆっくりとあるくいきものです', roma: 'kamehayukkuritoarukuikimonodesu' },
    { kana: 'しゅうまつはよくほんをよみます', roma: 'shuumatsuhayokuhonnwoyomimasu' },
    { kana: 'やきゅうやさっかーをみるのがすきです', roma: 'yakyuuyasakka-womirunogasukidesu' },
    { kana: 'おんがくをききながらさんぽをします', roma: 'onngakuwokikinagarasannpowoshimasu' },
    { kana: 'えをかくことがとくいです', roma: 'ewokakukotogatokuidesu' },
    { kana: 'やまでてんとをはってきゃんぷをします', roma: 'yamadetenntowohattekyannpuwoshimasu' },
    { kana: 'すいえいはぜんしんをつかううんどうです', roma: 'suieihazennshinnwotsukauunndoudesu' },
    { kana: 'しゃしんをとるのがしゅみです', roma: 'shashinnwotorunogashumidesu' },
    { kana: 'げーむをするとじかんをわすれてしまいます', roma: 'ge-muwosurutojikannwowasureteshimaimasu' },
    { kana: 'りょこうにいっておんせんにはいりたいです', roma: 'ryokouniitteonnsennnihairitaidesu' },
    { kana: 'がっこうでにほんごをならっています', roma: 'gakkoudenihonngowonaratteimasu' },
    { kana: 'としょかんでしずかにべんきょうします', roma: 'toshokanndeshizukanibennkyoushimasu' },
    { kana: 'せんせいのせつめいをよくききましょう', roma: 'sennseinosetsumeiwoyokukikimashou' },
    { kana: 'たいいくのじゅぎょうでながいきょりをはしりました', roma: 'taiikunojugyoudenagaikyoriwohashirimashita' },
    { kana: 'しゅくだいをわすれないようにしましょう', roma: 'shukudaiwowasurenaiyounishimashou' },
    { kana: 'しけんのまえにはしっかりふくしゅうします', roma: 'shikennnomaenihashikkarifukushuushimasu' },
    { kana: 'としょかんでめずらしいほんをみつけました', roma: 'toshokanndemezurashiihonnwomitsukemashita' },
    { kana: 'くらすのみんなとなかよくすごしています', roma: 'kurasunominnnatonakayokusugoshiteimasu' },
    { kana: 'かていでのがくしゅうじかんもたいせつです', roma: 'kateidenogakushuujikannmotaisetsudesu' },
    { kana: 'あさからぱそこんでしごとをしています', roma: 'asakarapasokonndeshigotowoshiteimasu' },
    { kana: 'たいせつなめーるをかくにんしてください', roma: 'taisetsuname-ruwokakuninnshitekudasai' },
    { kana: 'かいぎはごごさんじからはじまります', roma: 'kaigihagogosannjikarahajimarimasu' },
    { kana: 'しんしょうひんのきかくをかんがえています', roma: 'shinnshouhinnnokikakuwokanngaeteimasu' },
    { kana: 'いんたーねっとでじょうほうをしらべます', roma: 'innta-nettodejouhouwoshirabemasu' },
    { kana: 'あたらしいあぷりをつかってみましょう', roma: 'atarashiiapuriwotsukattemimashou' },
    { kana: 'でーたをばっくあっぷすることがじゅうようです', roma: 'de-tawobakkuappusurukotogajuuyoudesu' },
    { kana: 'ぷろぐらむのばぐをしゅうせいしました', roma: 'puroguramunobaguwoshuuseishimashita' },
    { kana: 'りもーとわーくがふえてきました', roma: 'rimo-towa-kugafuetekimashita' },
    { kana: 'ちりもつもればやまとなる', roma: 'chirimotsumorebayamatonaru' },
    { kana: 'いそがばまわれ', roma: 'isogabamaware' },
    { kana: 'じゅうにんといろ', roma: 'juuninntoiro' },
    { kana: 'ねこにこばんをあげても いみがありません', roma: 'nekonikobannwoagetemo imigaarimasenn' },
    { kana: 'さるもきからおちることがあります', roma: 'sarumokikaraochirukotogaarimasu' },
    { kana: 'なくよりわらうほうがいいですね', roma: 'nakuyoriwarauhougaiidesune' },
    { kana: 'たなからぼたもちのようなはなしです', roma: 'tanakarabotamochinoyounahanashidesu' },
    { kana: 'うそもほうべんということもあります', roma: 'usomohoubenntoiukotomoarimasu' },
    { kana: 'はやおきはさんもんのとくといわれています', roma: 'hayaokihasannmonnnotokutoiwareteimasu' },
    { kana: 'けがのこうみょうということもあるものです', roma: 'keganokoumyoutoiukotomoarumonodesu' },
    { kana: 'なつやすみにかいがいりょこうへいきたいです', roma: 'natsuyasuminikaigairyokouheikitaidesu' },
    { kana: 'でんしゃでとうきょうえきまでいきます', roma: 'dennshadetoukyouekimadeikimasu' },
    { kana: 'ひこうきにのっておおさかへむかいます', roma: 'hikoukininotteoosakahemukaimasu' },
    { kana: 'うみのちかくのやどにとまりました', roma: 'uminochikakunoyadonitomarimashita' },
    { kana: 'やまのうえからのけしきはさいこうでした', roma: 'yamanouekaranokeshikihasaikoudeshita' },
    { kana: 'しんかんせんはとてもはやくてべんりです', roma: 'shinnkannsennhatotemohayakutebennridesu' },
    { kana: 'ちずをみながらまちをあるいてみました', roma: 'chizuwominagaramachiwoaruitemimashita' },
    { kana: 'おんせんにつかってゆっくりやすみました', roma: 'onnsennnitsukatteyukkuriyasumimashita' },
    { kana: 'くうこうでにゅうこくのてつづきをしました', roma: 'kuukoudenyuukokunotetsudukiwoshimashita' },
    { kana: 'でんとうてきなまちなみがのこるばしょをおとずれました', roma: 'denntoutekinamachinamiganokorubashowootozuremashita' },
    { kana: 'たいぴんぐのれんしゅうでゆびのうごきがよくなります', roma: 'taipinngunorennshuudeyubinougokigayokunarimasu' },
    { kana: 'ろーまじにゅうりょくになれるとはやくうてるようになります', roma: 'ro-majinyuuryokuninarerutohayakuuteruyouninarimasu' },
    { kana: 'がめんをみながらではなくゆびさきにいしきをむけましょう', roma: 'gamennwominagaradehanakuyubisakiniishikiwomukemashou' },
    { kana: 'みすたいぷをへらすにはせいかくせいがじゅうようです', roma: 'misutaipuwoherasunihaseikakuseigajuuyoudesu' },
    { kana: 'ぶらいんどたっちができるとさぎょうがはやくなります', roma: 'burainndotacchigadekirutosagyougahayakunarimasu' },
    { kana: 'りょうてのゆびをばらんすよくつかうことがこつです', roma: 'ryoutenoyubiwobarannsuyokutsukaukotogakotsudesu' },
    { kana: 'つづけることでたいぴんぐのじつりょくがついてきます', roma: 'tsudukerukotodetaipinngunojitsuryokugatsuitekimasu' },
    { kana: 'すこしずつでもまいにちれんしゅうをつづけましょう', roma: 'sukoshizutsudemomainichirennshuuwotsudukemashou' },
    { kana: 'じぶんのぺーすでむりなくれんしゅうしてください', roma: 'jibunnnope-sudemurinakurennshuushitekudasai' },
    { kana: 'たいぴんぐがはやくなるとさぎょうこうりつもあがります', roma: 'taipinngugahayakunarutosagyoukouritsumoagarimasu' },
  ],
  en: [
    'The quick brown fox jumps over the lazy dog.',
    'Practice makes perfect when mastering touch typing.',
    'Focus on accuracy first, then increase your speed.',
    'Keep your fingers on the home row and flow.',
    'Consistent daily practice is the fastest path forward.',
    'Every great typist started exactly where you are.',
    'Breathe steadily, relax your shoulders, let fingers flow.',
    'Typing fast is great, but typing accurately is even better.',
    'Small steps every day lead to big improvements over time.',
    'A confident typist keeps their eyes on the screen, not the keyboard.',
    'Warm up your fingers before starting a long typing session.',
    'Mistakes are simply part of the learning process.',
    'Set a timer and challenge yourself to beat your previous score.',
    'Good posture helps you type comfortably for longer periods.',
    'Speed will follow naturally once accuracy becomes a habit.',
    'Take a short break every twenty minutes to rest your hands.',
    'Pack my box with five dozen liquor jugs.',
    'How vexingly quick daft zebras jump.',
    'The five boxing wizards jump quickly.',
    'Sphinx of black quartz, judge my vow.',
    'Jackdaws love my big sphinx of quartz.',
    'A wizard\'s job is to vex chumps quickly in fog.',
    'Two driven jocks help fax my big quiz.',
    'Five quacking zephyrs jolt my wax bed.',
    'The job requires extra pluck and zeal from every young wage earner.',
    'The morning fog slowly lifted over the quiet valley.',
    'Bright sunshine filled the garden after the rain stopped.',
    'Autumn leaves drifted gently across the empty street.',
    'A cool breeze carried the scent of fresh pine trees.',
    'Snow blanketed the mountains in a soft white layer.',
    'Thunder rumbled in the distance as dark clouds gathered.',
    'The river sparkled under the warm afternoon sun.',
    'Birds sang cheerfully as the sun rose over the hills.',
    'Waves crashed steadily against the rocky shoreline.',
    'Cloud storage makes it easy to access files from anywhere.',
    'A strong password helps keep your account secure.',
    'Software updates often fix bugs and improve performance.',
    'Many people now work remotely using video calls.',
    'Artificial intelligence is changing how we solve problems.',
    'Backing up your data regularly can prevent major headaches.',
    'Smartphones have become essential tools for daily life.',
    'Open source projects rely on contributions from volunteers.',
    'A reliable internet connection is important for online work.',
    'She poured a cup of coffee before sitting down to work.',
    'The morning commute was quiet and uneventful today.',
    'He organized his desk before starting the new project.',
    'They walked the dog around the block after dinner.',
    'The kitchen smelled like fresh bread early in the morning.',
    'A short nap in the afternoon can boost your energy.',
    'Reading before bed helps many people relax and unwind.',
    'The weekend felt too short after such a busy week.',
    'She wrote a list of errands to run after lunch.',
    'Fresh basil adds a wonderful aroma to homemade pasta.',
    'The bakery down the street sells warm bread every morning.',
    'A balanced breakfast can help you focus throughout the day.',
    'Grilled vegetables make a simple and healthy side dish.',
    'Many families gather around the table for Sunday dinner.',
    'The soup simmered slowly on the stove all afternoon.',
    'A squeeze of lemon brightens up almost any dish.',
    'Homemade cookies filled the kitchen with a sweet smell.',
    'Trying new recipes is a fun way to spend a weekend.',
    'The train departed right on schedule this morning.',
    'Exploring a new city on foot reveals hidden gems.',
    'Packing light makes traveling so much easier.',
    'The airport was busy with travelers heading home for the holidays.',
    'A road trip along the coast is always memorable.',
    'Local markets are a great place to try regional food.',
    'The hotel room had a beautiful view of the mountains.',
    'Learning a few phrases in the local language helps a lot.',
    'Photos can never fully capture the beauty of a sunset.',
    'The cat stretched lazily in the warm afternoon sun.',
    'Dolphins are known for their intelligence and playful nature.',
    'A curious squirrel darted across the park path.',
    'Wolves often travel and hunt together in packs.',
    'The puppy wagged its tail excitedly at the door.',
    'Owls are most active during the quiet hours of the night.',
    'Elephants have remarkable memories and strong family bonds.',
    'The horse galloped freely across the open field.',
    'Penguins waddle on land but swim gracefully underwater.',
    'A gentle breeze ruffled the feathers of the resting birds.',
    'Actions speak louder than words.',
    'Better late than never.',
    'Practice what you preach.',
    'Every cloud has a silver lining.',
    'Don\'t count your chickens before they hatch.',
    'The early bird catches the worm.',
    'A penny saved is a penny earned.',
    'When in doubt, ask for help.',
    'Slow and steady wins the race.',
    'Out of sight, out of mind.',
    'Water covers more than seventy percent of the Earth\'s surface.',
    'Light from the sun takes about eight minutes to reach Earth.',
    'The human body contains more bacteria cells than human cells.',
    'A bolt of lightning can heat the air around it instantly.',
    'Honey never spoils if it is stored properly.',
    'The human brain generates enough electricity to power a small bulb.',
    'Sound travels faster through water than through air.',
    'Most of the oxygen we breathe comes from the ocean.',
    'A single bolt of lightning contains enough energy to toast bread.',
    'The Earth\'s core is almost as hot as the surface of the sun.',
  ]
};

// ─────────────────────────────────────────────
//  状態
// ─────────────────────────────────────────────
let lang = 'ja';
let units = [];        // [{kana, roma}] — 日本語用
let currentText = '';  // 英語用
let typed = '';        // 入力済みバッファ（日本語はローマ字、英語は直接入力）
let romaTarget = '';   // 日本語文章のローマ字全体
let unitIndex = 0;     // 完了したユニット数（日本語）
let unitBuf = '';      // 現在のユニットの入力中ローマ字（日本語）
let totalErrors = 0;
let startTime = null;
let timerInterval = null;
let finished = false;

let mode = 'single';   // 'single' | 'multi'
let sentenceCount = 5; // 複数文モード: 1回の出題数
let sentenceNum = 1;   // 複数文モード: 現在の問題番号（1始まり）
let cumKeysDone = 0;   // 直前までに完了した文章のキー入力数

function setLang(l) {
  lang = l;
  document.getElementById('btn-ja').classList.toggle('active', l === 'ja');
  document.getElementById('btn-en').classList.toggle('active', l === 'en');
  document.getElementById('mode-indicator').textContent = l === 'ja' ? 'ROMAJI MODE' : 'DIRECT MODE';
  document.getElementById('roma-display').style.display = l === 'ja' ? '' : 'none';
  resetGame();
}

function setMode(m) {
  mode = m;
  document.getElementById('btn-single').classList.toggle('active', m === 'single');
  document.getElementById('btn-multi').classList.toggle('active', m === 'multi');
  document.getElementById('count-wrap').classList.toggle('show', m === 'multi');
  document.getElementById('progress-stat').style.display = m === 'multi' ? '' : 'none';
  resetGame();
}

function setSentenceCount(v) {
  sentenceCount = Math.min(50, Math.max(1, parseInt(v, 10) || 5));
  document.getElementById('sentence-count').value = sentenceCount;
  if (mode === 'multi') resetGame();
}

function pickSentence() {
  const pool = SENTENCES[lang];
  return pool[Math.floor(Math.random() * pool.length)];
}

// ─────────────────────────────────────────────
//  描画（日本語）
// ─────────────────────────────────────────────
function renderJa() {
  const display = document.getElementById('text-display');
  let html = '';
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    let cls = 'pending';
    if (i < unitIndex) cls = 'correct';
    else if (i === unitIndex) cls = 'current';

    const kana = u.kana === ' ' ? '&nbsp;' : u.kana;
    // ヒントは先頭パターン、入力中は現在のbufを反映
    let hintRoma = u.romas[0];
    if (i === unitIndex && unitBuf) {
      // 入力済み部分を緑っぽく見せるため、残り部分だけ表示
      hintRoma = unitBuf + u.romas.find(r => r.startsWith(unitBuf))?.slice(unitBuf.length);
    }
    const romaHint = hintRoma === ' ' ? '&nbsp;' : (hintRoma || u.romas[0]);
    html += `<span class="kunit ${cls}">
      <span class="kunit-kana">${kana}</span>
      <span class="kunit-roma">${romaHint}</span>
    </span>`;
  }
  display.innerHTML = html;

  // romaji progress strip — 先頭パターンで表示
  const rd = document.getElementById('roma-display');
  const doneRoma = units.slice(0, unitIndex).map(u => u.romas[0]).join('');
  const curUnit  = unitIndex < units.length ? units[unitIndex] : null;
  const curRoma  = curUnit ? (curUnit.romas.find(r => r.startsWith(unitBuf)) || curUnit.romas[0]) : '';
  const restRoma = units.slice(unitIndex + 1).map(u => u.romas[0]).join('');
  const restInCur = curRoma.slice(unitBuf.length);
  rd.innerHTML =
    `<span class="r-done">${doneRoma}</span>` +
    `<span class="r-cur">${unitBuf}</span>` +
    `<span class="r-rest">${restInCur}${restRoma}</span>`;

  // progress bar
  const sentPct = units.length ? unitIndex / units.length : 0;
  document.getElementById('progress-fill').style.width = overallProgress(sentPct) + '%';
}

// ─────────────────────────────────────────────
//  描画（英語）
// ─────────────────────────────────────────────
function renderEn() {
  const display = document.getElementById('text-display');
  let html = '';
  for (let i = 0; i < currentText.length; i++) {
    const ch = currentText[i] === ' ' ? '&nbsp;' : currentText[i];
    let cls = 'pending';
    if (i < typed.length) cls = typed[i] === currentText[i] ? 'correct' : 'wrong';
    else if (i === typed.length) cls = 'current';
    html += `<span class="kunit ${cls}"><span class="kunit-kana" style="font-family:'JetBrains Mono',monospace;font-size:1.3rem">${ch}</span><span class="kunit-roma"></span></span>`;
  }
  display.innerHTML = html;
  const sentPct = currentText.length ? typed.length / currentText.length : 0;
  document.getElementById('progress-fill').style.width = overallProgress(sentPct) + '%';
}

function render() { lang === 'ja' ? renderJa() : renderEn(); }

// 全体の進捗（0〜100）
// 複数文モードでは完了済み文章数と現在の文章の進捗を組み合わせる
function overallProgress(sentPct) {
  if (mode === 'multi') {
    return ((sentenceNum - 1 + sentPct) / sentenceCount) * 100;
  }
  return sentPct * 100;
}

// ─────────────────────────────────────────────
//  統計
// ─────────────────────────────────────────────
// 現在入力中の文章で完了したキー入力数
function currentKeysDone() {
  if (lang === 'ja') {
    return units.slice(0, unitIndex).reduce((s, u) => s + u.romas[0].length, 0) + unitBuf.length;
  } else {
    return Array.from(typed).filter((c, i) => c === currentText[i]).length;
  }
}

function updateStats() {
  const elapsed = startTime ? (Date.now() - startTime) / 1000 : 0;
  const keysDone = cumKeysDone + currentKeysDone();

  const kpm = elapsed > 0 ? Math.round(keysDone / (elapsed / 60)) : 0;
  const acc = keysDone + totalErrors > 0
    ? Math.round((keysDone / (keysDone + totalErrors)) * 100)
    : null;

  document.getElementById('wpm-display').innerHTML  = `${kpm}<span class="stat-unit"> kpm</span>`;
  document.getElementById('acc-display').innerHTML  = acc !== null ? `${acc}<span class="stat-unit"> %</span>` : '—';
  document.getElementById('time-display').innerHTML = `${Math.round(elapsed)}<span class="stat-unit"> s</span>`;
  document.getElementById('err-display').textContent = totalErrors;
}

function updateSentenceProgressDisplay() {
  document.getElementById('sentence-progress-display').innerHTML =
    `${sentenceNum}<span class="stat-unit"> / ${sentenceCount}</span>`;
}

function showResult() {
  const elapsed = (Date.now() - startTime) / 1000;
  const keysDone = cumKeysDone;
  const kpm = Math.round(keysDone / (elapsed / 60));
  const acc = keysDone + totalErrors > 0
    ? Math.round((keysDone / (keysDone + totalErrors)) * 100)
    : 100;

  document.getElementById('res-wpm').textContent  = kpm;
  document.getElementById('res-acc').textContent  = acc + '%';
  document.getElementById('res-time').textContent = Math.round(elapsed) + 's';
  document.getElementById('res-err').textContent  = totalErrors;
  document.getElementById('result-overlay').classList.add('show');
}

function closeResult() {
  document.getElementById('result-overlay').classList.remove('show');
  resetGame();
}

// ─────────────────────────────────────────────
//  リセット
// ─────────────────────────────────────────────
// 新しい文章を選び、文章ごとの進捗をリセットする（totalErrors/cumKeysDone/
// startTime などの実行全体の状態とは分離してあるため、複数文モードで
// 次の文章に進む際にも呼び出せる）。
function loadSentence() {
  typed = ''; unitBuf = ''; unitIndex = 0;

  if (lang === 'ja') {
    units = buildUnitsFromSentence(pickSentence());
  } else {
    currentText = pickSentence();
  }
}

function resetGame() {
  clearInterval(timerInterval);
  startTime = null; finished = false;
  totalErrors = 0; cumKeysDone = 0; sentenceNum = 1;

  loadSentence();
  document.getElementById('roma-display').style.display = lang === 'ja' ? '' : 'none';

  document.getElementById('typing-input').value = '';
  document.getElementById('typing-input').disabled = false;
  document.getElementById('progress-fill').style.width = '0%';
  document.getElementById('wpm-display').innerHTML  = '0<span class="stat-unit"> kpm</span>';
  document.getElementById('acc-display').innerHTML  = '—<span class="stat-unit"> %</span>';
  document.getElementById('time-display').innerHTML = '0<span class="stat-unit"> s</span>';
  document.getElementById('err-display').textContent = '0';
  updateSentenceProgressDisplay();

  render();
  document.getElementById('typing-input').focus();
}

// ─────────────────────────────────────────────
//  かな → 複数ローマ字パターン対応テーブル
//  各エントリ: kana文字列 → [pattern1, pattern2, ...]
//  先頭パターンがヒント表示に使われる
// ─────────────────────────────────────────────
const KANA_MULTI = {
  // 単母音
  'あ':['a'],'い':['i'],'う':['u'],'え':['e'],'お':['o'],
  // か行
  'か':['ka'],'き':['ki'],'く':['ku','cu'],'け':['ke'],'こ':['ko'],
  // が行
  'が':['ga'],'ぎ':['gi'],'ぐ':['gu'],'げ':['ge'],'ご':['go'],
  // さ行
  'さ':['sa'],'し':['shi','si'],'す':['su'],'せ':['se'],'そ':['so'],
  // ざ行
  'ざ':['za'],'じ':['ji','zi'],'ず':['zu'],'ぜ':['ze'],'ぞ':['zo'],
  // た行
  'た':['ta'],'ち':['chi','ti'],'つ':['tsu','tu'],'て':['te'],'と':['to'],
  // だ行
  'だ':['da'],'ぢ':['di'],'づ':['du'],'で':['de'],'ど':['do'],
  // な行
  'な':['na'],'に':['ni'],'ぬ':['nu'],'ね':['ne'],'の':['no'],
  // は行
  'は':['ha'],'ひ':['hi'],'ふ':['fu','hu'],'へ':['he'],'ほ':['ho'],
  // ば行
  'ば':['ba'],'び':['bi'],'ぶ':['bu'],'べ':['be'],'ぼ':['bo'],
  // ぱ行
  'ぱ':['pa'],'ぴ':['pi'],'ぷ':['pu'],'ぺ':['pe'],'ぽ':['po'],
  // ま行
  'ま':['ma'],'み':['mi'],'む':['mu'],'め':['me'],'も':['mo'],
  // や行
  'や':['ya'],'ゆ':['yu'],'よ':['yo'],
  // ら行
  'ら':['ra'],'り':['ri'],'る':['ru'],'れ':['re'],'ろ':['ro'],
  // わ行
  'わ':['wa'],'を':['wo'],'ん':['nn','n'],
  // 小書き
  'っ':['ltu','xtu'],
  'ゃ':['lya','xya'],'ゅ':['lyu','xyu'],'ょ':['lyo','xyo'],
  'ぁ':['la','xa'],'ぃ':['li','xi'],'ぅ':['lu','xu'],'ぇ':['le','xe'],'ぉ':['lo','xo'],
  // 記号
  'ー':['-'],'。':['.'],'、':[','],' ':[' '],'　':[' '],

  // ── 複合かな（2文字） ──
  'きゃ':['kya'],'きゅ':['kyu'],'きょ':['kyo'],
  'ぎゃ':['gya'],'ぎゅ':['gyu'],'ぎょ':['gyo'],
  'しゃ':['sha','sya'],'しゅ':['shu','syu'],'しょ':['sho','syo'],
  'じゃ':['ja','jya','zya'],'じゅ':['ju','jyu','zyu'],'じょ':['jo','jyo','zyo'],
  'ちゃ':['cha','tya'],'ちゅ':['chu','tyu'],'ちょ':['cho','tyo'],
  'にゃ':['nya'],'にゅ':['nyu'],'にょ':['nyo'],
  'ひゃ':['hya'],'ひゅ':['hyu'],'ひょ':['hyo'],
  'びゃ':['bya'],'びゅ':['byu'],'びょ':['byo'],
  'ぴゃ':['pya'],'ぴゅ':['pyu'],'ぴょ':['pyo'],
  'みゃ':['mya'],'みゅ':['myu'],'みょ':['myo'],
  'りゃ':['rya'],'りゅ':['ryu'],'りょ':['ryo'],
  'てぃ':['thi'],'でぃ':['dhi'],
  'ふぁ':['fa'],'ふぃ':['fi'],'ふぇ':['fe'],'ふぉ':['fo'],
};

// っ + 次のかな → 子音重ねパターンを生成
function doubleConsPatterns(nextPatterns) {
  return nextPatterns.map(p => p[0] + p).filter(p => !/^[aiueo]/.test(p));
}

// Build units: kana文字列 → [{kana, romas:[...]}] の配列
function buildUnitsFromSentence(s) {
  const kana = s.kana;
  const result = [];
  let i = 0;
  while (i < kana.length) {
    // 2文字複合チェック
    const pair = kana.slice(i, i+2);
    if (KANA_MULTI[pair]) {
      result.push({ kana: pair, romas: KANA_MULTI[pair] });
      i += 2; continue;
    }
    const c = kana[i];
    // っ + 次のかな → 子音重ねパターン ＋ ltu/xtu
    if (c === 'っ' && i+1 < kana.length) {
      const nextPair   = kana.slice(i+1, i+3);
      const nextSingle = kana[i+1];
      const nextEntry  = KANA_MULTI[nextPair] || KANA_MULTI[nextSingle];
      if (nextEntry) {
        const doubled = doubleConsPatterns(nextEntry);
        const ltu = ['ltu','xtu'];
        // doubled: 例 ['kka','kku'] ; パターンが無ければ ltu 単独で確定
        result.push({ kana: c + (KANA_MULTI[nextPair] ? nextPair : nextSingle),
                      romas: doubled.length ? doubled : ltu });
        i += KANA_MULTI[nextPair] ? 3 : 2; continue;
      }
    }
    // 通常1文字
    const entry = KANA_MULTI[c];
    if (entry) {
      result.push({ kana: c, romas: entry });
    } else {
      result.push({ kana: c, romas: [c] }); // pass-through
    }
    i++;
  }
  return result;
}

// ─────────────────────────────────────────────
//  入力ハンドラー — keydownベース（IMEなし）
// ─────────────────────────────────────────────
const inputEl = document.getElementById('typing-input');

inputEl.addEventListener('keydown', function(e) {
  if (e.key === 'Tab') { e.preventDefault(); resetGame(); return; }
});

// 'input' イベントを使うが、IMEの変換イベントはブロックする
inputEl.addEventListener('compositionstart', function(e) { e.preventDefault(); this.value = ''; });
inputEl.addEventListener('compositionend',   function(e) { e.preventDefault(); this.value = ''; });

inputEl.addEventListener('input', function(e) {
  if (finished) { this.value = ''; return; }
  if (e.isComposing) { this.value = ''; return; }  // drop IME input

  const val = this.value;
  if (!val) return;

  // タイマー開始
  if (!startTime) {
    startTime = Date.now();
    timerInterval = setInterval(updateStats, 200);
  }

  if (lang === 'en') {
    handleEnInput(val);
  } else {
    handleJaInput(val);
  }
  this.value = '';
});

function handleEnInput(val) {
  for (const ch of val) {
    if (typed.length >= currentText.length) break;
    const expected = currentText[typed.length];
    typed += ch;
    if (ch !== expected) totalErrors++;
  }
  render(); updateStats();
  if (typed.length >= currentText.length) onSentenceComplete();
}

function handleJaInput(val) {
  for (const ch of val.toLowerCase()) {
    if (unitIndex >= units.length) break;
    if (ch === 'backspace') { if (unitBuf.length > 0) unitBuf = unitBuf.slice(0,-1); continue; }

    const curUnit = units[unitIndex];
    const candidate = unitBuf + ch;

    // ん の特殊処理: 'n' 単独入力 → 次のかなが母音/y/n でなければ確定
    if (curUnit.romas.includes('n') && candidate === 'n') {
      const nextUnit = units[unitIndex + 1];
      const nextRomaFirst = nextUnit ? nextUnit.romas[0][0] : '';
      if (!nextUnit || !'aiueony'.includes(nextRomaFirst)) {
        unitBuf = '';
        unitIndex++;
        continue;
      }
    }

    // どのパターンにも前方一致するか
    const matching = curUnit.romas.filter(r => r.startsWith(candidate));

    if (matching.length > 0) {
      unitBuf = candidate;
      // いずれかのパターンと完全一致 → ユニット完了
      if (curUnit.romas.includes(candidate)) {
        unitIndex++;
        unitBuf = '';
      }
    } else {
      // ミス
      totalErrors++;
    }
  }
  render(); updateStats();
  if (unitIndex >= units.length) onSentenceComplete();
}

// 現在の文章を全て入力し終えたときに呼ばれる。
// 複数文モードでは sentenceCount に達するまで次の文章へ進み、
// それ以外（または単文モード）では実行を終了して結果を表示する。
function onSentenceComplete() {
  cumKeysDone += currentKeysDone();

  if (mode === 'multi' && sentenceNum < sentenceCount) {
    sentenceNum++;
    loadSentence();
    updateSentenceProgressDisplay();
    document.getElementById('typing-input').value = '';
    render();
    updateStats();
  } else {
    finish();
  }
}

function finish() {
  finished = true;
  clearInterval(timerInterval);
  inputEl.disabled = true;
  document.getElementById('progress-fill').style.width = '100%';
  setTimeout(showResult, 300);
}

// ─────────────────────────────────────────────
//  初期化
// ─────────────────────────────────────────────
setLang('ja');
