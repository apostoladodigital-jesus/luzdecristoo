/* Acervo de mensagens cristãs — versículos + reflexões */
const messages = [
  {
    verse: "Posso todas as coisas naquele que me fortalece.",
    reference: "Filipenses 4,13"
  },
  {
    verse: "O Senhor é o meu pastor; nada me faltará.",
    reference: "Salmos 23,1"
  },
  {
    verse: "Lança o teu cuidado sobre o Senhor, e ele te susterá.",
    reference: "Salmos 55,22"
  },


  {
    verse: "Trabalha em algo, para que o diabo te encontre sempre ocupado.",
    reference: "São Jerônimo"
  },


  {
    verse: "Não se opor ao erro é aprová-lo, não defender a verdade é negá-la.",
    reference: "São Tomás de Aquino"
  },


  {
    verse: "Quando me invocardes, ireis em frente; quando orardes a mim, eu vos ouvirei.",
    reference: "Jeremias 29,12"
  },

  {
    verse: "A pessoa humana tem uma necessidade que é ainda mais profunda, uma fome que é maior que aquela que o pão pode saciar: é a fome que possui o coração humano da imensidade de Deus.",
    reference: "São João Paulo II"
  },

  {
    verse: "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo.",
    reference: "Salmos 23,4"
  },
  {
    verse: "Buscai primeiro o Reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.",
    reference: "Mateus 6,33"
  },
  {
    verse: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    reference: "Mateus 11,28"
  },

   {
    verse: "Deus se inclina até nós com misericórdia, mesmo quando estamos sujos e perdidos.",
    reference: "São Carlo Acutis"
  },

  {
    verse: "O choro pode durar uma noite, mas a alegria vem pela manhã.",
    reference: "Salmos 30,5"
  },
  {
    verse: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus.",
    reference: "Isaías 41,10"
  },

  {
    verse: "A misericórdia de Deus é infinita como o Seu amor. Só precisamos nos abrir a ela.",
    reference: "São João Paulo II"
  },

  {
    verse: "Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu.",
    reference: "Eclesiastes 3,1"
  },

  {
    verse: "Não gaste suas energias em coisas que geram preocupação, ansiedade e angústia. Só uma coisa é necessária: Eleve o seu espírito e ame a Deus.",
    reference: "São Padre Pio de Pietrelcina"
  },

  {
    verse: "Bem-aventurados os que choram, porque eles serão consolados.",
    reference: "Mateus 5,4"
  },
  {
    verse: "Aquietai-vos, e sabei que eu sou Deus.",
    reference: "Salmos 46,10"
  },

    {
      verse: "Não é a grandeza dos trabalhos, mas a grandeza do esforço que será recompensada. O que se faz por amor não é pequeno, ó meu Jesus, visto que o Vosso olhar tudo vê.",
      reference: "Santa Faustina Kowalska"
    },

    {
      verse: "Não há pecado que a misericórdia de Deus não possa alcançar",
      reference: "São Pio de Pietrelcina"
    },

    {
      verse: "O Senhor nos espera com os braços abertos de Pai. Ele nunca rejeita um coração arrependido.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "A tristeza é o olhar voltado para si; a felicidade é o olhar voltado para Jesus.",
      reference: "São Carlo Acutis"
    },

    {
      verse:"A vida só tem sentido se você se consome pelo outro.",
      reference: "Serva de Deus Chiara Corbella Petrillo"
    },

    {
      verse:"O segredo da felicidade é viver momento a momento, e agradecer ao Senhor por tudo aquilo que em sua bondade nos manda dia a dia.",
      reference: "Santa Gianna Beretta Molla"
    },

    {
      verse: "Faz poucos propósitos. Faz propósitos concretos. E cumpre-os com a ajuda de Deus.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Não há amor sem sacrifício.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Que ninguém chegue a você sem sair melhor e mais feliz.",
      reference: "Madre Teresa de Calcutá"
    },

    {
      verse: "O maior prêmio é conhecer Jesus pessoalmente.",
      reference: "Madre Teresa de Calcutá"
    },

    {
      verse: "A oração é simplesmente conversar com Deus.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Minha filha, não ignore meu apelo. Desejo a salvação de almas.",
      reference: "Mensagem de Jesus a Santa Faustina"
    },

    {
      verse: "Uma vida sem finalidade é uma vida sem fruto.",
      reference: "Santo Tomás de Aquino"
    },

    {
      verse: "O primeiro dever de um cristão é conhecer a si mesmo.",
      reference: "Santo Agostinho"
    },


    {
      verse: "Comece aonde você está. Use o que você tem. Faça o que você pode.",
      reference: "Santo Agostinho"
    },


    {
      verse: "Deus nunca nos pede mais do que podemos dar.",
      reference: "Santa Rosa de Lima"
    },

    {
      verse: "A oração é o alimento da alma.",
      reference: "São Bento"
    },

    {
      verse: "O caminho para Deus é simples: através do coração de uma criança.",
      reference: "Santa Margarida Maria Alacoque"
    },

    {
      verse: "Nós plantamos as sementes, Deus faz crescer.",
      reference: "Santo Inácio de Loyola"
    },

    {
      verse: "A santidade não consiste em fazer coisas extraordinárias, mas em fazer coisas ordinárias extraordinariamente bem.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Vença a si mesmo e você terá vencido o maior inimigo.",
      reference: "Santo Agostinho"
    },

    {
      verse: "A virtude não é conquistada em um dia, mas construída pacientemente, dia após dia.",
      reference: "Santo Tomás de Aquino"
    },

    {
      verse: "Tudo o que você faz, faça com amor.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Que Cristo nasça em seus corações.",
      reference: "São Paulo"
    },

    {
      verse: "A paciência é a virtude dos fortes.",
      reference: "Santo Agostinho"
    },

    {
      verse: "O silêncio é a linguagem de Deus; tudo o mais é tradução ruim.",
      reference: "São João da Cruz"
    },

    {
      verse: "Cada dia nos é dado como um novo começo.",
      reference: "Madre Teresa de Calcutá"
    },

    {
      verse: "Seja em paz com todos e em conflito com seus próprios vícios.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Um pequeno ato praticado diariamente é bem maior que um grande ato deixado para depois.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Deus não vê o tamanho das ações, mas o amor com o qual são feitas.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "A verdade vos libertará.",
      reference: "João 8,32"
    },


    {
      verse: "Levanta-te, caminha, não tenhas medo.",
      reference: "Jesus ressuscitado"
    },

    {
      verse: "A correção amorosa é maior que o elogio falso.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Você é capaz de muito mais do que imagina.",
      reference: "Inspiração dos santos"
    },

    
    {
      verse: "A esperança não decepciona porque o amor de Deus foi derramado em nossos corações.",
      reference: "Romanos 5,5"
    },

    {
      verse: "Faça o bem e deixe de lado a vaidade de ser reconhecido.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "Deixemos, portanto, as obras das trevas e vistamos as armas da luz.",
      reference: "Romanos 13,12"
    },


    {
      verse: "Não é pelo medo que se segue a Deus, mas pelo amor.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Confia de todo o teu coração no Senhor, e não te estribes na tua própria prudência.",
      reference: "Provérbios 3,5"
    },

    {
      verse: "O ódio suscita discórdias, mas o amor cobre todas as ofensas.",
      reference: "Provérbios 10,12"
    },

    {
      verse: "Eis que estou à porta (do teu coração) e bato. Se alguém ouvir a minha voz e me abrir a porta, entrarei nele, cearei com ele, e ele comigo.",
      reference: "Apocalipse 3,20"
    },

    {
      verse: "As misericórdias do Senhor são a causa de não sermos consumidos, porque os seus bens não tiveram fim.",
      reference: "Lamentações 3,22"
    },

    {
      verse: "Tu amas tudo o que existe, e não odeias coisa alguma do que fizeste.",
      reference: "Sabedoria 11,24"
    },


    {
      verse: "Honra a teu pai e a tua mãe, para que te vá bem, e vivas muito tempo sobre a terra.",
      reference: "Efésios 6,2-3"
    },

    {
      verse: "Basta-te a minha graça, porque a virtude se aperfeiçoa na fraqueza.",
      reference: "2 Coríntios 12,9"
    },


    {
      verse: "A paz de Cristo presida em vossos corações, pois para ela fostes chamados num só corpo.",
      reference: "Colossenses 3,15"
    },

    {
      verse: "Amados, amemos uns aos outros, porque o amor é de Deus.",
      reference: "1 João 4,7"
    },

    {
      verse: "Eis que estou à porta e bato; se alguém ouve a minha voz e me abre a porta, entrarei em sua casa e cearei com ele, e ele comigo.",
      reference: "Apocalipse 3,20"
    },

     {
      verse: "Bem-aventurados os puros de coração, porque eles verão a Deus.",
      reference: "Mateus 5,8"
    },

     {
      verse: "A batalha contra o pecado é a única batalha na qual vence aquele que foge.",
      reference: "São Filipe Neri"
    },

    {
      verse: "Bem-aventurados os que têm fome e sede de justiça, porque serão fartos.",
      reference: "Mateus 5,6"
    },

     {
      verse: "Jesus não exige de nós grandes ações, mas simplesmente entrega e gratidão.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Bem-aventurados os misericordiosos, porque alcançarão misericórdia.",
      reference: "Mateus 5,7"
    },

    {
      verse: "Bem-aventurados os que sofrem perseguição por causa da justiça, porque deles é o Reino dos Céus.",
      reference: "Mateus 5,10"
    },

    {
      verse: "Não é verdade que teus dias são iguais! Se colocares amor nos teus dias, cada dia será diferente.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Vinde a mim todos os que estais fatigados e carregados, e eu vos aliviarei.",
      reference: "Mateus 11,28"
    },

    {
      verse: "Então, caro amigo, quando é que começaremos a amar a Deus?.",
      reference: "São Filipe Neri"
    },

    {
      verse: "Os que esperam no Senhor renovam as suas forças.",
      reference: "Isaías 40,31"
    },


    {
      verse: "Há algo santo, divino. Escondido nas coisas mais comuns.",
      reference: "São Josemaria Escrivá"
    },


    {
      verse: "Buscai o Senhor enquanto ele se deixa encontrar.",
      reference: "Isaías 55,6"
    },


    {
      verse: "Meus filhinhos, não amemos (somente) de palavra e com a língua, mas por obra e em verdade.",
      reference: "1 João 3,18"
    },



    {
      verse: "Amar-te-ás ao Senhor teu Deus de todo o teu coração, de toda a tua alma, e de todo o teu entendimento.",
      reference: "Mateus 22,37"
    },

    {
      verse: "Amarás o teu próximo como a ti mesmo.",
      reference: "Mateus 22,39"
    },

    {
      verse: "Em verdade vos digo que, se não vos converterdes e vos não fizerdes como criancinhas, de modo algum entrareis no Reino dos Céus.",
      reference: "Mateus 18,3"
    },

    {
      verse: "Ninguém sabe o que Deus faria de nós, se não opuséssemos tantos obstáculos à sua graça.",
      reference: "Santo Inácio de Loyola"
    },


    {
      verse: "Portanto, sede perfeitos, assim como vosso Pai celeste é perfeito.",
      reference: "Mateus 5,48"
    },


    

    {
      verse: "Deus não me chamou para ser um sucesso, mas para ser fiel.",
      reference: "Santa Teresa de Calcutá"
    },

   

    {
      verse: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados, e nos purificar de toda a injustiça.",
      reference: "1 João 1,9"
    },


    


    {
      verse: "A vida é breve; após a morte não há méritos. Agora é o tempo de tornar-se santo.",
      reference: "São Maximiliano Kolbe"
    },

    {
      verse: "Porque Deus é amor.",
      reference: "1 João 4,8"
    },


    {
      verse: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei. Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração; e encontrareis descanso para as vossas almas.",
      reference: "Mateus 11,28-29"
    },

    {
      verse: "Mudar custa, lutar cansa. Continue, não tenha medo!",
      reference: "Serva de Deus Irmã Clare Crockett"
    },

    {
      verse: "A força dos filhos de Deus está em confiar.",
      reference: "Isaías 30,15"
    },

    {
      verse: "Quando sentires que já não serve para nada, lembra-te que ainda podes ser santo.",
      reference: "Santo Agostinho"
    },


    {
      verse: "Quem permanece em mim, e eu nele, esse produz muito fruto.",
      reference: "João 15,5"
    },

    {
      verse: "Vós, filhinhos, sois de Deus, e os vences­tes, porque o que está em vós é maior do que aquele que está no mundo.",
      reference: "1 João 4,4"
    },



    {
      verse: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal.",
      reference: "Jeremias 29,11"
    },


    {
      verse: "Bem-aventurados aqueles que ouvem a palavra de Deus, e a põem em prática.",
      reference: "Lucas 11,28"
    },

    {
      verse: "Efetivamente, o amor de Deus consiste em guardarmos os seus mandamentos, mandamentos que não são custosos.",
      reference: "1 João 5,3"
    },



    
    {
      verse: "Não vos preocupeis, pois, com o dia de amanhã: o dia de amanhã terá as suas preocupações próprias. A cada dia basta o seu cuidado.",
      reference: "Mateus 6,34"
    },


    {
      verse: "Encomenda ao Senhor todas as tuas obras, e os teus desígnios se firmarão.",
      reference: "Provérbios 16,3"
    },


    {
      verse: "O Senhor é bom, é um refúgio na tribulação; conhece os que nele confiam.",
      reference: "Naum 1,7"
    },

    {
      verse: "O caminho do justo é como a luz brilhante, que vai aumentando até ser dia perfeito.",
      reference: "Provérbios 4,18"
    },

    {
      verse: "Haverá mais alegria no céu por um só pecador que se converte do que por noventa e nove justos que não precisam de conversão.",
      reference: "Lucas 15,7"
    },

    {
      verse: "A confiança que depositamos nele é esta: em tudo quanto lhe pedirmos, se for conforme à sua vontade, ele nos atenderá.",
      reference: "1 João 5,14"
    },


    {
      verse: "Quando uma alma começa a saborear Jesus, perde necessariamente o gosto do mundo.",
      reference: "São Bernardino de Sena"
    },

    {
      verse: "A esperança do justo é alegria, mas a expectativa do ímpio é ira.",
      reference: "Provérbios 10,28"
    },

     {
      verse: "Aproximemo-nos, pois, confiadamente do trono da graça, a fim de alcançar misericórdia e achar a graça de um auxílio oportuno.",
      reference: "Hebreus 4,16"
    },

    {
      verse: "Se todos soubessem como Jesus é belo, como é amável, não procurariam senão o seu amor. Nosso coração é feito para amar uma só coisa: nosso grande Deus",
      reference: "Santa Gemma Galgani"
    },

    {
      verse: "Para Deus, nada é impossível",
      reference: "Lucas 1,37"
    },


    {
      verse: "Precisais de perseverança, para que, fazendo a vontade de Deus, alcanceis a promessa (da recompensa eterna).",
      reference: "Hebreus 10,36"
    },

    {
      verse: "Quando estávamos mortos em consequên­cia de nossos pecados, deu-nos a vida juntamente com Cristo – é por graça que fostes salvos!.",
      reference: "Efésios 2,5"
    },


   

    {
      verse: "Responder o chamado de Deus é sempre uma aventura, mas vale a pena correr o risco.",
      reference: "Santa Edith Stein"
    },

    {
      verse: "Deus procura adoradores que o adorem em espírito e verdade.",
      reference: "João 4,23"
    },


    {
      verse: "Não entristeçais (com vossos pecados) o Espírito Santo de Deus, pelo qual fostes marcados com um selo para o dia da redenção.",
      reference: "Efésios 4,30"
    },
  

    {
      verse: "Há mais alegria em dar do que em receber.",
      reference: "Atos dos Apóstolos 20,35"
    },

    {
      verse: "Portanto, tudo quanto vós quereis que os homens vos façam, fazei-o também a eles.",
      reference: "Mateus 7,12"
    },

    {
      verse: "A tristeza não terá lugar no coração de quem ama a vontade de Deus.",
      reference: "Santa Faustina Kowalska"
    },

    {
      verse: "Não matarás, não cometerás adultério, não furtarás, não dirás falso testemunho.",
      reference: "Êxodo 20,13-16"
    },

    {
      verse: "Honra teu pai e tua mãe, para que se prolonguem os teus dias na terra que o Senhor teu Deus te dá.",
      reference: "Êxodo 20,12"
    },

    {
      verse: "Tudo o que fizerdes, fazei-o de boa vontade, como (quem o faz) pelo Senhor e não pelos homens.",
      reference: "Colossenses 3,23"
    },


    {
      verse: "Permanecei no meu amor.",
      reference: "João 15,9"
    },



    {
      verse: "Bem-aventurado aquele que tem cuidado do pobre; o Senhor o livrará no dia da angústia.",
      reference: "Salmos 41,1"
    },

    {
      verse: "Eu, porém, digo-vos: Amai os vossos inimigos, fazei bem aos que vos odeiam, e orai pelos que vos maltratam e vos perseguem.",
      reference: "Mateus 5,44"
    },


    {
      verse: "O Senhor é a minha luz e a minha salvação; de quem terei medo?",
      reference: "Salmos 27,1"
    },

    {
      verse: "Espera no Senhor; tem bom ânimo, e ele fortalecerá o teu coração. Espera, pois, no Senhor.",
      reference: "Salmos 27,14"
    },

    {
      verse: "Ensina-nos a contar os nossos dias, para que nosso coração alcance a sabedoria.",
      reference: "Salmos 90,12"
    },

    {
      verse: "Senhor, faze-me conhecer o meu fim, e qual é a medida dos meus dias, para que eu saiba quão frágil sou.",
      reference: "Salmos 39,4"
    },

    {
      verse: "É tão bom ter mãe que Deus também quis ter uma.",
      reference: "Monsenhor Jonas Abib"
    },

     {
      verse: "O demônio tenta somente as almas que querem sair do pecado e aquelas que estão em estado de graça. As outras já lhe pertencem, não precisa tentá-las.",
      reference: "São João Maria Vianney "
    },

    {
      verse: "Não temas, pois eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, sim, te ajudo, e te sustenho com a destra da minha justiça.",
      reference: "Isaías 41,10"
    },

    {
      verse: "Se não posso fazer as grandes coisas, então farei as pequenas bem feitas.",
      reference: "Santa Rosa de Lima"
    },

    {
      verse: "Ainda que ande pelo vale da sombra da morte, não temerei mal algum, porque tu estás comigo.",
      reference: "Salmos 23,4"

    },


    {
      verse: "Bendita seja a crise que te faz crescer, a queda que te faz olhar para o Céu, o problema que te faz buscar a Deus.",
      reference: "São Padre Pio de Pietrelcina"
    },



    {
      verse: "Se algo rouba a paz do teu coração, é porque ocupou o lugar de Deus.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "Se Deus é por nós, quem será contra nós?",
      reference: "Romanos 8,31"
    },

    {
      verse: "Ou somos de Deus ou somos do demônio: não há meio termo.",
      reference: "Venerável Lúcia"
    },

    {
      verse: "Não é possível tornar o inferno atraente. Então o diabo torna atraente o caminho até lá.",
      reference: "São Basílio Magno"
    },

      {
        verse: "A raiz de todos os males é o amor do dinheiro; e algumas pessoas, cobiçando-o, se desviaram da fé.",
        reference: "1 Timóteo 6,10"
      },

    {
      verse: "Se os homens soubessem o que é a eternidade, fariam tudo para mudar de vida.",
      reference: "Santa Jacinta Marto"
    },

    {
      verse: "Riquezas e honra estão comigo, sim, riquezas duráveis e justiça.",
      reference: "Provérbios 8,18"
    },

    {
      verse: "Instrui ao menino no caminho em que deve andar; e até quando envelhecer não se desviará dele.",
      reference: "Provérbios 22,6"
    },

     {
      verse: "Ou o cristão faz reluzir a Cristo em cada ato de sua vida terrena, ou não é discípulo de Cristo.",
      reference: "Beata Chiara Luce Badano"
    },

    {
      verse: "O filho sábio ouve a instrução de seu pai.",
      reference: "Provérbios 13,1"
    },

    {
      verse: "Levanta-te, soldado de Cristo, lança fora as obras das trevas e veste a armadura de luz!.",
      reference: "Santa Cecilia"
    },


    {
      verse: "Entrega teu caminho ao Senhor, confia nele, e ele agirá.",
      reference: "Salmo 37,5"
    },

    {
      verse: "Defende o que é certo, mesmo que isso signifique estar sozinho.",
      reference: "Santa Joana D'Arc"
    },

    {
      verse: "A medida do amor é amar sem medida.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Não tenhais medo! Abri, antes, escancarai as portas a Cristo.",
      reference: "São João Paulo II"
    },

    {
      verse: "Quem permanece no amor permanece em Deus, e Deus nele.",
      reference: "1 João 4,16"
    },

    {
      verse: "Comece fazendo o que é necessário, depois o que é possível, e logo estarás fazendo o impossível.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "A oração é a melhor arma que temos; é a chave do coração de Deus.",
      reference: "São Padre Pio"
    },

    {
      verse: "Felizes os que promovem a paz, porque serão chamados filhos de Deus.",
      reference: "Mateus 5,9"
    },


    {
      verse: "Antes do pecado, satanás nos assegura de que não há consequências; depois do pecado, ele nos convence de que é imperdoável.",
      reference: "Venerável Fulton Sheen"
    },

    {
      verse: "Deus ama a quem dá com alegria.",
      reference: "2 Coríntios 9,7"
    },

    {
      verse: "Não basta amar; é preciso demonstrá-lo.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Quem reza se salva; quem não reza se condena.",
      reference: "Santo Afonso Maria de Ligório"
    },

    {
      verse: "O amor tudo desculpa, tudo crê, tudo espera, tudo suporta.",
      reference: "1 Coríntios 13,7"
    },

    {
      verse: "Faça de cada pequeno sacrifício uma oferta de amor a Deus.",
      reference: "Santa Teresa de Calcutá"
    },

    {
      verse: "A paciência tudo alcança. Quem tem Deus nada lhe falta.",
      reference: "Santa Teresa de Ávila"
    },

    {
      verse: "O Senhor está perto dos que têm o coração ferido.",
      reference: "Salmo 34,19"
    },

    {
      verse: "A batalha contra o pecado é a única batalha na qual vence quem foge.",
      reference: "São Filipe Neri"
    },

    {
      verse: "Brilhe a vossa luz diante dos homens.",
      reference: "Mateus 5,16"
    },

    {
      verse: "Prefiro o paraíso pelo paraíso, mas sobretudo porque nele Deus está.",
      reference: "São João Maria Vianney"
    },

     {
      verse: "Tudo é possível àquele que crê.",
      reference: "Marcos 9,23"
    },

    {
      verse: "Jesus, eu confio em Vós.",
      reference: "Santa Faustina Kowalska"
    },

    {
      verse: "Nunca é tarde demais para mudar a direção da sua vida. Sempre haverá uma nova rota ou uma nova chance de recomeço.",
      reference: "Santa Rita de Cássia"
    },

    {
      verse: "Pode uma mulher esquecer-se daquele que amamenta? Não ter ternura pelo fruto de suas entranhas? E mesmo que ela o esquecesse, eu não te esquecerei nunca.",
      reference: "Isaías 49,15"
    },

    {
      verse: "O Senhor é bom, é um refúgio na tribulação; conhece os que nele confiam",
      reference: "Naum 1,7"
    },

    {
      verse: "Em tudo somos oprimidos, mas não sucumbimos. Vivemos em completa penúria, mas não desesperamos. Somos perseguidos, mas não ficamos desamparados. Somos abatidos, mas não somos destruídos.",
      reference: "2 Coríntios 4, 8-9"
    },

    {
      verse: "Em meio à adversidade vós me conservais a vida, estendeis a mão contra a cólera de meus inimigos; salva-me a vossa mão",
      reference: "Salmo 138,7"
    },

    {
      verse: "Vós sois meu asilo, das angústias me preservareis e me envolvereis na alegria de minha salvação.",
      reference: "Salmo 31,7"
    },

    {
      verse: "Sabemos que todas as coisas concorrem para o bem daqueles que amam a Deus, daqueles que são os eleitos, segundo os seus desígnios.",
      reference: "Romanos 8,28"
    },

    {
      verse: "Para os montes levanto os olhos: de onde me virá socorro? O meu socorro virá do Senhor, criador do céu e da terra.",
      reference: "Salmo 121,1-2"
    },

    {
      verse: "Confiai-lhe todas as vossas preocupações, porque ele tem cuidado de vós.",
      reference: "1 Pedro 5,7"
    },

    {
      verse: "Bendito seja Deus, o Pai de nosso Senhor Jesus Cristo, o Pai das misericórdias, Deus de toda a consolação, que nos conforta em todas as nossas tribulações, para que, pela consolação com que nós mesmos somos consolados por Deus, possamos consolar os que estão em qualquer angústia!",
      reference: "2 Coríntios 1,3"
    },

    {
      verse: "Não vos inquieteis com nada! Em todas as circunstâncias apresentai a Deus as vossas preocupações, mediante a oração, as súplicas e a ação de graças. E a paz de Deus, que excede toda a inteligência, haverá de guardar vossos corações e vossos pensamentos, em Cristo Jesus.",
      reference: "Filipenses 4,6-7"
    },

    {
      verse: "Porque o Filho do homem veio buscar e salvar o que estava perdido.",
      reference: "Lucas 19,10"
    },

    {
      verse: "Se meu povo, sobre o qual foi invocado o meu nome, se humilhar, se procurar minha face para orar, se renunciar ao seu mau procedimento, escutarei do alto do céu e sanarei sua terra",
      reference: "2 Crônicas 7, 14"
    },

    {
      verse: "Sirvam de bom grado, como se servissem ao Senhor, e não a homens. Vocês sabem que cada um receberá do Senhor o bem que tiver feito.",
      reference: "Efésios 6,7-8"
    },

    {
      verse: "Vosso corpo é templo do Espírito Santo.",
      reference: "1 Coríntios 6,19"
    },

    {
      verse: "Sede santos, porque eu sou santo.",
      reference: "1 Pedro 1,16"
    },

    {
      verse: "Buscai o Senhor enquanto pode ser encontrado.",
      reference: "Isaías 55,6"
    },


    {
      verse: "Todo o que procurar salvar a sua vida irá perdê-la; mas todo o que a perder irá encontrá-la.",
      reference: "Lucas 17,33"
    },

    {
      verse: "Desperta, tu que dormes! Levanta-te dentre os mortos, e Cristo te iluminará.",
      reference: "Efésios 5, 14"
    },


    {
      verse: "Passarão o céu e a terra, mas as minhas palavras não passarão",
      reference: "Lucas 21,33"
    },

    {
      verse: "Buscai as coisas do alto.",
      reference: "Colossenses 3,1"
    },

     {
      verse: "Ensinai-as a observar tudo o que vos prescrevi. Eis que estou convosco todos os dias, até o fim do mundo.",
      reference: "Mateus 28,20"
    },

    {
      verse: "É pela vossa constância que alcançareis a vossa salvação.",
      reference: "Lucas 21,19"
    },

    {
      verse: "O que é impossível aos homens é possível a Deus.",
      reference: "Lucas 18,27"
    },

    {
      verse: "Se alguém quer vir após mim, renegue-se a si mesmo, tome cada dia a sua cruz e siga-me.",
      reference: "Lucas 9,23"
    },

    {
      verse: "Porque, quem quiser salvar a sua vida, irá perdê-la; mas quem sacrificar a sua vida por amor de mim, irá salvá-la.",
      reference: "Lucas 9,24"
    },

    {
      verse: "Pois que aproveita ao homem ganhar o mundo inteiro, se vem a perder-se a si mesmo e se causa a sua própria ruína?",
      reference: "Lucas 9,25"
    },

    {
      verse: "Arrependei-vos, porque está proximo o Reino dos Céus.",
      reference: "Mateus 4,17"
    },

    {
      verse: "Amai os vossos inimigos e orai pelos que vos perseguem.",
      reference: "Mateus 5,44"
    },

    {
      verse: "Entrai pela porta estreita, porque larga é a porta e espaçoso o caminho que conduz à perdição e numerosos são os que por aí entram. Estreita, porém, é a porta e apertado o caminho da vida e raros são os que o encontram.",
      reference: "Mateus 7,13-14"
    },



]

