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
  close: { it: 'Chiudi', en: 'Close', es: 'Cerrar', fr: 'Fermer', de: 'Schließen', jp: '閉じる' },
  send: { it: 'Invia', en: 'Send', es: 'Enviar', fr: 'Envoyer', de: 'Senden', jp: '送信' },
  skip: { it: 'Vai al menù', en: 'Skip to the menu', es: 'Ir a la carta', fr: 'Aller à la carte', de: 'Zur Karte springen', jp: 'メニューへ移動' },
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
/* risposte: solo fatti delle pagine ufficiali del locale. k = parole che le richiamano (tutte le lingue, senza accenti).
   Vale l'inizio di parola; con lo spazio in fondo vale solo la parola intera. p: passa davanti alle altre. */
const KB = [
  { k: ['storia', 'nato ', 'nasce ', 'stato aperto', 'ha aperto', 'avete aperto', 'da quanto esist', 'fondat', 'quanti anni', '1860', '1890', 'history', 'founded', 'how old', 'opened', 'historia', 'desde cuando', 'fundo ', 'fundad', 'abrio ', 'histoire', 'depuis quand', 'fonde ', 'fondation', 'a ouvert', 'a t il ouvert', 'geschichte', 'seit wann', 'gegrundet', 'wie alt', '歴史', '創業', 'いつから', 'いつでき'],
    chip: { it: 'Da quanto esiste il Gambrinus?', en: 'How old is Gambrinus?', es: '¿Desde cuándo existe el Gambrinus?', fr: 'Depuis quand le Gambrinus existe-t-il ?', de: 'Seit wann gibt es das Gambrinus?', jp: 'ガンブリヌスはいつからありますか？' },
    a: { it: '<b>Dal 1860.</b> Il Gran Caffè apre nel Palazzo della Foresteria. Nel 1890 l\'architetto Antonio Curri lo ristruttura e il 3 novembre viene inaugurato col nome Gambrinus.', en: '<b>Since 1860.</b> The Gran Caffè opened in the Palazzo della Foresteria. In 1890 the architect Antonio Curri redesigned it, and on 3 November it was inaugurated as Gambrinus.', es: '<b>Desde 1860.</b> El Gran Caffè abre en el Palazzo della Foresteria. En 1890 el arquitecto Antonio Curri lo reforma y el 3 de noviembre se inaugura con el nombre Gambrinus.', fr: '<b>Depuis 1860.</b> Le Gran Caffè ouvre dans le Palazzo della Foresteria. En 1890, l\'architecte Antonio Curri le réaménage et il est inauguré le 3 novembre sous le nom de Gambrinus.', de: '<b>Seit 1860.</b> Das Gran Caffè eröffnet im Palazzo della Foresteria. 1890 gestaltet es der Architekt Antonio Curri um, am 3. November wird es als Gambrinus eingeweiht.', jp: '<b>1860年から。</b>グラン・カフェはフォレステリア宮に開店しました。1890年に建築家アントニオ・クッリが改装し、11月3日に「ガンブリヌス」として披露されました。' } },
  { k: ['famiglia', 'sergio', 'proprietar', 'gestisce', 'rinascita', '1973', 'family', 'owner', 'owns', 'runs ', 'chi c e dietro', 'who is behind', 'familia', 'dueno', 'detras del', 'famille', 'proprietaire', 'derriere le', 'familie', 'besitzer', 'gehort', 'steht hinter', '家族', 'オーナー', '経営', '営むのは'],
    chip: { it: 'Chi c\'è dietro il Gambrinus?', en: 'Who is behind Gambrinus?', es: '¿Quién está detrás del Gambrinus?', fr: 'Qui est derrière le Gambrinus ?', de: 'Wer steht hinter dem Gambrinus?', jp: 'ガンブリヌスを営むのは誰ですか？' },
    a: { it: '<b>La famiglia Sergio.</b> Dal 1973 Michele Sergio, con i figli Arturo e Antonio e il genero Giuseppe Rosati, ha guidato la rinascita del locale.', en: '<b>The Sergio family.</b> From 1973 Michele Sergio, with his sons Arturo and Antonio and his son-in-law Giuseppe Rosati, led the rebirth of the café.', es: '<b>La familia Sergio.</b> Desde 1973 Michele Sergio, con sus hijos Arturo y Antonio y su yerno Giuseppe Rosati, impulsó el renacimiento del local.', fr: '<b>La famille Sergio.</b> À partir de 1973, Michele Sergio, avec ses fils Arturo et Antonio et son gendre Giuseppe Rosati, a mené la renaissance du café.', de: '<b>Die Familie Sergio.</b> Ab 1973 führte Michele Sergio mit seinen Söhnen Arturo und Antonio und seinem Schwiegersohn Giuseppe Rosati das Haus zu neuem Leben.', jp: '<b>セルジョ家です。</b>1973年から、ミケーレ・セルジョが息子のアルトゥーロとアントニオ、娘婿のジュゼッペ・ロザーティとともに店を再興しました。' } },
  { k: ['sissi', 'sisi', 'violett', 'violet', 'viola ', 'veilchen', 'principessa', 'princess', 'princesa', 'princesse', 'prinzessin', 'シシィ', 'スミレ', '皇妃'], items: ['Coppa Principessa Sissi'],
    chip: { it: 'Cos\'è la Coppa Principessa Sissi?', en: 'What is the Coppa Principessa Sissi?', es: '¿Qué es la Coppa Principessa Sissi?', fr: 'Qu\'est-ce que la Coppa Principessa Sissi ?', de: 'Was ist die Coppa Principessa Sissi?', jp: 'コッパ・プリンチペッサ・シシィとは？' },
    a: { it: '<b>Un omaggio a un\'ospite.</b> Nel 1890 la principessa Sissi, Elisabetta di Baviera, assaggiò il gelato alla violetta del Gambrinus. La coppa di oggi: gelato viola e panna.', en: '<b>A tribute to a guest.</b> In 1890 Princess Sisi, Elisabeth of Bavaria, tasted the violet gelato of Gambrinus. Today\'s cup: violet gelato and whipped cream.', es: '<b>Un homenaje a una huésped.</b> En 1890 la princesa Sissi, Isabel de Baviera, probó el helado de violeta del Gambrinus. La copa de hoy: helado de violeta y nata.', fr: '<b>Un hommage à une invitée.</b> En 1890, la princesse Sissi, Élisabeth de Bavière, goûta la glace à la violette du Gambrinus. La coupe d\'aujourd\'hui : glace à la violette et chantilly.', de: '<b>Eine Hommage an einen Gast.</b> 1890 kostete Prinzessin Sisi, Elisabeth von Bayern, das Veilcheneis des Gambrinus. Der Becher von heute: Veilcheneis und Sahne.', jp: '<b>ある賓客へのオマージュ。</b>1890年、皇妃シシィ（エリーザベト）がガンブリヌスのスミレのジェラートを味わいました。現在のカップは、スミレのジェラートと生クリームです。' } },
  { k: ['serao', 'il mattino', 'scrittr', 'giornal', 'writer', 'newspaper', 'escritora', 'periodico', 'ecrivain', 'journal', 'schriftsteller', 'zeitung', '作家', '新聞', 'セラオ'],
    a: { it: '<b>Matilde Serao.</b> La scrittrice fondò Il Mattino ai tavolini del Gambrinus, e nei suoi libri racconta le abitudini dei napoletani a tavola.', en: '<b>Matilde Serao.</b> The writer founded the newspaper Il Mattino at the tables of Gambrinus, and her books describe how Neapolitans ate.', es: '<b>Matilde Serao.</b> La escritora fundó el diario Il Mattino en las mesas del Gambrinus, y en sus libros cuenta las costumbres de los napolitanos en la mesa.', fr: '<b>Matilde Serao.</b> L\'écrivaine fonda le journal Il Mattino aux tables du Gambrinus, et ses livres racontent les habitudes des Napolitains à table.', de: '<b>Matilde Serao.</b> Die Schriftstellerin gründete die Zeitung Il Mattino an den Tischen des Gambrinus; ihre Bücher erzählen von den Essgewohnheiten der Neapolitaner.', jp: '<b>マティルデ・セラオ。</b>この作家はガンブリヌスのテーブルで新聞「イル・マッティーノ」を創刊し、著書にナポリの人々の食の習慣を描きました。' } },
  { k: ['maria carolina', 'regina ', 'nobil', 'origine', 'origini', 'borbon', 'queen', 'noble', 'reina ', 'reine ', 'konigin', 'adelig', '女王', '王妃', '起源', '高貴'],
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
  { k: ['tazzina bollente', 'tazzina calda', 'bollente', 'rovente', 'scotta', 'cup so hot', 'hot cup', 'quema', 'brulante', 'tasse so', '熱い'],
    chip: { it: 'Perché la tazzina scotta?', en: 'Why is the cup so hot?', es: '¿Por qué quema la taza?', fr: 'Pourquoi la tasse est-elle brûlante ?', de: 'Warum ist die Tasse so heiß?', jp: 'なぜカップが熱いのですか？' },
    a: { it: '<b>È voluto.</b> A Napoli la tazzina si serve rovente: il caffè resta alla temperatura giusta, e chi lo beve non può farlo distrattamente.', en: '<b>On purpose.</b> In Naples the cup is served scalding: the coffee stays at the right temperature, and you cannot drink it absent-mindedly.', es: '<b>Es a propósito.</b> En Nápoles la taza se sirve ardiendo: el café se mantiene a la temperatura justa y no se puede beber distraído.', fr: '<b>C\'est voulu.</b> À Naples, la tasse est servie brûlante : le café reste à la bonne température, et on ne peut pas le boire distraitement.', de: '<b>Mit Absicht.</b> In Neapel wird die Tasse glühend heiß serviert: Der Kaffee bleibt auf der richtigen Temperatur, und man kann ihn nicht nebenbei trinken.', jp: '<b>わざとです。</b>ナポリではカップを熱々にして出します。コーヒーが適温に保たれ、うわの空では飲めなくなるからです。' } },
  { k: ['cinque m ', '5 m ', 'five m', 'cinco m ', 'cinq m ', 'funf m ', 'regole', 'espresso perfetto', 'leva ', 'macchina ', 'miscela', 'rules', 'perfect espresso', 'lever', 'reglas', 'regles', 'regeln', 'hebel', 'ルール', 'レバー', '5つ'],
    chip: { it: 'Cosa sono le cinque M?', en: 'What are the five Ms?', es: '¿Qué son las cinco M?', fr: 'Que sont les cinq M ?', de: 'Was sind die fünf M?', jp: '「5つのM」とは？' },
    a: { it: '<b>Le regole dell\'espresso napoletano.</b> Miscela, Macchina, Macina, Mano, Manutenzione. Le racconta Michele Sergio, terza generazione della famiglia. A Napoli la macchina è ancora quella a leva.', en: '<b>The rules of Neapolitan espresso.</b> Miscela (blend), Macchina (machine), Macina (grind), Mano (hand), Manutenzione (care). Michele Sergio, third generation of the family, tells them. In Naples the machine is still the lever one.', es: '<b>Las reglas del espresso napolitano.</b> Miscela (mezcla), Macchina (máquina), Macina (molienda), Mano (mano), Manutenzione (mantenimiento). Las cuenta Michele Sergio, tercera generación de la familia. En Nápoles la máquina sigue siendo la de palanca.', fr: '<b>Les règles de l\'espresso napolitain.</b> Miscela (mélange), Macchina (machine), Macina (mouture), Mano (main), Manutenzione (entretien). C\'est Michele Sergio, troisième génération de la famille, qui les raconte. À Naples, la machine est encore à levier.', de: '<b>Die Regeln des neapolitanischen Espresso.</b> Miscela (Mischung), Macchina (Maschine), Macina (Mahlgrad), Mano (Hand), Manutenzione (Pflege). Michele Sergio, dritte Generation der Familie, erzählt sie. In Neapel ist die Maschine noch die mit dem Hebel.', jp: '<b>ナポリ式エスプレッソの決まりごと。</b>ミシェーラ（ブレンド）、マッキナ（マシン）、マチナ（挽き）、マーノ（手）、マヌテンツィオーネ（手入れ）。家族の三代目ミケーレ・セルジョが語り継いでいます。ナポリのマシンは今もレバー式です。' } },
  { k: ['analcol', 'analcool', 'senza alcol', 'senza alcool', 'no alcol', 'no alcool', 'alcohol-free', 'non alcoholic', 'non-alcoholic', 'without alcohol', 'no alcohol', 'sin alcohol', 'sans alcool', 'alkoholfrei', 'ohne alkohol', 'ノンアルコール', 'アルコールなし'], group: 'Cocktail analcolici',
    chip: { it: 'Cosa c\'è senza alcol?', en: 'Anything without alcohol?', es: '¿Qué hay sin alcohol?', fr: 'Qu\'avez-vous sans alcool ?', de: 'Was gibt es ohne Alkohol?', jp: 'ノンアルコールはありますか？' },
    a: { it: '<b>Sei cocktail senza alcol,</b> più spremute, succhi e il The freddo Gambrinus con granita di limone.', en: '<b>Six alcohol-free cocktails,</b> plus fresh juices and the Gambrinus iced tea with lemon granita.', es: '<b>Seis cócteles sin alcohol,</b> además de zumos naturales y el té frío Gambrinus con granizado de limón.', fr: '<b>Six cocktails sans alcool,</b> ainsi que des jus pressés et le thé glacé Gambrinus au granité de citron.', de: '<b>Sechs alkoholfreie Cocktails,</b> dazu frisch gepresste Säfte und der Gambrinus-Eistee mit Zitronengranita.', jp: '<b>ノンアルコールカクテルが6種類。</b>ほかに搾りたてジュースや、レモンのグラニータ入りガンブリヌス・アイスティーもあります。' } },
  { p: 2, k: ['sicur', 'safe', 'segur', 'sicher', 'unbedenklich', 'danger', 'gefahr', 'pericol', 'rischi', 'risk', 'riesgo', 'peligro', 'risque', 'risiko', '安全', '危険', '大丈夫', 'gravid', 'incinta', 'allatt', 'pregnan', 'breastfeed', 'embaraz', 'lactancia', 'enceinte', 'allait', 'schwanger', 'stillend', 'stillzeit', 'kosher', 'halal', 'dieta ', 'a dieta', 'on a diet', 'my diet', 'au regime', 'diat ', 'favism', 'pine nut', 'frutti di mare', 'fruits de mer', 'pflanzlich', 'plant based', '妊娠', '妊婦', '授乳', 'ハラル', 'コーシャ', 'coeliac', 'frutta a guscio', 'a guscio', 'frutta secca', 'tree nut', 'fruits a coque', 'fruit a coque', 'frutos de cascara', 'schalenfr', 'tracce', 'traces', 'trazas', 'spuren ', 'diabet', 'dairy', 'latticin', 'lacteo', 'laitier', 'milchprodukt', 'wheat', 'frumento', 'trigo ', 'weizen', 'ble ', 'lleva ', 'llevan ', '小麦', '乳製品', '糖尿', 'アレルゲン', '原材料', '成分', '入って', '含', 'allerg', 'alerg', 'glutin', 'gluten', 'celiac', 'celiaq', 'coeliaq', 'zoliak', 'lattosio', 'lactos', 'laktos', 'vegan', 'veget', 'intoller', 'intoler', 'unvertrag', 'contien', 'contain', 'contient', 'enthalt', 'ingredient', 'zutaten', 'noci ', 'arachid', 'nut ', 'nuts', 'peanut', 'nueces', 'frutos secos', 'cacahuet', 'noix ', 'nusse ', 'erdnuss', 'アレルギー', 'グルテン', 'ヴィーガン', 'ビーガン', 'ベジタリアン', '乳糖'],
    a: { it: '<b>Chiedi in sala.</b> Il menù non riporta allergeni e ingredienti completi: il personale ti dice con certezza cosa fa per te.', en: '<b>Please ask our staff.</b> The menu does not list allergens or full ingredients: the staff will tell you for certain what suits you.', es: '<b>Pregunta en sala.</b> La carta no indica alérgenos ni ingredientes completos: el personal te dirá con certeza qué te conviene.', fr: '<b>Demandez en salle.</b> La carte n\'indique ni les allergènes ni la liste complète des ingrédients : le personnel vous renseignera avec certitude.', de: '<b>Bitte fragen Sie unser Personal.</b> Die Karte nennt weder Allergene noch vollständige Zutaten: Das Personal sagt Ihnen sicher, was für Sie passt.', jp: '<b>スタッフにお尋ねください。</b>メニューにはアレルゲンや全ての原材料は載っていません。スタッフが確かなことをお伝えします。' } },
  { p: 1, k: ['bagno ', 'toilet', 'restroom', 'bathroom', 'wc ', 'aseo', 'bano ', 'banos ', 'wifi', 'wi fi', 'トイレ', 'お手洗い'],
    a: T.none },
  { p: 1, k: ['orari ', 'orario', 'a che ora', 'aprite', 'apre ', 'chiudete', 'chiude ', 'siete aperti', 'siete chiusi', 'aperti ', 'aperto oggi', 'aperto domani', 'aperto la ', 'opening', 'open ', 'close ', 'closed', 'closing', 'what time', 'horario', 'que hora', 'abren', 'abierto', 'abre ', 'cierra', 'cerrado', 'horaire', 'heures', 'quelle heure', 'ouvrez', 'vous ouvert', 'fermez', 'ferme ', 'fermeture', 'offnungszeit', 'geoffnet', 'offen ', 'offnen', 'schliess', 'geschlossen', '営業', '何時', '開店', '閉店', '定休'],
    a: { it: '<b>Meglio sentire il locale.</b> Gli orari qui non ci sono: te li dicono in sala o al telefono, <a href="tel:+39081417582">+39 081 417582</a>.', en: '<b>Best to ask the café.</b> Opening hours are not listed here: ask our staff or call <a href="tel:+39081417582">+39 081 417582</a>.', es: '<b>Mejor preguntar en el local.</b> Aquí no figuran los horarios: pregunta en sala o llama al <a href="tel:+39081417582">+39 081 417582</a>.', fr: '<b>Mieux vaut demander au café.</b> Les horaires ne figurent pas ici : demandez en salle ou appelez le <a href="tel:+39081417582">+39 081 417582</a>.', de: '<b>Am besten direkt fragen.</b> Die Öffnungszeiten stehen hier nicht: Fragen Sie unser Personal oder rufen Sie an, <a href="tel:+39081417582">+39 081 417582</a>.', jp: '<b>お店にご確認ください。</b>営業時間はここには載っていません。スタッフにお尋ねいただくか、お電話ください：<a href="tel:+39081417582">+39 081 417582</a>。' } },
  { k: ['dove ', 'dov e', 'indirizzo', 'telefono', 'prenot', 'where', 'address', 'phone', 'book ', 'booking', 'reserv', 'donde', 'direccion', 'ou est', 'ou se ', 'ou etes', 'ou vous trouv', 'ou trouver', 'adresse', 'wo ', 'reservier', '住所', '電話', '予約', 'どこ'],
    a: { it: '<b>Via Chiaia 1/2,</b> su Piazza Trieste e Trento, a Napoli. Telefono <a href="tel:+39081417582">+39 081 417582</a>.', en: '<b>Via Chiaia 1/2,</b> on Piazza Trieste e Trento, Naples. Phone <a href="tel:+39081417582">+39 081 417582</a>.', es: '<b>Via Chiaia 1/2,</b> en Piazza Trieste e Trento, Nápoles. Teléfono <a href="tel:+39081417582">+39 081 417582</a>.', fr: '<b>Via Chiaia 1/2,</b> sur la Piazza Trieste e Trento, à Naples. Téléphone <a href="tel:+39081417582">+39 081 417582</a>.', de: '<b>Via Chiaia 1/2,</b> an der Piazza Trieste e Trento, Neapel. Telefon <a href="tel:+39081417582">+39 081 417582</a>.', jp: '<b>キアイア通り1/2番地、</b>ナポリのトリエステ・エ・トレント広場に面しています。電話 <a href="tel:+39081417582">+39 081 417582</a>。' } },
  { k: ['a casa ', 'da portare', 'portar via', 'portare via', 'asporto', 'regal', 'souvenir', 'comprare', 'shop', 'take home', 'take away', 'takeaway', 'gift', 'buy ', 'comprar', 'para llevar', 'emporter', 'cadeau', 'acheter', 'geschenk', 'kaufen', 'mitnehm', 'おみやげ', 'お土産', '買'], sec: 'shop',
    a: { it: '<b>Il Gambrinus a casa.</b> Caffè in latta, tazzine e torte si portano via, e lo shop spedisce: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', en: '<b>Gambrinus at home.</b> Tinned coffee, cups and cakes to take away, and the shop ships: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', es: '<b>El Gambrinus en casa.</b> Café en lata, tazas y tartas para llevar, y la tienda hace envíos: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', fr: '<b>Le Gambrinus à la maison.</b> Café en boîte, tasses et gâteaux à emporter, et la boutique expédie : <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', de: '<b>Das Gambrinus für zu Hause.</b> Kaffee in der Dose, Tassen und Torten zum Mitnehmen, und der Shop verschickt: <a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>.', jp: '<b>ご自宅でもガンブリヌスを。</b>缶入りコーヒー、カップ、ケーキをお持ち帰りいただけます。オンラインショップからの発送も：<a href="https://grancaffegambrinus.shop/" target="_blank" rel="noopener">grancaffegambrinus.shop</a>。' } },
];
const STOP = {
  it: ['un', 'la', 'le', 'al', 'con', 'per', 'cosa', 'che', 'il', 'lo', 'dove', 'avete', 'senza', 'chi', 'una', 'quale', 'perche', 'come', 'vorrei', 'qualcosa', 'del', 'della', 'gli', 'sono', 'cos', 'nel', 'nella', 'nello', 'nelle', 'nei', 'ha', 'hanno'],
  en: ['what', 'is', 'the', 'do', 'you', 'have', 'where', 'who', 'without', 'any', 'can', 'how', 'why', 'with', 'something', 'are', 'does', 'and', 'for', 'like', 'has', 'there'],
  es: ['al', 'tengo', 'un', 'una', 'la', 'de', 'que', 'es', 'el', 'donde', 'tienen', 'hay', 'sin', 'quien', 'cual', 'los', 'las', 'por', 'algo', 'con', 'quiero', 'tienes', 'como', 'del'],
  fr: ['un', 'la', 'de', 'quand', 'quel', 'quelle', 'est', 'le', 'les', 'avez', 'vous', 'sans', 'qui', 'une', 'des', 'quoi', 'pourquoi', 'avec', 'quelque', 'chose', 'je', 'voudrais', 'du', 'qu', 'dans'],
  de: ['was', 'ist', 'der', 'die', 'das', 'haben', 'sie', 'ohne', 'wer', 'gibt', 'ein', 'eine', 'und', 'warum', 'mit', 'etwas', 'ich', 'mochte', 'wie', 'im', 'hat'],
};
const ALLSTOP = new Set(Object.values(STOP).flat());
/* parole che non dicono quale voce si cerca */
const FILL = new Set(['quanto', 'costa', 'costano', 'prezzo', 'prezzi', 'posso', 'avere', 'prendere', 'ciao', 'buongiorno', 'buonasera', 'grazie', 'favore', 'menu', 'much', 'many', 'cost', 'price', 'want', 'would', 'could', 'get', 'please', 'hello', 'thanks', 'cuanto', 'cuesta', 'cuestan', 'precio', 'favor', 'hola', 'gracias', 'carta', 'combien', 'coute', 'coutent', 'prix', 'bonjour', 'merci', 'plait', 'carte', 'viel', 'wieviel', 'kostet', 'kosten', 'preis', 'bitte', 'hallo', 'danke', 'karte']);
const SENZA = /(^| )(senza|without|no|sin|sans|ohne|priv[oaie]|niente|kein\w*|pas de?) |(^| )zero (?=\S)|\w ?(free|frei) |[\u30a0-\u30ff\u4e00-\u9fff]なし|抜き|フリー/;
/* allergie e intolleranze anche dentro una parola composta (Nussallergie, Milchunverträglichkeit) */
const ALLERG = /allerg|alerg|unvertrag|intol+er|zoliak|c[oe]+lia[cq]|glut[ei]n|la[ck]tos|lattos/;
/* «c'è latte nel babà?», «is there milk in…»: è chiedere cosa contiene */
/* allergeni e divieti scritti con un'emoji (arachide, noce, latte, uovo, grano, crostacei, pesce, soia, divieto, pericolo, gravidanza): norm() le butta via, qui valgono come la parola */
const EMO = /[\u{1F95C}\u{1F330}\u{1F95B}\u{1F37C}\u{1F95A}\u{1F33E}\u{1F990}\u{1F980}\u{1F99E}\u{1F991}\u{1F419}\u{1F9AA}\u{1F41F}\u{1F420}\u{1FAD8}\u{1F6AB}\u{26D4}\u{274C}\u{1F645}\u{26A0}\u{2620}\u{1F930}\u{1F931}\u{1F927}\u{1F489}]/u;
/* alfabeti che la pagina non legge (greco, cirillico, ebraico, arabo, indiani, thai, coreano): norm() li butta via e resterebbe mezza domanda */
const ALTRA = /[\u0370-\u052f\u0590-\u074f\u0900-\u0e7f\u1100-\u11ff\uac00-\ud7af]/;
const DENTRO = / (c e|ci sono|is there|are there|y a t il|hay|ist|sind) ((il|lo|la|l|i|gli|le|del|dello|della|dell|dei|degli|delle|any|some|du|de la|de l|des|d|da|dort) )?\S+ (in|nel|nello|nella|nell|nei|negli|nelle|dentro|inside|dans|en|im|drin) /;
/* ---------- «uova nella pastiera?», «pastiera has milk?»: ingrediente + piatto va sempre al personale ----------
   MAI: allergeni che non sono voci del menù, sempre al personale. LATTE, NOCI, VARI: sono anche prodotti, da soli danno l'elenco. */
const W = s => new Set(s.split(' '));
const MAI = W('glutine gluten grano frumento farina farine wheat flour trigo harina weizen mehl segale farro rye barley spelt seigle roggen gerste centeno cebada crostacei crostaceo crustaceans crustacean shellfish crustaceos crustaces krebstiere krustentiere mariscos gamberi gamberetti shrimp shrimps prawn prawns crab gambas camarones crevettes garnelen krabben arachidi arachide peanut peanuts cacahuetes cacahuete erdnusse erdnuss noci noce nuts nut walnut walnuts nueces nuez noix nusse nuss walnusse anacardi cashew cashews pinoli sedano celery apio celeri sellerie senape mustard mostaza moutarde senf sesamo sesame sesam solfiti solfito sulphites sulfites sulfite sulfitos sulfitos sulfit schwefel lupini lupino lupin lupine lupins lupinen altramuces altramuz molluschi mollusco molluscs mollusks moluscos mollusques weichtiere cozze vongole mussels clams oysters mejillones almejas moules huitres muscheln calamari polpo squid octopus');
const VOCE = W('latte milk leche lait milch uova uovo egg eggs huevo huevos oeuf oeufs ei eier pesce pesci fish pescado poisson poissons fisch burro butter mantequilla beurre soia soja soya soy zucchero sugar azucar sucre zucker maiale pork cerdo porc schwein schweinefleisch');
const GUSTO = W('mandorla mandorle almond almonds almendra almendras amande amandes mandel mandeln nocciola nocciole hazelnut hazelnuts avellana avellanas noisette noisettes haselnuss haselnusse pistacchio pistacchi pistachio pistachios pistacho pistachos pistache pistaches pistazie pistazien panna crema creme cream nata sahne orzo avena oat hafer avoine tonno tuna atun thon thunfisch salmone salmon saumon lachs prosciutto ham jamon jambon schinken formaggio cheese queso fromage kase mozzarella ricotta mascarpone');
const ALTRI = W('cioccolato cioccolata chocolate chocolat schokolade cacao cocoa kakao canditi candito uvetta raisins pasas rosinen rum rhum ron alcol alcool alcohol alkohol miele honey miel honig strutto lard caffeina caffeine cafeina koffein');
/* piatti generici e parole neutre: «gelato al pistacchio», «hot milk» restano richieste di una voce */
const CAFFE = W('caffe coffee coffees cafe cafes kaffee te tea tee'), GENER = W('gelato gelati icecream helado helados glace glaces eis torta torte cake cakes tarta gateau kuchen dolce dolci dessert desserts postre postres panino panini sandwich sandwiches toast pizza pizzetta pizze insalata salad ensalada salade salat');
const NEUTRE = W('aux alla allo alle all agli degli dello delle dei macchiato nuovo nuova nuovi nuove caldo calda freddo fredda grande piccolo piccola doppio montata hot cold iced large small whipped caliente frio fria chaud chaude froid heiss heisse kalt kalte geschlagen glass bicchiere tazza cup vaso verre glas tasse voglio ordinare order nuevo nueva nuevos nuevas better boisson boissons frisch frische frischer frisches dream inventato inventata inventati invented when quando invento inventado invente erfunden chiama chiamano called avete hai here qui aqui ici hier abbiamo cose');
const LEGA = / (al|alla|allo|ai|alle|all|con|di|d|with|of|de|du|au|aux|avec|a la|mit|mit der) /, NEL = / (nel|nello|nella|nell|nei|negli|nelle|nela|dentro|in|inside|dans|en|im|drin) /;
const HA = / (ha|hanno|has|does|hat|lleva|llevan) |\S (tiene|tienen) /, CE = / (c e|ci sono|is there|are there|y a t il|il y a|hay|gibt es) /;
const JMAI = /(?<!コ|ヘーゼル)ナッツ|ピーナ|落花生|くるみ|クルミ|小麦|甲殻|エビ|えび|海老|カニ|貝|軟体|セロリ|マスタード|からし|ゴマ|ごま|胡麻|亜硫酸|ルピナス|ルパン|ルピン/, JVOCE = /卵|たまご|タマゴ|玉子|牛乳|ミルク|乳|大豆|豆乳|魚|アーモンド|ピスタチオ|ヘーゼルナッツ|バター|チーズ|クリーム|砂糖|豚|サーモン|ツナ|マグロ/g;
const JNEUTRE = /アイス|ホット|コーヒー|カフェ|ケーキ|ジェラート|カプチーノ|下|注文|値段|何|円/g;
/* un errore di battitura: una lettera in più, in meno, diversa o scambiata; due nelle parole lunghe */
function vicine(a, b) {
  const max = Math.min(a.length, b.length) > 8 ? 2 : 1; if (Math.abs(a.length - b.length) > max) return false;
  const d = [[...Array(b.length + 1).keys()]];
  for (let i = 1; i <= a.length; i++) { d[i] = [i]; for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } }
  return d[a.length][b.length] <= max;
}
function dentro(q, n) {
  if (JP.test(q)) {
    const j = q.normalize('NFKC'); if (JMAI.test(j)) return true;
    const via = j.replace(JVOCE, ''); if (via === j) return false;
    return /入|使|含|アレル|ダメ|だめ/.test(j) || /[a-z\u30a1-\u30fa\u4e00-\u9fff]/i.test(via.replace(JNEUTRE, ''));
  }
  if (/maní/i.test(q)) return true;                              // arachidi in spagnolo; «mani» senza accento sono le mani
  n = n.replace(/ ice cream(s?) /g, ' icecream '); if (detect(q) === 'es') n = n.replace(/ soy /, ' ');
  /* «senza alcol» ha la sua risposta (i sei cocktail), ma non per un piatto: «tiramisù senza alcol» */
  const m0 = KB.find(x => x.group).k.reduce((s, w) => s.split(' ' + w).join(' '), n);
  if (m0 !== n && m0.split(' ').some(w => PIATTI.has(w) || GENER.has(w))) return true;
  n = m0;
  /* il nome intero di una voce («latte macchiato», «prosciutto e melone») conta come piatto, non come ingrediente */
  NOMI.forEach(x => { n = n.split(x).join(' § '); });
  const noto = w => STOPW(w) || NEUTRE.has(w) || CAFFE.has(w) || GENER.has(w) || VOCAB.has(w);
  const tipo = w => MAI.has(w) ? 'm' : VOCE.has(w) ? 'v' : GUSTO.has(w) ? 'g' : ALTRI.has(w) ? 'a' : /.(milch|nusse|nuss|mandeln)$/.test(w) ? 'm' : '';
  const piatto = w => w === '§' || PIATTI.has(w) || (w.length > 5 && !noto(w) && [...PIATTI].some(p => p.length > 5 && vicine(w, p)));
  const min = n.trim().split(' ').some(piatto) ? 3 : 4;          // accanto a un piatto si perdonano i refusi anche nelle parole corte
  const ws = n.trim().split(' ').map(w => { let c = tipo(w); if (!c && w.length >= (min === 4 ? 5 : 3) && !noto(w)) for (const [s, k] of [[MAI, 'm'], [VOCE, 'v'], [GUSTO, 'g'], [ALTRI, 'a']]) if (!c) for (const x of s) if ((x.length > min && vicine(w, x)) || w.replace(/(.)\1/g, '$1') === x) { c = k === 'm' ? 'v' : k; break; } return [w, c]; });
  const ing = ws.filter(x => x[1]), solo = c => ing.every(x => x[1] === c);
  if (ing.some(x => x[1] === 'm')) return true;
  if (!ing.length) {                                             // ingrediente che non conosciamo: «canditi nella pastiera», «does the babà have…»
    if (KB[0].k.some(w => has(n, w))) return false;
    const m = n.match(/ (\S{3,}) (?:nel|nello|nella|nell|nei|negli|nelle|nela|in|dans|en|im) (?:(?:the|la|le|les|l|el|los|las|der|die|dem|den|il|lo|un|una|une|einem|einer|your) )?(\S+) /);
    if (m && !STOPW(m[1]) && !NEUTRE.has(m[1]) && piatto(m[2])) return true;
    const h = n.match(/(\S+) (?:ha|hanno|has|hat|tiene|tienen) (?!inventat|vint|avut)\S/); if (h && piatto(h[1])) return true;
    return / does .* have /.test(n) && ws.some(x => piatto(x[0]));
  }
  if (NEL.test(n) || HA.test(n)) return true;
  const resto = ws.filter(([w, c]) => w === '§' || !c && w.length > 2 && !STOPW(w) && !NEUTRE.has(w) && !CAFFE.has(w) && !GENER.has(w) && !KB.some(x => !x.items && x.p !== 2 && x.k.some(k => has(' ' + w + ' ', k)))).map(x => x[0]);
  if (resto.length && solo('a') && !resto.some(piatto)) return false;   // «cioccolato fondente»
  if (resto.length) return !(solo('a') && LEGA.test(n)) && !(resto.join() === 'cappuccino' && ing.some(x => /^so(ia|ja|ya|y)$/.test(x[0])));   // «babà al rum», «cappuccino con latte di soia» sono voci
  if (ws.some(x => GENER.has(x[0]))) return ing.some(x => x[1] === 'v');
  if (ws.some(x => CAFFE.has(x[0]))) return ing.some(x => x[1] === 'v') && !LEGA.test(n);
  if (ing.some(x => x[1] === 'v') && ing.some(x => x[1] === 'a')) return true;   // «cioccolata calda latte?»
  return CE.test(n) && !solo('g') && !solo('a');
}
/* parole che chiedono una sezione intera: inizio di parola, con lo spazio solo la parola intera */
const SK = {
  caffetteria: ['caffe ', 'caffetteria', 'coffee', 'cafe ', 'cafes ', 'kaffee', 'コーヒー', '珈琲'],
  pasticceria: ['dolce ', 'dolci ', 'pasticc', 'dessert', 'cake', 'sweet', 'pastr', 'postre', 'dulce', 'pastel', 'gateau', 'patisserie', 'kuchen', 'geback', 'nachtisch', 'ケーキ', 'デザート', 'お菓子'],
  ristorazione: ['mangiar', 'mangia ', 'cucina', 'pranzo', 'cena ', 'food', 'eat ', 'lunch', 'dinner', 'comer ', 'comida', 'almuerzo', 'manger', 'dejeuner', 'diner ', 'essen ', 'mittagessen', '食事', '食べ', 'ランチ'],
  gelateria: ['gelat', 'ice cream', 'helado', 'glace', 'eis ', 'アイス', 'ジェラート'],
  cocktail: ['cocktail', 'spritz', 'coctel', 'カクテル'],
  spumanti: ['spumant', 'bollicin', 'champagne', 'sparkling', 'espumos', 'champan', 'bulles', 'schaumwein', 'sekt ', 'シャンパン', 'スパークリング'],
  vini: ['vino ', 'vini ', 'wine', 'vinos ', 'vin ', 'vins ', 'wein', 'ワイン'],
  liquori: ['liquor', 'amari ', 'distillat', 'spirits', 'licor', 'spiritueux', 'spirituosen', 'リキュール'],
};

/* ---------- stato ---------- */
/* NFKD: anche le lettere a larghezza piena delle tastiere giapponesi (ｇｌｕｔｅｎ) e il katakana stretto; via i caratteri invisibili del testo copiato */
const norm = s => (s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u00ad\u200b-\u200f\u2060\ufeff]/g, '').replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]+/g, ' ');
const JP = /[\u3040-\u30ff\u4e00-\u9fff]/;
/* n è una domanda normalizzata fra due spazi; w una parola chiave normalizzata */
const has = (n, w) => n.includes(JP.test(w) ? w : ' ' + w);
const nav = (navigator.language || 'it').toLowerCase();
let saved = null;
try { saved = localStorage.getItem('gb-lang'); } catch (e) {}
let lang = qs.get('lang') || saved || (nav.startsWith('ja') ? 'jp' : Object.keys(LANGS).find(l => nav.startsWith(l)) || 'en');
if (!Object.prototype.hasOwnProperty.call(LANGS, lang)) lang = 'it';   // solo le sei lingue: «constructor» o «toString» nell'indirizzo fermavano la pagina
const hour = qs.has('ora') ? +qs.get('ora') : new Date().getHours() + new Date().getMinutes() / 60;
const part = hour >= 5 && hour < 11.5 ? 'morning' : hour >= 11.5 && hour < 17 ? 'day' : 'evening';
const ORDER = {
  morning: ['caffetteria', 'pasticceria', 'bar', 'ristorazione', 'gelateria', 'cocktail', 'spumanti', 'vini', 'liquori', 'shop'],
  day: ['ristorazione', 'caffetteria', 'pasticceria', 'gelateria', 'bar', 'cocktail', 'spumanti', 'vini', 'liquori', 'shop'],
  evening: ['cocktail', 'spumanti', 'vini', 'ristorazione', 'caffetteria', 'pasticceria', 'gelateria', 'bar', 'liquori', 'shop'],
}[part];
const SECS = ORDER.map(id => MENU.find(s => s.id === id)).filter(Boolean);
const ITEMS = [];
SECS.forEach(s => s.items.forEach((it, i) => { it.id = s.id + '-' + i; it.sec = s.id; ITEMS.push(it); it.name = ' ' + norm(it.n).trim() + ' '; it.hay = ' ' + norm([it.n, ...Object.values(it.d || {})].join(' ')).trim() + ' '; }));
/* per dentro(): nomi interi con più parole, parole dei piatti, tutte le parole del menù (non sono errori di battitura) */
const NOMI = ITEMS.map(i => i.name).filter(x => x.trim().includes(' ')).sort((a, b) => b.length - a.length);
const STOPW = w => ALLSTOP.has(w) || FILL.has(w);
const PIATTI = new Set(ITEMS.filter(i => ['caffetteria', 'pasticceria', 'ristorazione', 'gelateria', 'shop'].includes(i.sec)).flatMap(i => i.name.trim().split(' ')).filter(w => w.length > 3 && !CAFFE.has(w) && !STOPW(w) && !NEUTRE.has(w) && !/^(gambrinus|napol|american|principessa|latta|tazz|casa|limone|fragol|special|paradise|infuso)/.test(w)));
const VOCAB = new Set(ITEMS.flatMap(i => i.hay.trim().split(' ')));
const byId = id => ITEMS.find(i => i.id === id);
KB.forEach(k => { k.k = k.k.map(norm); });
Object.keys(SK).forEach(s => { SK[s] = SK[s].map(norm); });
let table = {};
try { table = JSON.parse(sessionStorage.getItem('gb-table') || '{}'); } catch (e) {}
/* il tavolo salvato si rilegge come un dato non fidato: solo voci vere del menù, solo quantità intere da 1 a 99 */
table = Object.fromEntries(Object.entries(table && typeof table === 'object' && !Array.isArray(table) ? table : {}).filter(([id, n]) => byId(id) && Number.isInteger(n) && n > 0 && n < 100));
const t = k => T[k][lang] || T[k].it;
const money = v => '€ ' + v.toFixed(2).replace('.', ',');
const priceOf = (it, l = lang) => money(it.p) + (it.u ? ' ' + T.kg[l] : '');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- disegno ---------- */
/* i nomi delle voci restano in italiano in tutte le lingue: lo si dice al lettore di schermo, che altrimenti li legge con la pronuncia della pagina */
const voce = n => /^(American breakfast|Banana split|Caesar salad|Chicken club|Iced coffee|Long drink|Moscow Mule|Sandwiches|Turkey club|Virgin Sex)/.test(n) ? 'en' : 'it';
const calmo = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const TITOLO = { it: 'Il menù', en: 'The menu', es: 'La carta', fr: 'La carte', de: 'Die Karte', jp: 'メニュー' };
const INDICE = { it: 'Sezioni del menù', en: 'Menu sections', es: 'Secciones de la carta', fr: 'Rubriques de la carte', de: 'Abschnitte der Karte', jp: 'メニューのカテゴリー' };
function row(it, l = lang) {
  const q = table[it.id] ? `<i class="it-q">${table[it.id]}</i>` : '';
  const ph = it.i ? `<span class="it-ph"><img loading="lazy" decoding="async" width="68" height="68" src="assets/menu/${it.i}" alt=""></span>` : '';
  const d = it.d && (it.d[l] || it.d.it);
  return `<button class="it${it.i ? '' : ' nop'}" data-id="${it.id}">${ph}<span><span lang="${voce(it.n)}" class="it-n">${esc(it.n)}${q}</span>${d ? `<span class="it-d">${esc(d)}</span>` : ''}</span><span class="it-p">${priceOf(it, l)}</span></button>`;
}
function render() {
  document.documentElement.lang = lang === 'jp' ? 'ja' : lang;
  document.title = TITOLO[lang] + ' · Gran Caffè Gambrinus';
  $('.tabs').setAttribute('aria-label', INDICE[lang]);
  document.body.classList.toggle('jp', lang === 'jp');
  $('.lang-now').textContent = CODE[lang];
  $('.lang-btn').setAttribute('aria-label', CODE[lang] + ' · Lingua / Language');
  $('.salta').textContent = t('skip');
  $$('.sheet .close').forEach(b => b.setAttribute('aria-label', t('close')));
  $('.waiter .close').setAttribute('aria-label', t('close')); $('.waiter .close').setAttribute('lang', lang === 'jp' ? 'ja' : lang);   // il foglio è in italiano per il cameriere, il bottone è del cliente
  $('.hello-h').textContent = t(part);
  $('.hello-p').textContent = t(part === 'morning' ? 'subMorning' : part === 'day' ? 'subDay' : 'subEvening');
  $('.tabs-in').innerHTML = SECS.map(s => `<a href="#${s.id}">${SEC[s.id][lang]}</a>`).join('');
  $('#menu').innerHTML = SECS.map(s => {
    const title = SEC[s.id][lang], story = s.story && (s.story[lang] || s.story.it);
    let g = null;
    const rows = s.items.map(it => { let h = ''; if (it.g && it.g !== g) { g = it.g; h = `<h3 class="grp">${(GRP[g] || {})[lang] || g}</h3>`; } return h + row(it); }).join('');
    const head = s.hero ? `<div class="sec-hero"><img loading="lazy" decoding="async" src="assets/menu/${s.hero}" alt=""><h2>${title}</h2></div>` : `<div class="sec-plain"><h2>${title}</h2></div>`;
    return `<section class="sec" id="${s.id}">${head}${story ? `<p class="sec-story rv">${esc(story)}.</p>` : ''}${rows}</section>`;
  }).join('');
  $('.foot-note').textContent = t('foot');
  $('.dock-ask-t').textContent = t('ask');
  $('.dock-table-t').textContent = t('table');
  $('.ask-eyebrow').textContent = t('ask');
  $('.ask-in').placeholder = t('askPh'); $('.ask-in').setAttribute('aria-label', t('ask')); $('.ask-go').setAttribute('aria-label', t('send')); $('.dock-ask').setAttribute('aria-label', t('ask'));
  $('.table-eyebrow').textContent = t('table');
  $('.table-total-l').textContent = t('total');
  $('.table-show').textContent = t('show');
  $('.table-hint').textContent = t('hint');
  $('.ask-chips').innerHTML = KB.map((k, i) => k.chip ? `<button data-k="${i}">${esc(k.chip[lang])}</button>` : '').join('');
  $('.ask-log').innerHTML = `<div class="a">${t('askHi')}</div>`;
  $('.lang-list').innerHTML = Object.entries(LANGS).map(([k, v]) => `<li><button lang="${k === 'jp' ? 'ja' : k}" data-l="${k}"${k === lang ? ' aria-current="true"' : ''}>${v}</button></li>`).join('');
  watch(); dock();
}
function dock() {
  const n = Object.values(table).reduce((a, b) => a + b, 0);
  $('.dock-table').hidden = !n; $('.dock-n').textContent = n; $('.dock').classList.toggle('has', !!n);
  try { sessionStorage.setItem('gb-table', JSON.stringify(table)); } catch (e) {}
}
/* sezione attiva e comparsa */
let io, io2;
function watch() {
  io?.disconnect(); io2?.disconnect();
  const tabs = $$('.tabs a');
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    tabs.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const on = $('.tabs a.on'), box = $('.tabs-in'); if (on) box.scrollTo({ left: on.offsetLeft - 24, behavior: calmo() ? 'auto' : 'smooth' });
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.sec').forEach(s => io.observe(s));
  io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(r => io2.observe(r));
  setTimeout(() => $$('.rv').forEach(r => { const b = r.getBoundingClientRect(); if (b.top < innerHeight) r.classList.add('in'); }), 2500);
}

/* ---------- fogli ---------- */
const scrim = $('.scrim');
/* con un foglio aperto la pagina sotto non prende il fuoco; alla chiusura il fuoco torna da dove era partito */
let back = null;
function under(on) { $$('body > :not(.sheet):not(.scrim):not(.waiter):not(script)').forEach(e => { e.inert = on; }); }
function open(sh) {
  if (!$('.sheet.open')) back = document.activeElement;
  $$('.sheet.open').forEach(s => s !== sh && shut(s));
  sh.inert = false; sh.classList.add('open'); sh.setAttribute('aria-hidden', 'false'); scrim.hidden = false; document.body.classList.add('lock');
  under(true); $('.close', sh).focus({ preventScroll: true });
}
function shut(sh) { sh.classList.remove('open'); sh.setAttribute('aria-hidden', 'true'); sh.inert = true; }
function closeAll() { $$('.sheet.open').forEach(shut); scrim.hidden = true; document.body.classList.remove('lock'); under(false); if (back && back.isConnected) back.focus({ preventScroll: true }); back = null; }
scrim.addEventListener('click', closeAll);
$$('.sheet .close').forEach(b => b.addEventListener('click', closeAll));
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('.lang-list').hidden) { langList(false); $('.lang-btn').focus(); return; } const w = $('.waiter'), was = !w.hidden; w.hidden = true; closeAll(); if (was) $('.dock-table').focus({ preventScroll: true }); });

let current = null;
function showItem(id) {
  const it = byId(id); if (!it) return; current = it;
  const sh = $('.item-sheet');
  sh.classList.toggle('nop', !it.i);
  if (it.i) { const im = $('.item-photo img'); im.src = 'assets/menu/' + it.i; im.alt = it.n; im.lang = voce(it.n); }
  $('.item-sec').textContent = SEC[it.sec][lang];
  $('.item-name').textContent = it.n; $('.item-name').lang = voce(it.n);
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
  const l = e.target.closest('[data-l]'); if (l) { lang = l.dataset.l; try { localStorage.setItem('gb-lang', lang); } catch (e) {} langList(false); render(); $('.lang-btn').focus(); return; }
  const c = e.target.closest('[data-k]'); if (c) return ask(KB[c.dataset.k].chip[lang], KB[c.dataset.k]);
  if (!e.target.closest('.lang-btn')) langList(false);
});
function langList(on) { $('.lang-list').hidden = !on; $('.lang-btn').setAttribute('aria-expanded', on); }
$('.lang-btn').addEventListener('click', () => langList($('.lang-list').hidden));
$('.top').addEventListener('focusout', e => { if (e.relatedTarget && !$('.top').contains(e.relatedTarget)) langList(false); });   // uscendo col Tab l'elenco non resta aperto sopra la pagina

/* il mio tavolo */
function drawTable() {
  const ids = Object.keys(table).filter(id => table[id] > 0 && byId(id));
  if (!ids.length) { closeAll(); return; }
  $('.table-list').innerHTML = ids.map(id => { const it = byId(id); return `<li><span lang="${voce(it.n)}" class="tl-n">${esc(it.n)}</span><span class="tl-q"><button lang="${voce(it.n)}" data-d="-1" data-t="${id}" aria-label="− ${esc(it.n)}">−</button><span>${table[id]}</span><button lang="${voce(it.n)}" data-d="1" data-t="${id}" aria-label="+ ${esc(it.n)}">+</button></span><span class="tl-p">${money(it.p * table[id])}</span></li>`; }).join('');
  $('.table-total-v').textContent = money(ids.reduce((a, id) => a + byId(id).p * table[id], 0));
}
$('.dock-table').addEventListener('click', () => { drawTable(); open($('.table-sheet')); });
$('.table-list').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const id = b.dataset.t; table[id] = Math.max(0, (table[id] || 0) + +b.dataset.d); if (!table[id]) delete table[id]; dock(); badge(id); drawTable(); if ($('.table-sheet.open')) ($(`.table-list [data-t="${id}"][data-d="${b.dataset.d}"]`) || $('.table-sheet .close')).focus({ preventScroll: true }); });
$('.table-show').addEventListener('click', () => {
  const ids = Object.keys(table).filter(id => byId(id));
  $('.waiter-list').innerHTML = ids.map(id => `<li><b>${table[id]} ×</b><span>${esc(byId(id).n)}</span></li>`).join('');
  $('.waiter-total').textContent = 'Totale da menù: ' + money(ids.reduce((a, id) => a + byId(id).p * table[id], 0));
  closeAll(); under(true); $('.waiter').hidden = false; document.body.classList.add('lock'); $('.waiter .close').focus({ preventScroll: true });
});
$('.waiter .close').addEventListener('click', () => { $('.waiter').hidden = true; closeAll(); $('.dock-table').focus({ preventScroll: true }); });

/* ---------- chiedi al Gambrinus ---------- */
const the = q => /th[ée]/i.test(q) && /é/i.test(q);           // «thé» francese, non l'articolo inglese
function detect(q) {
  if (JP.test(q)) return 'jp';
  const w = norm(q).split(' ').filter(x => !(x === 'the' && the(q))); let best = null, top = 0, tie = false;
  for (const l in STOP) { const n = w.filter(x => STOP[l].includes(x)).length; if (n > top) { top = n; best = l; tie = false; } else if (n === top && n) tie = true; }
  return best && !tie ? best : lang;
}
/* voci del menù: parola intera nel nome, poi inizio di parola, poi descrizione. Le parole corte solo intere. */
function find(words) {
  const score = (i, w) => {
    if (JP.test(w)) return i.hay.includes(w) ? 3 : 0;
    const st = w.length > 4 ? w.replace(/[aeious]$/, '') : w, part = w.length > 3 ? ' ' + st : ' ' + w + ' ';
    return i.name.includes(' ' + w + ' ') ? 6 : i.name.includes(part) ? 4 : i.hay.includes(' ' + w + ' ') ? 2 : i.hay.includes(part) ? 1 : 0;
  };
  const sc = ITEMS.map(i => [words.reduce((a, w) => a + score(i, w), 0), i]).filter(x => x[0]).sort((a, b) => b[0] - a[0]);
  return sc.filter(x => x[0] * 2 >= sc[0][0]).slice(0, 6).map(x => x[1]);
}
function search(q, n) {
  if (SENZA.test(n)) return [];                                  // «senza zucchero»: il menù non lo dice, meglio chi è in sala
  const words = JP.test(q) ? n.match(/[\u3099\u309a\u30a0-\u30ff]{2,}|[\u4e00-\u9fff]{2,}/g) || []
    : n.split(' ').filter(w => (w.length > 2 || w === 'te') && !FILL.has(w) && (!ALLSTOP.has(w) || (w === 'the' && the(q)))).map(w => w === 'the' ? 'te' : w);
  const sec = Object.keys(SK).find(s => SK[s].some(w => has(n, w)));
  if (!sec) return find(words);
  const own = SK[sec].flatMap(w => w.trim().split(' ')), rest = words.filter(w => !own.some(o => w.startsWith(o)));
  return rest.length && find(rest).length ? find(words) : ITEMS.filter(i => i.sec === sec).slice(0, 8);
}
function answer(q, k, piena) {
  const l = k ? lang : detect(q), n = ' ' + norm(q).trim() + ' ';
  /* domanda che la pagina non legge per intero: lunga quanto il limite del campo (maxlength in menu.html: può essere arrivata tagliata) o in un altro alfabeto. Risponde chi è in sala */
  if (!k && (piena || q.length >= 200 || ALTRA.test(q))) return { l, html: T.none[l] };
  let best = k || null, top = 0;
  if (!k) KB.forEach(x => { const s = x.k.filter(w => has(n, w)).length, v = s + 9 * (x.p || 0); if (s && v > top) { top = v; best = x; } });
  /* allergeni e «cosa c'è dentro» battono ogni altra risposta, anche orari e bagno (p: 2) */
  if (!k && (ALLERG.test(n) || DENTRO.test(n) || EMO.test(q) || dentro(q, n))) best = KB.find(x => x.p === 2);
  /* «senza qualcosa» su una voce che ha la sua risposta (pastiera senza latte, senza nocciole): il menù non lo dice, risponde chi è in sala */
  if (!k && best && !best.p && SENZA.test(best.group ? best.k.reduce((s, w) => s.split(w).join(' '), n) : n)) best = null;   // «senza alcol» resta, «analcolico senza uova» no
  let items = [];
  if (best) {
    if (best.items) items = best.items.map(x => ITEMS.find(i => i.n === x)).filter(Boolean);
    if (best.group) items = ITEMS.filter(i => i.g === best.group);
    if (best.sec) items = ITEMS.filter(i => i.sec === best.sec);
  } else items = search(q, n);
  let html = best ? best.a[l] : items.length ? T.found[l] : T.none[l];
  if (items.length) html += `<div class="a-items">${items.map(i => row(i, l)).join('')}</div>`;
  return { l, html };
}
function ask(q, k) {
  const piena = q.length >= 200;                                 // contata prima di togliere gli spazi: il campo taglia lì
  q = q.trim(); if (!q) return;
  const log = $('.ask-log'), r = answer(q, k, piena);
  log.insertAdjacentHTML('beforeend', `<div class="q">${esc(q)}</div>`);
  const dom = log.lastElementChild, a = document.createElement('div'); a.className = 'a'; a.lang = r.l === 'jp' ? 'ja' : r.l; a.innerHTML = r.html;
  a.style.opacity = 0; log.append(a);
  /* si scorre alla domanda, non in fondo: con una lista lunga la risposta resterebbe fuori */
  requestAnimationFrame(() => { a.style.transition = 'opacity .5s .15s'; a.style.opacity = 1; log.scrollTo({ top: log.scrollTop + dom.getBoundingClientRect().top - log.getBoundingClientRect().top - 12, behavior: calmo() ? 'auto' : 'smooth' }); });
}
$('.dock-ask').addEventListener('click', () => open($('.ask-sheet')));
$('.ask-form').addEventListener('submit', e => { e.preventDefault(); const i = $('.ask-in'); ask(i.value); i.value = ''; });


render();
if (qs.has('chiedi')) open($('.ask-sheet'));
})();
