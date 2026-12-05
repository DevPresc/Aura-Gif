(function () {
  'use strict';
  const A = (window.AuraGif = window.AuraGif || {});

  A.LANGUES = [
    { id: 'en', lib: 'EN', nom: 'English' },
    { id: 'fr', lib: 'FR', nom: 'Français' },
    { id: 'es', lib: 'ES', nom: 'Español' },
    { id: 'it', lib: 'IT', nom: 'Italiano' },
    { id: 'zh', lib: 'ZH', nom: '简体中文', cjk: true },
  ];

  A.ARTICLES = {
    en: [
      {
        rubrique: 'Culture',
        titre: 'How {w} quietly took over the internet',
        chapo: 'No campaign, no known inventor, and yet {w} is now the word everyone reaches for.',
        signature: 'By Maya Lindqvist · 6 min read',
        corps: [
          'It started in the comment sections, the way these things usually do. A handful of people began using {w} to describe a feeling that did not have a name yet, and within weeks the word was everywhere.',
          '“You cannot fake it,” says a linguist who has been tracking the trend since the spring. “People recognise {w} the moment they see it, even if they could never explain it.”',
          'Brands have noticed. Several have already tried to borrow the word for their campaigns, with results that range from charming to painfully awkward.',
          'What happens next is anyone’s guess. Most internet slang burns out within a year, but {w} seems to have found something more durable: a place in the way people actually talk.',
        ],
      },
      {
        rubrique: 'Opinion',
        titre: 'In defence of {w}',
        chapo: 'Critics call it a passing fad. They are missing the point entirely.',
        signature: 'By Daniel Okafor · Columnist',
        corps: [
          'Every few years a word arrives that makes older readers roll their eyes. This year, that word is {w}, and I would like to say a few things in its favour.',
          'First, language has always moved this way. Words we now find perfectly ordinary were once dismissed as lazy, vulgar or simply too new to be trusted.',
          'Second, {w} is useful. It captures something precise, something our existing vocabulary kept circling without ever quite landing on.',
          'So let people say {w}. If the word is empty, it will disappear on its own. If it is not, we will be glad we stopped arguing and started listening.',
        ],
      },
      {
        rubrique: 'Science',
        titre: 'Researchers put {w} under the microscope',
        chapo: 'A new study tries to measure what millions of people seem to sense instinctively.',
        signature: 'By Elena Marsh · Science desk',
        corps: [
          'For the study, volunteers watched short clips and answered a single question: does this person have what people now call {w}? Their answers were surprisingly consistent.',
          '“We expected noise,” one of the authors admits. “Instead, people agree on {w} far more often than they agree on beauty or humour.”',
          'The team is careful not to overstate the results. The sample was small, and the clips were chosen by the researchers themselves.',
          'Still, the paper has already been shared thousands of times, mostly by people who say it confirms what they knew all along.',
        ],
      },
      {
        rubrique: 'Business',
        titre: 'The {w} economy is bigger than you think',
        chapo: 'From candles to coaching sessions, an entire market now sells the promise of {w}.',
        signature: 'By Priya Raman · Markets',
        corps: [
          'Search for {w} online and you will find an astonishing range of products: scented candles, workshops, phone cases, even a weekend retreat in the mountains.',
          'Analysts struggle to put a number on it, partly because nobody agrees on where the trend begins and ends. What they do agree on is that demand is still rising.',
          '“The smart companies are not selling {w} directly,” one consultant explains. “They are selling the confidence that comes with it.”',
          'Sceptics warn that the bubble could burst as quickly as it inflated. For now, though, the shelves keep filling up.',
        ],
      },
      {
        rubrique: 'Education',
        titre: 'Teachers say {w} has entered the classroom',
        chapo: 'Students use it, parents ask about it, and schools are not sure what to do.',
        signature: 'By Hannah Weiss · Education',
        corps: [
          'In a secondary school on the edge of the city, a teacher wrote {w} on the board last month and asked her class to define it. The discussion lasted the entire hour.',
          '“They had strong opinions,” she recalls. “Some said it was about confidence, others said it was about style. Everyone agreed it mattered.”',
          'Not every school is so relaxed. A few have asked students to keep the word out of their essays, arguing that it means everything and nothing at the same time.',
          'The students, unsurprisingly, have kept using {w} anyway.',
        ],
      },
      {
        rubrique: 'Interview',
        titre: '“{w} is not something you can buy”',
        chapo: 'A sociologist explains why a single word has become a mirror for an entire generation.',
        signature: 'Interview by Tom Asher',
        corps: [
          'Why did {w} catch on so quickly? “Because it gives people a simple way to talk about something complicated,” she says, “namely how we come across to others.”',
          'She points out that the word spread fastest among people who spend most of their time online, where first impressions are everything and second chances are rare.',
          '“When everyone is performing, {w} becomes a kind of currency,” she adds. “You earn it slowly and lose it in a second.”',
          'Asked whether the trend will last, she laughs. “The word might change. The need behind it will not.”',
        ],
      },
    ],

    fr: [
      {
        rubrique: 'Culture',
        titre: 'Comment {w} a envahi Internet sans prévenir',
        chapo: 'Aucune marque derrière, aucun inventeur connu : et pourtant, {w} est sur toutes les lèvres.',
        signature: 'Par Camille Arnaud · 6 min de lecture',
        corps: [
          'Tout a commencé dans les commentaires, comme souvent. Quelques internautes ont employé {w} pour décrire une sensation qui n’avait pas encore de nom, et en quelques semaines le mot s’est retrouvé partout.',
          '« Impossible de faire semblant, explique une linguiste qui suit le phénomène depuis le printemps. Les gens reconnaissent {w} au premier coup d’œil, même s’ils seraient incapables de l’expliquer. »',
          'Les marques, elles, ont flairé l’aubaine. Plusieurs ont déjà tenté de récupérer le mot pour leurs campagnes, avec des résultats allant du charmant au franchement gênant.',
          'La suite reste incertaine. L’argot d’Internet s’essouffle souvent en moins d’un an, mais {w} semble avoir trouvé quelque chose de plus solide : une place dans la façon dont on parle vraiment.',
        ],
      },
      {
        rubrique: 'Opinion',
        titre: 'Plaidoyer pour {w}',
        chapo: 'Ses détracteurs n’y voient qu’une mode passagère. Ils passent complètement à côté.',
        signature: 'Par Julien Morel · Chroniqueur',
        corps: [
          'Tous les dix ans environ, un mot débarque et fait lever les yeux au ciel aux plus anciens. Cette année, ce mot, c’est {w}, et j’aimerais prendre sa défense.',
          'D’abord, la langue a toujours évolué ainsi. Des mots qui nous semblent aujourd’hui parfaitement banals ont longtemps été jugés paresseux, vulgaires ou trop récents pour être honnêtes.',
          'Ensuite, {w} est utile. Il désigne quelque chose de précis, que notre vocabulaire frôlait depuis longtemps sans jamais vraiment le nommer.',
          'Alors laissons les gens dire {w}. Si le mot est creux, il disparaîtra tout seul. S’il ne l’est pas, nous serons contents d’avoir cessé de débattre pour enfin écouter.',
        ],
      },
      {
        rubrique: 'Sciences',
        titre: 'Des chercheurs ont passé {w} au microscope',
        chapo: 'Une étude tente de mesurer ce que des millions de personnes semblent percevoir d’instinct.',
        signature: 'Par Élise Marchand · Service sciences',
        corps: [
          'Pour cette étude, des volontaires ont visionné de courtes vidéos avant de répondre à une seule question : cette personne a-t-elle ce qu’on appelle {w} ? Les réponses se sont révélées étonnamment cohérentes.',
          '« Nous nous attendions à du bruit, reconnaît l’une des autrices. Au lieu de cela, les participants s’accordent bien plus souvent sur {w} que sur la beauté ou l’humour. »',
          'L’équipe se garde bien de surinterpréter ses résultats. L’échantillon était réduit, et les vidéos avaient été choisies par les chercheurs eux-mêmes.',
          'L’article a pourtant déjà été partagé des milliers de fois, surtout par des gens qui affirment qu’il confirme ce qu’ils savaient depuis toujours.',
        ],
      },
      {
        rubrique: 'Économie',
        titre: 'Derrière {w}, un marché qui pèse plus lourd qu’on ne le croit',
        chapo: 'Bougies, coaching, retraites au vert : tout un secteur vend désormais la promesse {de}{w}.',
        signature: 'Par Sofia Benali · Marchés',
        corps: [
          'Tapez {w} dans un moteur de recherche et vous tomberez sur une gamme de produits étonnante : bougies parfumées, ateliers, coques de téléphone, et même un week-end de retraite à la montagne.',
          'Les analystes peinent à chiffrer le phénomène, notamment parce que personne ne s’accorde sur ses contours. Tous constatent en revanche que la demande continue de grimper.',
          '« Les entreprises malignes ne vendent pas {w} directement, explique un consultant. Elles vendent l’assurance qui va avec. »',
          'Les sceptiques préviennent que la bulle pourrait éclater aussi vite qu’elle a gonflé. Pour l’instant, les rayons continuent de se remplir.',
        ],
      },
      {
        rubrique: 'Éducation',
        titre: '{w} s’invite dans les salles de classe',
        chapo: 'Les élèves l’emploient, les parents s’interrogent, et les écoles ne savent pas trop quoi en faire.',
        signature: 'Par Hélène Roux · Éducation',
        corps: [
          'Dans un collège en périphérie de la ville, une professeure a écrit {w} au tableau le mois dernier en demandant à sa classe de le définir. Le débat a duré toute l’heure.',
          '« Ils avaient des avis très tranchés, raconte-t-elle. Pour certains, c’est une question de confiance, pour d’autres, une question de style. Tous étaient d’accord pour dire que ça compte. »',
          'Toutes les écoles ne sont pas aussi détendues. Quelques-unes ont demandé aux élèves de bannir le mot de leurs copies, estimant qu’il veut tout et rien dire à la fois.',
          'Sans surprise, les élèves continuent d’employer {w} malgré tout.',
        ],
      },
      {
        rubrique: 'Entretien',
        titre: '« {w} ne s’achète pas »',
        chapo: 'Une sociologue explique pourquoi un simple mot est devenu le miroir de toute une génération.',
        signature: 'Propos recueillis par Thomas Lévy',
        corps: [
          'Comment expliquer le succès fulgurant {de}{w} ? « C’est une façon simple de parler de quelque chose de compliqué, répond-elle : la manière dont les autres nous perçoivent. »',
          'Elle souligne que le mot s’est d’abord répandu chez ceux qui passent le plus de temps en ligne, là où la première impression compte plus que tout et où les secondes chances sont rares.',
          '« Quand tout le monde est en représentation, {w} devient une sorte de monnaie, ajoute-t-elle. On l’accumule lentement, on la perd en une seconde. »',
          'Et la tendance va-t-elle durer ? Elle sourit. « Le mot changera peut-être. Le besoin qu’il exprime, lui, ne changera pas. »',
        ],
      },
    ],

    es: [
      {
        rubrique: 'Cultura',
        titre: 'Cómo {w} conquistó internet sin que nadie se diera cuenta',
        chapo: 'Sin campaña ni inventor conocido, {w} se ha convertido en la palabra que todos tienen en la boca.',
        signature: 'Por Lucía Ferrer · 6 min de lectura',
        corps: [
          'Todo empezó en los comentarios, como suele pasar. Unos cuantos usuarios empezaron a usar {w} para describir una sensación que todavía no tenía nombre, y en pocas semanas la palabra estaba en todas partes.',
          '«No se puede fingir», explica una lingüista que sigue el fenómeno desde la primavera. «La gente reconoce {w} en cuanto lo ve, aunque nunca sabría explicarlo».',
          'Las marcas también se han dado cuenta. Varias ya han intentado apropiarse de la palabra para sus campañas, con resultados que van de lo encantador a lo francamente incómodo.',
          'Lo que pase después es una incógnita. La jerga de internet suele apagarse en menos de un año, pero {w} parece haber encontrado algo más duradero: un lugar en la forma en que la gente habla de verdad.',
        ],
      },
      {
        rubrique: 'Opinión',
        titre: 'En defensa de {w}',
        chapo: 'Sus críticos dicen que es una moda pasajera. No han entendido nada.',
        signature: 'Por Javier Ortega · Columnista',
        corps: [
          'Cada pocos años llega una palabra que hace que los mayores pongan los ojos en blanco. Este año esa palabra es {w}, y me gustaría decir algo a su favor.',
          'Primero, el idioma siempre ha cambiado así. Palabras que hoy nos parecen de lo más normales fueron consideradas en su día perezosas, vulgares o demasiado nuevas para tomarlas en serio.',
          'Segundo, {w} es útil. Nombra algo preciso, algo que nuestro vocabulario rondaba desde hacía tiempo sin llegar nunca a decirlo.',
          'Así que dejemos que la gente diga {w}. Si la palabra está vacía, desaparecerá sola. Si no lo está, nos alegraremos de haber dejado de discutir para empezar a escuchar.',
        ],
      },
      {
        rubrique: 'Ciencia',
        titre: 'Unos investigadores ponen {w} bajo el microscopio',
        chapo: 'Un nuevo estudio intenta medir lo que millones de personas parecen percibir por instinto.',
        signature: 'Por Marta Salinas · Sección de ciencia',
        corps: [
          'Para el estudio, varios voluntarios vieron vídeos cortos y respondieron a una sola pregunta: ¿tiene esta persona eso que llaman {w}? Sus respuestas fueron sorprendentemente coherentes.',
          '«Esperábamos ruido», admite una de las autoras. «En cambio, la gente se pone de acuerdo sobre {w} mucho más a menudo que sobre la belleza o el humor».',
          'El equipo evita exagerar los resultados. La muestra era pequeña y los vídeos los eligieron los propios investigadores.',
          'Aun así, el artículo ya se ha compartido miles de veces, sobre todo por personas que dicen que confirma lo que siempre habían sabido.',
        ],
      },
      {
        rubrique: 'Economía',
        titre: 'Detrás de {w} hay un negocio mayor de lo que parece',
        chapo: 'Velas, sesiones de coaching, retiros en la montaña: todo un sector vende ahora la promesa de {w}.',
        signature: 'Por Andrea Vidal · Mercados',
        corps: [
          'Busque {w} en internet y encontrará una variedad asombrosa de productos: velas aromáticas, talleres, fundas de móvil e incluso un fin de semana de retiro en la sierra.',
          'A los analistas les cuesta ponerle cifra, en parte porque nadie se pone de acuerdo sobre dónde empieza y dónde acaba la tendencia. En lo que sí coinciden es en que la demanda sigue creciendo.',
          '«Las empresas listas no venden {w} directamente», explica un consultor. «Venden la seguridad que viene con ello».',
          'Los escépticos advierten que la burbuja podría estallar tan rápido como se infló. Por ahora, las estanterías siguen llenándose.',
        ],
      },
      {
        rubrique: 'Educación',
        titre: '{w} ya ha llegado a las aulas',
        chapo: 'Los alumnos lo usan, los padres preguntan y los colegios no saben muy bien qué hacer.',
        signature: 'Por Clara Núñez · Educación',
        corps: [
          'En un instituto de las afueras, una profesora escribió {w} en la pizarra el mes pasado y pidió a su clase que lo definiera. El debate duró toda la hora.',
          '«Tenían opiniones muy firmes», recuerda. «Unos decían que era cuestión de confianza; otros, de estilo. Todos coincidían en que importa».',
          'No todos los centros son tan relajados. Algunos han pedido a los alumnos que no usen la palabra en sus redacciones, con el argumento de que lo significa todo y nada a la vez.',
          'Como era de esperar, los alumnos siguen diciendo {w} de todos modos.',
        ],
      },
      {
        rubrique: 'Entrevista',
        titre: '«{w} no se puede comprar»',
        chapo: 'Una socióloga explica por qué una sola palabra se ha convertido en el espejo de toda una generación.',
        signature: 'Entrevista de Pablo Ruiz',
        corps: [
          '¿Por qué {w} se ha extendido tan rápido? «Porque da a la gente una forma sencilla de hablar de algo complicado», responde, «es decir, de cómo nos ven los demás».',
          'Señala que la palabra se propagó primero entre quienes pasan más tiempo conectados, donde la primera impresión lo es todo y las segundas oportunidades escasean.',
          '«Cuando todo el mundo está actuando, {w} se convierte en una especie de moneda», añade. «Se gana despacio y se pierde en un segundo».',
          '¿Durará la tendencia? Se ríe. «Puede que la palabra cambie. La necesidad que hay detrás, no».',
        ],
      },
    ],

    it: [
      {
        rubrique: 'Cultura',
        titre: 'Come {w} ha conquistato internet senza che nessuno se ne accorgesse',
        chapo: 'Nessuna campagna, nessun inventore noto: eppure oggi tutti hanno sulla bocca la parola {w}.',
        signature: 'di Giulia Conti · 6 min di lettura',
        corps: [
          'Tutto è cominciato nei commenti, come spesso accade. Alcuni utenti hanno iniziato a usare {w} per descrivere una sensazione che non aveva ancora un nome, e nel giro di poche settimane la parola era ovunque.',
          '«Non si può fingere», spiega una linguista che segue il fenomeno dalla primavera. «La gente riconosce {w} al primo sguardo, anche se non saprebbe mai spiegarlo».',
          'Anche i marchi se ne sono accorti. Diversi hanno già provato a usare la parola nelle loro campagne, con risultati che vanno dal simpatico al decisamente imbarazzante.',
          'Cosa succederà ora è difficile dirlo. Lo slang di internet di solito si esaurisce in meno di un anno, ma {w} sembra aver trovato qualcosa di più solido: un posto nel modo in cui le persone parlano davvero.',
        ],
      },
      {
        rubrique: 'Opinione',
        titre: 'In difesa di {w}',
        chapo: 'I critici parlano di una moda passeggera. Non hanno capito niente.',
        signature: 'di Marco Ferri · Editorialista',
        corps: [
          'Ogni tanto arriva una parola che fa alzare gli occhi al cielo ai più anziani. Quest’anno quella parola è {w}, e vorrei dire qualcosa in sua difesa.',
          'Primo, la lingua è sempre cambiata così. Parole che oggi ci sembrano del tutto normali un tempo erano considerate pigre, volgari o troppo nuove per essere prese sul serio.',
          'Secondo, {w} è utile. Indica qualcosa di preciso, qualcosa intorno a cui il nostro vocabolario girava da tempo senza mai riuscire a nominarlo.',
          'Quindi lasciamo che la gente dica {w}. Se la parola è vuota, sparirà da sola. Se non lo è, saremo contenti di aver smesso di discutere per cominciare ad ascoltare.',
        ],
      },
      {
        rubrique: 'Scienza',
        titre: 'Alcuni ricercatori hanno messo {w} sotto la lente',
        chapo: 'Un nuovo studio prova a misurare ciò che milioni di persone sembrano percepire d’istinto.',
        signature: 'di Sara Galli · Redazione scienza',
        corps: [
          'Per lo studio, alcuni volontari hanno guardato brevi video e risposto a una sola domanda: questa persona ha quello che chiamano {w}? Le risposte sono state sorprendentemente coerenti.',
          '«Ci aspettavamo rumore», ammette una delle autrici. «Invece le persone si trovano d’accordo su {w} molto più spesso che sulla bellezza o sull’umorismo».',
          'Il gruppo evita di esagerare. Il campione era piccolo e i video erano stati scelti dagli stessi ricercatori.',
          'Eppure l’articolo è già stato condiviso migliaia di volte, soprattutto da chi sostiene che confermi ciò che sapeva da sempre.',
        ],
      },
      {
        rubrique: 'Economia',
        titre: 'Dietro {w} c’è un mercato più grande di quanto sembri',
        chapo: 'Candele, sessioni di coaching, ritiri in montagna: un intero settore vende ormai la promessa di {w}.',
        signature: 'di Chiara Moretti · Mercati',
        corps: [
          'Cercate {w} online e troverete una gamma di prodotti sorprendente: candele profumate, laboratori, cover per il telefono, perfino un weekend di ritiro in montagna.',
          'Gli analisti faticano a dare una cifra, anche perché nessuno è d’accordo su dove la tendenza cominci e dove finisca. Su una cosa però concordano: la domanda continua a crescere.',
          '«Le aziende furbe non vendono {w} direttamente», spiega un consulente. «Vendono la sicurezza che ne deriva».',
          'Gli scettici avvertono che la bolla potrebbe scoppiare con la stessa rapidità con cui si è gonfiata. Per ora, però, gli scaffali continuano a riempirsi.',
        ],
      },
      {
        rubrique: 'Scuola',
        titre: '{w} arriva anche in classe',
        chapo: 'Gli studenti ne parlano, i genitori fanno domande e le scuole non sanno bene cosa fare.',
        signature: 'di Elena Bassi · Scuola',
        corps: [
          'In una scuola superiore di periferia, il mese scorso un’insegnante ha scritto {w} alla lavagna e ha chiesto alla classe di definirlo. La discussione è durata tutta l’ora.',
          '«Avevano opinioni molto decise», racconta. «Per alcuni era una questione di sicurezza, per altri di stile. Tutti erano d’accordo che conta».',
          'Non tutte le scuole sono così rilassate. Alcune hanno chiesto agli studenti di non usare la parola nei temi, sostenendo che significa tutto e niente allo stesso tempo.',
          'Com’era prevedibile, gli studenti continuano a dire {w} lo stesso.',
        ],
      },
      {
        rubrique: 'Intervista',
        titre: '«{w} non si compra»',
        chapo: 'Una sociologa spiega perché una sola parola è diventata lo specchio di un’intera generazione.',
        signature: 'Intervista di Luca Fontana',
        corps: [
          'Come si spiega il successo di {w}? «È un modo semplice per parlare di una cosa complicata», risponde, «cioè di come ci vedono gli altri».',
          'Fa notare che la parola si è diffusa prima tra chi passa più tempo online, dove la prima impressione è tutto e le seconde occasioni sono rare.',
          '«Quando tutti recitano, {w} diventa una specie di moneta», aggiunge. «La si guadagna lentamente e la si perde in un attimo».',
          'La tendenza durerà? Ride. «Forse la parola cambierà. Il bisogno che c’è dietro, no».',
        ],
      },
    ],

    zh: [
      {
        rubrique: '文化',
        titre: '{w}是如何悄悄占领互联网的',
        chapo: '没有人策划，也没有人拥有它，可如今{w}已经成了人人挂在嘴边的词。',
        signature: '文／林晓雯 · 阅读约6分钟',
        corps: [
          '和往常一样，一切始于评论区。几位网友开始用{w}来形容一种还没有名字的感觉，短短几周，这个词就随处可见。',
          '“这种东西装不出来，”一位从春天起就在追踪这一现象的语言学家说，“人们一眼就能认出{w}，哪怕他们根本说不清它是什么。”',
          '品牌也嗅到了商机。已经有好几家试图把这个词用进广告，效果从可爱到尴尬不等。',
          '接下来会怎样，谁也说不准。网络流行语通常不到一年就会过气，但{w}似乎找到了更持久的位置：它已经走进了人们真实的日常对话。',
        ],
      },
      {
        rubrique: '评论',
        titre: '为{w}说几句公道话',
        chapo: '批评者说它只是一阵风。他们完全没抓住重点。',
        signature: '文／周嘉明 · 专栏作者',
        corps: [
          '每隔几年，总会冒出一个让长辈们直翻白眼的词。今年，这个词是{w}，而我想替它说几句话。',
          '首先，语言向来就是这样演变的。许多今天看来再普通不过的词，当初也曾被批评为偷懒、粗俗，或者新得不值得信任。',
          '其次，{w}确实有用。它精准地指出了某种东西，一种我们原有的词汇绕了很久却始终没能说清的东西。',
          '所以，就让大家说{w}吧。如果这个词是空洞的，它自然会消失；如果不是，我们会庆幸自己停止了争论，开始倾听。',
        ],
      },
      {
        rubrique: '科学',
        titre: '研究人员把{w}放到了显微镜下',
        chapo: '一项新研究试图衡量数百万人似乎凭直觉就能感受到的东西。',
        signature: '文／陈思远 · 科学版',
        corps: [
          '在这项研究中，志愿者观看了一些短视频，只需回答一个问题：这个人有没有所谓的{w}？他们的答案出奇地一致。',
          '“我们原以为结果会很杂乱，”一位作者坦言，“没想到，人们对{w}的判断比对美貌或幽默的判断一致得多。”',
          '研究团队谨慎地表示不应过度解读。样本量不大，视频也是由研究人员自己挑选的。',
          '尽管如此，这篇论文已经被转发了数千次，转发者大多表示，它证实了自己早就知道的事。',
        ],
      },
      {
        rubrique: '财经',
        titre: '{w}背后的生意，比你想象的更大',
        chapo: '从香薰蜡烛到教练课程，一整个行业都在贩卖{w}的承诺。',
        signature: '文／王若琳 · 市场版',
        corps: [
          '在网上搜索{w}，你会看到种类多得惊人的商品：香薰蜡烛、工作坊、手机壳，甚至还有山里的周末静修营。',
          '分析师很难给出具体数字，部分原因在于没人说得清这股潮流的边界在哪里。但他们一致认为，需求仍在增长。',
          '“聪明的公司不会直接卖{w}，”一位顾问解释说，“他们卖的是随之而来的自信。”',
          '怀疑者警告说，泡沫可能会像它膨胀时一样迅速破裂。不过眼下，货架仍在不断被填满。',
        ],
      },
      {
        rubrique: '教育',
        titre: '{w}走进了课堂',
        chapo: '学生们在用，家长们在问，学校却不知道该怎么办。',
        signature: '文／许静 · 教育版',
        corps: [
          '上个月，在城郊的一所中学里，一位老师在黑板上写下{w}，请全班同学给它下个定义。讨论持续了整整一节课。',
          '“他们的观点都很鲜明，”她回忆道，“有人说这关乎自信，有人说这关乎风格。但大家都同意，这很重要。”',
          '并不是所有学校都这么宽松。有些学校要求学生不要在作文里用这个词，理由是它什么都能指，又什么都没说。',
          '不出所料，学生们照样把{w}挂在嘴边。',
        ],
      },
      {
        rubrique: '访谈',
        titre: '“{w}是买不来的”',
        chapo: '一位社会学家解释，为什么一个词会成为整整一代人的镜子。',
        signature: '采访／刘一凡',
        corps: [
          '{w}为什么会流行得这么快？“因为它给了人们一种简单的方式，去谈论一件复杂的事，”她说，“也就是别人如何看待我们。”',
          '她指出，这个词最先在上网时间最长的人群中传开。在网上，第一印象就是一切，第二次机会少之又少。',
          '“当每个人都在表演时，{w}就成了一种货币，”她补充道，“攒起来很慢，失去只需一秒。”',
          '这股潮流会持续下去吗？她笑了。“这个词也许会变，但它背后的需求不会。”',
        ],
      },
    ],
  };
})();
