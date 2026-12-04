/**
 * Static pages: biography, the two articles and the three works carried over from the original site.
 * They are not managed by the CMS: edit the text here (Markdown) and the pictures in public/media/pagine/.
 */

export interface PaginaEntry {
  slug: string;
  title: string;
  /** YYYY-MM-DD, shown as dd/mm/yyyy */
  date: string;
  /** thumbnail and first picture */
  image: string;
  /** Markdown */
  body: string;
}

export const bio = {
  body: "**Marianna Accerboni**, triestina, è architetto, scenografo e critico d’arte e d’architettura.\n\nCollabora da anni come critico militante con varie testate, riviste specializzate ed emittenti radio-televisive. Già allieva e collaboratrice del grande scenografo Luciano Damiani, idea e organizza, in qualità di curatore e di progettista dell’allestimento e della linea grafica, mostre ed eventi d’arte in Italia e all’estero (Roma, Firenze, Trieste, Bruxelles, Austria, ecc.), in cui, alla competenza critica commistiona inediti interventi di luce, che realizza con l’ausilio delle più sofisticate tecnologie.\n\nDalla metà degli anni Novanta lavora infatti sul tema della **luce**, nel cui ambito ha ideato **scenografie d’avanguardia** da realizzarsi attraverso raggi laser, allestimenti e scenografie di luce per concerti, spettacoli teatrali e mostre d’arte ed eventi multimediali e di luce per spazi urbani e musei. Ha esposto abiti-scultura e di luce, bozzetti per scene e costumi e installazioni luminose in gallerie d’arte e teatri in Italia e all’estero.",
  downloads: [
    { label: 'curriculum architetto.pdf', file: '/media/pagine/curriculum/curriculum-architetto.pdf' },
    { label: 'curriculum critico arte e architettura.pdf', file: '/media/pagine/curriculum/curriculum-critico-arte-e-architettura.pdf' }
  ]
};

export const articoli: PaginaEntry[] = [
  {
    slug: "giovanni-duiz-il-pittore-del-sogno",
    title: "Ci ha lasciati Giovanni Duiz, il pittore del sogno",
    date: "2013-09-01",
    image: "/media/pagine/articoli/giovanni-duiz.jpg",
    body: "Temperamento riservato e delicato, Giovanni Duiz aveva qualificato il dopoguerra triestino attraverso una pittura di particolare inclinazione magico-fantastica, condotta sul piano stilistico con grande levità ed eleganza. Da quando, alcuni anni fa, era mancata l’amatissima moglie, viveva piuttosto appartato, fino alla morte che lo ha colto novantenne (era nato a Trieste nel 1923) a Capodistria.\n\nAutodidatta, aveva iniziato a operare nell’arte verso la fine degli anni cinquanta, tramutando con garbo e misura, ma con idee molto personali, il linguaggio realista degli esordi in un nitido realismo magico dalle sfumature metafisiche e surreali: dipinti, realizzati a olio e ad acrilico soprattutto su tavola, ricchi di una fantasia, moderata comunque dal raziocinio, e da un’innata tendenza alla precisione, che lo avvicinavano all’iperrealismo, rammentando negli sfondi e nelle strutture spaziali la cultura visiva essenziale e finissima del Rinascimento toscano e delle sue miniature.\n\nArtista dai cromatismi nitidi e luminosi, la cui pittura era basata sulla verità del segno (ossia sul disegno) e sull’impiego sapiente del colore, Duiz aveva affrontato molteplici temi, dalle marine lievemente sognanti ai paesaggi del Carso e di Trieste, dalle Venezie sobriamente idealizzate alle ricostruzioni storico-medievali, dallo sport al Carnevale, descrivendo per altro anche il mondo dell’infanzia, quello circense e dei luna-park. Un universo cristallino rivisitato attraverso un limpido fantasticare d’inclinazione scenografica e offerto al fruitore grazie al medium costante della raffinatezza. Ma forse pochi sanno che aveva in sé anche una vena caricaturale e che parecchi anni fa aveva realizzato parecchi disegni umoristici, riflettenti un po’ il suo carattere, da cui aveva tratto dei poster. \n\nDopo aver dipinto molto tempo fa un ciclo sul deserto, che lo confermava pittore d’idee e di contenuti, Duiz aveva creato anche della nature morte di fiori. Con un sogno nel cassetto, inesaudito: una mostra tutta dedicata a delle grandi orchidee immerse in un poetico silenzio.\n\n_Marianna Accerboni_",
  },
  {
    slug: "rudolph-steiner",
    title: "Rudolph Steiner",
    date: "2011-08-27",
    image: "/media/pagine/articoli/rudolph-steiner.jpg",
    body: "Tra il 1919 e il 1920 il grande Rudolph Steiner, fondatore dell’antroposofia, vergava le linee guida e i concetti delle sue seguitissime conferenze, che teneva in mezz’Europa, su alcuni ampi cartoncini neri, alcuni dei quali, provenienti dall’Archivio Steiner di Dornach in Svizzera, sono in mostra fino al 10 settembre allo Studio Tommaseo: una rassegna piccola ma preziosa, promossa dal Comitato Trieste Contemporanea in collaborazione con l’Archivio stesso e con ArtSpace in occasione del centocinquantesimo anniversario della nascita del filosofo e scrittore austriaco (Kraljevica 1861 – Dornach 1925). Una personalità genialmente poliedrica e così naturalmente influente, le cui indicazioni, prese seriamente in considerazione per quanto riguarda l’aspetto socio-politico anche dal capo di gabinetto dell’Imperatore d’Austria, furono eccezionalmente rivoluzionarie e antesignane in molti campi, dalla pedagogia alla medicina, dall’euritmia all’arte e alla scienza, suggerendo anche un sistema di tripartizione dell’organismo sociale e ispirando dei principi dell’agricoltura biodinamica basata su attualissimi sistemi sostenibili nel pieno rispetto del nostro ecosistema.\n\n![Altro che nasi, 1924 · gessetti su cartoncino nero](/media/pagine/articoli/rudolph-steiner-altro-che-nasi.jpg \"Altro che nasi, 1924 · gessetti su cartoncino nero\")\n\nIn seno alla mostra intitolata “Il mondo riversato. Arte e libertà nella filosofia di Rudolph Steiner” - che si svolge nell’ambito di una più articolata iniziativa comprendente anche un convegno, proiezioni e ulteriori approfondimenti tematici - si apprende che l’origine degli schizzi è curiosa: Steiner, figlio di un impiegato delle Ferrovie Meridionali Austriache, avviato dal padre alla carriera d’ingegnere ferroviario, che con le sue teorie antroposofiche portò invece una luce nuova e di libertà nella mentalità materialistico-scientifica del tardo ottocento, disegnava inizialmente i concetti espressi nelle sue conferenze su una lavagna. A un certo punto fu però invitato da un signore che assisteva a uno di questi incontri, ad apporre sulla lavagna un foglio. E in tal modo si salvarono ben 1000 dei suoi disegni, attività nella quale il filosofo era molto portato e che egli considerava parte essenziale del processo cognitivo.\n\nE in ambito artistico non va dimenticato che proprio a Dornach, dove si era recato per seguire al Goetheanum alcune conferenze di ambito steineriano, Gillo Dorfles, critico ed esteta d’eccellenza di origine triestina fu ispirato, nel ’34, alla pittura, tant’è che i suoi primi lavori furono d’inclinazione antroposofica.\n\n_Marianna Accerboni_",
  }
];

export const opere: PaginaEntry[] = [
  {
    slug: "mare-in-tempesta",
    title: "Mare in tempesta",
    date: "2011-11-13",
    image: "/media/pagine/opere/mare-in-tempesta.jpg",
    body: "Mare in tempesta, 2011 · tempera su carta · cm 30.5x23",
  },
  {
    slug: "proiezione-di-luce",
    title: "Proiezione di luce",
    date: "2011-09-22",
    image: "/media/pagine/opere/proiezione-di-luce.jpg",
    body: "Proiezione di luce di Marianna Accerboni per la vernice della Lux Art Gallery · Trieste, 2011",
  },
  {
    slug: "abito-di-luce",
    title: "Abito di luce",
    date: "2011-07-02",
    image: "/media/pagine/opere/abito-di-luce.jpg",
    body: "Abito di luce per il 150° anniversario dell'Unità d'Italia, 2011 - cm 120 x 160",
  }
];

export const contatti = {
  email: 'marianna.accerboni@gmail.com',
  skype: 'marianna.accerboni',
  cell: '+39 335 6750946',
  tel: '+39 040 307321',
  fax: '+39 040 307321',
  /**
   * Where the "Lascia un messaggio" form is delivered, through FormSubmit (formsubmit.co, free).
   * Not shown on the page. A new address must be activated once: the first message sent to it
   * triggers an "Activate Form" e-mail to that address.
   */
  formRecipient: 'rferrocasagrande@gmail.com'
};
