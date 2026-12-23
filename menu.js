/* Gran Caffè Gambrinus — menù digitale (studio). Nessuna dipendenza, nessuna chiamata in rete:
   voci e prezzi da menu-data.js (menù ufficiale), risposte scritte a mano dalle pagine ufficiali. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LANGS = { it: 'Italiano', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', jp: '日本語' };
const CODE = { it: 'IT', en: 'EN', es: 'ES', fr: 'FR', de: 'DE', jp: '日本語' };
const qs = new URLSearchParams(location.search);

/* ---------- testi ---------- */
const T = {
  morning: { it: 'Buongiorno.', en: 'Good morning.', es: 'Buenos días.', fr: 'Bonjour.', de: 'Guten Morgen.', jp: 'おはようございます。' },
  day: { it: 'Benvenuti.', en: 'Welcome.', es: 'Bienvenidos.', fr: 'Bienvenue.', de: 'Willkommen.', jp: 'ようこそ。' },
  evening: { it: 'Buonasera.', en: 'Good evening.', es: 'Buenas tardes.', fr: 'Bonsoir.', de: 'Guten Abend.', jp: 'こんばんは。' },
  subMorning: { it: 'La colazione al Gambrinus comincia dal caffè.', en: 'Breakfast at Gambrinus starts with coffee.', es: 'El desayuno en el Gambrinus empieza por el café.', fr: 'Le petit-déjeuner au Gambrinus commence par le café.', de: 'Das Frühstück im Gambrinus beginnt mit dem Kaffee.', jp: 'ガンブリヌスの朝は、一杯のコーヒーから。' },
  subDay: { it: 'Il menù del Gran Caffè, nella tua lingua.', en: 'The Gran Caffè menu, in your language.', es: 'La carta del Gran Caffè, en tu idioma.', fr: 'La carte du Gran Caffè, dans votre langue.', de: 'Die Karte des Gran Caffè, in Ihrer Sprache.', jp: 'グラン・カフェのメニューを、あなたの言葉で。' },
  subEvening: { it: 'È l\'ora dell\'aperitivo. Poi tutto il resto.', en: 'It\'s aperitivo time. Everything else follows.', es: 'Es la hora del aperitivo. Después, todo lo demás.', fr: 'C\'est l\'heure de l\'apéritif. Le reste suit.', de: 'Zeit für den Aperitivo. Danach alles andere.', jp: 'アペリティーヴォの時間です。続きはそのあとで。' },
  ask: { it: 'Chiedi al Gambrinus', en: 'Ask Gambrinus', es: 'Pregunta al Gambrinus', fr: 'Demandez au Gambrinus', de: 'Fragen Sie das Gambrinus', jp: 'ガンブリヌスに聞く' },
  askPh: { it: 'Scrivi una domanda…', en: 'Type a question…', es: 'Escribe una pregunta…', fr: 'Écrivez une question…', de: 'Frage eingeben…', jp: '質問を入力…' },
  askHi: { it: 'Chiedimi del menù, del caffè o della storia di queste sale.', en: 'Ask me about the menu, the coffee or the story of these rooms.', es: 'Pregúntame por la carta, el café o la historia de estas salas.', fr: 'Posez-moi une question sur la carte, le café ou l\'histoire de ces salons.', de: 'Fragen Sie mich nach der Karte, dem Kaffee oder der Geschichte dieser Säle.', jp: 'メニュー、コーヒー、この店の歴史について、お尋ねください。' },
  table: { it: 'Il mio tavolo', en: 'My table', es: 'Mi mesa', fr: 'Ma table', de: 'Mein Tisch', jp: 'マイテーブル' },
  add: { it: 'Aggiungi al tavolo', en: 'Add to my table', es: 'Añadir a mi mesa', fr: 'Ajouter à ma table', de: 'Zum Tisch hinzufügen', jp: 'テーブルに追加' },
  added: { it: 'Al tavolo', en: 'On my table', es: 'En mi mesa', fr: 'À ma table', de: 'Am Tisch', jp: '追加済み' },
  total: { it: 'Totale', en: 'Total', es: 'Total', fr: 'Total', de: 'Summe', jp: '合計' },
  show: { it: 'Mostra al cameriere', en: 'Show the waiter', es: 'Mostrar al camarero', fr: 'Montrer au serveur', de: 'Dem Kellner zeigen', jp: 'スタッフに見せる' },
  hint: { it: 'La lista si apre in italiano, pronta da mostrare.', en: 'The list opens in Italian, ready to show.', es: 'La lista se abre en italiano, lista para enseñar.', fr: 'La liste s\'ouvre en italien, prête à montrer.', de: 'Die Liste öffnet sich auf Italienisch, bereit zum Zeigen.', jp: 'リストはイタリア語で表示されます。そのままお見せください。' },
  foot: { it: 'Per allergeni e intolleranze chiedi al personale di sala.', en: 'For allergens and intolerances, please ask our staff.', es: 'Para alérgenos e intolerancias, pregunta al personal de sala.', fr: 'Pour les allergènes et intolérances, adressez-vous au personnel.', de: 'Bei Allergenen und Unverträglichkeiten fragen Sie bitte unser Personal.', jp: 'アレルギーや食事制限については、スタッフにお尋ねください。' },
  none: { it: 'Questo te lo racconta meglio chi è in sala: chiedi pure al personale. Intanto posso dirti del menù, del caffè e della storia del locale.', en: 'Our staff can tell you that better than I can, just ask them. Meanwhile I can tell you about the menu, the coffee and the story of the café.', es: 'Eso te lo cuenta mejor el personal de sala: pregúntales. Mientras tanto puedo hablarte de la carta, el café y la historia del local.', fr: 'Le personnel en salle vous le dira mieux que moi : n\'hésitez pas à demander. Je peux en revanche vous parler de la carte, du café et de l\'histoire du lieu.', de: 'Das erzählt Ihnen unser Personal am besten, fragen Sie gern. Ich kann Ihnen inzwischen von der Karte, dem Kaffee und der Geschichte des Hauses erzählen.', jp: 'それはスタッフが一番よく知っています。どうぞお気軽にお尋ねください。メニュー、コーヒー、店の歴史についてはお答えできます。' },
  found: { it: 'Ecco cosa c\'è nel menù:', en: 'Here is what the menu has:', es: 'Esto es lo que hay en la carta:', fr: 'Voici ce que propose la carte :', de: 'Das steht auf der Karte:', jp: 'メニューにはこちらがあります：' },
  kg: { it: 'al kg', en: 'per kg', es: 'el kg', fr: 'le kg', de: 'pro kg', jp: '1kgあたり' },
};
const SEC = {
  caffetteria: { it: 'Caffetteria', en: 'Coffee', es: 'Cafetería', fr: 'Cafés', de: 'Kaffee', jp: 'コーヒー' },
  bar: { it: 'Bar', en: 'Drinks', es: 'Bebidas', fr: 'Boissons', de: 'Getränke', jp: 'ドリンク' },
  shop: { it: 'Da portare a casa', en: 'To take home', es: 'Para llevar', fr: 'À emporter', de: 'Zum Mitnehmen', jp: 'おみやげ' },
  pasticceria: { it: 'Pasticceria', en: 'Pastries', es: 'Pastelería', fr: 'Pâtisserie', de: 'Konditorei', jp: 'ペストリー' },
  ristorazione: { it: 'Cucina', en: 'Kitchen', es: 'Cocina', fr: 'Cuisine', de: 'Küche', jp: 'お食事' },
  gelateria: { it: 'Gelateria', en: 'Gelato', es: 'Helados', fr: 'Glaces', de: 'Eis', jp: 'ジェラート' },
  cocktail: { it: 'Cocktail', en: 'Cocktails', es: 'Cócteles', fr: 'Cocktails', de: 'Cocktails', jp: 'カクテル' },
  spumanti: { it: 'Bollicine', en: 'Sparkling', es: 'Espumosos', fr: 'Bulles', de: 'Schaumweine', jp: 'スパークリング' },
  vini: { it: 'Vini', en: 'Wines', es: 'Vinos', fr: 'Vins', de: 'Weine', jp: 'ワイン' },
  liquori: { it: 'Liquori e distillati', en: 'Spirits', es: 'Licores', fr: 'Spiritueux', de: 'Spirituosen', jp: 'リキュール' },
};
const GRP = {
  'Spritz': { it: 'Spritz', en: 'Spritz', es: 'Spritz', fr: 'Spritz', de: 'Spritz', jp: 'スプリッツ' },
  'Cocktail': { it: 'I classici', en: 'The classics', es: 'Los clásicos', fr: 'Les classiques', de: 'Die Klassiker', jp: 'クラシック' },
  'Cocktail analcolici': { it: 'Senza alcol', en: 'Alcohol-free', es: 'Sin alcohol', fr: 'Sans alcool', de: 'Alkoholfrei', jp: 'ノンアルコール' },
  'Vini Italiani': { it: 'Vini italiani', en: 'Italian wines', es: 'Vinos italianos', fr: 'Vins italiens', de: 'Italienische Weine', jp: 'イタリアワイン' },
  'Vini Campani': { it: 'Vini campani', en: 'Wines from Campania', es: 'Vinos de Campania', fr: 'Vins de Campanie', de: 'Weine aus Kampanien', jp: 'カンパーニア州のワイン' },
};
/* una riga di storia sulle specialità, dalle pagine ufficiali del locale */
const STORY = {
  'Nocciola': { it: 'Al Gambrinus lo chiamano «il primo caffè gourmet napoletano».', en: 'At Gambrinus they call it “the first Neapolitan gourmet coffee”.', es: 'En el Gambrinus lo llaman «el primer café gourmet napolitano».', fr: 'Au Gambrinus, on l\'appelle « le premier café gourmet napolitain ».', de: 'Im Gambrinus nennt man ihn „den ersten neapolitanischen Gourmet-Kaffee“.', jp: 'ガンブリヌスでは「ナポリ初のグルメコーヒー」と呼ばれています。' },
  'Pistacchio': { it: 'Per il Gambrinus è la «terza generazione» dei caffè gourmet.', en: 'Gambrinus calls it the “third generation” of gourmet coffees.', es: 'Para el Gambrinus es la «tercera generación» de los cafés gourmet.', fr: 'Pour le Gambrinus, c\'est la « troisième génération » des cafés gourmets.', de: 'Für das Gambrinus ist er die „dritte Generation“ der Gourmet-Kaffees.', jp: 'ガンブリヌスが「第三世代」と呼ぶグルメコーヒーです。' },
  'Strapazzato': { it: 'La cremina di zucchero e il cacao si mescolano al caffè: «strapazzato», appunto.', en: 'Sugar cream and cocoa are stirred into the coffee: “strapazzato” means shaken up.', es: 'La crema de azúcar y el cacao se mezclan con el café: «strapazzato», es decir, revuelto.', fr: 'La crème de sucre et le cacao sont mêlés au café : « strapazzato », autrement dit bousculé.', de: 'Zuckercreme und Kakao werden unter den Kaffee gerührt: „strapazzato“ heißt durcheinandergewirbelt.', jp: '砂糖のクリームとココアをコーヒーに混ぜ込む一杯。「ストラパッツァート」は「かき混ぜた」という意味です。' },
  'Brasiliano': { it: 'Un classico dei caffè gourmet napoletani: cremina di zucchero, schiuma di latte, cacao.', en: 'A classic among Neapolitan gourmet coffees: sugar cream, milk foam, cocoa.', es: 'Un clásico de los cafés gourmet napolitanos: crema de azúcar, espuma de leche, cacao.', fr: 'Un classique des cafés gourmets napolitains : crème de sucre, mousse de lait, cacao.', de: 'Ein Klassiker der neapolitanischen Gourmet-Kaffees: Zuckercreme, Milchschaum, Kakao.', jp: 'ナポリのグルメコーヒーの定番。砂糖のクリーム、ミルクの泡、ココア。' },
  'Cappuccino melange': { it: 'Il cappuccino alla viennese, di casa nei caffè storici.', en: 'The Viennese-style cappuccino, at home in historic cafés.', es: 'El capuchino a la vienesa, propio de los cafés históricos.', fr: 'Le cappuccino à la viennoise, chez lui dans les cafés historiques.', de: 'Der Cappuccino nach Wiener Art, zu Hause in den historischen Kaffeehäusern.', jp: 'ウィーン風のカプチーノ。歴史あるカフェならではの一杯です。' },
  'Coppa Principessa Sissi': { it: 'Nel 1890 la principessa Sissi assaggiò qui il gelato alla violetta.', en: 'In 1890 Princess Sisi tasted the violet gelato here.', es: 'En 1890 la princesa Sissi probó aquí el helado de violeta.', fr: 'En 1890, la princesse Sissi goûta ici la glace à la violette.', de: '1890 kostete Prinzessin Sisi hier das Veilcheneis.', jp: '1890年、皇妃シシィがここでスミレのジェラートを味わいました。' },
};
/* risposte: solo fatti delle pagine ufficiali del locale. k = parole che le richiamano (tutte le lingue, senza accenti) */
const KB = [
  { k: ['storia', 'nato', 'nasce', 'apert', 'fondat', 'quanti anni', '1860', '1890', 'history', 'founded', 'how old', 'opened', 'historia', 'fundo', 'abrio', 'histoire', 'fonde', 'ouvert', 'geschichte', 'gegrundet', 'wie alt', '歴史', '創業', 'いつ'],
    chip: { it: 'Da quanto esiste il Gambrinus?', en: 'How old is Gambrinus?', es: '¿Desde cuándo existe el Gambrinus?', fr: 'Depuis quand le Gambrinus existe-t-il ?', de: 'Seit wann gibt es das Gambrinus?', jp: 'ガンブリヌスはいつからありますか？' },
    a: { it: '<b>Dal 1860.</b> Il Gran Caffè apre nel Palazzo della Foresteria. Nel 1890 l\'architetto Antonio Curri lo ristruttura e il 3 novembre viene inaugurato col nome Gambrinus.', en: '<b>Since 1860.</b> The Gran Caffè opened in the Palazzo della Foresteria. In 1890 the architect Antonio Curri redesigned it, and on 3 November it was inaugurated as Gambrinus.', es: '<b>Desde 1860.</b> El Gran Caffè abre en el Palazzo della Foresteria. En 1890 el arquitecto Antonio Curri lo reforma y el 3 de noviembre se inaugura con el nombre Gambrinus.', fr: '<b>Depuis 1860.</b> Le Gran Caffè ouvre dans le Palazzo della Foresteria. En 1890, l\'architecte Antonio Curri le réaménage et il est inauguré le 3 novembre sous le nom de Gambrinus.', de: '<b>Seit 1860.</b> Das Gran Caffè eröffnet im Palazzo della Foresteria. 1890 gestaltet es der Architekt Antonio Curri um, am 3. November wird es als Gambrinus eingeweiht.', jp: '<b>1860年から。</b>グラン・カフェはフォレステリア宮に開店しました。1890年に建築家アントニオ・クッリが改装し、11月3日に「ガンブリヌス」として披露されました。' } },
  { k: ['famiglia', 'sergio', 'proprietar', 'gestisce', 'rinascita', '1973', 'family', 'owner', 'owns', 'runs', 'familia', 'dueno', 'famille', 'proprietaire', 'familie', 'besitzer', 'gehort', '家族', 'オーナー', '経営'],
    chip: { it: 'Chi c\'è dietro il Gambrinus?', en: 'Who is behind Gambrinus?', es: '¿Quién está detrás del Gambrinus?', fr: 'Qui est derrière le Gambrinus ?', de: 'Wer steht hinter dem Gambrinus?', jp: 'ガンブリヌスを営むのは誰ですか？' },
    a: { it: '<b>La famiglia Sergio.</b> Dal 1973 Michele Sergio, con i figli Arturo e Antonio e il genero Giuseppe Rosati, ha guidato la rinascita del locale.', en: '<b>The Sergio family.</b> From 1973 Michele Sergio, with his sons Arturo and Antonio and his son-in-law Giuseppe Rosati, led the rebirth of the café.', es: '<b>La familia Sergio.</b> Desde 1973 Michele Sergio, con sus hijos Arturo y Antonio y su yerno Giuseppe Rosati, impulsó el renacimiento del local.', fr: '<b>La famille Sergio.</b> À partir de 1973, Michele Sergio, avec ses fils Arturo et Antonio et son gendre Giuseppe Rosati, a mené la renaissance du café.', de: '<b>Die Familie Sergio.</b> Ab 1973 führte Michele Sergio mit seinen Söhnen Arturo und Antonio und seinem Schwiegersohn Giuseppe Rosati das Haus zu neuem Leben.', jp: '<b>セルジョ家です。</b>1973年から、ミケーレ・セルジョが息子のアルトゥーロとアントニオ、娘婿のジュゼッペ・ロザーティとともに店を再興しました。' } },
  { k: ['sissi', 'sisi', 'violett', 'violet', 'viola', 'veilchen', 'principessa', 'princess', 'princesa', 'princesse', 'prinzessin', 'シシィ', 'スミレ', '皇妃'], items: ['Coppa Principessa Sissi'],
    chip: { it: 'Cos\'è la Coppa Principessa Sissi?', en: 'What is the Coppa Principessa Sissi?', es: '¿Qué es la Coppa Principessa Sissi?', fr: 'Qu\'est-ce que la Coppa Principessa Sissi ?', de: 'Was ist die Coppa Principessa Sissi?', jp: 'コッパ・プリンチペッサ・シシィとは？' },
    a: { it: '<b>Un omaggio a un\'ospite.</b> Nel 1890 la principessa Sissi, Elisabetta di Baviera, assaggiò il gelato alla violetta del Gambrinus. La coppa di oggi: gelato viola e panna.', en: '<b>A tribute to a guest.</b> In 1890 Princess Sisi, Elisabeth of Bavaria, tasted the violet gelato of Gambrinus. Today\'s cup: violet gelato and whipped cream.', es: '<b>Un homenaje a una huésped.</b> En 1890 la princesa Sissi, Isabel de Baviera, probó el helado de violeta del Gambrinus. La copa de hoy: helado de violeta y nata.', fr: '<b>Un hommage à une invitée.</b> En 1890, la princesse Sissi, Élisabeth de Bavière, goûta la glace à la violette du Gambrinus. La coupe d\'aujourd\'hui : glace à la violette et chantilly.', de: '<b>Eine Hommage an einen Gast.</b> 1890 kostete Prinzessin Sisi, Elisabeth von Bayern, das Veilcheneis des Gambrinus. Der Becher von heute: Veilcheneis und Sahne.', jp: '<b>ある賓客へのオマージュ。</b>1890年、皇妃シシィ（エリーザベト）がガンブリヌスのスミレのジェラートを味わいました。現在のカップは、スミレのジェラートと生クリームです。' } },
  { k: ['serao', 'mattino', 'scrittr', 'giornal', 'writer', 'newspaper', 'escritora', 'periodico', 'ecrivain', 'journal', 'schriftsteller', 'zeitung', '作家', '新聞', 'セラオ'],
    a: { it: '<b>Matilde Serao.</b> La scrittrice fondò Il Mattino ai tavolini del Gambrinus, e nei suoi libri racconta le abitudini dei napoletani a tavola.', en: '<b>Matilde Serao.</b> The writer founded the newspaper Il Mattino at the tables of Gambrinus, and her books describe how Neapolitans ate.', es: '<b>Matilde Serao.</b> La escritora fundó el diario Il Mattino en las mesas del Gambrinus, y en sus libros cuenta las costumbres de los napolitanos en la mesa.', fr: '<b>Matilde Serao.</b> L\'écrivaine fonda le journal Il Mattino aux tables du Gambrinus, et ses livres racontent les habitudes des Napolitains à table.', de: '<b>Matilde Serao.</b> Die Schriftstellerin gründete die Zeitung Il Mattino an den Tischen des Gambrinus; ihre Bücher erzählen von den Essgewohnheiten der Neapolitaner.', jp: '<b>マティルデ・セラオ。</b>この作家はガンブリヌスのテーブルで新聞「イル・マッティーノ」を創刊し、著書にナポリの人々の食の習慣を描きました。' } },
  { k: ['maria carolina', 'regina', 'nobil', 'origin', 'borbon', 'queen', 'noble', 'reina', 'reine', 'konigin', '女王', '王妃', '起源'],
    chip: { it: 'Perché il caffè napoletano è «nobile»?', en: 'Why is Neapolitan coffee “noble”?', es: '¿Por qué el café napolitano es «noble»?', fr: 'Pourquoi le café napolitain est-il « noble » ?', de: 'Warum gilt neapolitanischer Kaffee als „adelig“?', jp: 'ナポリのコーヒーはなぜ「高貴」なのですか？' },
    a: { it: '<b>Per via di una regina.</b> Fu Maria Carolina d\'Austria, sposa di re Ferdinando di Borbone, a volere il caffè alla corte di Napoli.', en: '<b>Because of a queen.</b> It was Maria Carolina of Austria, wife of King Ferdinand of Bourbon, who wanted coffee at the court of Naples.', es: '<b>Por una reina.</b> Fue María Carolina de Austria, esposa del rey Fernando de Borbón, quien quiso el café en la corte de Nápoles.', fr: '<b>À cause d\'une reine.</b> C\'est Marie-Caroline d\'Autriche, épouse du roi Ferdinand de Bourbon, qui voulut le café à la cour de Naples.', de: '<b>Wegen einer Königin.</b> Maria Karolina von Österreich, Gemahlin König Ferdinands von Bourbon, wollte den Kaffee am Hof von Neapel.', jp: '<b>ある王妃のおかげです。</b>ブルボン家フェルディナンド王の妃、オーストリアのマリア・カロリーナが、ナポリの宮廷にコーヒーを望んだのです。' } },
  { k: ['strapazzat', 'ストラパッツァート'], items: ['Strapazzato'],
    chip: { it: 'Cos\'è lo Strapazzato?', en: 'What is a Strapazzato?', es: '¿Qué es el Strapazzato?', fr: 'Qu\'est-ce que le Strapazzato ?', de: 'Was ist ein Strapazzato?', jp: 'ストラパッツァートとは？' },
    a: { it: '<b>Un caffè «scompigliato».</b> Cremina di zucchero e cacao mescolati all\'espresso.', en: '<b>A “shaken-up” coffee.</b> Sugar cream and cocoa stirred into the espresso.', es: '<b>Un café «revuelto».</b> Crema de azúcar y cacao mezclados con el espresso.', fr: '<b>Un café « bousculé ».</b> Crème de sucre et cacao mêlés à l\'espresso.', de: '<b>Ein „durchgewirbelter“ Kaffee.</b> Zuckercreme und Kakao, unter den Espresso gerührt.', jp: '<b>「かき混ぜた」コーヒー。</b>砂糖のクリームとココアをエスプレッソに混ぜ込みます。' } },
  { k: ['nocciol', 'hazelnut', 'avellana', 'noisette', 'haselnuss', 'ヘーゼルナッツ', 'ノッチョーラ', 'gourmet'], items: ['Nocciola', 'Pistacchio', 'Brasiliano', 'Strapazzato'],
    a: { it: '<b>I caffè gourmet.</b> Il Nocciola è per il Gambrinus «il primo caffè gourmet napoletano»: espresso e crema di nocciola. Poi sono arrivati gli altri.', en: '<b>The gourmet coffees.</b> Gambrinus calls the Nocciola “the first Neapolitan gourmet coffee”: espresso and hazelnut cream. The others followed.', es: '<b>Los cafés gourmet.</b> Para el Gambrinus el Nocciola es «el primer café gourmet napolitano»: espresso y crema de avellana. Después llegaron los demás.', fr: '<b>Les cafés gourmets.</b> Pour le Gambrinus, le Nocciola est « le premier café gourmet napolitain » : espresso et crème de noisette. Les autres ont suivi.', de: '<b>Die Gourmet-Kaffees.</b> Der Nocciola ist für das Gambrinus „der erste neapolitanische Gourmet-Kaffee“: Espresso und Haselnusscreme. Die anderen folgten.', jp: '<b>グルメコーヒー。</b>ノッチョーラはガンブリヌスが「ナポリ初のグルメコーヒー」と呼ぶ一杯。エスプレッソとヘーゼルナッツクリームです。そのあとに他の味が続きました。' } },
  { k: ['pastiera', 'partenope', 'sirena', 'mermaid', 'sirene', 'meerjungfrau', 'パスティエーラ', '人魚'], items: ['Fetta di pastiera', 'Torta pastiera'],
    chip: { it: 'Cos\'è la pastiera?', en: 'What is pastiera?', es: '¿Qué es la pastiera?', fr: 'Qu\'est-ce que la pastiera ?', de: 'Was ist Pastiera?', jp: 'パスティエーラとは？' },
    a: { it: '<b>Il dolce della sirena.</b> Pasta frolla con ripieno di ricotta e canditi. La leggenda vuole che a inventarla sia stata Partenope, la sirena che fondò Napoli.', en: '<b>The mermaid\'s cake.</b> Shortcrust pastry filled with ricotta and candied fruit. Legend says it was invented by Partenope, the mermaid who founded Naples.', es: '<b>El dulce de la sirena.</b> Masa quebrada rellena de ricotta y fruta confitada. Cuenta la leyenda que la inventó Parténope, la sirena que fundó Nápoles.', fr: '<b>Le gâteau de la sirène.</b> Pâte sablée garnie de ricotta et de fruits confits. La légende veut qu\'elle ait été inventée par Parthénope, la sirène fondatrice de Naples.', de: '<b>Der Kuchen der Sirene.</b> Mürbeteig mit Ricotta und kandierten Früchten. Der Legende nach erfand ihn Parthenope, die Sirene, die Neapel gründete.', jp: '<b>人魚のお菓子。</b>リコッタと砂糖漬けフルーツを詰めたタルトです。伝説では、ナポリを築いた人魚パルテノペが考えたといわれます。' } },
  { k: ['baba', 'ババ'], items: ['Babà', 'Babà farcito', 'Babà con panna', 'Caffè Babà'],
    a: { it: '<b>Il babà.</b> Un dolce di pasta lievitata bagnato al rum. Qui lo trovi classico, farcito, con panna e fragoline, e perfino nel caffè.', en: '<b>Babà.</b> A leavened cake soaked in rum. Here you find it classic, filled, with cream and wild strawberries, and even in a coffee.', es: '<b>El babà.</b> Un dulce de masa fermentada bañado en ron. Aquí lo tienes clásico, relleno, con nata y fresitas, y hasta en el café.', fr: '<b>Le baba.</b> Un gâteau de pâte levée imbibé de rhum. Ici : classique, garni, à la chantilly et aux fraises des bois, et même dans le café.', de: '<b>Der Babà.</b> Ein Hefegebäck, in Rum getränkt. Hier klassisch, gefüllt, mit Sahne und Walderdbeeren und sogar im Kaffee.', jp: '<b>ババ。</b>ラム酒をしみ込ませた発酵生地のお菓子です。定番、クリーム入り、生クリームと野いちご添え、そしてコーヒーにも。' } },
  { k: ['sfogliatell', 'frolla', 'スフォリアテッラ'], items: ['Sfogliatella frolla', 'Frolla a limone'],
    a: { it: '<b>La sfogliatella frolla.</b> Pasta frolla ripiena di ricotta e canditi. C\'è anche al limone.', en: '<b>Sfogliatella frolla.</b> Shortcrust pastry filled with ricotta and candied fruit. There is a lemon one too.', es: '<b>La sfogliatella frolla.</b> Masa quebrada rellena de ricotta y fruta confitada. También la hay de limón.', fr: '<b>La sfogliatella frolla.</b> Pâte sablée garnie de ricotta et de fruits confits. Elle existe aussi au citron.', de: '<b>Die Sfogliatella frolla.</b> Mürbeteig mit Ricotta und kandierten Früchten. Es gibt sie auch mit Zitrone.', jp: '<b>スフォリアテッラ・フロッラ。</b>リコッタと砂糖漬けフルーツを詰めた焼き菓子です。レモン味もあります。' } },
  { k: ['tazzina', 'bollente', 'rovente', 'scotta', 'cup so hot', 'hot cup', 'quema', 'brulante', 'tasse so', '熱い'],
    chip: { it: 'Perché la tazzina scotta?', en: 'Why is the cup so hot?', es: '¿Por qué quema la taza?', fr: 'Pourquoi la tasse est-elle brûlante ?', de: 'Warum ist die Tasse so heiß?', jp: 'なぜカップが熱いのですか？' },
    a: { it: '<b>È voluto.</b> A Napoli la tazzina si serve rovente: il caffè resta alla temperatura giusta, e chi lo beve non può farlo distrattamente.', en: '<b>On purpose.</b> In Naples the cup is served scalding: the coffee stays at the right temperature, and you cannot drink it absent-mindedly.', es: '<b>Es a propósito.</b> En Nápoles la taza se sirve ardiendo: el café se mantiene a la temperatura justa y no se puede beber distraído.', fr: '<b>C\'est voulu.</b> À Naples, la tasse est servie brûlante : le café reste à la bonne température, et on ne peut pas le boire distraitement.', de: '<b>Mit Absicht.</b> In Neapel wird die Tasse glühend heiß serviert: Der Kaffee bleibt auf der richtigen Temperatur, und man kann ihn nicht nebenbei trinken.', jp: '<b>わざとです。</b>ナポリではカップを熱々にして出します。コーヒーが適温に保たれ、うわの空では飲めなくなるからです。' } },
  { k: ['cinque m', '5 m', 'regole', 'espresso perfetto', 'leva', 'macchina', 'miscela', 'rules', 'perfect espresso', 'lever', 'reglas', 'regles', 'regeln', 'hebel', 'ルール', 'レバー', '5つ'],
    chip: { it: 'Cosa sono le cinque M?', en: 'What are the five Ms?', es: '¿Qué son las cinco M?', fr: 'Que sont les cinq M ?', de: 'Was sind die fünf M?', jp: '「5つのM」とは？' },
    a: { it: '<b>Le regole dell\'espresso napoletano.</b> Miscela, Macchina, Macina, Mano, Manutenzione. Le racconta Michele Sergio, terza generazione della famiglia. A Napoli la macchina è ancora quella a leva.', en: '<b>The rules of Neapolitan espresso.</b> Miscela (blend), Macchina (machine), Macina (grind), Mano (hand), Manutenzione (care). Michele Sergio, third generation of the family, tells them. In Naples the machine is still the lever one.', es: '<b>Las reglas del espresso napolitano.</b> Miscela (mezcla), Macchina (máquina), Macina (molienda), Mano (mano), Manutenzione (mantenimiento). Las cuenta Michele Sergio, tercera generación de la familia. En Nápoles la máquina sigue siendo la de palanca.', fr: '<b>Les règles de l\'espresso napolitain.</b> Miscela (mélange), Macchina (machine), Macina (mouture), Mano (main), Manutenzione (entretien). C\'est Michele Sergio, troisième génération de la famille, qui les raconte. À Naples, la machine est encore à levier.', de: '<b>Die Regeln des neapolitanischen Espresso.</b> Miscela (Mischung), Macchina (Maschine), Macina (Mahlgrad), Mano (Hand), Manutenzione (Pflege). Michele Sergio, dritte Generation der Familie, erzählt sie. In Neapel ist die Maschine noch die mit dem Hebel.', jp: '<b>ナポリ式エスプレッソの決まりごと。</b>ミシェーラ（ブレンド）、マッキナ（マシン）、マチナ（挽き）、マーノ（手）、マヌテンツィオーネ（手入れ）。家族の三代目ミケーレ・セルジョが語り継いでいます。ナポリのマシンは今もレバー式です。' } },
  { k: ['analcol', 'senza alcol', 'no alcol', 'alcohol-free', 'non alcoholic', 'non-alcoholic', 'without alcohol', 'no alcohol', 'sin alcohol', 'sans alcool', 'alkoholfrei', 'ohne alkohol', 'ノンアルコール', 'アルコールなし'], group: 'Cocktail analcolici',
    chip: { it: 'Cosa c\'è senza alcol?', en: 'Anything without alcohol?', es: '¿Qué hay sin alcohol?', fr: 'Qu\'avez-vous sans alcool ?', de: 'Was gibt es ohne Alkohol?', jp: 'ノンアルコールはありますか？' },
    a: { it: '<b>Sei cocktail senza alcol,</b> più spremute, succhi e il The freddo Gambrinus con granita di limone.', en: '<b>Six alcohol-free cocktails,</b> plus fresh juices and the Gambrinus iced tea with lemon granita.', es: '<b>Seis cócteles sin alcohol,</b> además de zumos naturales y el té frío Gambrinus con granizado de limón.', fr: '<b>Six cocktails sans alcool,</b> ainsi que des jus pressés et le thé glacé Gambrinus au granité de citron.', de: '<b>Sechs alkoholfreie Cocktails,</b> dazu frisch gepresste Säfte und der Gambrinus-Eistee mit Zitronengranita.', jp: '<b>ノンアルコールカクテルが6種類。</b>ほかに搾りたてジュースや、レモンのグラニータ入りガンブリヌス・アイスティーもあります。' } },
  { k: ['allerg', 'glutin', 'gluten', 'celiac', 'celiaco', 'lattosio', 'lactose', 'lactosa', 'laktose', 'vegan', 'intoller', 'intoleran', 'unvertrag', 'アレルギー', 'グルテン', 'ヴィーガン', 'ビーガン'],
    a: { it: '<b>Chiedi in sala.</b> Il menù non riporta allergeni e ingredienti completi: il personale ti dice con certezza cosa fa per te.', en: '<b>Please ask our staff.</b> The menu does not list allergens or full ingredients: the staff will tell you for certain what suits you.', es: '<b>Pregunta en sala.</b> La carta no indica alérgenos ni ingredientes completos: el personal te dirá con certeza qué te conviene.', fr: '<b>Demandez en salle.</b> La carte n\'indique ni les allergènes ni la liste complète des ingrédients : le personnel vous renseignera avec certitude.', de: '<b>Bitte fragen Sie unser Personal.</b> Die Karte nennt weder Allergene noch vollständige Zutaten: Das Personal sagt Ihnen sicher, was für Sie passt.', jp: '<b>スタッフにお尋ねください。</b>メニューにはアレルゲンや全ての原材料は載っていません。スタッフが確かなことをお伝えします。' } },
  { k: ['dove', 'indirizzo', 'telefono', 'prenot', 'where', 'address', 'phone', 'book', 'reserv', 'donde', 'direccion', ' ou ', 'adresse', ' wo ', 'reservier', '住所', '電話', '予約', 'どこ'],
    a: { it: '<b>Via Chiaia 1/2,</b> su Piazza Trieste e Trento, a Napoli. Telefono <a href="tel:+39081417582">+39 081 417582</a>.', en: '<b>Via Chiaia 1/2,</b> on Piazza Trieste e Trento, Naples. Phone <a href="tel:+39081417582">+39 081 417582</a>.', es: '<b>Via Chiaia 1/2,</b> en Piazza Trieste e Trento, Nápoles. Teléfono <a href="tel:+39081417582">+39 081 417582</a>.', fr: '<b>Via Chiaia 1/2,</b> sur la Piazza Trieste e Trento, à Naples. Téléphone <a href="tel:+39081417582">+39 081 417582</a>.', de: '<b>Via Chiaia 1/2,</b> an der Piazza Trieste e Trento, Neapel. Telefon <a href="tel:+39081417582">+39 081 417582</a>.', jp: '<b>キアイア通り1/2番地、</b>ナポリのトリエステ・エ・トレント広場に面しています。電話 <a href="tel:+39081417582">+39 081 417582</a>。' } },
  { k: ['casa', 'regal', 'souvenir', 'comprare', 'shop', 'take home', 'gift', 'buy', 'regalo', 'comprar', 'cadeau', 'acheter', 'geschenk', 'kaufen', 'mitnehm', 'おみやげ', 'お土産', '買'], sec: 'shop',
    a: { it: '<b>Il Gambrinus a casa.</b> Caffè in latta, tazzine e torte si portano via, e lo shop spedisce: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', en: '<b>Gambrinus at home.</b> Tinned coffee, cups and cakes to take away, and the shop ships: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', es: '<b>El Gambrinus en casa.</b> Café en lata, tazas y tartas para llevar, y la tienda hace envíos: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', fr: '<b>Le Gambrinus à la maison.</b> Café en boîte, tasses et gâteaux à emporter, et la boutique expédie : <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', de: '<b>Das Gambrinus für zu Hause.</b> Kaffee in der Dose, Tassen und Torten zum Mitnehmen, und der Shop verschickt: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', jp: '<b>ご自宅でもガンブリヌスを。</b>缶入りコーヒー、カップ、ケーキをお持ち帰りいただけます。オンラインショップからの発送も：<a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>。' } },
];
const STOP = {
  it: ['un', 'al', 'con', 'per', 'cosa', 'che', 'il', 'lo', 'dove', 'avete', 'senza', 'chi', 'una', 'quale', 'perche', 'come', 'vorrei', 'qualcosa', 'del', 'della', 'gli', 'sono', 'cos'],
  en: ['what', 'is', 'the', 'do', 'you', 'have', 'where', 'who', 'without', 'any', 'can', 'how', 'why', 'with', 'something', 'are', 'does', 'and', 'for', 'like'],
  es: ['que', 'es', 'el', 'donde', 'tienen', 'hay', 'sin', 'quien', 'cual', 'los', 'las', 'por', 'algo', 'con', 'quiero', 'tienes', 'como', 'del'],
  fr: ['quel', 'quelle', 'est', 'le', 'les', 'avez', 'vous', 'sans', 'qui', 'une', 'des', 'quoi', 'pourquoi', 'avec', 'quelque', 'chose', 'je', 'voudrais', 'du', 'qu'],
  de: ['was', 'ist', 'der', 'die', 'das', 'haben', 'sie', 'ohne', 'wer', 'gibt', 'ein', 'eine', 'und', 'warum', 'mit', 'etwas', 'ich', 'mochte', 'wie'],
};
const ALLSTOP = new Set(Object.values(STOP).flat());

/* ---------- stato ---------- */
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, ' ');
const nav = (navigator.language || 'it').toLowerCase();
let lang = qs.get('lang') || localStorage.getItem('gb-lang') || (nav.startsWith('ja') ? 'jp' : Object.keys(LANGS).find(l => nav.startsWith(l)) || 'en');
if (!LANGS[lang]) lang = 'it';
const hour = qs.has('ora') ? +qs.get('ora') : new Date().getHours() + new Date().getMinutes() / 60;
const part = hour >= 5 && hour < 11.5 ? 'morning' : hour >= 11.5 && hour < 17 ? 'day' : 'evening';
const ORDER = {
  morning: ['caffetteria', 'pasticceria', 'bar', 'ristorazione', 'gelateria', 'cocktail', 'spumanti', 'vini', 'liquori', 'shop'],
  day: ['ristorazione', 'caffetteria', 'pasticceria', 'gelateria', 'bar', 'cocktail', 'spumanti', 'vini', 'liquori', 'shop'],
  evening: ['cocktail', 'spumanti', 'vini', 'ristorazione', 'caffetteria', 'pasticceria', 'gelateria', 'bar', 'liquori', 'shop'],
}[part];
const SECS = ORDER.map(id => MENU.find(s => s.id === id)).filter(Boolean);
const ITEMS = [];
SECS.forEach(s => s.items.forEach((it, i) => { it.id = s.id + '-' + i; it.sec = s.id; ITEMS.push(it); it.hay = norm([it.n, ...Object.values(it.d || {})].join(' ')); }));
const byId = id => ITEMS.find(i => i.id === id);
KB.forEach(k => { k.k = k.k.map(norm); });
let table = {};
try { table = JSON.parse(sessionStorage.getItem('gb-table') || '{}'); } catch (e) {}
const t = k => T[k][lang] || T[k].it;
const money = v => '€ ' + v.toFixed(2).replace('.', ',');
const priceOf = (it, l = lang) => money(it.p) + (it.u ? ' ' + T.kg[l] : '');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- disegno ---------- */
function row(it, l = lang) {
  const q = table[it.id] ? `<i class="it-q">${table[it.id]}</i>` : '';
  const ph = it.i ? `<span class="it-ph"><img loading="lazy" decoding="async" width="68" height="68" src="assets/menu/${it.i}" alt=""></span>` : '';
  const d = it.d && (it.d[l] || it.d.it);
  return `<button class="it${it.i ? '' : ' nop'}" data-id="${it.id}">${ph}<span><span class="it-n">${esc(it.n)}${q}</span>${d ? `<span class="it-d">${esc(d)}</span>` : ''}</span><span class="it-p">${priceOf(it, l)}</span></button>`;
}
function render() {
  document.documentElement.lang = lang === 'jp' ? 'ja' : lang;
  document.body.classList.toggle('jp', lang === 'jp');
  $('.lang-now').textContent = CODE[lang];
  $('.hello-h').textContent = t(part);
  $('.hello-p').textContent = t(part === 'morning' ? 'subMorning' : part === 'day' ? 'subDay' : 'subEvening');
  $('.tabs-in').innerHTML = SECS.map(s => `<a href="#${s.id}">${SEC[s.id][lang]}</a>`).join('');
  $('#menu').innerHTML = SECS.map(s => {
    const title = SEC[s.id][lang], story = s.story && (s.story[lang] || s.story.it);
    let g = null;
    const rows = s.items.map(it => { let h = ''; if (it.g && it.g !== g) { g = it.g; h = `<p class="grp">${(GRP[g] || {})[lang] || g}</p>`; } return h + row(it); }).join('');
    const head = s.hero ? `<div class="sec-hero"><img loading="lazy" decoding="async" src="assets/menu/${s.hero}" alt=""><h2>${title}</h2></div>` : `<div class="sec-plain"><h2>${title}</h2></div>`;
    return `<section class="sec" id="${s.id}">${head}${story ? `<p class="sec-story rv">${esc(story)}.</p>` : ''}${rows}</section>`;
  }).join('');
  $('.foot-note').textContent = t('foot');
  $('.dock-ask-t').textContent = t('ask');
  $('.dock-table-t').textContent = t('table');
  $('.ask-eyebrow').textContent = t('ask');
  $('.ask-in').placeholder = t('askPh');
  $('.table-eyebrow').textContent = t('table');
  $('.table-total-l').textContent = t('total');
  $('.table-show').textContent = t('show');
  $('.table-hint').textContent = t('hint');
  $('.ask-chips').innerHTML = KB.filter(k => k.chip).map((k, i) => `<button data-q="${esc(k.chip[lang])}">${esc(k.chip[lang])}</button>`).join('');
  $('.ask-log').innerHTML = `<div class="a">${t('askHi')}</div>`;
  $('.lang-list').innerHTML = Object.entries(LANGS).map(([k, v]) => `<li><button data-l="${k}"${k === lang ? ' aria-current="true"' : ''}>${v}</button></li>`).join('');
  watch(); dock();
}
function dock() {
  const n = Object.values(table).reduce((a, b) => a + b, 0);
  $('.dock-table').hidden = !n; $('.dock-n').textContent = n; $('.dock').classList.toggle('has', !!n);
  sessionStorage.setItem('gb-table', JSON.stringify(table));
}
/* sezione attiva e comparsa */
let io, io2;
function watch() {
  io?.disconnect(); io2?.disconnect();
  const tabs = $$('.tabs a');
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    tabs.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
    const on = $('.tabs a.on'), box = $('.tabs-in'); if (on) box.scrollTo({ left: on.offsetLeft - 24, behavior: 'smooth' });
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.sec').forEach(s => io.observe(s));
  io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(r => io2.observe(r));
  setTimeout(() => $$('.rv').forEach(r => { const b = r.getBoundingClientRect(); if (b.top < innerHeight) r.classList.add('in'); }), 2500);
}

/* ---------- fogli ---------- */
const scrim = $('.scrim');
function open(sh) { $$('.sheet.open').forEach(s => s !== sh && shut(s)); sh.classList.add('open'); sh.setAttribute('aria-hidden', 'false'); scrim.hidden = false; document.body.classList.add('lock'); }
function shut(sh) { sh.classList.remove('open'); sh.setAttribute('aria-hidden', 'true'); }
function closeAll() { $$('.sheet.open').forEach(shut); scrim.hidden = true; document.body.classList.remove('lock'); }
scrim.addEventListener('click', closeAll);
$$('.sheet .close').forEach(b => b.addEventListener('click', closeAll));
addEventListener('keydown', e => { if (e.key === 'Escape') { $('.waiter').hidden = true; closeAll(); } });

let current = null;
function showItem(id) {
  const it = byId(id); if (!it) return; current = it;
  const sh = $('.item-sheet');
  sh.classList.toggle('nop', !it.i);
  if (it.i) { const im = $('.item-photo img'); im.src = 'assets/menu/' + it.i; im.alt = it.n; }
  $('.item-sec').textContent = SEC[it.sec][lang];
  $('.item-name').textContent = it.n;
  $('.item-desc').textContent = (it.d && (it.d[lang] || it.d.it)) || '';
  const st = STORY[it.n]; $('.item-story').hidden = !st; if (st) $('.item-story').textContent = st[lang];
  $('.item-price').textContent = priceOf(it);
  addBtn(); sh.scrollTop = 0; open(sh);
}
function addBtn() { const b = $('.item-add'), n = table[current.id]; b.classList.toggle('on', !!n); b.textContent = n ? `${t('added')} · ${n}  +` : t('add'); }
$('.item-add').addEventListener('click', () => { table[current.id] = (table[current.id] || 0) + 1; addBtn(); dock(); badge(current.id); });
function badge(id) { $$(`.it[data-id="${id}"]`).forEach(el => { const n = table[id]; let q = $('.it-q', el); if (!n) { q?.remove(); return; } if (!q) { q = document.createElement('i'); q.className = 'it-q'; $('.it-n', el).append(q); } q.textContent = n; }); }
document.addEventListener('click', e => {
  const it = e.target.closest('.it'); if (it) return showItem(it.dataset.id);
  const l = e.target.closest('[data-l]'); if (l) { lang = l.dataset.l; localStorage.setItem('gb-lang', lang); langList(false); render(); return; }
  const c = e.target.closest('[data-q]'); if (c) return ask(c.dataset.q);
  if (!e.target.closest('.lang-btn')) langList(false);
});
function langList(on) { $('.lang-list').hidden = !on; $('.lang-btn').setAttribute('aria-expanded', on); }
$('.lang-btn').addEventListener('click', () => langList($('.lang-list').hidden));

/* il mio tavolo */
function drawTable() {
  const ids = Object.keys(table).filter(id => table[id] > 0 && byId(id));
  if (!ids.length) { closeAll(); return; }
  $('.table-list').innerHTML = ids.map(id => { const it = byId(id); return `<li><span class="tl-n">${esc(it.n)}</span><span class="tl-q"><button data-d="-1" data-t="${id}" aria-label="−">−</button><span>${table[id]}</span><button data-d="1" data-t="${id}" aria-label="+">+</button></span><span class="tl-p">${money(it.p * table[id])}</span></li>`; }).join('');
  $('.table-total-v').textContent = money(ids.reduce((a, id) => a + byId(id).p * table[id], 0));
}
$('.dock-table').addEventListener('click', () => { drawTable(); open($('.table-sheet')); });
$('.table-list').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const id = b.dataset.t; table[id] = Math.max(0, (table[id] || 0) + +b.dataset.d); if (!table[id]) delete table[id]; dock(); badge(id); drawTable(); });
$('.table-show').addEventListener('click', () => {
  const ids = Object.keys(table).filter(id => byId(id));
  $('.waiter-list').innerHTML = ids.map(id => `<li><b>${table[id]} ×</b><span>${esc(byId(id).n)}</span></li>`).join('');
  $('.waiter-total').textContent = 'Totale da menù: ' + money(ids.reduce((a, id) => a + byId(id).p * table[id], 0));
  closeAll(); $('.waiter').hidden = false; document.body.classList.add('lock');
});
$('.waiter .close').addEventListener('click', () => { $('.waiter').hidden = true; document.body.classList.remove('lock'); });

/* ---------- chiedi al Gambrinus ---------- */
function detect(q) {
  if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(q)) return 'jp';
  const w = norm(q).split(/[^a-z0-9]+/); let best = null, top = 0, tie = false;
  for (const l in STOP) { const n = w.filter(x => STOP[l].includes(x)).length; if (n > top) { top = n; best = l; tie = false; } else if (n === top && n) tie = true; }
  return best && !tie ? best : lang;
}
function answer(q) {
  const l = detect(q), n = ' ' + norm(q) + ' ';
  let best = null, top = 0;
  KB.forEach(k => { const s = k.k.filter(w => n.includes(w)).length; if (s > top) { top = s; best = k; } });
  let items = [];
  if (best) {
    if (best.items) items = best.items.map(x => ITEMS.find(i => i.n === x)).filter(Boolean);
    if (best.group) items = ITEMS.filter(i => i.g === best.group);
    if (best.sec) items = ITEMS.filter(i => i.sec === best.sec);
  }
  if (!items.length) {
    const words = n.split(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]+/).filter(w => w.length > 2 && !ALLSTOP.has(w));
    const sc = ITEMS.map(i => [words.reduce((a, w) => a + (norm(i.n).includes(w) ? 3 : i.hay.includes(w) ? 1 : 0), 0), i]).filter(x => x[0]).sort((a, b) => b[0] - a[0]);
    items = sc.slice(0, 6).map(x => x[1]);
  }
  let html = best ? best.a[l] : items.length ? T.found[l] : T.none[l];
  if (items.length) html += `<div class="a-items">${items.map(i => row(i, l)).join('')}</div>`;
  return html;
}
function ask(q) {
  q = q.trim(); if (!q) return;
  const log = $('.ask-log');
  log.insertAdjacentHTML('beforeend', `<div class="q">${esc(q)}</div>`);
  const a = document.createElement('div'); a.className = 'a'; a.innerHTML = answer(q);
  a.style.opacity = 0; log.append(a);
  requestAnimationFrame(() => { a.style.transition = 'opacity .5s .15s'; a.style.opacity = 1; log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); });
}
$('.dock-ask').addEventListener('click', () => open($('.ask-sheet')));
$('.ask-form').addEventListener('submit', e => { e.preventDefault(); const i = $('.ask-in'); ask(i.value); i.value = ''; });

render();
if (qs.has('chiedi')) open($('.ask-sheet'));
})();
