// Les dix visages du lys · Londres. U is an episode, W remains the character.
const episode53={...episode52,episode:2,place:'Londres',setting:'Le bal des veuves de la Tamise',portrait:'U00',
 title:'Le Bal des veuves',quote:'J’ai promis la dernière valse à une personne qui devrait être morte. Vous dansez ?',
 hint:'Les veuves portent le visage de leur défunt au poignet. L’une d’elles porte le vôtre.',
 note:'Vos choix de Paris vous accompagnent à Londres. Pour poursuivre jusqu’à Bruxelles, sauvez la Rose et lisez l’épilogue. Vous pouvez rester amis.'};
function remember53(p,r){
 if(!r||r.id!=='U'||p?.runs.U!==r||!r.end||r.closed53)return;
 const f=r.flags;
 const record={episode:2,ending:r.end.end,exposed:!!r.won,contact:r.prior53.contact,
  paris:r.prior53,jeanne:f.TRUTH?'truth':f.SEA?'sea':'silence',
  confessed:!!f.CONFESS,rescued:!!r.won,proof:!!f.MARK,trust:r.c,desire:r.a,friendship:r.end.end===2,
  vow:!!f.TOMORROW,roseRoute:f.BOAT?'water':f.STAGE?'stage':'none'};
 (p.continuity52??={}).lys=record;
 if(r.won)p.solved52.lys[2]={...record};
 r.closed53=true
}
function bal53(r,p){
 const i=Number(r.scene.slice(1)), f=r.flags, has=n=>r.locks.includes(n);
 const prior=r.prior53||p.solved52.lys[1],path=prior.contact, aramis=path==='athos',kitty=path==='rose';
 const id=n=>'U'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,
  art:i===0?'Uquai':i===1?(aramis?'U01':kitty?'U01r':'U01w'):id(i),
  body:body.filter(Boolean).join('\n\n'),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const six='Le numéro six réserve le fauteuil du photographe à la dernière valse.';
 const dust='La poudre bleue du fauteuil se dépose sur les doigts. La Rose en a sur la main gauche.';
 const river='Une barque attend la Rose sous les marches de la serre.';
 const lock='Le photographe a retiré le verrou de la porte côté salle. On ferme désormais du couloir.';
 switch(i){
 case 0:return sc('Londres · Westminster','Un deuil qui vous va bien',[
 'À la descente du train, un cocher vous présente ses condoléances.',
 '— Pour qui donc ?',
 '— Pour vous. Votre veuve est montée dans ma voiture à six heures. Elle a laissé ça sur le siège.',
 'C’est un ruban de deuil, taillé à la largeur d’un poignet. Dans le fermoir, un petit carré de votre papier à portraits. Vous en reconnaissez le grain. À Paris, dans votre atelier, vous en avez découpé des milliers.',
 'Vous avez promis à Athos de déjouer un meurtre au Bal des veuves. La cible se fait appeler la Rose. Votre apprentie du même nom est à l’abri à Paris. Ici, à Londres, personne ne sait à quoi ressemble l’agent menacé.',
 aramis?'De Soho, Aramis vous a fait porter un étui de violon. « Entrez avec les musiciens. Ne jouez sous aucun prétexte. »':kitty?'À Covent Garden, vous avez demandé un chapeau pour des funérailles qui n’ont pas encore eu lieu. La modiste vous a confié un carton à remettre à Kitty, dans les loges du bal.':'À la Tour de Londres, vous avez remis au garde l’étui que Milady vous a renvoyé. Son beau-frère vous attend dans la galerie des ambassadeurs. Il la croit morte.'
 ],
 q('A','« Ma veuve avait-elle beaucoup de chagrin ? »',go('« À peine. Elle riait en comptant les pièces. » Il vous rend le ruban. Un six est gravé sous le fermoir.',5,3,0,'SIX','Le fermoir de votre veuve porte un six.')),
 q('B','Garder le ruban et filer au bal.',go('Le cocher vous souhaite meilleure santé. Vous lui promettez de la prudence.',3,1)),
 test('C','Faire décrire à cet homme la course de retour.','rus',6,go('« Elle me paie pour attendre devant la sortie des portraits, à la dernière valse. » Vous retenez le numéro sur la boucle du ruban. Six.',4,6,0,'SIX CAB','Votre veuve a commandé une voiture à la sortie des portraits.'),go('Le cocher réclame le prix du trajet de votre veuve. Vous lui laissez le soin de retrouver sa cliente.')));
 case 1:
 if(aramis)return sc('Les coulisses · Aramis','Une place au pupitre',[
 'Aramis vous installe à côté de la grosse caisse. « Si vous tombez sur une femme qui porte votre portrait, évitez de lui présenter mes respects. C’est la troisième fois cette semaine qu’elle change de mari. »',
 'Il vous montre une mesure ajoutée à la main. « À ce silence, le photographe appelle son dernier modèle. La Rose doit quitter le bal avant la dernière valse. Nous avons le temps de deux danses. »',
 'Le chef réclame le programme. Aramis a écrit au dos les noms de ses bonnes fortunes.'
 ],
 q('A','Tout remettre au chef.',go('Le chef rougit, puis confisque le programme. Aramis vous dépose au bord de la piste.',1,0)),
 q('B','Plier la feuille de façon à cacher les noms.',go('Aramis vous prête son crayon bleu. « Le dernier modèle a le numéro six. Je prolongerai le silence si vous faites tomber votre programme. »',5,7,0,'ALLY SIX',six)),
 test('C','Convaincre Aramis de répéter ce silence.','cha',6,go('Au silence, une voix appelle le numéro six. « Sifflez et je ferai durer la pause », promet Aramis.',6,6,0,'ALLY SIX',six),go('Un coup de cymbales couvre le signal. Aramis vous indique la piste.')));
 if(kitty)return sc('Les loges · Kitty','Le chapeau de la défunte',[
 'Kitty vous coiffe d’un chapeau de deuil si large que deux personnes pourraient s’embrasser dessous en pleine rue. « Ce sera pour tout à l’heure. J’ai deux danses pour faire sortir la Rose avant la dernière valse. »',
 'Sur une table, chaque boîte est numérotée. Une femme en noir glisse une pièce sous le couvercle de la sixième et s’en va.',
 '— Elle change de mari tous les soirs, dit Kitty. Elle ne change jamais de boîte.'
 ],
 q('A','Ouvrir la boîte devant tout le monde.',go('Un bras se tend. La boîte disparaît derrière le comptoir avant que vous en voyiez le fond.',0,1)),
 q('B','Aider Kitty à faire écran avec le grand chapeau.',go('Kitty lit le bon de pose sous la pièce. « Portrait numéro six, dernière valse. Si vous avez besoin de moi, agitez cette plume. »',5,7,0,'ALLY SIX',six)),
 test('C','Échanger deux couvercles en feignant de trébucher.','rus',6,go('Un bon tombe dans le carton que Kitty vous tend. « Numéro six, dernière valse. Un signe et j’interviens. »',6,6,0,'ALLY SIX',six),go('Les deux boîtes roulent. Le temps de les remettre en ordre, le bal a commencé.')));
 return sc('La galerie · Lord de Winter','Le prix des condoléances',[
 'Lord de Winter tient dans la main une épingle de cravate. « J’ai fait un trou dans ma veste le jour où j’ai appris la mort de ma belle-sœur. Elle détestait cette veste. »',
 'De la galerie, on voit le photographe essayer son fauteuil. « J’ai promis à Athos de faire sortir la Rose avant la dernière valse. Il nous reste deux danses. Un modèle doit encore poser. »',
 'Il vous tend l’épingle. « Quand vous avez vu Milady pour la dernière fois, a-t-elle souffert ? »'
 ],
 q('A','« Je ne peux rien vous dire. »',go('Il ferme la main. « Dans ce cas, je vous laisse chercher. »',1,1)),
 q('B','Lui parler du rire dont vous vous souvenez.',go('Il sourit. « La sixième pose a été payée deux fois. Je retiendrai la garde sur un signe de vous. »',5,7,0,'ALLY SIX',six)),
 test('C','Lui demander son registre des dons en mémoire de Milady.','aud',6,go('Au numéro six, deux dons pour le même portrait. « Un signe et je retiens la garde. »',6,6,0,'ALLY SIX',six),go('« Permettez que je garde cela pour moi. » Il vous ouvre la porte du bal.')));
 case 2:return sc('Le grand salon · Première danse','Cent maris à la ronde',[
 'Au bord de la Tamise, un palais entier brille pour les familles des marins disparus. À chaque tour de valse, les femmes lèvent le bras. Sous les lustres, cent minuscules portraits s’allument puis s’éteignent.',
 'La maîtresse de maison explique l’usage. Ce soir, les veuves portent au poignet le portrait de leur défunt. Les recettes des séances de photographie iront aux familles.',
 f.SIX?'À droite de l’orchestre, un laquais installe une chaise avec un six en cuivre.':'À droite de l’orchestre, un laquais dispose six chaises devant le salon des portraits.',
 'Une dame en saphirs vient à vous, un doigt sur la bouche. « Je vous croyais plus grand. Dans le médaillon, on ne se rend pas compte. »'
 ],
 q('A','« J’ai beaucoup grandi depuis ma mort. »',go('La dame rit. À l’étage, derrière un éventail rouge, quelqu’un rit avec elle.',9,4,0,'JOKE')),
 q('B','Lui demander de vous présenter ses condoléances.',go('« Une fois suffira. Il faut que je vous montre quelque chose. »',5,2)),
 test('C','Lire le numéro de sa chaise dans la glace.','int',6,go('Le six brille à l’envers. Vous lui offrez le bras avant qu’elle ne s’assoie.',5,6,0,'SIX',six),go('Le reflet se dédouble. La dame vous entraîne à l’écart.')));
 case 3:return sc('La galerie des miroirs','Le mort ouvre les yeux',[
 'Elle relève le couvercle de son bracelet. Votre visage vous regarde.',
 'Derrière votre épaule, la fenêtre de votre atelier. C’est le cliché qu’un inconnu a pris depuis le toit d’en face, hier à Paris. Vous distinguez même la fêlure dans la vitre.',
 '— On me paie pour porter les morts, souffle votre veuve. Ce soir, je dois remettre ceci à une personne de l’orchestre. Quand elle portera votre portrait, mon travail sera terminé.',
 'Elle effleure le bord du médaillon. « À votre avis, on peut encore vous sauver ? »'
 ],
 q('A','Lui arracher le médaillon.',go('Son poing se ferme. « Vous non plus, vous n’aimez pas beaucoup demander. »',-2,-4)),
 q('B','Incliner ensemble le portrait vers la lumière.',go('Sous la vitre, votre reflet cligne de l’œil sur la photographie. La dame vous laisse lire le bon de pose glissé au dos. Six, à la dernière valse.',5,8,0,'SIX POLITE',six)),
 test('C','Repérer le bord d’un second tirage.','int',7,go('Il y a un bon de pose sous le papier. Six. Vous le lui montrez sans le retirer. Elle vous remercie.',4,9,0,'SIX POLITE',six),go('Un fermoir saute et votre visage tombe dans sa paume. Son rire attire les curieux.',1,0)));
 case 4:return sc('Le renfoncement des glaces','Les honoraires d’une veuve',[
 '« Nell Price. Habilleuse. Veuve les soirs de bal. » Elle vous fait la révérence. « Le photographe m’a donné de quoi manger huit jours. Si je rentre sans reçu, il reprendra tout. »',
 'Vous comprenez pourquoi on a choisi votre portrait. Si la police remonte la piste du bracelet, elle arrivera à votre atelier.',
 'Nell vous montre une main gantée. Une poussière bleue s’est logée entre le pouce et l’index. « J’ai posé ma main sur son fauteuil. Ma mère va me tuer. Ces gants sont à elle. »'
 ],
 q('A','Lui prêter un mouchoir et lui demander de vous montrer la remise.',go('« Suivez mes yeux, alors. » Elle glisse le mouchoir taché dans votre poche. Sur l’escalier, une femme en rouge applaudit doucement.',6,8,0,'NELL MARK','La poussière bleue vient du fauteuil du photographe.')),
 q('B','Lui dire de rentrer chez elle.',go('« Quand j’aurai mon reçu. » Elle repart, le poing fermé.',2,0)),
 test('C','Imiter un reçu sur votre carte de visite.','rus',7,go('« Je vous dois une fière chandelle. » Nell promet de vous désigner son modèle et vous confie son gant taché.',4,9,0,'NELL MARK','La poussière bleue vient du fauteuil du photographe.'),go('« Lui, il signe d’une croix. » Nell préfère courir le risque.',1,0)));
 case 5:return sc('Le grand escalier','La seule femme en rouge',[
 'Milady descend les marches. Elle s’est habillée comme une déclaration de guerre.',
 prior.ending===5?'« J’ai trouvé un cadre », vous dit-elle. À Paris, vous avez signé pour deux portraits dans un seul cadre. « Je l’ai acheté beaucoup trop petit. Il faudra se serrer. »':prior.ending===4?'Elle tourne votre col entre deux doigts. « Huit secondes. C’est le temps que je vous ai laissé en compagnie de cette femme. Vous n’en avez pas perdu une. »':prior.ending===3?'« Votre réveil fonctionne toujours ? » Elle vous regarde rougir. « Le mien aussi. Il retarde d’un quart d’heure depuis hier. »':prior.ending===2?'Elle vous tend la main comme à un partenaire d’affaires. Au creux du gant, la clef de votre atelier. « Vous voyez, je sais garder ce qu’on me confie. »':'À Paris, vous lui aviez ouvert la porte pour la laisser partir. « Je sais trouver la sortie, dit-elle. J’espérais que vous me montreriez la piste. »',
 f.JOKE?'« Dites-moi, on grandit beaucoup dans les cimetières ? »':'« À quoi reconnaît-on son propre fantôme ? »'
 ],
 q('A','« Il n’a pas d’ombre. »',go('« Terriblement savant. » Elle tend le bras et son ombre rejoint la vôtre.',3,2)),
 q('B','« Il espère encore vous faire danser. »',go('Elle incline la tête. « Dans ce cas, j’aimerais savoir ce qui le retient. »',9,6,1,'DANCE')),
 test('C','L’inviter d’une révérence à faire le premier pas.','cha',6,go('Elle vous prend la taille sans attendre la fin de votre salut. « Et maintenant, comment comptez-vous reprendre la main ? »',12,6,1,'DANCE'),go('Une traîne se prend dans vos pieds. Elle vous rattrape, ravie.',3,1)));
 case 6:return sc('Deuxième danse','Une valse à voix basse',[
 'Au deuxième tour, vous savez déjà à quel endroit du parquet elle va se rapprocher. Une latte boite. Au troisième, vous l’y ramenez exprès.',
 prior.portrait==='signed'?'« Vous n’avez toujours pas dit mon petit nom. » Il faudrait, pour le prononcer sans témoin, approcher vos lèvres de son oreille.':'« Que dites-vous aux femmes qui ont peur de bouger pendant la pose ? »',
 'Dans la glace, Nell traverse la piste avec votre visage au poignet. Vous avez le temps d’un tour avant de la perdre de vue.'
 ],
 q('A',prior.portrait==='signed'?'« Anne. La glace derrière vous, à gauche. »':'« Regardez-moi dans la glace. À gauche. »',go('Sa joue effleure la vôtre. Vos deux visages se touchent dans la glace. Entre eux, au loin, Nell glisse le médaillon sous une partition.',11,8,2,'MIRROR','Le médaillon est passé sous une partition.')),
 q('B','Interrompre la danse pour suivre Nell.',go('Milady vous ramène sur la piste. « Elle nous a vus. Souriez. »',1,-2)),
 test('C','Guider Milady les yeux fermés, au bruit de la latte.','mys',7,go('Elle vous souffle à l’oreille le moment précis où Nell glisse le bracelet sous une partition. Sa voix vous donne le frisson.',13,5,2,'MIRROR','Le médaillon est passé sous une partition.'),go('Vous manquez la latte et la confidence. Milady vous ramène contre elle.',3,1)));
 case 7:return sc('La fenêtre ouverte','Celle qui est tombée à la mer',[
 'L’air de la Tamise gonfle les rideaux. La musique s’éloigne de quelques pas.',
 '« À Douvres, un steward a trouvé la cape de ma sœur sur le pont. Vous étiez sur ce bateau. » Milady vous lâche la main. « Avez-vous vu Jeanne ? »',
 'Vous revoyez le visage de Jeanne à la proue, si semblable au sien. Vous entendez sa demande. « Dites-lui que vous m’avez vue tomber à la mer. »',
 'Milady attend. Sur la vitre, sa respiration efface Londres.'
 ],
 q('A','« Je l’ai vue tomber. J’aurais voulu la rattraper. »',go('Elle cherche le loquet de la fenêtre. Vous l’aidez à fermer. « Alors il faut que je prévienne quelqu’un. » Elle replie son éventail. Le chemin de Jeanne reste secret.',2,4,0,'SEA','Vous avez fait passer Jeanne pour morte.')),
 q('B','« Elle était vivante. Elle m’a demandé de vous annoncer sa mort. »',go('Deux doigts s’accrochent au revers de votre veste. « Merci. » Elle fait signe à un page de garder les yeux sur le débarcadère. « Qu’on la laisse partir. »',5,12,3,'TRUTH WATCH','Milady a envoyé un page au débarcadère.')),
 q('C','« Je lui dois le silence. Je vous dois de le dire. »',go('« Je déteste cette réponse. » Elle remet sa main dans la vôtre. « J’aurais fait la même. »',6,9,3,'SILENCE','Vous avez refusé de parler pour Jeanne.')));
 case 8:return sc('Le jardin d’hiver','Une minute sous les fougères',[
 f.SEA?'Milady envoie chercher le nom du capitaine. Quand le page s’éloigne, elle serre son éventail à deux mains.':f.TRUTH?'« Je l’ai tirée de l’eau quand elle avait sept ans. Depuis, elle me jure qu’elle sait nager. » Son rire tremble un peu.':'« Si Jeanne vous a demandé un secret, c’est qu’elle a vu ce que j’ai vu. »',
 'Sous la verrière, à travers les fougères, vous apercevez une barque amarrée au pied de l’escalier. Sur la rame, une rose blanche.',
 'Milady pose un doigt sur ses lèvres. De l’autre côté du feuillage, un homme ordonne qu’on ferme la porte du salon des portraits dès que la musicienne sera assise.'
 ],
 q('A','Guetter le départ de l’homme pour repérer les marches.',go('Vous soulevez le rideau de feuilles. Douze marches, un batelier éveillé et un passage assez large pour deux. Milady vient vérifier tout contre vous.',6,8,4,'RIVER',river)),
 q('B','Courir chercher l’intendant.',go('Le temps de retrouver un domestique, la voix s’est tue. Un rideau s’ouvre sur le salon des portraits.',0,1)),
 test('C','Échanger avec le batelier un signe de reconnaissance.','mys',6,go('Il lève une rose. Vous lui montrez deux doigts, puis trois. Il rapproche sa barque des marches.',8,7,4,'RIVER',river),go('Le reflet des lustres lui cache votre visage. La barque dérive derrière les feuilles.',1,0)));
 case 9:return sc('Le salon des portraits','L’homme sous le drap',[
 'Votre confrère anglais disparaît sous un drap noir. Vous connaissez son manège. Le modèle se détend dès qu’il croit le photographe aveugle.',
 'Vous jetez un œil au dépoli. Le fauteuil est hors du cadre. L’objectif donne sur la porte. Au premier plan, la poignée brille avec une netteté parfaite.',
 '« Notre dernier modèle sera si aimable qu’il ne bougera plus du tout. » Le photographe laisse échapper un petit rire. Un valet emporte la clef dans le couloir.',
 f.MIRROR?'Vous savez dans quel coin de la salle Nell a livré son bracelet. Il vous manque encore le visage de la musicienne.':'Six musiciennes attendent derrière leurs pupitres. Laquelle porte à présent votre visage ?'
 ],
 q('A','Demander à votre confrère pourquoi il vise la porte.',go('« Les maris qui entrent sans frapper font les meilleurs portraits. » Il vous met dehors.',1,-1)),
 q('B','Reculer, comme pour cadrer la scène, et examiner la serrure.',go('Le verrou a changé de côté. On compte enfermer le modèle. Vous prévenez Milady, qui pose son escarpin dans la porte.',4,7,0,'DOOR',lock)),
 test('C','Vous faire passer pour le nouveau modèle.','aud',7,go('« La sixième pose est déjà prise. » Il vous repousse dans le couloir, juste à côté du verrou neuf.',7,6,0,'DOOR SIX',lock),go('Il soulève le drap. « Vous ? J’ai déjà votre portrait. » La porte se ferme entre vous.',1,-1)));
 case 10:return sc('Derrière la tenture','Un peu de bleu',[
 f.DOOR?'Milady maintient le battant entrouvert. Vous vous faufilez à l’intérieur dès que le photographe se rend au buffet.':'Milady accroche la manche du photographe en passant devant lui. Le temps de libérer sa dentelle, vous retournez dans le salon.',
 'Sous une lumière rasante, une traînée de poudre bleue apparaît sur le velours du fauteuil. Dans le creux de l’accoudoir, quelqu’un a déposé un petit paquet de billets de passage pour Douvres.',
 '« La Rose a retiré d’ici la première liasse de billets pour nos neuf courrières. Elle doit en avoir plein les doigts. » Milady retient votre bras. « La seconde liasse est pour demain. »',
 f.MARK?'Nell vous en a laissé un échantillon. Vous pouvez comparer les traces.':'Le bleu est presque invisible à l’ombre. Il faudra l’observer de près.'
 ],
 q('A','Emporter tous les billets.',go('« C’est la réserve pour le prochain passage. » Vous les remettez à leur place. La cloche du buffet tinte déjà.',0,-3)),
 q('B','Éclairer les empreintes avec un miroir de poche.',go('Une paume gauche, quatre doigts alignés. De longues traces creusées par des cordes. « La main qui tient le manche », dites-vous ensemble.',5,9,0,'BLUE MARK',dust)),
 test('C','Reconstituer la prise à partir du pli du velours.','int',7,go('Vous appuyez la main gauche dans la trace. Les sillons des cordes marquent le bout des doigts. Milady en suit un du bout de l’ongle.',8,10,0,'BLUE MARK',dust),go('Vous brouillez l’empreinte en retournant la manche. Il restera à trouver le bracelet.',1,1)));
 case 11:return sc('Au pied de l’estrade','La fausse note',[
 'La violoncelliste a piqué une rose blanche dans ses cheveux. Chacune des cinq autres musiciennes aussi.',
 f.BLUE?'À chaque note, une perle de bleu voyage sur la corde de son violoncelle. Sa main gauche est tachée jusqu’à l’alliance.':'Le pupitre des violons vous tourne le dos. Devant vous, la violoncelliste rectifie sa partition.',
 f.MIRROR?'Le médaillon de Nell glisse de la partition sur ses genoux.':'Sous le couvercle du piano, un reflet d’or vous éblouit.',
 f.SIX?'Le valet brandit une petite pancarte. Six. La musicienne va devoir se lever.':'Le valet appelle le dernier modèle. Une chaise racle le plancher.'
 ],
 q('A','Faire signe à la violoncelliste en lui montrant votre visage.',f.BLUE||f.MIRROR||f.NELL?
  go('Elle compare votre profil au portrait de son bracelet. Une note dérape. Vous repoussez du pied la porte de la serre. Elle comprend.',6,8,0,'WARN','La Rose a reconnu le visage du médaillon.'):
  go('Elle vous prend pour une personne qui réclame un bis et vous salue de l’archet. Le valet s’approche.',2,0)),
 q('B','Prévenir le premier violon devant le valet.',go('Le valet retire la pancarte. Derrière lui, le photographe fait signe à la violoncelliste.',0,-3)),
 test('C','Glisser votre avertissement dans la page à tourner.','rus',7,go('Vous écrivez « Piège au fauteuil. Serre. » Elle lit la mesure deux fois avant de hocher la tête.',5,9,0,'WARN','La Rose sait que le fauteuil est un piège.'),go('La page tourne trop tôt. Le billet tombe aux pieds du chef.',0,0)));
 case 12:return sc('La porte de la serre','La Rose a un nom',[
 f.WARN?'La violoncelliste confie son instrument au garçon de piste et vous rejoint sous les fougères.':'Milady va droit à la violoncelliste. « Madame, votre fleur se défait. » Elle l’attire sous les fougères, juste assez longtemps pour lui montrer votre visage.',
 '« Judith Bell. J’ai les billets de neuf femmes dans ma jupe et votre mort autour du poignet. Ce monsieur exige que je pose avec le bracelet pour obtenir le dixième billet. Le mien. »',
 'À travers la vitre, vous voyez le photographe tirer un lacet de soie entre ses mains. Il sort préparer sa plaque dans le cabinet noir. Le valet attend au verrou. Un complice viendra chercher le corps. On veut garder une preuve de sa visite.',
 'Nell passe à votre hauteur. Judith lui glisse les neuf billets et lui donne rendez-vous à l’auberge du Bateau bleu. Milady tend le sien à Judith. « Vous voilà dix. Moi, j’ai toujours aimé voyager sans billet. »',
 f.WARN?'Judith a eu le temps de prévenir le batelier. « Deux sorties. Vous choisissez. »':'Le valet est tout près. « Un seul geste, souffle Judith. Après, il me verra. »'
 ],
 q('A','« Laissez-nous le photographe. Prenez l’escalier de la serre. »',f.RIVER||f.WATCH||f.WARN?
  go(f.WATCH?'Le page de Milady écarte les feuilles. Le batelier approche des marches. Judith dénoue son bracelet.':'Judith aperçoit la barque et dénoue son bracelet. « Faites-moi gagner trente secondes. »',6,9,0,'BOAT'):
  go('Vous cherchez les marches. Le batelier a laissé dériver la barque et le valet rejoint Judith.',1,0)),
 q('B','« Restez parmi les musiciens. On va vous faire sortir avec eux. »',f.ALLY||f.WARN?
  go(!f.ALLY?'Prévenus par Judith, les musiciens rangent leurs instruments. Elle se glisse parmi les violons.':aramis?'Aramis lève son archet. Les musiciens baissent leurs pupitres ensemble. Judith disparaît au milieu des habits noirs.':kitty?'Kitty couvre Judith du grand chapeau noir. Les musiciens s’écartent et la laissent passer.':'Lord de Winter détourne la garde. Judith se glisse entre les contrebasses.',5,8,0,'STAGE'):
  go('Le chef bloque la sortie. « Encore une valse ! » Le valet retrouve Judith.',1,0)),
 q('C','« Acceptez de poser. Nous resterons avec vous. »',go('« Alors ne me perdez pas de vue. » Judith marche vers le fauteuil, les épaules très droites.',0,-4,0,'SIT')));
 case 13:{
 const out=f.BOAT||f.STAGE;
 const save=(...args)=>({...go(...args),win:true});
 return sc('La dernière valse','Trente secondes',[
 out?'« La voilà », lance le valet, trompé par une plume qui dépasse du rideau. Il vous reste trente secondes à lui faire croire que Judith pose déjà.':'Judith s’assied. Dans la glace, au-dessus du fauteuil, le lacet se tend. Le photographe est revenu par le fond du salon. Il faut donner l’alarme et rouvrir cette porte.',
 'Le photographe a tendu un rideau bleu devant le salon. Une lampe derrière la toile y projette l’ombre du fauteuil. Du couloir, on ne voit que des silhouettes.',
 f.DOOR?'Vous savez où se trouve le verrou. Milady vous confie son éventail. « Moi, je me charge de ce rideau. »':'Milady vous confie son éventail. « Je me charge du rideau. Le reste est à vous. »'
 ],
 q('A','Projeter l’ombre d’une coiffure avec l’éventail.',out?
  save('Sur le rideau, une femme semble s’installer. Le valet lui recommande de ne plus bouger. Par la fenêtre, Judith vous adresse un petit salut. Elle est sortie.',10,10,0,'SHADOW','Judith a quitté le bal. Nell garde les billets des neuf courrières.'):
  go('L’ombre de l’éventail se superpose à la tête de Judith. Le valet comprend la ruse et pousse le verrou.',0,-4)),
 q('B','Faire sauter le verrou et appeler les invités à la rescousse.',f.DOOR||out&&f.WARN?
  save(out?'Une douzaine de témoins envahissent le salon vide. Au bout de l’allée, Judith lève une main libre.':'Vous soulevez le verrou d’un coup sec. La foule vous suit. Judith se baisse et le lacet file dans le vide. Vous la tirez hors du salon.',4,8,0,'CROWD','Judith est hors de portée du photographe.'):
  go('Vous tirez du mauvais côté. Le temps de donner l’alarme, le verrou est retombé.',-1,-3)),
 test('C','Imiter la voix de l’intendante et réclamer la police.','cha',8,
  save('Le valet abandonne la porte et court vers la rue. Judith s’échappe dans la confusion. « Je vous engage demain à l’Opéra ! » lance-t-elle en passant.',8,8,0,'VOICE','Judith est sortie pendant la diversion.'),
  go('Le chef couvre votre voix d’un roulement de timbales. La porte claque.',0,-2)));
 }
 case 14:return sc('Le dernier accord','Le portrait du complice',[
 'Milady tire sur la tenture. Le rideau bleu s’abat avec un bruit de voilure et entraîne l’appareil dans sa chute. Le photographe s’enfuit par le couloir.',
 r.won?(f.BOAT?'En bas, sur le fleuve, Judith est déjà loin. Une rose blanche flotte au pied des marches.':'Au bout du quai, Judith monte dans une voiture. Elle envoie un baiser aux fenêtres du bal.'):
 f.BOAT||f.STAGE?'La diversion a échoué. Le valet a signalé Judith à son complice. Vous le voyez la pousser dans le fiacre des portraits. Les billets des neuf femmes sont à l’abri. Vous avez perdu la Rose.':
 'Sur le tapis, le lacet de soie est brisé. Judith s’est dégagée seule. Un complice l’a emmenée dans la voiture des portraits. Les billets des neuf femmes sont à l’abri. Vous avez perdu la Rose.',
 r.won?'Nell vous apporte un pli. « Madame Bell m’a priée de vous remettre ce que j’ai dans la main. Après m’avoir payé ma semaine. Deux fois. »':'Nell vous remet le numéro du fiacre et les neuf billets. Elle part avec Athos sur les traces de Judith. Vous restez avec le médaillon que Judith a laissé tomber.',
 'Milady laisse courir son pouce sur une éraflure à votre poignet. « Cette fois, quand j’ai vu votre ombre sur la toile, j’ai eu peur. »'
 ],
 q('A','« Restons complices. C’est déjà beaucoup. »',go('Elle vous serre la main. « Vous êtes la première personne à me proposer ce métier honnêtement. »',0,10,0,'PALS')),
 q('B','« Est-ce que je peux vous embrasser, ici, à la vue de tous ? »',go('« Vous pouvez. » Elle lève le menton. Le premier baiser est très sage. Le second fait manquer au chef la fin de son salut.',12,8,5,'KISS')),
 q('C','« Un autre tour, sans musique ? »',go('Elle pose une main au creux de votre dos. La latte grince sous vos pieds. Cette fois, ni elle ni vous ne faites mine de perdre l’équilibre.',9,9,5,'SLOW')));
 case 15:return sc('Le fiacre · Strand','Au dos de votre veuve',[
 r.won?'Dans le fiacre, vous ouvrez le pli de Judith. Il contient le portrait de Nell en grand deuil. « Voici la femme qu’on m’a montrée pour identifier la personne à qui remettre les billets. Découvrez qui l’a photographiée. »':'En ouvrant le fond du médaillon, vous trouvez sous votre visage le portrait de Nell en grand deuil.',
 'Au dos, Milady reconnaît la barbe et les yeux du photographe anglais. Votre griffe d’atelier, en relief, court sous les deux portraits. Vous n’avez jamais reçu Nell à Paris. Quelqu’un travaille en votre nom.',
 f.SEA?'Milady n’a pas prononcé le nom de sa sœur depuis le bal. Elle cherche votre regard. « Avez-vous essayé de la retenir ? »':f.TRUTH?'« Comment était-elle, sur le bateau ? » Sa main cherche la vôtre. « Je sais que c’est ridicule. J’ai besoin que vous me disiez comment elle était coiffée. »':'« Un jour, quelqu’un saura-t-il où vous trouver si vous décidez de vous taire pour toujours ? »',
 f.PALS?'Elle vous fait une place à ses côtés.':'Le fiacre tangue et son genou vient se loger entre les vôtres. Cette fois, elle ne se retire pas.'
 ],
 q('A',f.SEA?'Avouer à Milady ce que Jeanne vous a demandé.':f.TRUTH?'Décrire une boucle prise dans le fermoir de la cape.':'« Vous saurez toujours où me trouver. »',
  go(f.SEA?'« Elle est vivante ? » Elle vous serre contre elle, puis vous repousse. « Laissez-moi la longueur d’une rue pour vous en vouloir. »':f.TRUTH?'« Petite, elle y coinçait toujours ses cheveux. Elle courait chez moi pour que je la délivre. » Milady défait son gant et essuie une larme.':'« Au-dessus de l’imprimerie, derrière la fenêtre fêlée. » Elle connaît votre adresse par cœur.',6,11,f.SEA?3:6,f.SEA?'CONFESS':'CLOSE')),
 q('B','Lui tendre votre mouchoir sans répondre.',go('Elle y enveloppe le portrait. Pour le reste du trajet, elle vous laisse tenir son coude.',3,3)),
 test('C','Trouver les mots pour lui confier votre propre peur.','emp',7,go('Vous lui racontez votre première nuit après la mort de votre père. « Moi, j’ai dormi avec les bottes du mien au pied du lit. » Sa main se glisse dans la vôtre.',7,10,6,'CLOSE'),go('Vous parlez tous les deux à la fois. Elle vous propose de reprendre la conversation au chaud.',1,1)));
 case 16:return sc('L’auberge du Bateau bleu','La tasse fêlée',[
 'Le patron vous ouvre son petit salon et vous sert du thé pour deux. Une tasse a une fêlure. Milady la tourne pour pouvoir boire du bon côté.',
 f.CONFESS?'« La rue était un peu courte. Mais je préfère vous avoir ici plutôt que de passer la nuit à vous écrire des reproches. »':f.SEA?'« Demain, j’irai demander au capitaine de retourner chercher ma sœur. » Vous n’osez pas regarder les deux mains serrées sur la tasse.':'« J’ai passé toute la soirée à vous mentir sur un point. J’avais réservé cette chambre avant même de savoir si vous viendriez. »',
 'Vous tenez le portrait devant le feu. Une marque de papetier apparaît en transparence. Une dentellière assise sur une bobine. Sous le dessin, un mot. Bruxelles.',
 f.PALS?'« À deux, nous pourrions y ouvrir une succursale. Vous feriez les portraits. Je ferais parler les clients. »':'« Vous êtes libre demain ? » Vous lui demandez à quelle heure. Elle regarde le feu. « Toute la journée, j’espère. »'
 ],
 q('A','« Je viendrai si vous me racontez tout, maintenant. »',go('« Nous avons du thé pour une heure, des aveux pour trois ans. » Elle remplit les tasses.',2,-2)),
 q('B','« Demain, vous me laisserez aussi vous regarder vivre ? »',go('Elle vous montre la fêlure. « Alors apprenez ceci. Je bois toujours du mauvais côté quand on me regarde. » Une goutte lui échappe. Elle en rit.',10,10,6,'TOMORROW','Le papier vient de Bruxelles. La marque représente une dentellière.')),
 q('C','Relever soigneusement le filigrane.',go('Vous tracez la bobine et ses petits jours. Milady pose la théière de façon à mieux vous éclairer.',1,5,0,'PAPER','Le papier vient de Bruxelles. La marque représente une dentellière.')));
 case 17:{
 const finish=(end,endTitle,text,morning,privateText)=>({end,endTitle,text,caseWon:!!r.won,privateText,epilogue:[morning,
  r.won?'À l’aube, Judith vous retrouve à l’auberge. Nell a distribué les neuf billets. Les courrières montent dans la voiture de Douvres. Judith reste sur le marchepied. « J’ai retrouvé le client qui a commandé le portrait de Nell. »':'Athos vous envoie un mot. Il suit la voiture. Vous distribuez les billets aux neuf courrières. Pour retrouver Judith et la piste de Bruxelles, il vous faudra revenir au bal.',
  r.won?'Elle sort de sa poche un reçu du théâtre de la Monnaie à Bruxelles. Vous lisez votre propre nom.':'',
  r.won?'« D’après le directeur, vous êtes à Bruxelles depuis mardi. Et ce soir, à l’entracte, vous allez photographier la reine. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'La clef sur le comptoir','Vous la raccompagnez jusqu’à sa porte. « Merci pour la danse. » Elle garde votre main le temps d’un dernier tour imaginaire.','Au matin, vous trouvez deux tasses sur le comptoir. Milady a réglé les deux chambres.');
 const friend=finish(2,'Moitié des bénéfices','« Associés ? » Elle hésite longuement. « Vous mesurez les risques ? Je suis épouvantable en comptabilité. »','Au petit déjeuner, elle présente sa première note de frais. Un parquet neuf pour votre atelier et une latte qui grince.');
 const night=finish(3,'Le feu sous la cendre','« Jusqu’au matin, alors. » Elle enlève la pendule du manteau de la cheminée et l’enferme dans le placard.','Vous retrouvez la pendule sous un chapeau noir. À l’intérieur du chapeau, une épingle garde prisonnière une boucle blonde.','Milady défait une à une les épingles de ses cheveux. À la dernière, vous avancez la main. « Celle-là, dit-elle, il faudra venir la chercher avec les dents. »\n\nSes cheveux vous tombent sur le visage. Vous sentez contre vos lèvres son rire se changer en un long soupir.');
 const bond=finish(4,'La lumière du palier','« Entrez », dit-elle. Vous lui demandez de laisser la bougie allumée. « J’espérais bien que vous auriez envie de me voir. »','En bas de l’escalier, deux soucoupes vous attendent. La tasse fêlée est à votre place. Elle a pensé à mettre l’anse du bon côté.','Vous approchez vos lèvres du grain de beauté sous son œil. Elle tourne à peine la tête. Vous manquez votre cible.\n\n« Encore. » À la troisième tentative, vous lui murmurez que vous commencez à soupçonner une manœuvre. Elle vous attire sur ses genoux pour vous en donner la preuve.');
 const best=finish(5,'Un jour sans alibi','« Demain, personne ne nous cherche avant midi. » Elle reprend votre main. « Dites-moi comment on passe un matin avec quelqu’un qu’on a très envie de revoir le soir. »','Vous passez une heure au lit à préparer une liste de commissions. Au bas de la page, sous le thé et les oranges, Anne a ajouté une ligne. « Une adresse à nous. »','Elle pose votre main sur sa nuque et dénoue son ruban. « Vous sentez ? » Son pouls court sous vos doigts. « Cela fait une heure que je fais semblant de ne pas trembler. »\n\nVotre bouche prend le relais de votre main. Pour une fois, quand elle vous dit de rester, vous entendez sa vraie voix, toute basse, à peine assurée. Vous restez.');
 const heat=!f.PALS&&has(5)&&r.a>=54&&r.c>=40;
 const love=heat&&has(3)&&has(6)&&r.a>=76&&r.c>=72;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.CLOSE&&f.TOMORROW&&f.TRUTH&&f.POLITE&&r.a>=90&&r.c>=85&&!r.aid34?.used;
 const other=r.c>=45?friend:part;
 const body=['Au pied de l’escalier, Milady vous tend une bougie. « La chambre au bout du couloir est à moi. La vôtre est juste en face. »',
 f.PALS?'Elle reprend son air d’affaires. « Nous n’avons toujours pas discuté de ma part. »':prior.ending>=4?'« À Paris, j’ai pu partir sans vous réveiller. Cette nuit, je ne suis plus certaine de pouvoir le faire. »':'« Si vous venez me voir, frappez deux fois. Une seule, je croirai que c’est le thé. »'];
 if(f.PALS)return sc('Le palier','Partenaires',body,q('A','Lui proposer la moitié des bénéfices.',friend),q('B','Lui souhaiter bonne nuit.',part));
 return sc('Le palier','Deux coups à la porte',body,
 q('A','« J’aimerais rester pour le petit déjeuner. Et tous ceux qui suivront. »',rare?best:love?bond:other),
 q('B','Frapper deux fois. Lui demander de vous réveiller demain.',love?bond:other),
 q('C','Déposer la bougie dans sa main et regagner votre chambre.',part),
 q('D','« Cette nuit, si vous le voulez aussi. Demain, nous verrons. »',heat?night:other),
 q('E','Lui proposer de faire équipe en amis.',friend));
 }
 default:throw Error('Tableau inconnu à Londres.');
 }
}
