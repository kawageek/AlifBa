/* =========================================================
   Alif Ba – contenu de l'application
   Les mots arabes sont entièrement vocalisés (avec tanwîn :
   أَرْنَبٌ = « arnabun ») pour que la voix les prononce
   correctement. Chaque phrase prononcée est enregistrée
   à l'avance (voix neuronale) lors de la compilation.
   ========================================================= */

const LETTERS = [
  {c:'ا',n:'أَلِف',t:'alif',w:'أَرْنَبٌ',wf:'lapin',e:'🐇'},
  {c:'ب',n:'بَاء',t:'bā',w:'بَطَّةٌ',wf:'canard',e:'🦆'},
  {c:'ت',n:'تَاء',t:'tā',w:'تُفَّاحَةٌ',wf:'pomme',e:'🍎'},
  {c:'ث',n:'ثَاء',t:'thā',w:'ثَعْلَبٌ',wf:'renard',e:'🦊'},
  {c:'ج',n:'جِيم',t:'jīm',w:'جَمَلٌ',wf:'chameau',e:'🐫'},
  {c:'ح',n:'حَاء',t:'ḥā',w:'حِصَانٌ',wf:'cheval',e:'🐴'},
  {c:'خ',n:'خَاء',t:'khā',w:'خَرُوفٌ',wf:'mouton',e:'🐑'},
  {c:'د',n:'دَال',t:'dāl',w:'دُبٌّ',wf:'ours',e:'🐻'},
  {c:'ذ',n:'ذَال',t:'dhāl',w:'ذُرَةٌ',wf:'maïs',e:'🌽'},
  {c:'ر',n:'رَاء',t:'rā',w:'رِيشَةٌ',wf:'plume',e:'🪶'},
  {c:'ز',n:'زَاي',t:'zāy',w:'زَرَافَةٌ',wf:'girafe',e:'🦒'},
  {c:'س',n:'سِين',t:'sīn',w:'سَمَكَةٌ',wf:'poisson',e:'🐟'},
  {c:'ش',n:'شِين',t:'shīn',w:'شَمْسٌ',wf:'soleil',e:'☀️'},
  {c:'ص',n:'صَاد',t:'ṣād',w:'صَقْرٌ',wf:'faucon',e:'🦅'},
  {c:'ض',n:'ضَاد',t:'ḍād',w:'ضِفْدَعٌ',wf:'grenouille',e:'🐸'},
  {c:'ط',n:'طَاء',t:'ṭā',w:'طَائِرَةٌ',wf:'avion',e:'✈️'},
  {c:'ظ',n:'ظَاء',t:'ẓā',w:'ظَرْفٌ',wf:'enveloppe',e:'✉️'},
  {c:'ع',n:'عَيْن',t:'ʿayn',w:'عِنَبٌ',wf:'raisin',e:'🍇'},
  {c:'غ',n:'غَيْن',t:'ghayn',w:'غَيْمَةٌ',wf:'nuage',e:'☁️'},
  {c:'ف',n:'فَاء',t:'fā',w:'فِيلٌ',wf:'éléphant',e:'🐘'},
  {c:'ق',n:'قَاف',t:'qāf',w:'قِطٌّ',wf:'chat',e:'🐱'},
  {c:'ك',n:'كَاف',t:'kāf',w:'كَلْبٌ',wf:'chien',e:'🐶'},
  {c:'ل',n:'لَام',t:'lām',w:'لَيْمُونٌ',wf:'citron',e:'🍋'},
  {c:'م',n:'مِيم',t:'mīm',w:'مَوْزٌ',wf:'banane',e:'🍌'},
  {c:'ن',n:'نُون',t:'nūn',w:'نَحْلَةٌ',wf:'abeille',e:'🐝'},
  {c:'ه',n:'هَاء',t:'hā',w:'هِلَالٌ',wf:'croissant de lune',e:'🌙'},
  {c:'و',n:'وَاو',t:'wāw',w:'وَرْدَةٌ',wf:'rose',e:'🌹'},
  {c:'ي',n:'يَاء',t:'yā',w:'يَدٌ',wf:'main',e:'✋'},
];

const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'];
const NUMBERS = [
  {v:0,n:'صِفْر',t:'ṣifr'},{v:1,n:'وَاحِد',t:'wāḥid'},{v:2,n:'اِثْنَان',t:'ithnān'},
  {v:3,n:'ثَلَاثَة',t:'thalātha'},{v:4,n:'أَرْبَعَة',t:'arbaʿa'},{v:5,n:'خَمْسَة',t:'khamsa'},
  {v:6,n:'سِتَّة',t:'sitta'},{v:7,n:'سَبْعَة',t:'sabʿa'},{v:8,n:'ثَمَانِيَة',t:'thamāniya'},
  {v:9,n:'تِسْعَة',t:'tisʿa'},{v:10,n:'عَشَرَة',t:'ʿashara'},
];

// [emoji, arabe vocalisé, français]
const THEMES = [
  {id:'animaux',fr:'Les animaux',ar:'الحَيَوَانَاتُ',ico:'🦁',col:'#FF9F68',items:[
    ['🦁','أَسَدٌ','lion'],['🐱','قِطٌّ','chat'],['🐶','كَلْبٌ','chien'],['🐘','فِيلٌ','éléphant'],
    ['🦒','زَرَافَةٌ','girafe'],['🐒','قِرْدٌ','singe'],['🐄','بَقَرَةٌ','vache'],['🐔','دَجَاجَةٌ','poule'],
    ['🐇','أَرْنَبٌ','lapin'],['🐢','سُلَحْفَاةٌ','tortue']]},
  {id:'mer',fr:'La mer',ar:'البَحْرُ',ico:'🐠',col:'#4D96FF',items:[
    ['🐟','سَمَكَةٌ','poisson'],['🐋','حُوتٌ','baleine'],['🐬','دُلْفِينٌ','dauphin'],['🐙','أُخْطُبُوطٌ','pieuvre'],
    ['🦀','سَرَطَانٌ','crabe'],['🦈','قِرْشٌ','requin'],['🐚','صَدَفَةٌ','coquillage'],['⛵','قَارِبٌ','bateau à voile']]},
  {id:'nature',fr:'La nature',ar:'الطَّبِيعَةُ',ico:'🌳',col:'#6BCB77',items:[
    ['🌳','شَجَرَةٌ','arbre'],['🌸','زَهْرَةٌ','fleur'],['⛰️','جَبَلٌ','montagne'],['🌊','بَحْرٌ','mer'],
    ['🌧️','مَطَرٌ','pluie'],['☀️','شَمْسٌ','soleil'],['☁️','غَيْمَةٌ','nuage'],['❄️','ثَلْجٌ','neige'],
    ['🍃','وَرَقَةٌ','feuille'],['🌈','قَوْسُ قُزَحَ','arc-en-ciel']]},
  {id:'espace',fr:"L'espace",ar:'الفَضَاءُ',ico:'🚀',col:'#5A4FCF',items:[
    ['🌙','قَمَرٌ','lune'],['⭐','نَجْمَةٌ','étoile'],['🚀','صَارُوخٌ','fusée'],['🪐','كَوْكَبٌ','planète'],
    ['🌍','الأَرْضُ','la Terre'],['🧑‍🚀','رَائِدُ فَضَاءٍ','astronaute'],['☄️','مُذَنَّبٌ','comète'],
    ['🔭','مِنْظَارٌ','télescope'],['🛰️','قَمَرٌ صِنَاعِيٌّ','satellite']]},
  {id:'transports',fr:'Les transports',ar:'المُوَاصَلَاتُ',ico:'🚗',col:'#FF6B6B',items:[
    ['🚗','سَيَّارَةٌ','voiture'],['🚌','حَافِلَةٌ','bus'],['🚆','قِطَارٌ','train'],['✈️','طَائِرَةٌ','avion'],
    ['🚢','سَفِينَةٌ','bateau'],['🚲','دَرَّاجَةٌ','vélo'],['🚚','شَاحِنَةٌ','camion'],['🚁','مِرْوَحِيَّةٌ','hélicoptère'],
    ['🚑','سَيَّارَةُ إِسْعَافٍ','ambulance'],['🚒','سَيَّارَةُ إِطْفَاءٍ','camion de pompiers']]},
  {id:'famille',fr:'La famille',ar:'العَائِلَةُ',ico:'👨‍👩‍👧‍👦',col:'#F15BB5',items:[
    ['👨','أَبٌ','papa'],['👩','أُمٌّ','maman'],['👦','أَخٌ','frère'],['👧','أُخْتٌ','sœur'],
    ['👴','جَدٌّ','grand-père'],['👵','جَدَّةٌ','grand-mère'],['👶','رَضِيعٌ','bébé'],['👨‍👩‍👧‍👦','عَائِلَةٌ','famille']]},
  {id:'parc',fr:'Au parc',ar:'فِي الحَدِيقَةِ',ico:'🛝',col:'#2EC4B6',items:[
    ['🛝','زُحْلُوقَةٌ','toboggan'],['⚽','كُرَةٌ','ballon'],['🪁','طَائِرَةٌ وَرَقِيَّةٌ','cerf-volant'],['🐦','عُصْفُورٌ','oiseau'],
    ['🎈','بَالُونٌ','ballon de baudruche'],['🍦','مُثَلَّجَاتٌ','glace'],['🦋','فَرَاشَةٌ','papillon'],
    ['⛲','نَافُورَةٌ','fontaine'],['🐿️','سِنْجَابٌ','écureuil']]},
  {id:'fruits',fr:'Fruits et légumes',ar:'الفَوَاكِهُ وَالخُضَرُ',ico:'🍎',col:'#E63946',items:[
    ['🍎','تُفَّاحَةٌ','pomme'],['🍌','مَوْزٌ','banane'],['🍇','عِنَبٌ','raisin'],['🍊','بُرْتُقَالَةٌ','orange'],
    ['🍓','فَرَاوْلَةٌ','fraise'],['🍉','بِطِّيخٌ','pastèque'],['🥕','جَزَرٌ','carotte'],['🍅','طَمَاطِمُ','tomate'],
    ['🥔','بَطَاطَا','pomme de terre'],['🥒','خِيَارٌ','concombre']]},
  {id:'couleurs',fr:'Les couleurs',ar:'الأَلْوَانُ',ico:'🎨',col:'#9B5DE5',items:[
    ['🔴','أَحْمَرُ','rouge'],['🔵','أَزْرَقُ','bleu'],['🟢','أَخْضَرُ','vert'],['🟡','أَصْفَرُ','jaune'],
    ['🟠','بُرْتُقَالِيٌّ','orange'],['🟣','بَنَفْسَجِيٌّ','violet'],['⚫','أَسْوَدُ','noir'],['⚪','أَبْيَضُ','blanc'],
    ['🟤','بُنِّيٌّ','marron']]},
  {id:'maison',fr:'La maison',ar:'البَيْتُ',ico:'🏠',col:'#FFB703',items:[
    ['🏠','بَيْتٌ','maison'],['🚪','بَابٌ','porte'],['🛏️','سَرِيرٌ','lit'],['🪑','كُرْسِيٌّ','chaise'],
    ['🔑','مِفْتَاحٌ','clé'],['🕰️','سَاعَةٌ','horloge'],['☕','كُوبٌ','tasse'],['💡','مِصْبَاحٌ','lampe'],
    ['📺','تِلْفَازٌ','télé'],['🪟','نَافِذَةٌ','fenêtre']]},
  {id:'corps',fr:'Mon corps',ar:'جِسْمِي',ico:'🖐️',col:'#00A6A6',items:[
    ['👁️','عَيْنٌ','œil'],['👂','أُذُنٌ','oreille'],['👃','أَنْفٌ','nez'],['👄','فَمٌ','bouche'],
    ['✋','يَدٌ','main'],['🦵','رِجْلٌ','jambe'],['🦶','قَدَمٌ','pied'],['🦷','سِنٌّ','dent']]},
];

// Encouragements (au masculin) et consignes en français
const PRAISE_AR = ['أَحْسَنْتَ','مُمْتَاز','رَائِع','بَارَكَ اللهُ فِيكَ','أَنْتَ بَطَل'];
const PRAISE_FR = ['Bravo !','Super !','Génial !','Excellent !','Trop fort !'];
const FR = {
  likeIn:'comme dans', like:'comme',
  touchLetter:'Touche la lettre', touchNumber:'Touche le chiffre', whereIs:'Où est',
  tryAgain:'Essaie encore !', memory:'Retourne deux cartes qui vont ensemble',
  howMany:'Combien y a-t-il de', recount:'Non, recompte avec ton doigt !',
  stayOn:'Reste bien sur la lettre !', trace:'Trace',
  endGood:'Tu as très bien joué !', endKeep:'Continue, tu progresses !',
};
const AR = { hello:'مَرْحَبًا', bravo:'أَحْسَنْتَ' };

// Clé de fichier audio (identique côté navigateur et côté générateur)
function phraseKey(lang, text){
  let h = 5381; const s = lang + '|' + text;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return lang + '_' + h.toString(36);
}

// Toutes les phrases prononcées par l'application
function allPhrases(){
  const out = [];
  const add = (l, t) => out.push([l, t]);
  LETTERS.forEach(x => { add('ar', x.n); add('ar', x.w); add('fr', x.wf); });
  NUMBERS.forEach(x => add('ar', x.n));
  THEMES.forEach(t => { add('ar', t.ar); t.items.forEach(i => { add('ar', i[1]); add('fr', i[2]); }); });
  PRAISE_AR.forEach(p => add('ar', p));
  PRAISE_FR.forEach(p => add('fr', p));
  Object.values(FR).forEach(p => add('fr', p));
  Object.values(AR).forEach(p => add('ar', p));
  const seen = new Set();
  return out.filter(([l, t]) => { const k = phraseKey(l, t); if (seen.has(k)) return false; seen.add(k); return true; })
            .map(([l, t]) => ({ key: phraseKey(l, t), lang: l, text: t }));
}

if (typeof module !== 'undefined') module.exports = { LETTERS, NUMBERS, THEMES, PRAISE_AR, PRAISE_FR, FR, AR, phraseKey, allPhrases };
