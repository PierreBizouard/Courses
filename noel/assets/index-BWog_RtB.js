var pf=Object.defineProperty;var mf=(n,e,t)=>e in n?pf(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Zt=(n,e,t)=>mf(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const gf="Val-Brume ne répond plus depuis cinq jours. Ni téléphone, ni radio, ni personne sur la route. Tu es l'agent envoyé voir. Ta mission : comprendre ce qui s'est passé, et trouver un remède s'il en existe un.",vf={1:"Tu entres dans Val-Brume à pied, à la nuit tombée. Les rues sont vides, les volets fermés. Commence par la place du village, puis suis le chemin du marais : le dernier appel est parti de là.",2:"La voiture de la journaliste démarre encore. Ses photos sont aux archives du château, de l'autre côté de la ville : prends la route, et va les chercher.",3:"Les archives du château parlent d'un homme : le premier à avoir respiré le brouillard, sur la place, le soir du marché de Noël. Il vit au village, là où tout a commencé. Le train de nuit y passe encore : monte dedans. Au bout de la grand-rue, une maison est restée allumée.",4:"Tu as son sang dans une fiole : le premier ingrédient du remède. La porte de la cuisine donne sur le chemin de la gare. Des caisses ont quitté Val-Brume par le rail, la troisième nuit. Suis la voie.",5:"Les rails mènent à une usine fermée depuis des années. Quelqu'un y a pourtant travaillé il y a peu. Entre, et regarde ce qu'on y fabriquait.",6:"Derrière l'usine, la forêt. On entend un rotor, quelque part au-dessus des sapins : le ministère cherche quelque chose. Ou quelqu'un.",7:"La mallette de l'hélicoptère avait une carte : une base militaire, creusée sous la montagne, au bout de la route du col. Le laboratoire est là. Une voiture t'attend en lisière de forêt.",8:"La porte du bunker est ouverte. Dedans, il y a les ordinateurs du laboratoire, la formule du remède, et un émetteur assez puissant pour être entendu de partout. Envoie le message.",9:"Ton message est parti. Une alarme hurle dans toute la base : quelqu'un a lancé l'effacement. Sors par le tunnel du fond, avant que la montagne ne t'efface aussi."},Nd={1:{lieu:"Au bord du marais, une voiture, phares allumés, portière ouverte. La radio grésille. Sur le siège, une page tachée de sang :",jour:"Jour 1",texte:"Je suis le préfet depuis un mois, pour mon article. Ce soir la place de Val-Brume est pleine : on manifeste contre la fermeture de l'usine. Dans la voiture, je l'ai entendu au téléphone : « Demain, ils seront calmes. » J'ai cru à une façon de parler. J'ai tout photographié. Si je ne reviens pas, les photos sont aux archives du château, de l'autre côté de la ville."},2:{lieu:"Devant le château, une voiture en flammes, la portière ouverte. Sur le siège, une page tachée de sang :",jour:"Jour 2",texte:"Des camions sans plaque sont arrivés derrière la mairie. Sur un dossier oublié, un mot : ACCALMIE. Dessous : « aérosol apaisant, essais non terminés ». Je l'ai photographié. Personne ne lâcherait un produit pas fini sur des gens. Je n'y crois pas. Demain soir, c'est le marché de Noël sur la place, et le préfet y sera : je reprends le train de nuit pour Val-Brume."},3:{lieu:"Dans la poche du grand manteau rouge, pliée en quatre, une page tachée de sang :",jour:"Jour 3",texte:"Ils l'ont fait. À 18 heures, un brouillard est tombé sur la place, en plein marché de Noël. Les cris se sont arrêtés d'un coup. Sur l'estrade, l'homme en manteau rouge qui donnait des sucres d'orge aux enfants l'a respiré le premier. Le préfet a souri : « Vous voyez. » Les camions sont repartis vers la gare. Je les suis."},4:{lieu:"Sous un siège du wagon renversé, une page tachée de sang :",jour:"Jour 3, la nuit",texte:"Les gens sont restés debout sur la place, sans bouger, les yeux ouverts. Toute la nuit. Le train de nuit a emporté les caisses qui restaient, vers l'usine. Le train ne va pas plus loin : je suis les rails, à pied."},5:{lieu:"Glissée sous l'étiquette d'un baril, une page tachée de sang :",jour:"Jour 4",texte:"Le calme n'a pas duré. Ils se sont remis à marcher, tous ensemble, vers ceux qui n'avaient pas respiré le brouillard. J'ai retrouvé l'usine où l'on remplissait les barils. Sur chacun, une étiquette : « Ne pas utiliser sur des personnes ». Ils le savaient. Les camions vides sont repartis par la forêt, derrière l'usine. Je prends le même chemin."},6:{lieu:"Dans les débris de l'hélicoptère, une mallette ouverte. Dedans, une page tachée de sang :",jour:"Jour 5",texte:"Une chercheuse m'a écrit en secret. Le produit a été fabriqué dans une ancienne base militaire, sous la montagne. La formule du remède y est restée, dans les ordinateurs : il lui manque le sang du premier malade. Un hélicoptère du ministère doit venir « nettoyer ». Ils ne viennent pas nous sauver. Ils viennent effacer. La base est au bout de la route du col ; j'ai laissé une voiture en lisière de la forêt."},7:{lieu:"Sur la porte du bunker, coincée dans la poignée, une page tachée de sang :",jour:"Jour 5, le soir",texte:"La route du col est barrée. Je suis montée à pied. La porte de la base était ouverte, la chercheuse m'attendait. Elle a dit : « Ici, tout est écrit. Il suffit que quelqu'un le dise au monde. » La préfecture a coupé les relais de la vallée. Il ne reste que l'émetteur de la base, tout au fond, derrière la salle des ordinateurs."},8:{lieu:"Sous le micro de l'émetteur, une page tachée de sang :",jour:"Jour 6",texte:"La chercheuse n'est plus là. Les écrans sont restés allumés : la formule est complète, il ne manque que le sang. J'ai essayé l'émetteur ; il faut le code du préfet, je ne l'ai pas. Si quelqu'un réussit, qu'il dise tout : ACCALMIE, la place, les barils, et que le remède existe. Puis qu'il sorte par le tunnel du fond : il traverse la montagne."},9:{lieu:"Dehors, au pied de la montagne ouverte, sur une pierre encore chaude, la dernière page :",jour:"Dernière page",texte:"Ce qui vivait sous la base, c'était le premier essai d'ACCALMIE : le gardien de la montagne, laissé là quand les essais ont mal tourné. Si quelqu'un lit ceci, c'est qu'il est sorti vivant. Publiez tout."}},Fd="Tu as le sang du premier malade et la formule : le remède peut être fabriqué. Ton message a fait le tour du pays. Et tu as neuf pages que tout le monde doit lire.",Kc=[{mot:"bit",def:"un 0 ou un 1 : la plus petite information"},{mot:"un",def:"le niveau haut du signal : le fil est sous tension"},{mot:"zéro",def:"le repos du signal : le fil n'est pas sous tension"},{mot:"fil",def:"il porte le signal électrique d'une machine à l'autre"},{mot:"pile",def:"elle met le fil sous tension : 4,5 V entre ses bornes"},{mot:"volt",def:"l'unité de la tension électrique (V)"},{mot:"code",def:"la suite de bits qui représente une lettre"},{mot:"port",def:"la prise par où l'on parle à la machine"},{mot:"lire",def:"la machine mesure le fil pour savoir si c'est un 0 ou un 1"},{mot:"stop",def:"le bit qui termine la trame"},{mot:"start",def:"le bit à 1 qui annonce le début de la trame"},{mot:"trame",def:"le message complet : start, bits de données, stop"},{mot:"repos",def:"quand personne ne parle, le fil reste à 0"},{mot:"câble",def:"plusieurs fils réunis entre deux machines"},{mot:"signal",def:"la tension du fil qui change au cours du temps"},{mot:"debug",def:"chercher les pannes d'une machine en l'observant"},{mot:"hacker",def:"il explore une machine pour la comprendre, avec l'accord de son propriétaire"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"tension",def:"elle se mesure en volts ; niveau haut : 1, repos : 0"},{mot:"vitesse",def:"le nombre de bits envoyés par seconde"},{mot:"message",def:"ce que l'émetteur veut dire au récepteur"},{mot:"envoyer",def:"mettre les bits sur le fil, l'un après l'autre"},{mot:"recevoir",def:"lire les bits sur le fil, au bon moment"},{mot:"décoder",def:"retrouver la lettre à partir de ses bits"},{mot:"silence",def:"le fil au repos, avant le bit de start"},{mot:"commande",def:"un caractère qui fait agir la machine"},{mot:"émetteur",def:"la machine qui envoie le message"},{mot:"récepteur",def:"la machine qui lit le message"},{mot:"protocole",def:"les règles que les deux machines suivent pour se comprendre"},{mot:"paramètre",def:"la valeur envoyée après une commande"},{mot:"synchroniser",def:"régler les deux machines à la même vitesse"},{mot:"chronogramme",def:"le dessin du signal au cours du temps"}],Jc=[{mot:"bit de start",def:"un 1 avant les données : sans lui, la machine ne sait pas où le message commence"},{mot:"bit de stop",def:"un 0 après les données : la trame est finie"},{mot:"liaison série",def:"les bits passent sur un seul fil, l'un après l'autre"},{mot:"bits par seconde",def:"l'unité de la vitesse d'une liaison"},{mot:"niveau haut",def:"le fil sous tension, lu comme un 1"}],Zc=[{mot:"ff",def:"un octet en hexadécimal : 255, la plus grande valeur"},{mot:"0a",def:"un octet en hexadécimal : 10"},{mot:"41",def:"un octet en hexadécimal : 65, le code ASCII de la lettre A"},{mot:"20",def:"un octet en hexadécimal : 32, le code ASCII de l'espace"},{mot:"7f",def:"un octet en hexadécimal : 127"},{mot:"c4",def:"un octet en hexadécimal : 196"},{mot:"bit",def:"un 0 ou un 1 ; il en faut 8 pour un octet"},{mot:"hexa",def:"le petit nom de l'hexadécimal"},{mot:"clé",def:"la clé USB garde les fichiers sans courant"},{mot:"copie",def:"un deuxième fichier avec les mêmes octets"},{mot:"octet",def:"8 bits : une valeur de 0 à 255, deux chiffres en hexadécimal"},{mot:"ASCII",def:"la table qui donne un code à chaque caractère"},{mot:"texte",def:"un fichier dont chaque octet est le code d'un caractère"},{mot:"taille",def:"le nombre d'octets d'un fichier"},{mot:"ligne",def:"dans l'éditeur, 16 octets côte à côte"},{mot:"disque",def:"il stocke les fichiers quand l'ordinateur est éteint"},{mot:"format",def:"la façon de ranger les octets dans un fichier"},{mot:"valeur",def:"le nombre écrit dans un octet"},{mot:"seize",def:"le nombre de chiffres de l'hexadécimal : de 0 à 9, puis de A à F"},{mot:"adresse",def:"le numéro d'un octet dans le fichier, compté à partir de 0"},{mot:"fichier",def:"une suite d'octets rangée sous un nom"},{mot:"dossier",def:"il range des fichiers et d'autres dossiers"},{mot:"mémoire",def:"là où la machine garde ses octets"},{mot:"données",def:"les octets qu'un programme lit ou écrit"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"comparer",def:"chercher les octets qui changent entre deux fichiers"},{mot:"stockage",def:"garder des données pour plus tard"},{mot:"corrompu",def:"un fichier dont des octets ont changé par erreur"},{mot:"extension",def:"la fin du nom d'un fichier, qui annonce son format"},{mot:"caractère",def:"une lettre, un chiffre ou un signe d'un texte"},{mot:"différence",def:"un octet qui n'a pas la même valeur dans les deux fichiers"},{mot:"sauvegarde",def:"un fichier qui garde l'état d'une partie ou d'un travail"},{mot:"kilooctet",def:"mille octets"},{mot:"hexadécimal",def:"la base seize : deux chiffres suffisent pour un octet"}],Qc=[{mot:"somme de contrôle",def:"un nombre calculé avec tous les octets : s'il change, le fichier a changé"},{mot:"éditeur hexadécimal",def:"le programme qui montre les octets d'un fichier, un par un"},{mot:"comparer deux fichiers",def:"changer une seule chose, sauvegarder, puis chercher l'octet qui a changé"},{mot:"code ASCII",def:"le nombre qui représente un caractère dans un fichier texte"},{mot:"clé USB",def:"un stockage qu'on emporte dans sa poche"}],Od=[{mot:"si",def:"en français, le mot de la condition : en Python on écrit if"},{mot:"if",def:"le mot-clé qui commence une condition"},{mot:"def",def:"le mot-clé qui commence une fonction"},{mot:"for",def:"le mot-clé d'une boucle qui répète un nombre de fois connu"},{mot:"int",def:"le type des nombres entiers"},{mot:"str",def:"le type des textes"},{mot:"bug",def:"une erreur dans un programme"},{mot:"else",def:"le mot-clé du « sinon » d'une condition"},{mot:"vrai",def:"une condition respectée : True"},{mot:"faux",def:"une condition qui n'est pas respectée : False"},{mot:"test",def:"on lance le programme pour voir s'il fait ce qu'on attend"},{mot:"print",def:"la fonction qui affiche à l'écran"},{mot:"input",def:"la fonction qui attend ce que tape l'utilisateur"},{mot:"while",def:"le mot-clé d'une boucle qui répète tant qu'une condition est vraie"},{mot:"range",def:"la suite des nombres parcourus par une boucle for"},{mot:"liste",def:"plusieurs valeurs rangées dans l'ordre, entre crochets"},{mot:"ligne",def:"une instruction par ligne, exécutées de haut en bas"},{mot:"sinon",def:"ce que le programme fait quand la condition est fausse"},{mot:"boucle",def:"elle répète les mêmes instructions"},{mot:"python",def:"le langage de programmation du lycée"},{mot:"entier",def:"un nombre sans virgule"},{mot:"valeur",def:"ce qui est rangé dans une variable"},{mot:"script",def:"un fichier de programme"},{mot:"erreur",def:"le programme s'arrête et dit à quelle ligne"},{mot:"virgule",def:"elle sépare deux valeurs"},{mot:"variable",def:"un nom qui désigne une valeur gardée en mémoire"},{mot:"fonction",def:"des instructions regroupées sous un nom, qu'on appelle"},{mot:"afficher",def:"écrire à l'écran : c'est le rôle de print"},{mot:"résultat",def:"ce qu'une fonction renvoie"},{mot:"condition",def:"un test qui est vrai ou faux"},{mot:"programme",def:"une suite d'instructions pour la machine"},{mot:"guillemets",def:"ils entourent un texte"},{mot:"instruction",def:"un ordre donné à la machine"},{mot:"indentation",def:"le décalage en début de ligne, qui dit ce qui est dans la boucle"}],Bd=[{mot:"boucle for",def:"elle répète un nombre de fois connu d'avance"},{mot:"boucle while",def:"elle répète tant que la condition est vraie"},{mot:"message d'erreur",def:"il dit quelle ligne pose problème, et pourquoi"},{mot:"ligne de code",def:"une instruction du programme"},{mot:"nom de variable",def:"sans espace ni accent, il dit ce que la variable contient"}],el=[{mot:"un",def:"le courant passe"},{mot:"bus",def:"les fils qui relient les parties de l'ordinateur"},{mot:"bit",def:"un 0 ou un 1"},{mot:"puce",def:"un circuit gravé dans du silicium"},{mot:"zéro",def:"le courant ne passe pas"},{mot:"code",def:"le nombre qui désigne une instruction"},{mot:"porte",def:"un petit circuit qui combine des bits"},{mot:"octet",def:"8 bits"},{mot:"cache",def:"une petite mémoire très rapide, près du processeur"},{mot:"écran",def:"une sortie : il montre le résultat"},{mot:"calcul",def:"ce que fait le processeur avec des nombres"},{mot:"entrée",def:"ce qui arrive dans la machine : clavier, souris"},{mot:"sortie",def:"ce qui sort de la machine : écran, son"},{mot:"disque",def:"il garde les données quand la machine est éteinte"},{mot:"donnée",def:"une valeur rangée en mémoire"},{mot:"signal",def:"une tension qui change au cours du temps"},{mot:"mémoire",def:"des cases numérotées où sont rangés les octets"},{mot:"adresse",def:"le numéro d'une case de la mémoire"},{mot:"horloge",def:"elle donne le rythme : un pas à chaque battement"},{mot:"circuit",def:"des composants reliés par des fils"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"clavier",def:"une entrée : chaque touche envoie un code"},{mot:"courant",def:"l'électricité qui circule dans les fils"},{mot:"registre",def:"une case de mémoire dans le processeur"},{mot:"compteur",def:"il dit quelle instruction vient ensuite"},{mot:"addition",def:"l'opération que le processeur fait le plus souvent"},{mot:"programme",def:"une suite d'instructions rangée en mémoire"},{mot:"processeur",def:"il exécute les instructions, une par une"},{mot:"transistor",def:"un interrupteur minuscule, commandé par un courant"},{mot:"instruction",def:"un ordre très simple pour le processeur"}],tl=[{mot:"carte mère",def:"la grande carte qui relie tous les composants"},{mot:"porte logique",def:"un circuit qui combine deux bits pour en faire un"},{mot:"mémoire vive",def:"la mémoire de travail, effacée quand on éteint"},{mot:"unité de calcul",def:"la partie du processeur qui fait les opérations"},{mot:"compteur de programme",def:"le registre qui contient l'adresse de la prochaine instruction"}],zd=[{mot:"ia",def:"un programme qui a appris à partir de beaucoup d'exemples"},{mot:"mot",def:"le modèle écrit sa réponse un mot après l'autre"},{mot:"test",def:"on essaie, puis on vérifie la réponse"},{mot:"biais",def:"une erreur qui penche toujours du même côté"},{mot:"doute",def:"ce qu'on garde tant que la réponse n'est pas vérifiée"},{mot:"outil",def:"ce qu'est une IA : elle aide, elle ne décide pas"},{mot:"robot",def:"une machine qui agit ; une IA n'en est pas forcément un"},{mot:"texte",def:"ce que produit un modèle de langage"},{mot:"image",def:"une IA peut en fabriquer une qui n'a jamais existé"},{mot:"citer",def:"dire d'où vient une information"},{mot:"preuve",def:"ce qui montre qu'une réponse est juste"},{mot:"source",def:"l'endroit d'où vient une information"},{mot:"modèle",def:"le programme entraîné qui produit les réponses"},{mot:"prompt",def:"la demande qu'on écrit à une IA"},{mot:"erreur",def:"une IA peut en faire en ayant l'air sûre d'elle"},{mot:"hasard",def:"la même demande ne donne pas toujours la même réponse"},{mot:"résumé",def:"un texte plus court qui garde l'essentiel"},{mot:"relire",def:"ce qu'on fait toujours avant d'utiliser une réponse"},{mot:"réseau",def:"des neurones artificiels reliés entre eux"},{mot:"données",def:"les exemples qui ont servi à entraîner le modèle"},{mot:"réponse",def:"ce que rend l'IA : à vérifier"},{mot:"neurone",def:"une petite unité de calcul d'un réseau"},{mot:"prédire",def:"choisir le mot le plus probable pour la suite"},{mot:"exemple",def:"un modèle apprend à partir de millions d'exemples"},{mot:"vérifier",def:"comparer la réponse à une source sûre"},{mot:"déléguer",def:"confier une tâche à quelqu'un d'autre, ou à une IA"},{mot:"apprendre",def:"s'améliorer avec des exemples"},{mot:"entraîner",def:"régler un modèle avec beaucoup de données"},{mot:"assistant",def:"une IA à qui l'on parle par écrit"},{mot:"brouillon",def:"un premier texte à corriger : ce que donne souvent une IA"},{mot:"réfléchir",def:"ce qu'on fait d'abord, avant de demander à l'IA"},{mot:"confiance",def:"elle se mérite : on vérifie avant de l'accorder"}],kd=[{mot:"intelligence artificielle",def:"des programmes qui font des tâches qu'on croyait réservées aux humains"},{mot:"vérifier la source",def:"le réflexe devant une réponse d'IA"},{mot:"réseau de neurones",def:"le type de programme qui apprend à partir d'exemples"},{mot:"esprit critique",def:"ne pas croire une réponse sans la vérifier"},{mot:"réfléchir d'abord",def:"ce qu'on fait avant de déléguer, pour ne pas rouiller"}],nl=[{mot:"ip",def:"le début de « adresse IP » : le numéro d'une machine sur le réseau"},{mot:"web",def:"les pages reliées par des liens, qu'on lit avec un navigateur"},{mot:"lien",def:"un clic dessus mène à une autre page"},{mot:"site",def:"des pages web rangées sous une même adresse"},{mot:"wifi",def:"un réseau sans fil, par ondes radio"},{mot:"onde",def:"elle porte le signal dans l'air, sans fil"},{mot:"route",def:"le chemin que suit un paquet, de routeur en routeur"},{mot:"débit",def:"la quantité de données transmises par seconde"},{mot:"fibre",def:"un fil de verre qui porte le signal sous forme de lumière"},{mot:"câble",def:"il relie deux machines du réseau"},{mot:"paquet",def:"un petit morceau de message, qui voyage seul sur le réseau"},{mot:"réseau",def:"des machines reliées entre elles pour échanger des données"},{mot:"client",def:"la machine qui demande une page ou un fichier"},{mot:"serveur",def:"la machine qui répond aux demandes des autres"},{mot:"routeur",def:"il lit l'adresse d'un paquet et l'envoie dans la bonne direction"},{mot:"adresse",def:"elle dit à quelle machine un paquet doit arriver"},{mot:"antenne",def:"elle envoie et reçoit les ondes radio"},{mot:"message",def:"il est découpé en paquets avant de partir"},{mot:"requête",def:"la demande qu'un client envoie à un serveur"},{mot:"réponse",def:"ce que le serveur renvoie au client"},{mot:"internet",def:"le réseau qui relie les réseaux du monde entier"},{mot:"émetteur",def:"il envoie le signal"},{mot:"récepteur",def:"il reçoit le signal"},{mot:"protocole",def:"les règles que suivent deux machines pour se comprendre"},{mot:"navigateur",def:"le programme qui affiche les pages web"},{mot:"fréquence",def:"le nombre de vibrations d'une onde par seconde"},{mot:"transmettre",def:"faire passer un message d'une machine à une autre"},{mot:"satellite",def:"il relaie les signaux depuis l'espace"}],il=[{mot:"adresse ip",def:"le numéro d'une machine sur le réseau"},{mot:"nom de domaine",def:"l'adresse d'un site, écrite avec des mots"},{mot:"réseau local",def:"les machines d'une maison ou d'un lycée, reliées entre elles"},{mot:"onde radio",def:"elle porte le signal de l'antenne jusqu'au récepteur"},{mot:"perte de paquets",def:"des morceaux du message ne sont pas arrivés"}],_f=[{mot:"ici val-brume",def:"message envoyé : le quartier général sait où tu es"},{mot:"le gaz accalmie",def:"message envoyé : ils savent ce qui a été lâché sur la place"},{mot:"ils le savaient",def:"message envoyé : les étiquettes des barils sont la preuve"},{mot:"le remède existe",def:"message envoyé. Une voix répond : « Restez où vous êtes, on vient. »"}],sl=(...n)=>n.flat().filter((e,t,i)=>i.findIndex(s=>hn(s.mot)===hn(e.mot))===t),xf=sl(Kc,Zc,Od,el,nl,zd);function hn(n){return n.toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[’‘]/g,"'").normalize("NFD").replace(/[̀-ͯ]/g,"")}const Mf={id:"1",titre:"La nuit des bits",sousTitre:"Le vocabulaire de la communication binaire",graine:1977,mots:Kc,expressions:Jc,plan:[{decor:"village",longueur:22,repere:"eglise"},{decor:"village",longueur:22,tourne:15},{decor:"marecage",longueur:22,tourne:-25},{decor:"marecage",longueur:20,tourne:10},{decor:"marecage",longueur:26,tourne:-10}],vagues:[{nombre:6,intervalle:4.5,vitesse:.75,sortes:["zombie","zombie","squelette"],lieu:0,regard:-1,tombes:!0},{nombre:8,intervalle:4,vitesse:.85,sortes:["zombie","homme-citrouille","epouvantail","chien"],lieu:1,chef:{sorte:"geant",coups:3}},{nombre:9,intervalle:3.6,vitesse:.95,sortes:["zombie","chauve-souris","fantome","sorciere"],lieu:2},{nombre:10,intervalle:3.3,vitesse:1,sortes:["squelette","fantome","araignee","loup","ours"],lieu:3},{nombre:12,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","chauve-souris","araignee","loup","hyene","ours"],lieu:4,chef:{sorte:"poulpe",coups:4}}]},yf={id:"2",titre:"Le cimetière des fichiers",sousTitre:"Fichiers, stockage et comparaison en hexadécimal",graine:4096,mots:Zc,expressions:Qc,trajet:"voiture",plan:[{decor:"ville",longueur:22},{decor:"ville",longueur:22,tourne:90},{decor:"chateau",longueur:22,tourne:-20,monte:3},{decor:"chateau",longueur:20},{decor:"chateau",longueur:24,tourne:15}],vagues:[{nombre:7,intervalle:4.2,vitesse:.85,sortes:["zombie","chien","chauve-souris"],lieu:0},{nombre:9,intervalle:3.7,vitesse:.95,sortes:["zombie","cochon","araignee","chien"],lieu:1,regard:1,chef:{sorte:"geant",coups:3}},{nombre:10,intervalle:3.4,vitesse:1,sortes:["squelette","fantome","sorciere","citrouille"],lieu:2},{nombre:11,intervalle:3.1,vitesse:1.1,sortes:["squelette","araignee","loup","fantome","ours","hyene"],lieu:3},{nombre:13,intervalle:2.8,vitesse:1.2,sortes:["zombie","squelette","fantome","chauve-souris","araignee","loup","chien","cochon"],lieu:4,chef:{sorte:"momie",coups:5}}]},bf={id:"3",titre:"Une nuit d'hiver",sousTitre:"Révision : communication binaire, fichiers et stockage",graine:2512,mots:sl(Kc,Zc),expressions:[...Jc,...Qc],trajet:"train",plan:[{decor:"village",longueur:24},{decor:"village",longueur:22,tourne:-15},{decor:"village",longueur:4,tourne:15,monte:1.2,repere:"manoir"},{decor:"maison",longueur:24,porte:"porte",salle:{largeur:14,longueur:38}},{decor:"maison",longueur:7,tourne:180,dans:!0},{decor:"maison",longueur:8.5,tourne:-45,dans:!0},{decor:"maison",longueur:9,tourne:45,monte:5,dans:!0},{decor:"maison",longueur:1,tourne:-90,dans:!0},{decor:"etage",longueur:14,porte:"porte",salle:{largeur:5,longueur:14}},{decor:"etage",longueur:22,porte:"porte",salle:{largeur:16,longueur:22}},{decor:"bibliotheque",longueur:11,porte:"porte",salle:{largeur:8,longueur:11}},{decor:"passage",longueur:5,porte:"bibliotheque",monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"cuisine",longueur:18,porte:"porte",salle:{largeur:10,longueur:18}},{decor:"village",longueur:5,porte:"porte"}],vagues:[{nombre:7,intervalle:3.8,vitesse:.95,sortes:["zombie","chien","epouvantail"],lieu:0,regard:1},{nombre:7,intervalle:3.5,vitesse:1,sortes:["zombie","loup","homme-citrouille","chauve-souris","citrouille"],lieu:1},{nombre:5,intervalle:4,vitesse:.9,sortes:["chauve-souris","araignee","fantome"],lieu:3,passage:"perron"},{nombre:8,intervalle:2.6,vitesse:1,sortes:["lutin","lutin","lutin","renne"],lieu:4,jusqua:7,deFace:!0,maxPresents:3,allure:"fuite",scenette:{quoi:"noel",cote:0,renforts:0,calme:!0}},{nombre:7,intervalle:3.2,vitesse:1,sortes:["lutin"],lieu:8,passage:"monte",surprises:.6},{nombre:7,intervalle:3,vitesse:1.05,sortes:["lutin","lutin","renne"],lieu:9,surprises:.4},{nombre:4,intervalle:3.4,vitesse:1,sortes:["lutin"],lieu:15,passage:"descend",chef:{sorte:"pere-noel",coups:5,escorte:"renne",vicieux:!0}}]},Sf={id:"4",titre:"Le quai désert",sousTitre:"Le vocabulaire de Python",graine:2026,mots:Od,expressions:Bd,plan:[{decor:"village",longueur:8},{decor:"gare",longueur:22,tourne:-20,repere:"voie"},{decor:"gare",longueur:22,repere:"voie"},{decor:"gare",longueur:24,tourne:10,repere:"voie"},{decor:"gare",longueur:22,tourne:-10,repere:"voie"}],vagues:[{nombre:8,intervalle:4,vitesse:.9,sortes:["zombie","chien","chauve-souris"],lieu:1},{nombre:10,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","chien","araignee"],lieu:2,chef:{sorte:"geant",coups:4}},{nombre:10,intervalle:3.3,vitesse:1.05,sortes:["zombie","fantome","loup","hyene","chauve-souris"],lieu:3,scenette:{quoi:"train",cote:-1,renforts:3}},{nombre:11,intervalle:3.1,vitesse:1.05,sortes:["zombie","squelette","fantome","ours","loup","chien","araignee"],lieu:4,chef:{sorte:"momie",coups:4}}]},Ef={id:"5",titre:"L'usine abandonnée",sousTitre:"Dans la machine : processeur et mémoire",graine:6502,mots:el,expressions:tl,plan:[{decor:"gare",longueur:22,repere:"voie"},{decor:"usine",longueur:20,porte:"porte",salle:{largeur:18,longueur:52}},{decor:"usine",longueur:8,monte:4,dans:!0},{decor:"usine",longueur:20,dans:!0},{decor:"usine",longueur:4,monte:-4,dans:!0},{decor:"usine",longueur:20,porte:"porte",salle:{largeur:12,longueur:20}},{decor:"foret",longueur:6,porte:"porte"}],vagues:[{nombre:8,intervalle:3.8,vitesse:.95,sortes:["zombie","araignee","chien"],lieu:0},{nombre:10,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","cochon","chauve-souris"],lieu:1,surprises:.7,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.4,vitesse:1,sortes:["squelette","fantome","hyene","araignee","loup"],lieu:3,surprises:.6},{nombre:8,intervalle:3.5,vitesse:1,sortes:["zombie","squelette","ours","hyene","chien","araignee","chauve-souris"],lieu:5,surprises:.5,chef:{sorte:"momie",coups:4}}]},Tf={id:"6",titre:"Les grands sapins",sousTitre:"Le bon usage de l'intelligence artificielle",graine:1956,mots:zd,expressions:kd,plan:[{decor:"foret",longueur:22},{decor:"foret",longueur:22,tourne:20},{decor:"foret",longueur:24,tourne:-30},{decor:"foret",longueur:22,tourne:15}],vagues:[{nombre:9,intervalle:3.8,vitesse:.95,sortes:["loup","hyene","chauve-souris","zombie"],lieu:0},{nombre:10,intervalle:3.2,vitesse:1.05,sortes:["epouvantail","sorciere","fantome","hyene","ours","chauve-souris"],lieu:1,regard:-1,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.6,vitesse:1,sortes:["zombie","ours","loup","araignee"],lieu:2,scenette:{quoi:"helico",cote:1,renforts:2}},{nombre:11,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","ours","loup","hyene","araignee","chauve-souris"],lieu:3,chef:{sorte:"momie",coups:5}}]},Af={id:"7",titre:"La route du col",sousTitre:"Réseaux et Internet",graine:1969,mots:nl,expressions:il,trajet:"voiture",plan:[{decor:"montagne",longueur:22,monte:3},{decor:"montagne",longueur:22,tourne:20,monte:4.5},{decor:"montagne",longueur:22,tourne:-30,monte:-3},{decor:"montagne",longueur:22,tourne:15,monte:4,repere:"bunker"}],vagues:[{nombre:8,intervalle:3.8,vitesse:.95,sortes:["loup","chauve-souris","zombie"],lieu:0},{nombre:9,intervalle:3.4,vitesse:1,sortes:["loup","ours","hyene","araignee"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.3,vitesse:1.05,sortes:["zombie","squelette","loup","chauve-souris"],lieu:2},{nombre:8,intervalle:3.3,vitesse:1.05,sortes:["loup","ours","hyene","zombie"],lieu:3,chef:{sorte:"momie",coups:4}}]},wf={id:"8",titre:"Sous la roche",sousTitre:"Révision : la machine et le réseau",graine:1984,mots:sl(el,nl),expressions:[...tl,...il],message:_f,plan:[{decor:"montagne",longueur:6,repere:"bunker"},{decor:"base",longueur:14,porte:"sas",salle:{largeur:5,longueur:14}},{decor:"base",longueur:22,porte:"porte",salle:{largeur:16,longueur:22}},{decor:"base",longueur:16,porte:"porte",salle:{largeur:12,longueur:16}}],vagues:[{nombre:7,intervalle:3.6,vitesse:.95,sortes:["zombie","squelette","araignee"],lieu:1},{nombre:8,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","chien","chauve-souris"],lieu:2,surprises:.5},{nombre:8,intervalle:3.2,vitesse:1.05,sortes:["zombie","fantome","araignee","cochon"],lieu:2,chef:{sorte:"geant",coups:4}},{nombre:4,intervalle:3.4,vitesse:1,sortes:["loup","hyene"],lieu:3,chef:{sorte:"emetteur",coups:4,escorte:"loup"}}]},Rf={id:"9",titre:"La sortie",sousTitre:"Révision : les mots de tous les niveaux",graine:1815,mots:xf,expressions:[...Jc,...Qc,...Bd,...tl,...il,...kd],plan:[{decor:"tunnel",longueur:20},{decor:"tunnel",longueur:20,tourne:30,monte:-2},{decor:"lave",longueur:22,tourne:-20,repere:"faille"},{decor:"lave",longueur:26,tourne:10}],vagues:[{nombre:8,intervalle:3.5,vitesse:1,sortes:["zombie","squelette","araignee","chauve-souris"],lieu:0},{nombre:9,intervalle:3.2,vitesse:1.05,sortes:["zombie","fantome","ours","loup","chauve-souris"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:10,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","loup","hyene","ours"],lieu:2},{nombre:8,intervalle:3,vitesse:1.1,sortes:["fantome","chauve-souris","squelette","loup"],lieu:3,chef:{sorte:"golem",coups:6}}]},Dn=[Mf,yf,bf,Sf,Ef,Tf,Af,wf,Rf];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="169",Cf=0,kl=1,Pf=2,Vd=1,Lf=2,Xn=3,Qn=0,Qt=1,ln=2,vi=0,vs=1,Et=2,Vl=3,Hl=4,If=5,Ui=100,Df=101,Uf=102,Nf=103,Ff=104,Of=200,Bf=201,zf=202,kf=203,Ya=204,$a=205,Vf=206,Hf=207,Gf=208,Wf=209,qf=210,Xf=211,jf=212,Yf=213,$f=214,Ka=0,Ja=1,Za=2,Ss=3,Qa=4,ec=5,tc=6,nc=7,Fo=0,Kf=1,Jf=2,_i=0,Zf=1,Qf=2,ep=3,tp=4,np=5,ip=6,sp=7,Gl="attached",rp="detached",Hd=300,Es=301,Ts=302,ic=303,sc=304,Oo=306,zi=1e3,mi=1001,Eo=1002,Lt=1003,Gd=1004,er=1005,un=1006,oo=1007,Yn=1008,ei=1009,Wd=1010,qd=1011,ar=1012,ol=1013,ki=1014,An=1015,_r=1016,al=1017,cl=1018,As=1020,Xd=35902,jd=1021,Yd=1022,vn=1023,$d=1024,Kd=1025,_s=1026,ws=1027,ll=1028,ul=1029,Jd=1030,dl=1031,hl=1033,ao=33776,co=33777,lo=33778,uo=33779,rc=35840,oc=35841,ac=35842,cc=35843,lc=36196,uc=37492,dc=37496,hc=37808,fc=37809,pc=37810,mc=37811,gc=37812,vc=37813,_c=37814,xc=37815,Mc=37816,yc=37817,bc=37818,Sc=37819,Ec=37820,Tc=37821,ho=36492,Ac=36494,wc=36495,Zd=36283,Rc=36284,Cc=36285,Pc=36286,cr=2300,lr=2301,na=2302,Wl=2400,ql=2401,Xl=2402,op=2500,ap=0,Qd=1,Lc=2,cp=3200,lp=3201,Bo=0,up=1,fi="",Tt="srgb",Nt="srgb-linear",fl="display-p3",zo="display-p3-linear",To="linear",ft="srgb",Ao="rec709",wo="p3",Wi=7680,jl=519,dp=512,hp=513,fp=514,eh=515,pp=516,mp=517,gp=518,vp=519,Ic=35044,Yl="300 es",$n=2e3,Ro=2001;class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $l=1234567;const ir=Math.PI/180,Rs=180/Math.PI;function wn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function pl(n,e){return(n%e+e)%e}function _p(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xp(n,e,t){return n!==e?(t-n)/(e-n):0}function sr(n,e,t){return(1-t)*n+t*e}function Mp(n,e,t,i){return sr(n,e,1-Math.exp(-t*i))}function yp(n,e=1){return e-Math.abs(pl(n,e*2)-e)}function bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tp(n,e){return n+Math.random()*(e-n)}function Ap(n){return n*(.5-Math.random())}function wp(n){n!==void 0&&($l=n);let e=$l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(n){return n*ir}function Cp(n){return n*Rs}function Pp(n){return(n&n-1)===0&&n!==0}function Lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ip(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dp(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Up={DEG2RAD:ir,RAD2DEG:Rs,generateUUID:wn,clamp:Ht,euclideanModulo:pl,mapLinear:_p,inverseLerp:xp,lerp:sr,damp:Mp,pingpong:yp,smoothstep:bp,smootherstep:Sp,randInt:Ep,randFloat:Tp,randFloatSpread:Ap,seededRandom:wp,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Dp,normalize:ot,denormalize:En};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,i,s,r,o,a,c,l){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],v=s[0],h=s[3],m=s[6],b=s[1],x=s[4],y=s[7],A=s[2],E=s[5],M=s[8];return r[0]=o*v+a*b+c*A,r[3]=o*h+a*x+c*E,r[6]=o*m+a*y+c*M,r[1]=l*v+u*b+d*A,r[4]=l*h+u*x+d*E,r[7]=l*m+u*y+d*M,r[2]=f*v+p*b+g*A,r[5]=f*h+p*x+g*E,r[8]=f*m+p*y+g*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*d+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ia.makeScale(e,t)),this}rotate(e){return this.premultiply(ia.makeRotation(-e)),this}translate(e,t){return this.premultiply(ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ia=new Ge;function th(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){const n=ur("canvas");return n.style.display="block",n}const Kl={};function fo(n){n in Kl||(Kl[n]=!0,console.warn(n))}function Fp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Op(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Jl=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zl=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bs={[Nt]:{transfer:To,primaries:Ao,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Tt]:{transfer:ft,primaries:Ao,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[zo]:{transfer:To,primaries:wo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Zl),fromReference:n=>n.applyMatrix3(Jl)},[fl]:{transfer:ft,primaries:wo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Zl),fromReference:n=>n.applyMatrix3(Jl).convertLinearToSRGB()}},zp=new Set([Nt,zo]),Qe={enabled:!0,_workingColorSpace:Nt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!zp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Bs[e].toReference,s=Bs[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Bs[n].primaries},getTransfer:function(n){return n===fi?To:Bs[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Bs[e].luminanceCoefficients)}};function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qi;class kp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qi===void 0&&(qi=ur("canvas")),qi.width=e.width,qi.height=e.height;const i=qi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ur("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vp=0;class nh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ra(s[o].image)):r.push(ra(s[o]))}else r=ra(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hp=0;class wt extends Ds{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,i=mi,s=mi,r=un,o=Yn,a=vn,c=ei,l=wt.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=wn(),this.name="",this.source=new nh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Hd;wt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,i=0,s=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],v=c[2],h=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+h)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,y=(p+1)/2,A=(m+1)/2,E=(u+f)/4,M=(d+v)/4,R=(g+h)/4;return x>y&&x>A?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=E/i,r=M/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=M/r,s=R/r),this.set(i,s,r,t),this}let b=Math.sqrt((h-g)*(h-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(h-g)/b,this.y=(d-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gp extends Ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new wt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new nh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends Gp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ih extends wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wp extends wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==f||l!==p||u!==g){let h=1-a;const m=c*f+l*p+u*g+d*v,b=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const A=Math.sqrt(x),E=Math.atan2(A,m*b);h=Math.sin(h*E)/A,a=Math.sin(a*E)/A}const y=a*b;if(c=c*h+f*y,l=l*h+p*y,u=u*h+g*y,d=d*h+v*y,h===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oa=new F,Ql=new Un;class Cn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),wr.subVectors(this.max,zs),Xi.subVectors(e.a,zs),ji.subVectors(e.b,zs),Yi.subVectors(e.c,zs),si.subVectors(ji,Xi),ri.subVectors(Yi,ji),Ei.subVectors(Xi,Yi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ri.z,0,-ri.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ei.y,Ei.x,0];return!aa(t,Xi,ji,Yi,wr)||(t=[1,0,0,0,1,0,0,0,1],!aa(t,Xi,ji,Yi,wr))?!1:(Rr.crossVectors(si,ri),t=[Rr.x,Rr.y,Rr.z],aa(t,Xi,ji,Yi,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zn=[new F,new F,new F,new F,new F,new F,new F,new F],yn=new F,Ar=new Cn,Xi=new F,ji=new F,Yi=new F,si=new F,ri=new F,Ei=new F,zs=new F,wr=new F,Rr=new F,Ti=new F;function aa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ti.fromArray(n,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=e.dot(Ti),l=t.dot(Ti),u=i.dot(Ti);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const qp=new Cn,ks=new F,ca=new F;class Nn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);const t=ks.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(ca)),this.expandByPoint(ks.copy(e.center).sub(ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new F,la=new F,Cr=new F,oi=new F,ua=new F,Pr=new F,da=new F;class ko{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){la.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(la);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Cr),a=oi.dot(this.direction),c=-oi.dot(Cr),l=oi.lengthSq(),u=Math.abs(1-o*o);let d,f,p,g;if(u>0)if(d=o*c-a,f=o*a-c,g=r*u,d>=0)if(f>=-g)if(f<=g){const v=1/u;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(la).addScaledVector(Cr,f),p}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const i=kn.dot(this.direction),s=kn.dot(kn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,i,s,r){ua.subVectors(t,e),Pr.subVectors(i,e),da.crossVectors(ua,Pr);let o=this.direction.dot(da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const c=a*this.direction.dot(Pr.crossVectors(oi,Pr));if(c<0)return null;const l=a*this.direction.dot(ua.cross(oi));if(l<0||c+l>o)return null;const u=-a*oi.dot(da);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,i,s,r,o,a,c,l,u,d,f,p,g,v,h){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,f,p,g,v,h)}set(e,t,i,s,r,o,a,c,l,u,d,f,p,g,v,h){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),o=1/$i.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,p=c*d,g=l*u,v=l*d;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,p=c*d,g=l*u,v=l*d;t[0]=f-v*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,jp)}lookAt(e,t,i){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ai.crossVectors(i,rn),ai.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ai.crossVectors(i,rn)),ai.normalize(),Lr.crossVectors(rn,ai),s[0]=ai.x,s[4]=Lr.x,s[8]=rn.x,s[1]=ai.y,s[5]=Lr.y,s[9]=rn.y,s[2]=ai.z,s[6]=Lr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],v=i[6],h=i[10],m=i[14],b=i[3],x=i[7],y=i[11],A=i[15],E=s[0],M=s[4],R=s[8],I=s[12],_=s[1],S=s[5],O=s[9],P=s[13],D=s[2],N=s[6],L=s[10],H=s[14],z=s[3],ee=s[7],re=s[11],pe=s[15];return r[0]=o*E+a*_+c*D+l*z,r[4]=o*M+a*S+c*N+l*ee,r[8]=o*R+a*O+c*L+l*re,r[12]=o*I+a*P+c*H+l*pe,r[1]=u*E+d*_+f*D+p*z,r[5]=u*M+d*S+f*N+p*ee,r[9]=u*R+d*O+f*L+p*re,r[13]=u*I+d*P+f*H+p*pe,r[2]=g*E+v*_+h*D+m*z,r[6]=g*M+v*S+h*N+m*ee,r[10]=g*R+v*O+h*L+m*re,r[14]=g*I+v*P+h*H+m*pe,r[3]=b*E+x*_+y*D+A*z,r[7]=b*M+x*S+y*N+A*ee,r[11]=b*R+x*O+y*L+A*re,r[15]=b*I+x*P+y*H+A*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],h=e[11],m=e[15];return g*(+r*c*d-s*l*d-r*a*f+i*l*f+s*a*p-i*c*p)+v*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+h*(+t*l*d-t*a*p-r*o*d+i*o*p+r*a*u-i*l*u)+m*(-s*a*u-t*c*d+t*a*f+s*o*d-i*o*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],h=e[14],m=e[15],b=d*h*l-v*f*l+v*c*p-a*h*p-d*c*m+a*f*m,x=g*f*l-u*h*l-g*c*p+o*h*p+u*c*m-o*f*m,y=u*v*l-g*d*l+g*a*p-o*v*p-u*a*m+o*d*m,A=g*d*c-u*v*c-g*a*f+o*v*f+u*a*h-o*d*h,E=t*b+i*x+s*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=b*M,e[1]=(v*f*r-d*h*r-v*s*p+i*h*p+d*s*m-i*f*m)*M,e[2]=(a*h*r-v*c*r+v*s*l-i*h*l-a*s*m+i*c*m)*M,e[3]=(d*c*r-a*f*r-d*s*l+i*f*l+a*s*p-i*c*p)*M,e[4]=x*M,e[5]=(u*h*r-g*f*r+g*s*p-t*h*p-u*s*m+t*f*m)*M,e[6]=(g*c*r-o*h*r-g*s*l+t*h*l+o*s*m-t*c*m)*M,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*M,e[8]=y*M,e[9]=(g*d*r-u*v*r-g*i*p+t*v*p+u*i*m-t*d*m)*M,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*m+t*a*m)*M,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*p-t*a*p)*M,e[12]=A*M,e[13]=(u*v*s-g*d*s+g*i*f-t*v*f-u*i*h+t*d*h)*M,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*h-t*a*h)*M,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*f+t*a*f)*M,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,g=r*d,v=o*u,h=o*d,m=a*d,b=c*l,x=c*u,y=c*d,A=i.x,E=i.y,M=i.z;return s[0]=(1-(v+m))*A,s[1]=(p+y)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(f+m))*E,s[6]=(h+b)*E,s[7]=0,s[8]=(g+x)*M,s[9]=(h-b)*M,s[10]=(1-(f+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const o=$i.set(s[4],s[5],s[6]).length(),a=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);const l=1/r,u=1/o,d=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=$n){const c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let p,g;if(a===$n)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ro)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=$n){const c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),f=(t+e)*l,p=(i+s)*u;let g,v;if(a===$n)g=(o+r)*d,v=-2*d;else if(a===Ro)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $i=new F,bn=new ze,Xp=new F(0,0,0),jp=new F(1,1,1),ai=new F,Lr=new F,rn=new F,eu=new ze,tu=new Un;class _n{constructor(e=0,t=0,i=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class sh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yp=0;const nu=new F,Ki=new Un,Vn=new ze,Ir=new F,Vs=new F,$p=new F,Kp=new Un,iu=new F(1,0,0),su=new F(0,1,0),ru=new F(0,0,1),ou={type:"added"},Jp={type:"removed"},Ji={type:"childadded",child:null},ha={type:"childremoved",child:null};class pt extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new F,t=new _n,i=new Un,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(iu,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return nu.copy(e).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iu,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ir.copy(e):Ir.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Vs,Ir,this.up):Vn.lookAt(Ir,Vs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Vn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}pt.DEFAULT_UP=new F(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new F,Hn=new F,fa=new F,Gn=new F,Zi=new F,Qi=new F,au=new F,pa=new F,ma=new F,ga=new F,va=new tt,_a=new tt,xa=new tt;class gn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Sn.subVectors(e,t),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Sn.subVectors(s,t),Hn.subVectors(i,t),fa.subVectors(e,t);const o=Sn.dot(Sn),a=Sn.dot(Hn),c=Sn.dot(fa),l=Hn.dot(Hn),u=Hn.dot(fa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return va.setScalar(0),_a.setScalar(0),xa.setScalar(0),va.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),xa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(va,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(xa,r.z),o}static isFrontFacing(e,t,i,s){return Sn.subVectors(i,t),Hn.subVectors(e,t),Sn.cross(Hn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Zi.subVectors(s,i),Qi.subVectors(r,i),pa.subVectors(e,i);const c=Zi.dot(pa),l=Qi.dot(pa);if(c<=0&&l<=0)return t.copy(i);ma.subVectors(e,s);const u=Zi.dot(ma),d=Qi.dot(ma);if(u>=0&&d<=u)return t.copy(s);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Zi,o);ga.subVectors(e,r);const p=Zi.dot(ga),g=Qi.dot(ga);if(g>=0&&p<=g)return t.copy(r);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Qi,a);const h=u*g-p*d;if(h<=0&&d-u>=0&&p-g>=0)return au.subVectors(r,s),a=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(au,a);const m=1/(h+v+f);return o=v*m,a=f*m,t.copy(i).addScaledVector(Zi,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ma(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=pl(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ma(o,r,e+1/3),this.g=Ma(o,r,e),this.b=Ma(o,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const i=rh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Qe.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ht(Ot.r*255,0,255))*65536+Math.round(Ht(Ot.g*255,0,255))*256+Math.round(Ht(Ot.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Tt){Qe.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,s=Ot.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Dr);const i=sr(ci.h,Dr.h,t),s=sr(ci.s,Dr.s,t),r=sr(ci.l,Dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Te;Te.NAMES=rh;let Zp=0;class en extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=vs,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=$a,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ya&&(i.blendSrc=this.blendSrc),this.blendDst!==$a&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class At extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new F,Ur=new Be;class $t{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ic,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ic&&(e.usage=this.usage),e}}class oh extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ah extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Qp=0;const pn=new ze,ya=new pt,es=new F,on=new Cn,Hs=new Cn,Pt=new F;class tn extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?ah:oh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return ya.lookAt(e),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(on.min,Hs.min),on.expandByPoint(Pt),Pt.addVectors(on.max,Hs.max),on.expandByPoint(Pt)):(on.expandByPoint(Hs.min),on.expandByPoint(Hs.max))}on.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pt.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(e,l),Pt.add(es)),s=Math.max(s,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new F,c[R]=new F;const l=new F,u=new F,d=new F,f=new Be,p=new Be,g=new Be,v=new F,h=new F;function m(R,I,_){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,_),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,_),u.sub(l),d.sub(l),p.sub(f),g.sub(f);const S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(S),h.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(S),a[R].add(v),a[I].add(v),a[_].add(v),c[R].add(h),c[I].add(h),c[_].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,I=b.length;R<I;++R){const _=b[R],S=_.start,O=_.count;for(let P=S,D=S+O;P<D;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new F,y=new F,A=new F,E=new F;function M(R){A.fromBufferAttribute(s,R),E.copy(A);const I=a[R];x.copy(I),x.sub(A.multiplyScalar(A.dot(I))).normalize(),y.crossVectors(E,I);const S=y.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,S)}for(let R=0,I=b.length;R<I;++R){const _=b[R],S=_.start,O=_.count;for(let P=S,D=S+O;P<D;P+=3)M(e.getX(P+0)),M(e.getX(P+1)),M(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,d=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),h=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,h),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,h),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let v=0,h=c.length;v<h;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let m=0;m<u;m++)f[g++]=l[p++]}return new $t(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cu=new ze,Ai=new ko,Nr=new Nn,lu=new F,Fr=new F,Or=new F,Br=new F,ba=new F,zr=new F,uu=new F,kr=new F;class Ke extends pt{constructor(e=new tn,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(ba.fromBufferAttribute(d,e),o?zr.addScaledVector(ba,u):zr.addScaledVector(ba.sub(t),u))}t.add(zr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Nr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Nr,lu)===null||Ai.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const h=f[g],m=o[h.materialIndex],b=Math.max(h.start,p.start),x=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let y=b,A=x;y<A;y+=3){const E=a.getX(y),M=a.getX(y+1),R=a.getX(y+2);s=Vr(this,m,e,i,l,u,d,E,M,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let h=g,m=v;h<m;h+=3){const b=a.getX(h),x=a.getX(h+1),y=a.getX(h+2);s=Vr(this,o,e,i,l,u,d,b,x,y),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const h=f[g],m=o[h.materialIndex],b=Math.max(h.start,p.start),x=Math.min(c.count,Math.min(h.start+h.count,p.start+p.count));for(let y=b,A=x;y<A;y+=3){const E=y,M=y+1,R=y+2;s=Vr(this,m,e,i,l,u,d,E,M,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let h=g,m=v;h<m;h+=3){const b=h,x=h+1,y=h+2;s=Vr(this,o,e,i,l,u,d,b,x,y),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}}function em(n,e,t,i,s,r,o,a){let c;if(e.side===Qt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Qn,a),c===null)return null;kr.copy(a),kr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(kr);return l<t.near||l>t.far?null:{distance:l,point:kr.clone(),object:n}}function Vr(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Fr),n.getVertexPosition(c,Or),n.getVertexPosition(l,Br);const u=em(n,e,t,i,Fr,Or,Br,uu);if(u){const d=new F;gn.getBarycoord(uu,Fr,Or,Br,d),s&&(u.uv=gn.getInterpolatedAttribute(s,a,c,l,d,new Be)),r&&(u.uv1=gn.getInterpolatedAttribute(r,a,c,l,d,new Be)),o&&(u.normal=gn.getInterpolatedAttribute(o,a,c,l,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new F,materialIndex:0};gn.getNormal(Fr,Or,Br,f.normal),u.face=f,u.barycoord=d}return u}class Pn extends tn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function g(v,h,m,b,x,y,A,E,M,R,I){const _=y/M,S=A/R,O=y/2,P=A/2,D=E/2,N=M+1,L=R+1;let H=0,z=0;const ee=new F;for(let re=0;re<L;re++){const pe=re*S-P;for(let Fe=0;Fe<N;Fe++){const ke=Fe*_-O;ee[v]=ke*b,ee[h]=pe*x,ee[m]=D,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[h]=0,ee[m]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(Fe/M),d.push(1-re/R),H+=1}}for(let re=0;re<R;re++)for(let pe=0;pe<M;pe++){const Fe=f+pe+N*re,ke=f+pe+N*(re+1),Y=f+(pe+1)+N*(re+1),te=f+(pe+1)+N*re;c.push(Fe,ke,te),c.push(ke,Y,te),z+=6}a.addGroup(p,z,I),p+=z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=Cs(n[t]);for(const s in i)e[s]=i[s]}return e}function tm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ch(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const nm={clone:Cs,merge:qt};var im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class lh extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new F,du=new Be,hu=new Be;class Xt extends lh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,du,hu),t.subVectors(hu,du)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ts=-90,ns=1;class rm extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xt(ts,ns,e,t);s.layers=this.layers,this.add(s);const r=new Xt(ts,ns,e,t);r.layers=this.layers,this.add(r);const o=new Xt(ts,ns,e,t);o.layers=this.layers,this.add(o);const a=new Xt(ts,ns,e,t);a.layers=this.layers,this.add(a);const c=new Xt(ts,ns,e,t);c.layers=this.layers,this.add(c);const l=new Xt(ts,ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uh extends wt{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class om extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:vi});r.uniforms.tEquirect.value=t;const o=new Ke(s,r),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=un),new rm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Sa=new F,am=new F,cm=new Ge;class Ii{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Sa.subVectors(i,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Sa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(Sa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Nn,Hr=new F;class ml{constructor(e=new Ii,t=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],h=s[11],m=s[12],b=s[13],x=s[14],y=s[15];if(i[0].setComponents(c-r,f-l,h-p,y-m).normalize(),i[1].setComponents(c+r,f+l,h+p,y+m).normalize(),i[2].setComponents(c+o,f+u,h+g,y+b).normalize(),i[3].setComponents(c-o,f-u,h-g,y-b).normalize(),i[4].setComponents(c-a,f-d,h-v,y-x).normalize(),t===$n)i[5].setComponents(c+a,f+d,h+v,y+x).normalize();else if(t===Ro)i[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Hr.x=s.normal.x>0?e.max.x:e.min.x,Hr.y=s.normal.y>0?e.max.y:e.min.y,Hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function lm(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Yt extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],v=[],h=[];for(let m=0;m<u;m++){const b=m*f-o;for(let x=0;x<l;x++){const y=x*d-r;g.push(y,-b,0),v.push(0,0,1),h.push(x/a),h.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){const x=b+l*m,y=b+l*(m+1),A=b+1+l*(m+1),E=b+1+l*m;p.push(x,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.widthSegments,e.heightSegments)}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Em=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,g0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,R0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,P0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,B0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,V0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:um,alphahash_pars_fragment:dm,alphamap_fragment:hm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:vm,batching_pars_vertex:_m,batching_vertex:xm,begin_vertex:Mm,beginnormal_vertex:ym,bsdfs:bm,iridescence_fragment:Sm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Im,common:Dm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Vm,envmap_fragment:Hm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:ng,envmap_vertex:Xm,fog_vertex:jm,fog_pars_vertex:Ym,fog_fragment:$m,fog_pars_fragment:Km,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:ug,lights_fragment_end:dg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:vg,map_particle_fragment:_g,map_particle_pars_fragment:xg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:yg,morphinstance_vertex:bg,morphcolor_vertex:Sg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:wg,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Lg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:kg,dithering_fragment:Vg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Xg,shadowmap_vertex:jg,shadowmask_pars_fragment:Yg,skinbase_vertex:$g,skinning_pars_vertex:Kg,skinning_vertex:Jg,skinnormal_vertex:Zg,specularmap_fragment:Qg,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:o0,uv_vertex:a0,worldpos_vertex:c0,background_vert:l0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:h0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distanceRGBA_vert:v0,distanceRGBA_frag:_0,equirect_vert:x0,equirect_frag:M0,linedashed_vert:y0,linedashed_frag:b0,meshbasic_vert:S0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:w0,meshmatcap_frag:R0,meshnormal_vert:C0,meshnormal_frag:P0,meshphong_vert:L0,meshphong_frag:I0,meshphysical_vert:D0,meshphysical_frag:U0,meshtoon_vert:N0,meshtoon_frag:F0,points_vert:O0,points_frag:B0,shadow_vert:z0,shadow_frag:k0,sprite_vert:V0,sprite_frag:H0},fe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ln={basic:{uniforms:qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:qt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:qt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:qt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:qt([fe.points,fe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:qt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:qt([fe.common,fe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:qt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:qt([fe.sprite,fe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:qt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:qt([fe.lights,fe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ln.physical={uniforms:qt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Gr={r:0,b:0,g:0},Ri=new _n,G0=new ze;function W0(n,e,t,i,s,r,o){const a=new Te(0);let c=r===!0?0:1,l,u,d=null,f=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1;const y=g(b);y===null?m(a,c):y&&y.isColor&&(m(y,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(b,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===Oo)?(u===void 0&&(u=new Ke(new Pn(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Cs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ri.copy(x.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Ri)),u.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ft,(d!==y||f!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ke(new Yt(2,2),new Mi({name:"BackgroundMaterial",uniforms:Cs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,x){b.getRGB(Gr,ch(n)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:v,addToRenderList:h}}function q0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(_,S,O,P,D){let N=!1;const L=d(P,O,S);r!==L&&(r=L,l(r.object)),N=p(_,P,O,D),N&&g(_,P,O,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(_,S,O,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,S,O){const P=O.wireframe===!0;let D=i[_.id];D===void 0&&(D={},i[_.id]=D);let N=D[S.id];N===void 0&&(N={},D[S.id]=N);let L=N[P];return L===void 0&&(L=f(c()),N[P]=L),L}function f(_){const S=[],O=[],P=[];for(let D=0;D<t;D++)S[D]=0,O[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:O,attributeDivisors:P,object:_,attributes:{},index:null}}function p(_,S,O,P){const D=r.attributes,N=S.attributes;let L=0;const H=O.getAttributes();for(const z in H)if(H[z].location>=0){const re=D[z];let pe=N[z];if(pe===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor)),re===void 0||re.attribute!==pe||pe&&re.data!==pe.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function g(_,S,O,P){const D={},N=S.attributes;let L=0;const H=O.getAttributes();for(const z in H)if(H[z].location>=0){let re=N[z];re===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));const pe={};pe.attribute=re,re&&re.data&&(pe.data=re.data),D[z]=pe,L++}r.attributes=D,r.attributesNum=L,r.index=P}function v(){const _=r.newAttributes;for(let S=0,O=_.length;S<O;S++)_[S]=0}function h(_){m(_,0)}function m(_,S){const O=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;O[_]=1,P[_]===0&&(n.enableVertexAttribArray(_),P[_]=1),D[_]!==S&&(n.vertexAttribDivisor(_,S),D[_]=S)}function b(){const _=r.newAttributes,S=r.enabledAttributes;for(let O=0,P=S.length;O<P;O++)S[O]!==_[O]&&(n.disableVertexAttribArray(O),S[O]=0)}function x(_,S,O,P,D,N,L){L===!0?n.vertexAttribIPointer(_,S,O,D,N):n.vertexAttribPointer(_,S,O,P,D,N)}function y(_,S,O,P){v();const D=P.attributes,N=O.getAttributes(),L=S.defaultAttributeValues;for(const H in N){const z=N[H];if(z.location>=0){let ee=D[H];if(ee===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){const re=ee.normalized,pe=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;const ke=Fe.buffer,Y=Fe.type,te=Fe.bytesPerElement,me=Y===n.INT||Y===n.UNSIGNED_INT||ee.gpuType===ol;if(ee.isInterleavedBufferAttribute){const j=ee.data,de=j.stride,Ae=ee.offset;if(j.isInstancedInterleavedBuffer){for(let qe=0;qe<z.locationSize;qe++)m(z.location+qe,j.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let qe=0;qe<z.locationSize;qe++)h(z.location+qe);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let qe=0;qe<z.locationSize;qe++)x(z.location+qe,pe/z.locationSize,Y,re,de*te,(Ae+pe/z.locationSize*qe)*te,me)}else{if(ee.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)m(z.location+j,ee.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let j=0;j<z.locationSize;j++)h(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let j=0;j<z.locationSize;j++)x(z.location+j,pe/z.locationSize,Y,re,pe*te,pe/z.locationSize*j*te,me)}}else if(L!==void 0){const re=L[H];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(z.location,re);break;case 3:n.vertexAttrib3fv(z.location,re);break;case 4:n.vertexAttrib4fv(z.location,re);break;default:n.vertexAttrib1fv(z.location,re)}}}}b()}function A(){R();for(const _ in i){const S=i[_];for(const O in S){const P=S[O];for(const D in P)u(P[D].object),delete P[D];delete S[O]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;const S=i[_.id];for(const O in S){const P=S[O];for(const D in P)u(P[D].object),delete P[D];delete S[O]}delete i[_.id]}function M(_){for(const S in i){const O=i[S];if(O[_.id]===void 0)continue;const P=O[_.id];for(const D in P)u(P[D].object),delete P[D];delete O[_.id]}}function R(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:h,disableUnusedAttributes:b}}function X0(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function c(l,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<f.length;v++)t.update(g,i,f[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function j0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==vn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const R=M===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ei&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==An&&!R)}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const M=e.get("EXT_clip_control");M.clipControlEXT(M.LOWER_LEFT_EXT,M.ZERO_TO_ONE_EXT)}const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function Y0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Ii,a=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,v=d.clipIntersection,h=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!h)r?u(null):l();else{const b=r?0:i,x=b*4;let y=m.clippingState||null;c.value=y,y=u(g,f,x,p);for(let A=0;A!==x;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const v=d!==null?d.length:0;let h=null;if(v!==0){if(h=c.value,g!==!0||h===null){const m=p+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(h===null||h.length<m)&&(h=new Float32Array(m));for(let x=0,y=p;x!==v;++x,y+=4)o.copy(d[x]).applyMatrix4(b,a),o.normal.toArray(h,y),h[y+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,h}}function $0(n){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=Es:a===sc&&(o.mapping=Ts),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ic||a===sc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new om(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Vo extends lh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ms=4,fu=[.125,.215,.35,.446,.526,.582],Ni=20,Ea=new Vo,pu=new Te;let Ta=null,Aa=0,wa=0,Ra=!1;const Di=(1+Math.sqrt(5))/2,is=1/Di,mu=[new F(-Di,is,0),new F(Di,is,0),new F(-is,0,Di),new F(is,0,Di),new F(0,Di,-is),new F(0,Di,is),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class gu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ta,Aa,wa),this._renderer.xr.enabled=Ra,e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:_r,format:vn,colorSpace:Nt,depthBuffer:!1},s=vu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K0(r)),this._blurMaterial=J0(r,e,t)}return s}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,s){const a=new Xt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(pu),u.toneMapping=_i,u.autoClear=!1;const p=new At({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Ke(new Pn,p);let v=!1;const h=e.background;h?h.isColor&&(p.color.copy(h),e.background=null,v=!0):(p.color.copy(pu),v=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):b===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;Wr(s,b*x,m>2?x:0,x,x),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=h}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Es||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Wr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ea)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mu[(s-r-1)%mu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ke(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),v=r/g,h=isFinite(r)?1+Math.floor(u*v):Ni;h>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Ni}`);const m=[];let b=0;for(let M=0;M<Ni;++M){const R=M/v,I=Math.exp(-R*R/2);m.push(I),M===0?b+=I:M<h&&(b+=2*I)}for(let M=0;M<m.length;M++)m[M]=m[M]/b;f.envMap.value=e.texture,f.samples.value=h,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const y=this._sizeLods[s],A=3*y*(s>x-ms?s-x+ms:0),E=4*(this._cubeSize-y);Wr(t,A,E,3*y,2*y),c.setRenderTarget(t),c.render(d,Ea)}}function K0(n){const e=[],t=[],i=[];let s=n;const r=n-ms+1+fu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ms?c=fu[o-n+ms-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,h=2,m=1,b=new Float32Array(v*g*p),x=new Float32Array(h*g*p),y=new Float32Array(m*g*p);for(let E=0;E<p;E++){const M=E%3*2/3-1,R=E>2?0:-1,I=[M,R,0,M+2/3,R,0,M+2/3,R+1,0,M,R,0,M+2/3,R+1,0,M,R+1,0];b.set(I,v*g*E),x.set(f,h*g*E);const _=[E,E,E,E,E,E];y.set(_,m*g*E)}const A=new tn;A.setAttribute("position",new $t(b,v)),A.setAttribute("uv",new $t(x,h)),A.setAttribute("faceIndex",new $t(y,m)),e.push(A),s>ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vu(n,e,t){const i=new Vi(n,e,t);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function J0(n,e,t){const i=new Float32Array(Ni),s=new F(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function _u(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function xu(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Z0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ic||c===sc,u=c===Es||c===Ts;if(l||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new gu(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new gu(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Q0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ev(n,e,t,i){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let h=0,m=v.length;h<m;h++)e.remove(v[h])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const v=p[g];for(let h=0,m=v.length;h<m;h++)e.update(v[h],n.ARRAY_BUFFER)}}function l(d){const f=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const b=p.array;v=p.version;for(let x=0,y=b.length;x<y;x+=3){const A=b[x+0],E=b[x+1],M=b[x+2];f.push(A,E,E,M,M,A)}}else if(g!==void 0){const b=g.array;v=g.version;for(let x=0,y=b.length/3-1;x<y;x+=3){const A=x+0,E=x+1,M=x+2;f.push(A,E,E,M,M,A)}}else return;const h=new(th(f)?ah:oh)(f,1);h.version=v;const m=r.get(d);m&&e.remove(m),r.set(d,h)}function u(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function tv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let h=0;for(let m=0;m<g;m++)h+=p[m];t.update(h,i,1)}function d(f,p,g,v){if(g===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],v[m]);else{h.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let m=0;for(let b=0;b<g;b++)m+=p[b];for(let b=0;b<v.length;b++)t.update(m,i,v[b])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function nv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function iv(n,e,t){const i=new WeakMap,s=new tt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let _=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var p=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),h===!0&&(y=3);let A=a.attributes.position.count*y,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const M=new Float32Array(A*E*4*d),R=new ih(M,A,E,d);R.type=An,R.needsUpdate=!0;const I=y*4;for(let S=0;S<d;S++){const O=m[S],P=b[S],D=x[S],N=A*E*4*S;for(let L=0;L<O.count;L++){const H=L*I;g===!0&&(s.fromBufferAttribute(O,L),M[N+H+0]=s.x,M[N+H+1]=s.y,M[N+H+2]=s.z,M[N+H+3]=0),v===!0&&(s.fromBufferAttribute(P,L),M[N+H+4]=s.x,M[N+H+5]=s.y,M[N+H+6]=s.z,M[N+H+7]=0),h===!0&&(s.fromBufferAttribute(D,L),M[N+H+8]=s.x,M[N+H+9]=s.y,M[N+H+10]=s.z,M[N+H+11]=D.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new Be(A,E)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let h=0;h<l.length;h++)g+=l[h];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function sv(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class hh extends wt{constructor(e,t,i,s,r,o,a,c,l,u=_s){if(u!==_s&&u!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===_s&&(i=ki),i===void 0&&u===ws&&(i=As),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Lt,this.minFilter=c!==void 0?c:Lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const fh=new wt,Mu=new hh(1,1),ph=new ih,mh=new Wp,gh=new uh,yu=[],bu=[],Su=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function Us(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ho(n,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function lv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;Tu.set(i),n.uniformMatrix2fv(this.addr,!1,Tu),Ct(t,i)}}function uv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;Eu.set(i),n.uniformMatrix3fv(this.addr,!1,Eu),Ct(t,i)}}function dv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),Ct(t,i)}}function hv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function _v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function Mv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mu.compareFunction=eh,r=Mu):r=fh,t.setTexture2D(e||r,s)}function yv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mh,s)}function bv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||gh,s)}function Sv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ph,s)}function Ev(n){switch(n){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return hv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return _v;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Tv(n,e){n.uniform1fv(this.addr,e)}function Av(n,e){const t=Us(e,this.size,2);n.uniform2fv(this.addr,t)}function wv(n,e){const t=Us(e,this.size,3);n.uniform3fv(this.addr,t)}function Rv(n,e){const t=Us(e,this.size,4);n.uniform4fv(this.addr,t)}function Cv(n,e){const t=Us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pv(n,e){const t=Us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lv(n,e){const t=Us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Iv(n,e){n.uniform1iv(this.addr,e)}function Dv(n,e){n.uniform2iv(this.addr,e)}function Uv(n,e){n.uniform3iv(this.addr,e)}function Nv(n,e){n.uniform4iv(this.addr,e)}function Fv(n,e){n.uniform1uiv(this.addr,e)}function Ov(n,e){n.uniform2uiv(this.addr,e)}function Bv(n,e){n.uniform3uiv(this.addr,e)}function zv(n,e){n.uniform4uiv(this.addr,e)}function kv(n,e,t){const i=this.cache,s=e.length,r=Ho(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fh,r[o])}function Vv(n,e,t){const i=this.cache,s=e.length,r=Ho(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mh,r[o])}function Hv(n,e,t){const i=this.cache,s=e.length,r=Ho(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gh,r[o])}function Gv(n,e,t){const i=this.cache,s=e.length,r=Ho(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ph,r[o])}function Wv(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return wv;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Iv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}class qv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}}class Xv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}}class jv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Au(n,e){n.seq.push(e),n.map[e.id]=e}function Yv(n,e,t){const i=n.name,s=i.length;for(Ca.lastIndex=0;;){const r=Ca.exec(i),o=Ca.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Au(t,l===void 0?new qv(a,n,e):new Xv(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new jv(a),Au(t,d)),t=d}}}class po{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Yv(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function wu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $v=37297;let Kv=0;function Jv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Zv(n){const e=Qe.getPrimaries(Qe.workingColorSpace),t=Qe.getPrimaries(n);let i;switch(e===t?i="":e===wo&&t===Ao?i="LinearDisplayP3ToLinearSRGB":e===Ao&&t===wo&&(i="LinearSRGBToLinearDisplayP3"),n){case Nt:case zo:return[i,"LinearTransferOETF"];case Tt:case fl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ru(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Jv(n.getShaderSource(e),o)}else return s}function Qv(n,e){const t=Zv(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function e_(n,e){let t;switch(e){case Zf:t="Linear";break;case Qf:t="Reinhard";break;case ep:t="Cineon";break;case tp:t="ACESFilmic";break;case ip:t="AgX";break;case sp:t="Neutral";break;case np:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qr=new F;function t_(){Qe.getLuminanceCoefficients(qr);const n=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function i_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function tr(n){return n!==""}function Cu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(n){return n.replace(r_,a_)}const o_=new Map;function a_(n,e){let t=He[e];if(t===void 0){const i=o_.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dc(t)}const c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(n){return n.replace(c_,l_)}function l_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function u_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function d_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case Ts:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ts:e="ENVMAP_MODE_REFRACTION";break}return e}function f_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case Kf:e="ENVMAP_BLENDING_MIX";break;case Jf:e="ENVMAP_BLENDING_ADD";break}return e}function p_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function m_(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=u_(t),l=d_(t),u=h_(t),d=f_(t),f=p_(t),p=n_(t),g=i_(r),v=s.createProgram();let h,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(tr).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`)):(h=[Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),m=[Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?He.tonemapping_pars_fragment:"",t.toneMapping!==_i?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),o=Dc(o),o=Cu(o,t),o=Pu(o,t),a=Dc(a),a=Cu(a,t),a=Pu(a,t),o=Lu(o),a=Lu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=b+h+o,y=b+m+a,A=wu(s,s.VERTEX_SHADER,x),E=wu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(S){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(E).trim();let N=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,E);else{const H=Ru(s,A,"vertex"),z=Ru(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+H+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||D==="")&&(L=!1);L&&(S.diagnostics={runnable:N,programLog:O,vertexShader:{log:P,prefix:h},fragmentShader:{log:D,prefix:m}})}s.deleteShader(A),s.deleteShader(E),R=new po(s,v),I=s_(s,v)}let R;this.getUniforms=function(){return R===void 0&&M(this),R};let I;this.getAttributes=function(){return I===void 0&&M(this),I};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,$v)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let g_=0;class v_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new __(e),t.set(e,i)),i}}class __{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}}function x_(n,e,t,i,s,r,o){const a=new sh,c=new v_,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,p=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,O,P,D){const N=P.fog,L=D.geometry,H=_.isMeshStandardMaterial?P.environment:null,z=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),ee=z&&z.mapping===Oo?z.image.height:null,re=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const pe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Fe=pe!==void 0?pe.length:0;let ke=0;L.morphAttributes.position!==void 0&&(ke=1),L.morphAttributes.normal!==void 0&&(ke=2),L.morphAttributes.color!==void 0&&(ke=3);let Y,te,me,j;if(re){const Jt=Ln[re];Y=Jt.vertexShader,te=Jt.fragmentShader}else Y=_.vertexShader,te=_.fragmentShader,c.update(_),me=c.getVertexShaderID(_),j=c.getFragmentShaderID(_);const de=n.getRenderTarget(),Ae=D.isInstancedMesh===!0,qe=D.isBatchedMesh===!0,Xe=!!_.map,Oe=!!_.matcap,U=!!z,V=!!_.aoMap,ae=!!_.lightMap,ce=!!_.bumpMap,we=!!_.normalMap,je=!!_.displacementMap,Ie=!!_.emissiveMap,C=!!_.metalnessMap,T=!!_.roughnessMap,W=_.anisotropy>0,J=_.clearcoat>0,ne=_.dispersion>0,Z=_.iridescence>0,Se=_.sheen>0,he=_.transmission>0,_e=W&&!!_.anisotropyMap,Je=J&&!!_.clearcoatMap,K=J&&!!_.clearcoatNormalMap,se=J&&!!_.clearcoatRoughnessMap,Pe=Z&&!!_.iridescenceMap,Le=Z&&!!_.iridescenceThicknessMap,xe=Se&&!!_.sheenColorMap,$e=Se&&!!_.sheenRoughnessMap,Ve=!!_.specularMap,ut=!!_.specularColorMap,B=!!_.specularIntensityMap,Me=he&&!!_.transmissionMap,$=he&&!!_.thicknessMap,Q=!!_.gradientMap,ge=!!_.alphaMap,ye=_.alphaTest>0,Ze=!!_.alphaHash,yt=!!_.extensions;let Kt=_i;_.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const et={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:te,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:qe,batchingColor:qe&&D._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&D.instanceColor!==null,instancingMorph:Ae&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Nt,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:Oe,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:ee,aoMap:V,lightMap:ae,bumpMap:ce,normalMap:we,displacementMap:p&&je,emissiveMap:Ie,normalMapObjectSpace:we&&_.normalMapType===up,normalMapTangentSpace:we&&_.normalMapType===Bo,metalnessMap:C,roughnessMap:T,anisotropy:W,anisotropyMap:_e,clearcoat:J,clearcoatMap:Je,clearcoatNormalMap:K,clearcoatRoughnessMap:se,dispersion:ne,iridescence:Z,iridescenceMap:Pe,iridescenceThicknessMap:Le,sheen:Se,sheenColorMap:xe,sheenRoughnessMap:$e,specularMap:Ve,specularColorMap:ut,specularIntensityMap:B,transmission:he,transmissionMap:Me,thicknessMap:$,gradientMap:Q,opaque:_.transparent===!1&&_.blending===vs&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:Ze,combine:_.combine,mapUv:Xe&&h(_.map.channel),aoMapUv:V&&h(_.aoMap.channel),lightMapUv:ae&&h(_.lightMap.channel),bumpMapUv:ce&&h(_.bumpMap.channel),normalMapUv:we&&h(_.normalMap.channel),displacementMapUv:je&&h(_.displacementMap.channel),emissiveMapUv:Ie&&h(_.emissiveMap.channel),metalnessMapUv:C&&h(_.metalnessMap.channel),roughnessMapUv:T&&h(_.roughnessMap.channel),anisotropyMapUv:_e&&h(_.anisotropyMap.channel),clearcoatMapUv:Je&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:K&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&h(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:$e&&h(_.sheenRoughnessMap.channel),specularMapUv:Ve&&h(_.specularMap.channel),specularColorMapUv:ut&&h(_.specularColorMap.channel),specularIntensityMapUv:B&&h(_.specularIntensityMap.channel),transmissionMapUv:Me&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:ge&&h(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||W),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Xe||ge),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:yt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&_.extensions.multiDraw===!0||qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function b(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const O in _.defines)S.push(O),S.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(x(S,_),y(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),_.push(a.mask)}function A(_){const S=v[_.type];let O;if(S){const P=Ln[S];O=nm.clone(P.uniforms)}else O=_.uniforms;return O}function E(_,S){let O;for(let P=0,D=u.length;P<D;P++){const N=u[P];if(N.cacheKey===S){O=N,++O.usedTimes;break}}return O===void 0&&(O=new m_(n,S,_,r),u.push(O)),O}function M(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function R(_){c.remove(_)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:A,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:I}}function M_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,p,g,v,h){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:h},n[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=h),e++,m}function a(d,f,p,g,v,h){const m=o(d,f,p,g,v,h);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function c(d,f,p,g,v,h){const m=o(d,f,p,g,v,h);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function l(d,f){t.length>1&&t.sort(d||y_),i.length>1&&i.sort(f||Du),s.length>1&&s.sort(f||Du)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function b_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Uu,n.set(i,[o])):s>=r.length?(o=new Uu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function S_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Te};break;case"SpotLight":t={position:new F,direction:new F,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function E_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let T_=0;function A_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w_(n){const e=new S_,t=E_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,r=new ze,o=new ze;function a(l){let u=0,d=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,g=0,v=0,h=0,m=0,b=0,x=0,y=0,A=0,E=0,M=0;l.sort(A_);for(let I=0,_=l.length;I<_;I++){const S=l[I],O=S.color,P=S.intensity,D=S.distance,N=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=O.r*P,d+=O.g*P,f+=O.b*P;else if(S.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(S.sh.coefficients[L],P);M++}else if(S.isDirectionalLight){const L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const H=S.shadow,z=t.get(S);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=S.shadow.matrix,b++}i.directional[p]=L,p++}else if(S.isSpotLight){const L=e.get(S);L.position.setFromMatrixPosition(S.matrixWorld),L.color.copy(O).multiplyScalar(P),L.distance=D,L.coneCos=Math.cos(S.angle),L.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),L.decay=S.decay,i.spot[v]=L;const H=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,H.updateMatrices(S),S.castShadow&&E++),i.spotLightMatrix[v]=H.matrix,S.castShadow){const z=t.get(S);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=N,y++}v++}else if(S.isRectAreaLight){const L=e.get(S);L.color.copy(O).multiplyScalar(P),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),i.rectArea[h]=L,h++}else if(S.isPointLight){const L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),L.distance=S.distance,L.decay=S.decay,S.castShadow){const H=S.shadow,z=t.get(S);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=S.shadow.matrix,x++}i.point[g]=L,g++}else if(S.isHemisphereLight){const L=e.get(S);L.skyColor.copy(S.color).multiplyScalar(P),L.groundColor.copy(S.groundColor).multiplyScalar(P),i.hemi[m]=L,m++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==h||R.hemiLength!==m||R.numDirectionalShadows!==b||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==M)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=h,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=M,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=h,R.hemiLength=m,R.numDirectionalShadows=b,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=M,i.version=T_++)}function c(l,u){let d=0,f=0,p=0,g=0,v=0;const h=u.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){const x=l[m];if(x.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(h),d++}else if(x.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(h),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(h),p++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(h),o.identity(),r.copy(x.matrixWorld),r.premultiply(h),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(h),f++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(h),v++}}}return{setup:a,setupView:c,state:i}}function Nu(n){const e=new w_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function R_(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Nu(n),e.set(s,[a])):r>=o.length?(a=new Nu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class C_ extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class P_ extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function D_(n,e,t){let i=new ml;const s=new Be,r=new Be,o=new tt,a=new C_({depthPacking:lp}),c=new P_,l={},u=t.maxTextureSize,d={[Qn]:Qt,[Qt]:Qn,[ln]:ln},f=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:L_,fragmentShader:I_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ke(g,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vd;let m=this.type;this.render=function(E,M,R){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||E.length===0)return;const I=n.getRenderTarget(),_=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),O=n.state;O.setBlending(vi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const P=m!==Xn&&this.type===Xn,D=m===Xn&&this.type!==Xn;for(let N=0,L=E.length;N<L;N++){const H=E[N],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const ee=z.getFrameExtents();if(s.multiply(ee),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y)),z.map===null||P===!0||D===!0){const pe=this.type!==Xn?{minFilter:Lt,magFilter:Lt}:{};z.map!==null&&z.map.dispose(),z.map=new Vi(s.x,s.y,pe),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const re=z.getViewportCount();for(let pe=0;pe<re;pe++){const Fe=z.getViewport(pe);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),O.viewport(o),z.updateMatrices(H,pe),i=z.getFrustum(),y(M,R,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===Xn&&b(z,R),z.needsUpdate=!1}m=this.type,h.needsUpdate=!1,n.setRenderTarget(I,_,S)};function b(E,M){const R=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,R,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,R,p,v,null)}function x(E,M,R,I){let _=null;const S=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)_=S;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const O=_.uuid,P=M.uuid;let D=l[O];D===void 0&&(D={},l[O]=D);let N=D[P];N===void 0&&(N=_.clone(),D[P]=N,M.addEventListener("dispose",A)),_=N}if(_.visible=M.visible,_.wireframe=M.wireframe,I===Xn?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:d[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const O=n.properties.get(_);O.light=R}return _}function y(E,M,R,I,_){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Xn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const P=e.update(E),D=E.material;if(Array.isArray(D)){const N=P.groups;for(let L=0,H=N.length;L<H;L++){const z=N[L],ee=D[z.materialIndex];if(ee&&ee.visible){const re=x(E,ee,I,_);E.onBeforeShadow(n,E,M,R,P,re,z),n.renderBufferDirect(R,null,P,re,E,z),E.onAfterShadow(n,E,M,R,P,re,z)}}}else if(D.visible){const N=x(E,D,I,_);E.onBeforeShadow(n,E,M,R,P,N,null),n.renderBufferDirect(R,null,P,N,E,null),E.onAfterShadow(n,E,M,R,P,N,null)}}const O=E.children;for(let P=0,D=O.length;P<D;P++)y(O[P],M,R,I,_)}function A(E){E.target.removeEventListener("dispose",A);for(const R in l){const I=l[R],_=E.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}const U_={[Ka]:Ja,[Za]:tc,[Qa]:nc,[Ss]:ec,[Ja]:Ka,[tc]:Za,[nc]:Qa,[ec]:Ss};function N_(n){function e(){let B=!1;const Me=new tt;let $=null;const Q=new tt(0,0,0,0);return{setMask:function(ge){$!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),$=ge)},setLocked:function(ge){B=ge},setClear:function(ge,ye,Ze,yt,Kt){Kt===!0&&(ge*=yt,ye*=yt,Ze*=yt),Me.set(ge,ye,Ze,yt),Q.equals(Me)===!1&&(n.clearColor(ge,ye,Ze,yt),Q.copy(Me))},reset:function(){B=!1,$=null,Q.set(-1,0,0,0)}}}function t(){let B=!1,Me=!1,$=null,Q=null,ge=null;return{setReversed:function(ye){Me=ye},setTest:function(ye){ye?me(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(ye){$!==ye&&!B&&(n.depthMask(ye),$=ye)},setFunc:function(ye){if(Me&&(ye=U_[ye]),Q!==ye){switch(ye){case Ka:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ye}},setLocked:function(ye){B=ye},setClear:function(ye){ge!==ye&&(n.clearDepth(ye),ge=ye)},reset:function(){B=!1,$=null,Q=null,ge=null}}}function i(){let B=!1,Me=null,$=null,Q=null,ge=null,ye=null,Ze=null,yt=null,Kt=null;return{setTest:function(et){B||(et?me(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(et){Me!==et&&!B&&(n.stencilMask(et),Me=et)},setFunc:function(et,Jt,Bn){($!==et||Q!==Jt||ge!==Bn)&&(n.stencilFunc(et,Jt,Bn),$=et,Q=Jt,ge=Bn)},setOp:function(et,Jt,Bn){(ye!==et||Ze!==Jt||yt!==Bn)&&(n.stencilOp(et,Jt,Bn),ye=et,Ze=Jt,yt=Bn)},setLocked:function(et){B=et},setClear:function(et){Kt!==et&&(n.clearStencil(et),Kt=et)},reset:function(){B=!1,Me=null,$=null,Q=null,ge=null,ye=null,Ze=null,yt=null,Kt=null}}}const s=new e,r=new t,o=new i,a=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,f=[],p=null,g=!1,v=null,h=null,m=null,b=null,x=null,y=null,A=null,E=new Te(0,0,0),M=0,R=!1,I=null,_=null,S=null,O=null,P=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,L=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=L>=1):H.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=L>=2);let z=null,ee={};const re=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Fe=new tt().fromArray(re),ke=new tt().fromArray(pe);function Y(B,Me,$,Q){const ge=new Uint8Array(4),ye=n.createTexture();n.bindTexture(B,ye),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<$;Ze++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(Me+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ye}const te={};te[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(n.DEPTH_TEST),r.setFunc(Ss),ae(!1),ce(kl),me(n.CULL_FACE),U(vi);function me(B){l[B]!==!0&&(n.enable(B),l[B]=!0)}function j(B){l[B]!==!1&&(n.disable(B),l[B]=!1)}function de(B,Me){return u[B]!==Me?(n.bindFramebuffer(B,Me),u[B]=Me,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ae(B,Me){let $=f,Q=!1;if(B){$=d.get(Me),$===void 0&&($=[],d.set(Me,$));const ge=B.textures;if($.length!==ge.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ze=ge.length;ye<Ze;ye++)$[ye]=n.COLOR_ATTACHMENT0+ye;$.length=ge.length,Q=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,Q=!0);Q&&n.drawBuffers($)}function qe(B){return p!==B?(n.useProgram(B),p=B,!0):!1}const Xe={[Ui]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Uf]:n.FUNC_REVERSE_SUBTRACT};Xe[Nf]=n.MIN,Xe[Ff]=n.MAX;const Oe={[Of]:n.ZERO,[Bf]:n.ONE,[zf]:n.SRC_COLOR,[Ya]:n.SRC_ALPHA,[qf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[kf]:n.ONE_MINUS_SRC_COLOR,[$a]:n.ONE_MINUS_SRC_ALPHA,[Wf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[jf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[$f]:n.ONE_MINUS_CONSTANT_ALPHA};function U(B,Me,$,Q,ge,ye,Ze,yt,Kt,et){if(B===vi){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(me(n.BLEND),g=!0),B!==If){if(B!==v||et!==R){if((h!==Ui||x!==Ui)&&(n.blendEquation(n.FUNC_ADD),h=Ui,x=Ui),et)switch(B){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Et:n.blendFunc(n.ONE,n.ONE);break;case Vl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Et:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}m=null,b=null,y=null,A=null,E.set(0,0,0),M=0,v=B,R=et}return}ge=ge||Me,ye=ye||$,Ze=Ze||Q,(Me!==h||ge!==x)&&(n.blendEquationSeparate(Xe[Me],Xe[ge]),h=Me,x=ge),($!==m||Q!==b||ye!==y||Ze!==A)&&(n.blendFuncSeparate(Oe[$],Oe[Q],Oe[ye],Oe[Ze]),m=$,b=Q,y=ye,A=Ze),(yt.equals(E)===!1||Kt!==M)&&(n.blendColor(yt.r,yt.g,yt.b,Kt),E.copy(yt),M=Kt),v=B,R=!1}function V(B,Me){B.side===ln?j(n.CULL_FACE):me(n.CULL_FACE);let $=B.side===Qt;Me&&($=!$),ae($),B.blending===vs&&B.transparent===!1?U(vi):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const Q=B.stencilWrite;o.setTest(Q),Q&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),je(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(B){I!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),I=B)}function ce(B){B!==Cf?(me(n.CULL_FACE),B!==_&&(B===kl?n.cullFace(n.BACK):B===Pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),_=B}function we(B){B!==S&&(N&&n.lineWidth(B),S=B)}function je(B,Me,$){B?(me(n.POLYGON_OFFSET_FILL),(O!==Me||P!==$)&&(n.polygonOffset(Me,$),O=Me,P=$)):j(n.POLYGON_OFFSET_FILL)}function Ie(B){B?me(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function C(B){B===void 0&&(B=n.TEXTURE0+D-1),z!==B&&(n.activeTexture(B),z=B)}function T(B,Me,$){$===void 0&&(z===null?$=n.TEXTURE0+D-1:$=z);let Q=ee[$];Q===void 0&&(Q={type:void 0,texture:void 0},ee[$]=Q),(Q.type!==B||Q.texture!==Me)&&(z!==$&&(n.activeTexture($),z=$),n.bindTexture(B,Me||te[B]),Q.type=B,Q.texture=Me)}function W(){const B=ee[z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(B){Fe.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Fe.copy(B))}function xe(B){ke.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ke.copy(B))}function $e(B,Me){let $=c.get(Me);$===void 0&&($=new WeakMap,c.set(Me,$));let Q=$.get(B);Q===void 0&&(Q=n.getUniformBlockIndex(Me,B.name),$.set(B,Q))}function Ve(B,Me){const Q=c.get(Me).get(B);a.get(Me)!==Q&&(n.uniformBlockBinding(Me,Q,B.__bindingPointIndex),a.set(Me,Q))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},z=null,ee={},u={},d=new WeakMap,f=[],p=null,g=!1,v=null,h=null,m=null,b=null,x=null,y=null,A=null,E=new Te(0,0,0),M=0,R=!1,I=null,_=null,S=null,O=null,P=null,Fe.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:me,disable:j,bindFramebuffer:de,drawBuffers:Ae,useProgram:qe,setBlending:U,setMaterial:V,setFlipSided:ae,setCullFace:ce,setLineWidth:we,setPolygonOffset:je,setScissorTest:Ie,activeTexture:C,bindTexture:T,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:ne,texImage2D:se,texImage3D:Pe,updateUBOMapping:$e,uniformBlockBinding:Ve,texStorage2D:Je,texStorage3D:K,texSubImage2D:Z,texSubImage3D:Se,compressedTexSubImage2D:he,compressedTexSubImage3D:_e,scissor:Le,viewport:xe,reset:ut}}function Fu(n,e,t,i){const s=F_(i);switch(t){case jd:return n*e;case $d:return n*e;case Kd:return n*e*2;case ll:return n*e/s.components*s.byteLength;case ul:return n*e/s.components*s.byteLength;case Jd:return n*e*2/s.components*s.byteLength;case dl:return n*e*2/s.components*s.byteLength;case Yd:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case hl:return n*e*4/s.components*s.byteLength;case ao:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(n,8)*Math.max(e,8)/2;case lc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ho:case Ac:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zd:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F_(n){switch(n){case ei:case Wd:return{byteLength:1,components:1};case ar:case qd:case _r:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case ki:case ol:case An:return{byteLength:4,components:1};case Xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O_(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):ur("canvas")}function v(C,T,W){let J=1;const ne=Ie(C);if((ne.width>W||ne.height>W)&&(J=W/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(J*ne.width),Se=Math.floor(J*ne.height);d===void 0&&(d=g(Z,Se));const he=T?g(Z,Se):d;return he.width=Z,he.height=Se,he.getContext("2d").drawImage(C,0,0,Z,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Se+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function h(C){return C.generateMipmaps&&C.minFilter!==Lt&&C.minFilter!==un}function m(C){n.generateMipmap(C)}function b(C,T,W,J,ne=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=T;if(T===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),T===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),T===n.RGBA){const Se=ne?To:Qe.getTransfer(J);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=Se===ft?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(C,T){let W;return C?T===null||T===ki||T===As?W=n.DEPTH24_STENCIL8:T===An?W=n.DEPTH32F_STENCIL8:T===ar&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ki||T===As?W=n.DEPTH_COMPONENT24:T===An?W=n.DEPTH_COMPONENT32F:T===ar&&(W=n.DEPTH_COMPONENT16),W}function y(C,T){return h(C)===!0||C.isFramebufferTexture&&C.minFilter!==Lt&&C.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){const T=C.target;T.removeEventListener("dispose",A),M(T),T.isVideoTexture&&u.delete(T)}function E(C){const T=C.target;T.removeEventListener("dispose",E),I(T)}function M(C){const T=i.get(C);if(T.__webglInit===void 0)return;const W=C.source,J=f.get(W);if(J){const ne=J[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&R(C),Object.keys(J).length===0&&f.delete(W)}i.remove(C)}function R(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const W=C.source,J=f.get(W);delete J[T.__cacheKey],o.memory.textures--}function I(C){const T=i.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ne=0;ne<T.__webglFramebuffer[J].length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[J][ne]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=C.textures;for(let J=0,ne=W.length;J<ne;J++){const Z=i.get(W[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(W[J])}i.remove(C)}let _=0;function S(){_=0}function O(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function P(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function D(C,T){const W=i.get(C);if(C.isVideoTexture&&we(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ke(W,C,T);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function N(C,T){const W=i.get(C);if(C.version>0&&W.__version!==C.version){ke(W,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function L(C,T){const W=i.get(C);if(C.version>0&&W.__version!==C.version){ke(W,C,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function H(C,T){const W=i.get(C);if(C.version>0&&W.__version!==C.version){Y(W,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const z={[zi]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Eo]:n.MIRRORED_REPEAT},ee={[Lt]:n.NEAREST,[Gd]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},re={[dp]:n.NEVER,[vp]:n.ALWAYS,[hp]:n.LESS,[eh]:n.LEQUAL,[fp]:n.EQUAL,[gp]:n.GEQUAL,[pp]:n.GREATER,[mp]:n.NOTEQUAL};function pe(C,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===un||T.magFilter===oo||T.magFilter===er||T.magFilter===Yn||T.minFilter===un||T.minFilter===oo||T.minFilter===er||T.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,z[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,z[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,z[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ee[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ee[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Lt||T.minFilter!==er&&T.minFilter!==Yn||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",A));const J=T.source;let ne=f.get(J);ne===void 0&&(ne={},f.set(J,ne));const Z=P(T);if(Z!==C.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ne[Z].usedTimes++;const Se=ne[C.__cacheKey];Se!==void 0&&(ne[C.__cacheKey].usedTimes--,Se.usedTimes===0&&R(T)),C.__cacheKey=Z,C.__webglTexture=ne[Z].texture}return W}function ke(C,T,W){let J=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=n.TEXTURE_3D);const ne=Fe(C,T),Z=T.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+W);const Se=i.get(Z);if(Z.version!==Se.__version||ne===!0){t.activeTexture(n.TEXTURE0+W);const he=Qe.getPrimaries(Qe.workingColorSpace),_e=T.colorSpace===fi?null:Qe.getPrimaries(T.colorSpace),Je=T.colorSpace===fi||he===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let K=v(T.image,!1,s.maxTextureSize);K=je(T,K);const se=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type);let Le=b(T.internalFormat,se,Pe,T.colorSpace,T.isVideoTexture);pe(J,T);let xe;const $e=T.mipmaps,Ve=T.isVideoTexture!==!0,ut=Se.__version===void 0||ne===!0,B=Z.dataReady,Me=y(T,K);if(T.isDepthTexture)Le=x(T.format===ws,T.type),ut&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,Le,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Le,K.width,K.height,0,se,Pe,null));else if(T.isDataTexture)if($e.length>0){Ve&&ut&&t.texStorage2D(n.TEXTURE_2D,Me,Le,$e[0].width,$e[0].height);for(let $=0,Q=$e.length;$<Q;$++)xe=$e[$],Ve?B&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe.width,xe.height,se,Pe,xe.data):t.texImage2D(n.TEXTURE_2D,$,Le,xe.width,xe.height,0,se,Pe,xe.data);T.generateMipmaps=!1}else Ve?(ut&&t.texStorage2D(n.TEXTURE_2D,Me,Le,K.width,K.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K.width,K.height,se,Pe,K.data)):t.texImage2D(n.TEXTURE_2D,0,Le,K.width,K.height,0,se,Pe,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ve&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Le,$e[0].width,$e[0].height,K.depth);for(let $=0,Q=$e.length;$<Q;$++)if(xe=$e[$],T.format!==vn)if(se!==null)if(Ve){if(B)if(T.layerUpdates.size>0){const ge=Fu(xe.width,xe.height,T.format,T.type);for(const ye of T.layerUpdates){const Ze=xe.data.subarray(ye*ge/xe.data.BYTES_PER_ELEMENT,(ye+1)*ge/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,ye,xe.width,xe.height,1,se,Ze,0,0)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,xe.width,xe.height,K.depth,se,xe.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Le,xe.width,xe.height,K.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,xe.width,xe.height,K.depth,se,Pe,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Le,xe.width,xe.height,K.depth,0,se,Pe,xe.data)}else{Ve&&ut&&t.texStorage2D(n.TEXTURE_2D,Me,Le,$e[0].width,$e[0].height);for(let $=0,Q=$e.length;$<Q;$++)xe=$e[$],T.format!==vn?se!==null?Ve?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,xe.width,xe.height,se,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?B&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe.width,xe.height,se,Pe,xe.data):t.texImage2D(n.TEXTURE_2D,$,Le,xe.width,xe.height,0,se,Pe,xe.data)}else if(T.isDataArrayTexture)if(Ve){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Le,K.width,K.height,K.depth),B)if(T.layerUpdates.size>0){const $=Fu(K.width,K.height,T.format,T.type);for(const Q of T.layerUpdates){const ge=K.data.subarray(Q*$/K.data.BYTES_PER_ELEMENT,(Q+1)*$/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,K.width,K.height,1,se,Pe,ge)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,se,Pe,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,K.width,K.height,K.depth,0,se,Pe,K.data);else if(T.isData3DTexture)Ve?(ut&&t.texStorage3D(n.TEXTURE_3D,Me,Le,K.width,K.height,K.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,se,Pe,K.data)):t.texImage3D(n.TEXTURE_3D,0,Le,K.width,K.height,K.depth,0,se,Pe,K.data);else if(T.isFramebufferTexture){if(ut)if(Ve)t.texStorage2D(n.TEXTURE_2D,Me,Le,K.width,K.height);else{let $=K.width,Q=K.height;for(let ge=0;ge<Me;ge++)t.texImage2D(n.TEXTURE_2D,ge,Le,$,Q,0,se,Pe,null),$>>=1,Q>>=1}}else if($e.length>0){if(Ve&&ut){const $=Ie($e[0]);t.texStorage2D(n.TEXTURE_2D,Me,Le,$.width,$.height)}for(let $=0,Q=$e.length;$<Q;$++)xe=$e[$],Ve?B&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,se,Pe,xe):t.texImage2D(n.TEXTURE_2D,$,Le,se,Pe,xe);T.generateMipmaps=!1}else if(Ve){if(ut){const $=Ie(K);t.texStorage2D(n.TEXTURE_2D,Me,Le,$.width,$.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,Pe,K)}else t.texImage2D(n.TEXTURE_2D,0,Le,se,Pe,K);h(T)&&m(J),Se.__version=Z.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Y(C,T,W){if(T.image.length!==6)return;const J=Fe(C,T),ne=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);const Z=i.get(ne);if(ne.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+W);const Se=Qe.getPrimaries(Qe.workingColorSpace),he=T.colorSpace===fi?null:Qe.getPrimaries(T.colorSpace),_e=T.colorSpace===fi||Se===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Je=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,se=[];for(let Q=0;Q<6;Q++)!Je&&!K?se[Q]=v(T.image[Q],!0,s.maxCubemapSize):se[Q]=K?T.image[Q].image:T.image[Q],se[Q]=je(T,se[Q]);const Pe=se[0],Le=r.convert(T.format,T.colorSpace),xe=r.convert(T.type),$e=b(T.internalFormat,Le,xe,T.colorSpace),Ve=T.isVideoTexture!==!0,ut=Z.__version===void 0||J===!0,B=ne.dataReady;let Me=y(T,Pe);pe(n.TEXTURE_CUBE_MAP,T);let $;if(Je){Ve&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,$e,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){$=se[Q].mipmaps;for(let ge=0;ge<$.length;ge++){const ye=$[ge];T.format!==vn?Le!==null?Ve?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,ye.width,ye.height,Le,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,$e,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,ye.width,ye.height,Le,xe,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,$e,ye.width,ye.height,0,Le,xe,ye.data)}}}else{if($=T.mipmaps,Ve&&ut){$.length>0&&Me++;const Q=Ie(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(K){Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,se[Q].width,se[Q].height,Le,xe,se[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,se[Q].width,se[Q].height,0,Le,xe,se[Q].data);for(let ge=0;ge<$.length;ge++){const Ze=$[ge].image[Q].image;Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Ze.width,Ze.height,Le,xe,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,$e,Ze.width,Ze.height,0,Le,xe,Ze.data)}}else{Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,xe,se[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Le,xe,se[Q]);for(let ge=0;ge<$.length;ge++){const ye=$[ge];Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Le,xe,ye.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,$e,Le,xe,ye.image[Q])}}}h(T)&&m(n.TEXTURE_CUBE_MAP),Z.__version=ne.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function te(C,T,W,J,ne,Z){const Se=r.convert(W.format,W.colorSpace),he=r.convert(W.type),_e=b(W.internalFormat,Se,he,W.colorSpace);if(!i.get(T).__hasExternalTextures){const K=Math.max(1,T.width>>Z),se=Math.max(1,T.height>>Z);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,_e,K,se,T.depth,0,Se,he,null):t.texImage2D(ne,Z,_e,K,se,0,Se,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ne,i.get(W).__webglTexture,0,ae(T)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ne,i.get(W).__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(C,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const J=T.depthTexture,ne=J&&J.isDepthTexture?J.type:null,Z=x(T.stencilBuffer,ne),Se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=ae(T);ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Z,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,C)}else{const J=T.textures;for(let ne=0;ne<J.length;ne++){const Z=J[ne],Se=r.convert(Z.format,Z.colorSpace),he=r.convert(Z.type),_e=b(Z.internalFormat,Se,he,Z.colorSpace),Je=ae(T);W&&ce(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,_e,T.width,T.height):ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,_e,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_e,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);const J=i.get(T.depthTexture).__webglTexture,ne=ae(T);if(T.depthTexture.format===_s)ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(T.depthTexture.format===ws)ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function de(C){const T=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=J}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");j(T.__webglFramebuffer,C)}else if(W){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=n.createRenderbuffer(),me(T.__webglDepthbuffer[J],C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),me(T.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(C,T,W){const J=i.get(C);T!==void 0&&te(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&de(C)}function qe(C){const T=C.texture,W=i.get(C),J=i.get(T);C.addEventListener("dispose",E);const ne=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=T.version,o.memory.textures++),Z){W.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[he]=[];for(let _e=0;_e<T.mipmaps.length;_e++)W.__webglFramebuffer[he][_e]=n.createFramebuffer()}else W.__webglFramebuffer[he]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)W.__webglFramebuffer[he]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Se)for(let he=0,_e=ne.length;he<_e;he++){const Je=i.get(ne[he]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ce(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let he=0;he<ne.length;he++){const _e=ne[he];W.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[he]);const Je=r.convert(_e.format,_e.colorSpace),K=r.convert(_e.type),se=b(_e.internalFormat,Je,K,_e.colorSpace,C.isXRRenderTarget===!0),Pe=ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,se,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,W.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),me(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),pe(n.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)te(W.__webglFramebuffer[he][_e],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,_e);else te(W.__webglFramebuffer[he],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);h(T)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let he=0,_e=ne.length;he<_e;he++){const Je=ne[he],K=i.get(Je);t.bindTexture(n.TEXTURE_2D,K.__webglTexture),pe(n.TEXTURE_2D,Je),te(W.__webglFramebuffer,C,Je,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,0),h(Je)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),pe(he,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)te(W.__webglFramebuffer[_e],C,T,n.COLOR_ATTACHMENT0,he,_e);else te(W.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,he,0);h(T)&&m(he),t.unbindTexture()}C.depthBuffer&&de(C)}function Xe(C){const T=C.textures;for(let W=0,J=T.length;W<J;W++){const ne=T[W];if(h(ne)){const Z=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Se=i.get(ne).__webglTexture;t.bindTexture(Z,Se),m(Z),t.unbindTexture()}}}const Oe=[],U=[];function V(C){if(C.samples>0){if(ce(C)===!1){const T=C.textures,W=C.width,J=C.height;let ne=n.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(C),he=T.length>1;if(he)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const Je=i.get(T[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,W,J,0,0,W,J,ne,n.NEAREST),c===!0&&(Oe.length=0,U.length=0,Oe.push(n.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(Z),U.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const Je=i.get(T[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ae(C){return Math.min(s.maxSamples,C.samples)}function ce(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(C){const T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function je(C,T){const W=C.colorSpace,J=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Nt&&W!==fi&&(Qe.getTransfer(W)===ft?(J!==vn||ne!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=S,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=H,this.rebindTextures=Ae,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ce}function B_(n,e){function t(i,s=fi){let r;const o=Qe.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wd)return n.BYTE;if(i===qd)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===ol)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===_r)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Yd)return n.RGB;if(i===vn)return n.RGBA;if(i===$d)return n.LUMINANCE;if(i===Kd)return n.LUMINANCE_ALPHA;if(i===_s)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===Jd)return n.RG;if(i===dl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===ao||i===co||i===lo||i===uo)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===oc||i===ac||i===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===uc||i===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lc||i===uc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hc||i===fc||i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===Mc||i===yc||i===bc||i===Sc||i===Ec||i===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ho||i===Ac||i===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ho)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zd||i===Rc||i===Cc||i===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class z_ extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class nt extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k_={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const h=t.getJointPose(v,i),m=this._getHandJoint(l,v);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Mi({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends Ds{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null;const v=new G_,h=t.getContextAttributes();let m=null,b=null;const x=[],y=[],A=new Be;let E=null;const M=new Xt;M.layers.enable(1),M.viewport=new tt;const R=new Xt;R.layers.enable(2),R.viewport=new tt;const I=[M,R],_=new z_;_.layers.enable(1),_.layers.enable(2);let S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=x[Y];return te===void 0&&(te=new Pa,x[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=x[Y];return te===void 0&&(te=new Pa,x[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=x[Y];return te===void 0&&(te=new Pa,x[Y]=te),te.getHandSpace()};function P(Y){const te=y.indexOf(Y.inputSource);if(te===-1)return;const me=x[te];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||o),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<x.length;Y++){const te=y[Y];te!==null&&(y[Y]=null,x[Y].disconnect(te))}S=null,O=null,v.reset(),e.setRenderTarget(m),p=null,f=null,d=null,s=null,b=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",N),h.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const te={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Vi(p.framebufferWidth,p.framebufferHeight,{format:vn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let te=null,me=null,j=null;h.depth&&(j=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=h.stencil?ws:_s,me=h.stencil?As:ki);const de={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Vi(f.textureWidth,f.textureHeight,{format:vn,type:ei,depthTexture:new hh(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(Y){for(let te=0;te<Y.removed.length;te++){const me=Y.removed[te],j=y.indexOf(me);j>=0&&(y[j]=null,x[j].disconnect(me))}for(let te=0;te<Y.added.length;te++){const me=Y.added[te];let j=y.indexOf(me);if(j===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=y.length){y.push(me),j=Ae;break}else if(y[Ae]===null){y[Ae]=me,j=Ae;break}if(j===-1)break}const de=x[j];de&&de.connect(me)}}const L=new F,H=new F;function z(Y,te,me){L.setFromMatrixPosition(te.matrixWorld),H.setFromMatrixPosition(me.matrixWorld);const j=L.distanceTo(H),de=te.projectionMatrix.elements,Ae=me.projectionMatrix.elements,qe=de[14]/(de[10]-1),Xe=de[14]/(de[10]+1),Oe=(de[9]+1)/de[5],U=(de[9]-1)/de[5],V=(de[8]-1)/de[0],ae=(Ae[8]+1)/Ae[0],ce=qe*V,we=qe*ae,je=j/(-V+ae),Ie=je*-V;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(je),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),de[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const C=qe+je,T=Xe+je,W=ce-Ie,J=we+(j-Ie),ne=Oe*Xe/T*C,Z=U*Xe/T*C;Y.projectionMatrix.makePerspective(W,J,ne,Z,C,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,me=Y.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(me=v.depthFar)),_.near=R.near=M.near=te,_.far=R.far=M.far=me,(S!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,O=_.far);const j=Y.parent,de=_.cameras;ee(_,j);for(let Ae=0;Ae<de.length;Ae++)ee(de[Ae],j);de.length===2?z(_,M,R):_.projectionMatrix.copy(M.projectionMatrix),re(Y,_,j)};function re(Y,te,me){me===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let pe=null;function Fe(Y,te){if(u=te.getViewerPose(l||o),g=te,u!==null){const me=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let j=!1;me.length!==_.cameras.length&&(_.cameras.length=0,j=!0);for(let Ae=0;Ae<me.length;Ae++){const qe=me[Ae];let Xe=null;if(p!==null)Xe=p.getViewport(qe);else{const U=d.getViewSubImage(f,qe);Xe=U.viewport,Ae===0&&(e.setRenderTargetTextures(b,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(b))}let Oe=I[Ae];Oe===void 0&&(Oe=new Xt,Oe.layers.enable(Ae),Oe.viewport=new tt,I[Ae]=Oe),Oe.matrix.fromArray(qe.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(qe.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ae===0&&(_.matrix.copy(Oe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),j===!0&&_.cameras.push(Oe)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){const Ae=d.getDepthInformation(me[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(e,Ae,s.renderState)}}for(let me=0;me<x.length;me++){const j=y[me],de=x[me];j!==null&&de!==void 0&&de.update(j,te,l||o)}pe&&pe(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const ke=new dh;ke.setAnimationLoop(Fe),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}}const Ci=new _n,q_=new ze;function X_(n,e){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,ch(n)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function s(h,m,b,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(h,m):m.isMeshToonMaterial?(r(h,m),d(h,m)):m.isMeshPhongMaterial?(r(h,m),u(h,m)):m.isMeshStandardMaterial?(r(h,m),f(h,m),m.isMeshPhysicalMaterial&&p(h,m,y)):m.isMeshMatcapMaterial?(r(h,m),g(h,m)):m.isMeshDepthMaterial?r(h,m):m.isMeshDistanceMaterial?(r(h,m),v(h,m)):m.isMeshNormalMaterial?r(h,m):m.isLineBasicMaterial?(o(h,m),m.isLineDashedMaterial&&a(h,m)):m.isPointsMaterial?c(h,m,b,x):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Qt&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Qt&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);const b=e.get(m),x=b.envMap,y=b.envMapRotation;x&&(h.envMap.value=x,Ci.copy(y),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Ci)),h.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function o(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function a(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function c(h,m,b,x){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*b,h.scale.value=x*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function u(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function d(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function f(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,b){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=b.texture,h.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,m){m.matcap&&(h.matcap.value=m.matcap)}function v(h,m){const b=e.get(m).light;h.referencePosition.value.setFromMatrixPosition(b.matrixWorld),h.nearDistance.value=b.shadow.camera.near,h.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j_(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){const y=x.program;i.uniformBlockBinding(b,y)}function l(b,x){let y=s[b.id];y===void 0&&(g(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",h));const A=x.program;i.updateUBOMapping(b,A);const E=e.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function u(b){const x=d();b.__bindingPointIndex=x;const y=n.createBuffer(),A=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const x=s[b.id],y=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,M=y.length;E<M;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let I=0,_=R.length;I<_;I++){const S=R[I];if(p(S,E,I,A)===!0){const O=S.__offset,P=Array.isArray(S.value)?S.value:[S.value];let D=0;for(let N=0;N<P.length;N++){const L=P[N],H=v(L);typeof L=="number"||typeof L=="boolean"?(S.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,O+D,S.__data)):L.isMatrix3?(S.__data[0]=L.elements[0],S.__data[1]=L.elements[1],S.__data[2]=L.elements[2],S.__data[3]=0,S.__data[4]=L.elements[3],S.__data[5]=L.elements[4],S.__data[6]=L.elements[5],S.__data[7]=0,S.__data[8]=L.elements[6],S.__data[9]=L.elements[7],S.__data[10]=L.elements[8],S.__data[11]=0):(L.toArray(S.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,x,y,A){const E=b.value,M=x+"_"+y;if(A[M]===void 0)return typeof E=="number"||typeof E=="boolean"?A[M]=E:A[M]=E.clone(),!0;{const R=A[M];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[M]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(b){const x=b.uniforms;let y=0;const A=16;for(let M=0,R=x.length;M<R;M++){const I=Array.isArray(x[M])?x[M]:[x[M]];for(let _=0,S=I.length;_<S;_++){const O=I[_],P=Array.isArray(O.value)?O.value:[O.value];for(let D=0,N=P.length;D<N;D++){const L=P[D],H=v(L),z=y%A,ee=z%H.boundary,re=z+ee;y+=ee,re!==0&&A-re<H.storage&&(y+=A-re),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=H.storage}}}const E=y%A;return E>0&&(y+=A-E),b.__size=y,b.__cache={},this}function v(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function h(b){const x=b.target;x.removeEventListener("dispose",h);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Y_{constructor(e={}){const{canvas:t=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,h=null;const m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=_i,this.toneMappingExposure=1;const x=this;let y=!1,A=0,E=0,M=null,R=-1,I=null;const _=new tt,S=new tt;let O=null;const P=new Te(0);let D=0,N=t.width,L=t.height,H=1,z=null,ee=null;const re=new tt(0,0,N,L),pe=new tt(0,0,N,L);let Fe=!1;const ke=new ml;let Y=!1,te=!1;const me=new ze,j=new ze,de=new F,Ae=new tt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Oe(){return M===null?H:1}let U=i;function V(w,k){return t.getContext(w,k)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rl}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){const k="webgl2";if(U=V(k,w),U===null)throw V(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,ce,we,je,Ie,C,T,W,J,ne,Z,Se,he,_e,Je,K,se,Pe,Le,xe,$e,Ve,ut,B;function Me(){ae=new Q0(U),ae.init(),Ve=new B_(U,ae),ce=new j0(U,ae,e,Ve),we=new N_(U),ce.reverseDepthBuffer&&we.buffers.depth.setReversed(!0),je=new nv(U),Ie=new M_,C=new O_(U,ae,we,Ie,ce,Ve,je),T=new $0(x),W=new Z0(x),J=new lm(U),ut=new q0(U,J),ne=new ev(U,J,je,ut),Z=new sv(U,ne,J,je),Le=new iv(U,ce,C),K=new Y0(Ie),Se=new x_(x,T,W,ae,ce,ut,K),he=new X_(x,Ie),_e=new b_,Je=new R_(ae),Pe=new W0(x,T,W,we,Z,f,c),se=new D_(x,Z,ce),B=new j_(U,je,ce,we),xe=new X0(U,ae,je),$e=new tv(U,ae,je),je.programs=Se.programs,x.capabilities=ce,x.extensions=ae,x.properties=Ie,x.renderLists=_e,x.shadowMap=se,x.state=we,x.info=je}Me();const $=new W_(x,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(N,L,!1))},this.getSize=function(w){return w.set(N,L)},this.setSize=function(w,k,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,L=k,t.width=Math.floor(w*H),t.height=Math.floor(k*H),q===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(N*H,L*H).floor()},this.setDrawingBufferSize=function(w,k,q){N=w,L=k,H=q,t.width=Math.floor(w*q),t.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(_)},this.getViewport=function(w){return w.copy(re)},this.setViewport=function(w,k,q,X){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,k,q,X),we.viewport(_.copy(re).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,k,q,X){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,k,q,X),we.scissor(S.copy(pe).multiplyScalar(H).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(w){we.setScissorTest(Fe=w)},this.setOpaqueSort=function(w){z=w},this.setTransparentSort=function(w){ee=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(w=!0,k=!0,q=!0){let X=0;if(w){let G=!1;if(M!==null){const oe=M.texture.format;G=oe===hl||oe===dl||oe===ul}if(G){const oe=M.texture.type,ve=oe===ei||oe===ki||oe===ar||oe===As||oe===al||oe===cl,be=Pe.getClearColor(),Ee=Pe.getClearAlpha(),De=be.r,Ne=be.g,Re=be.b;ve?(p[0]=De,p[1]=Ne,p[2]=Re,p[3]=Ee,U.clearBufferuiv(U.COLOR,0,p)):(g[0]=De,g[1]=Ne,g[2]=Re,g[3]=Ee,U.clearBufferiv(U.COLOR,0,g))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),q&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),_e.dispose(),Je.dispose(),Ie.dispose(),T.dispose(),W.dispose(),Z.dispose(),ut.dispose(),B.dispose(),Se.dispose(),$.dispose(),$.removeEventListener("sessionstart",Il),$.removeEventListener("sessionend",Dl),Si.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const w=je.autoReset,k=se.enabled,q=se.autoUpdate,X=se.needsUpdate,G=se.type;Me(),je.autoReset=w,se.enabled=k,se.autoUpdate=q,se.needsUpdate=X,se.type=G}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){const k=w.target;k.removeEventListener("dispose",Ze),yt(k)}function yt(w){Kt(w),Ie.remove(w)}function Kt(w){const k=Ie.get(w).programs;k!==void 0&&(k.forEach(function(q){Se.releaseProgram(q)}),w.isShaderMaterial&&Se.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,X,G,oe){k===null&&(k=qe);const ve=G.isMesh&&G.matrixWorld.determinant()<0,be=uf(w,k,q,X,G);we.setMaterial(X,ve);let Ee=q.index,De=1;if(X.wireframe===!0){if(Ee=ne.getWireframeAttribute(q),Ee===void 0)return;De=2}const Ne=q.drawRange,Re=q.attributes.position;let rt=Ne.start*De,ht=(Ne.start+Ne.count)*De;oe!==null&&(rt=Math.max(rt,oe.start*De),ht=Math.min(ht,(oe.start+oe.count)*De)),Ee!==null?(rt=Math.max(rt,0),ht=Math.min(ht,Ee.count)):Re!=null&&(rt=Math.max(rt,0),ht=Math.min(ht,Re.count));const gt=ht-rt;if(gt<0||gt===1/0)return;ut.setup(G,X,be,q,Ee);let nn,it=xe;if(Ee!==null&&(nn=J.get(Ee),it=$e,it.setIndex(nn)),G.isMesh)X.wireframe===!0?(we.setLineWidth(X.wireframeLinewidth*Oe()),it.setMode(U.LINES)):it.setMode(U.TRIANGLES);else if(G.isLine){let Ce=X.linewidth;Ce===void 0&&(Ce=1),we.setLineWidth(Ce*Oe()),G.isLineSegments?it.setMode(U.LINES):G.isLineLoop?it.setMode(U.LINE_LOOP):it.setMode(U.LINE_STRIP)}else G.isPoints?it.setMode(U.POINTS):G.isSprite&&it.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)it.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))it.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ce=G._multiDrawStarts,It=G._multiDrawCounts,st=G._multiDrawCount,Mn=Ee?J.get(Ee).bytesPerElement:1,Gi=Ie.get(X).currentProgram.getUniforms();for(let sn=0;sn<st;sn++)Gi.setValue(U,"_gl_DrawID",sn),it.render(Ce[sn]/Mn,It[sn])}else if(G.isInstancedMesh)it.renderInstances(rt,gt,G.count);else if(q.isInstancedBufferGeometry){const Ce=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Ce);it.renderInstances(rt,gt,It)}else it.render(rt,gt)};function et(w,k,q){w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=Qt,w.needsUpdate=!0,Tr(w,k,q),w.side=Qn,w.needsUpdate=!0,Tr(w,k,q),w.side=ln):Tr(w,k,q)}this.compile=function(w,k,q=null){q===null&&(q=w),h=Je.get(q),h.init(k),b.push(h),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),w!==q&&w.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights();const X=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const oe=G.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){const be=oe[ve];et(be,q,G),X.add(be)}else et(oe,q,G),X.add(oe)}),b.pop(),h=null,X},this.compileAsync=function(w,k,q=null){const X=this.compile(w,k,q);return new Promise(G=>{function oe(){if(X.forEach(function(ve){Ie.get(ve).currentProgram.isReady()&&X.delete(ve)}),X.size===0){G(w);return}setTimeout(oe,10)}ae.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Jt=null;function Bn(w){Jt&&Jt(w)}function Il(){Si.stop()}function Dl(){Si.start()}const Si=new dh;Si.setAnimationLoop(Bn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){Jt=w,$.setAnimationLoop(w),w===null?Si.stop():Si.start()},$.addEventListener("sessionstart",Il),$.addEventListener("sessionend",Dl),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,M),h=Je.get(w,b.length),h.init(k),b.push(h),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ke.setFromProjectionMatrix(j),te=this.localClippingEnabled,Y=K.init(this.clippingPlanes,te),v=_e.get(w,m.length),v.init(),m.push(v),$.enabled===!0&&$.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Zo(oe,k,-1/0,x.sortObjects)}Zo(w,k,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(z,ee),Xe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Xe&&Pe.addToRenderList(v,w),this.info.render.frame++,Y===!0&&K.beginShadows();const q=h.state.shadowsArray;se.render(q,w,k),Y===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,G=v.transmissive;if(h.setupLights(),k.isArrayCamera){const oe=k.cameras;if(G.length>0)for(let ve=0,be=oe.length;ve<be;ve++){const Ee=oe[ve];Nl(X,G,w,Ee)}Xe&&Pe.render(w);for(let ve=0,be=oe.length;ve<be;ve++){const Ee=oe[ve];Ul(v,w,Ee,Ee.viewport)}}else G.length>0&&Nl(X,G,w,k),Xe&&Pe.render(w),Ul(v,w,k);M!==null&&(C.updateMultisampleRenderTarget(M),C.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(x,w,k),ut.resetDefaultState(),R=-1,I=null,b.pop(),b.length>0?(h=b[b.length-1],Y===!0&&K.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Zo(w,k,q,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ke.intersectsSprite(w)){X&&Ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);const ve=Z.update(w),be=w.material;be.visible&&v.push(w,ve,be,q,Ae.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ke.intersectsObject(w))){const ve=Z.update(w),be=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ae.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ae.copy(ve.boundingSphere.center)),Ae.applyMatrix4(w.matrixWorld).applyMatrix4(j)),Array.isArray(be)){const Ee=ve.groups;for(let De=0,Ne=Ee.length;De<Ne;De++){const Re=Ee[De],rt=be[Re.materialIndex];rt&&rt.visible&&v.push(w,ve,rt,q,Ae.z,Re)}}else be.visible&&v.push(w,ve,be,q,Ae.z,null)}}const oe=w.children;for(let ve=0,be=oe.length;ve<be;ve++)Zo(oe[ve],k,q,X)}function Ul(w,k,q,X){const G=w.opaque,oe=w.transmissive,ve=w.transparent;h.setupLightsView(q),Y===!0&&K.setGlobalState(x.clippingPlanes,q),X&&we.viewport(_.copy(X)),G.length>0&&Er(G,k,q),oe.length>0&&Er(oe,k,q),ve.length>0&&Er(ve,k,q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Nl(w,k,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new Vi(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?_r:ei,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const oe=h.state.transmissionRenderTarget[X.id],ve=X.viewport||_;oe.setSize(ve.z,ve.w);const be=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(P),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Pe.render(q);const Ee=x.toneMapping;x.toneMapping=_i;const De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),Y===!0&&K.setGlobalState(x.clippingPlanes,X),Er(w,q,X),C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Re=0,rt=k.length;Re<rt;Re++){const ht=k[Re],gt=ht.object,nn=ht.geometry,it=ht.material,Ce=ht.group;if(it.side===ln&&gt.layers.test(X.layers)){const It=it.side;it.side=Qt,it.needsUpdate=!0,Fl(gt,q,X,nn,it,Ce),it.side=It,it.needsUpdate=!0,Ne=!0}}Ne===!0&&(C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe))}x.setRenderTarget(be),x.setClearColor(P,D),De!==void 0&&(X.viewport=De),x.toneMapping=Ee}function Er(w,k,q){const X=k.isScene===!0?k.overrideMaterial:null;for(let G=0,oe=w.length;G<oe;G++){const ve=w[G],be=ve.object,Ee=ve.geometry,De=X===null?ve.material:X,Ne=ve.group;be.layers.test(q.layers)&&Fl(be,k,q,Ee,De,Ne)}}function Fl(w,k,q,X,G,oe){w.onBeforeRender(x,k,q,X,G,oe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,k,q,X,w,oe),G.transparent===!0&&G.side===ln&&G.forceSinglePass===!1?(G.side=Qt,G.needsUpdate=!0,x.renderBufferDirect(q,k,X,G,w,oe),G.side=Qn,G.needsUpdate=!0,x.renderBufferDirect(q,k,X,G,w,oe),G.side=ln):x.renderBufferDirect(q,k,X,G,w,oe),w.onAfterRender(x,k,q,X,G,oe)}function Tr(w,k,q){k.isScene!==!0&&(k=qe);const X=Ie.get(w),G=h.state.lights,oe=h.state.shadowsArray,ve=G.state.version,be=Se.getParameters(w,G.state,oe,k,q),Ee=Se.getProgramCacheKey(be);let De=X.programs;X.environment=w.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(w.isMeshStandardMaterial?W:T).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Ze),De=new Map,X.programs=De);let Ne=De.get(Ee);if(Ne!==void 0){if(X.currentProgram===Ne&&X.lightsStateVersion===ve)return Bl(w,be),Ne}else be.uniforms=Se.getUniforms(w),w.onBeforeCompile(be,x),Ne=Se.acquireProgram(be,Ee),De.set(Ee,Ne),X.uniforms=be.uniforms;const Re=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=K.uniform),Bl(w,be),X.needsLights=hf(w),X.lightsStateVersion=ve,X.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.lightProbe.value=G.state.probe,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.directionalShadowMap.value=G.state.directionalShadowMap,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotShadowMap.value=G.state.spotShadowMap,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMap.value=G.state.pointShadowMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Ne,X.uniformsList=null,Ne}function Ol(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=po.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Bl(w,k){const q=Ie.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function uf(w,k,q,X,G){k.isScene!==!0&&(k=qe),C.resetTextureUnits();const oe=k.fog,ve=X.isMeshStandardMaterial?k.environment:null,be=M===null?x.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Nt,Ee=(X.isMeshStandardMaterial?W:T).get(X.envMap||ve),De=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ne=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!q.morphAttributes.position,rt=!!q.morphAttributes.normal,ht=!!q.morphAttributes.color;let gt=_i;X.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(gt=x.toneMapping);const nn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,it=nn!==void 0?nn.length:0,Ce=Ie.get(X),It=h.state.lights;if(Y===!0&&(te===!0||w!==I)){const fn=w===I&&X.id===R;K.setState(X,w,fn)}let st=!1;X.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==It.state.version||Ce.outputColorSpace!==be||G.isBatchedMesh&&Ce.batching===!1||!G.isBatchedMesh&&Ce.batching===!0||G.isBatchedMesh&&Ce.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ce.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ce.instancing===!1||!G.isInstancedMesh&&Ce.instancing===!0||G.isSkinnedMesh&&Ce.skinning===!1||!G.isSkinnedMesh&&Ce.skinning===!0||G.isInstancedMesh&&Ce.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ce.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ce.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ce.instancingMorph===!1&&G.morphTexture!==null||Ce.envMap!==Ee||X.fog===!0&&Ce.fog!==oe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==K.numPlanes||Ce.numIntersection!==K.numIntersection)||Ce.vertexAlphas!==De||Ce.vertexTangents!==Ne||Ce.morphTargets!==Re||Ce.morphNormals!==rt||Ce.morphColors!==ht||Ce.toneMapping!==gt||Ce.morphTargetsCount!==it)&&(st=!0):(st=!0,Ce.__version=X.version);let Mn=Ce.currentProgram;st===!0&&(Mn=Tr(X,k,G));let Gi=!1,sn=!1,Qo=!1;const _t=Mn.getUniforms(),ii=Ce.uniforms;if(we.useProgram(Mn.program)&&(Gi=!0,sn=!0,Qo=!0),X.id!==R&&(R=X.id,sn=!0),Gi||I!==w){ce.reverseDepthBuffer?(me.copy(w.projectionMatrix),Op(me),Bp(me),_t.setValue(U,"projectionMatrix",me)):_t.setValue(U,"projectionMatrix",w.projectionMatrix),_t.setValue(U,"viewMatrix",w.matrixWorldInverse);const fn=_t.map.cameraPosition;fn!==void 0&&fn.setValue(U,de.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),I!==w&&(I=w,sn=!0,Qo=!0)}if(G.isSkinnedMesh){_t.setOptional(U,G,"bindMatrix"),_t.setOptional(U,G,"bindMatrixInverse");const fn=G.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),_t.setValue(U,"boneTexture",fn.boneTexture,C))}G.isBatchedMesh&&(_t.setOptional(U,G,"batchingTexture"),_t.setValue(U,"batchingTexture",G._matricesTexture,C),_t.setOptional(U,G,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",G._indirectTexture,C),_t.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",G._colorsTexture,C));const ea=q.morphAttributes;if((ea.position!==void 0||ea.normal!==void 0||ea.color!==void 0)&&Le.update(G,q,Mn),(sn||Ce.receiveShadow!==G.receiveShadow)&&(Ce.receiveShadow=G.receiveShadow,_t.setValue(U,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ii.envMap.value=Ee,ii.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(ii.envMapIntensity.value=k.environmentIntensity),sn&&(_t.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&df(ii,Qo),oe&&X.fog===!0&&he.refreshFogUniforms(ii,oe),he.refreshMaterialUniforms(ii,X,H,L,h.state.transmissionRenderTarget[w.id]),po.upload(U,Ol(Ce),ii,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(po.upload(U,Ol(Ce),ii,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(U,"center",G.center),_t.setValue(U,"modelViewMatrix",G.modelViewMatrix),_t.setValue(U,"normalMatrix",G.normalMatrix),_t.setValue(U,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const fn=X.uniformsGroups;for(let ta=0,ff=fn.length;ta<ff;ta++){const zl=fn[ta];B.update(zl,Mn),B.bind(zl,Mn)}}return Mn}function df(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function hf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,k,q){Ie.get(w.texture).__webglTexture=k,Ie.get(w.depthTexture).__webglTexture=q;const X=Ie.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const q=Ie.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,q=0){M=w,A=k,E=q;let X=!0,G=null,oe=!1,ve=!1;if(w){const Ee=Ie.get(w);if(Ee.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ee.__hasExternalTextures)C.rebindTextures(w,Ie.get(w.texture).__webglTexture,Ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Re=w.depthTexture;if(Ee.__boundDepthTexture!==Re){if(Re!==null&&Ie.has(Re)&&(w.width!==Re.image.width||w.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ve=!0);const Ne=Ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?G=Ne[k][q]:G=Ne[k],oe=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?G=Ie.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[q]:G=Ne,_.copy(w.viewport),S.copy(w.scissor),O=w.scissorTest}else _.copy(re).multiplyScalar(H).floor(),S.copy(pe).multiplyScalar(H).floor(),O=Fe;if(we.bindFramebuffer(U.FRAMEBUFFER,G)&&X&&we.drawBuffers(w,G),we.viewport(_),we.scissor(S),we.setScissorTest(O),oe){const Ee=Ie.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,q)}else if(ve){const Ee=Ie.get(w.texture),De=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.__webglTexture,q||0,De)}R=-1},this.readRenderTargetPixels=function(w,k,q,X,G,oe,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){we.bindFramebuffer(U.FRAMEBUFFER,be);try{const Ee=w.texture,De=Ee.format,Ne=Ee.type;if(!ce.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&q>=0&&q<=w.height-G&&U.readPixels(k,q,X,G,Ve.convert(De),Ve.convert(Ne),oe)}finally{const Ee=M!==null?Ie.get(M).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(w,k,q,X,G,oe,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){const Ee=w.texture,De=Ee.format,Ne=Ee.type;if(!ce.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-X&&q>=0&&q<=w.height-G){we.bindFramebuffer(U.FRAMEBUFFER,be);const Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(k,q,X,G,Ve.convert(De),Ve.convert(Ne),0);const rt=M!==null?Ie.get(M).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,rt);const ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fp(U,ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(Re),U.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,q=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-q),G=Math.floor(w.image.width*X),oe=Math.floor(w.image.height*X),ve=k!==null?k.x:0,be=k!==null?k.y:0;C.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ve,be,G,oe),we.unbindTexture()},this.copyTextureToTexture=function(w,k,q=null,X=null,G=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],k=arguments[2],G=arguments[3]||0,q=null);let oe,ve,be,Ee,De,Ne;q!==null?(oe=q.max.x-q.min.x,ve=q.max.y-q.min.y,be=q.min.x,Ee=q.min.y):(oe=w.image.width,ve=w.image.height,be=0,Ee=0),X!==null?(De=X.x,Ne=X.y):(De=0,Ne=0);const Re=Ve.convert(k.format),rt=Ve.convert(k.type);C.setTexture2D(k,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const ht=U.getParameter(U.UNPACK_ROW_LENGTH),gt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),nn=U.getParameter(U.UNPACK_SKIP_PIXELS),it=U.getParameter(U.UNPACK_SKIP_ROWS),Ce=U.getParameter(U.UNPACK_SKIP_IMAGES),It=w.isCompressedTexture?w.mipmaps[G]:w.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,be),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ee),w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,De,Ne,oe,ve,Re,rt,It.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,De,Ne,It.width,It.height,Re,It.data):U.texSubImage2D(U.TEXTURE_2D,G,De,Ne,oe,ve,Re,rt,It),U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,nn),U.pixelStorei(U.UNPACK_SKIP_ROWS,it),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ce),G===0&&k.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(w,k,q=null,X=null,G=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,w=arguments[2],k=arguments[3],G=arguments[4]||0);let oe,ve,be,Ee,De,Ne,Re,rt,ht;const gt=w.isCompressedTexture?w.mipmaps[G]:w.image;q!==null?(oe=q.max.x-q.min.x,ve=q.max.y-q.min.y,be=q.max.z-q.min.z,Ee=q.min.x,De=q.min.y,Ne=q.min.z):(oe=gt.width,ve=gt.height,be=gt.depth,Ee=0,De=0,Ne=0),X!==null?(Re=X.x,rt=X.y,ht=X.z):(Re=0,rt=0,ht=0);const nn=Ve.convert(k.format),it=Ve.convert(k.type);let Ce;if(k.isData3DTexture)C.setTexture3D(k,0),Ce=U.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)C.setTexture2DArray(k,0),Ce=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const It=U.getParameter(U.UNPACK_ROW_LENGTH),st=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Mn=U.getParameter(U.UNPACK_SKIP_PIXELS),Gi=U.getParameter(U.UNPACK_SKIP_ROWS),sn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ee),U.pixelStorei(U.UNPACK_SKIP_ROWS,De),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ne),w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ce,G,Re,rt,ht,oe,ve,be,nn,it,gt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,G,Re,rt,ht,oe,ve,be,nn,gt.data):U.texSubImage3D(Ce,G,Re,rt,ht,oe,ve,be,nn,it,gt),U.pixelStorei(U.UNPACK_ROW_LENGTH,It),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,sn),G===0&&k.generateMipmaps&&U.generateMipmap(Ce),we.unbindTexture()},this.initRenderTarget=function(w){Ie.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){A=0,E=0,M=null,we.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===fl?"display-p3":"srgb",t.unpackColorSpace=Qe.workingColorSpace===zo?"display-p3":"srgb"}}class vl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new vl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $_ extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new F;class dr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new dr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dt extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ss;const Gs=new F,rs=new F,os=new F,as=new Be,Ws=new Be,_h=new ze,Xr=new F,qs=new F,jr=new F,Ou=new Be,La=new Be,Bu=new Be;class kt extends pt{constructor(e=new Dt){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vh(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new dr(i,3,0,!1)),ss.setAttribute("uv",new dr(i,2,3,!1))}this.geometry=ss,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),_h.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-os.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Yr(Xr.set(-.5,-.5,0),os,o,rs,s,r),Yr(qs.set(.5,-.5,0),os,o,rs,s,r),Yr(jr.set(.5,.5,0),os,o,rs,s,r),Ou.set(0,0),La.set(1,0),Bu.set(1,1);let a=e.ray.intersectTriangle(Xr,qs,jr,!1,Gs);if(a===null&&(Yr(qs.set(-.5,.5,0),os,o,rs,s,r),La.set(0,1),a=e.ray.intersectTriangle(Xr,jr,qs,!1,Gs),a===null))return;const c=e.ray.origin.distanceTo(Gs);c<e.near||c>e.far||t.push({distance:c,point:Gs.clone(),uv:gn.getInterpolation(Gs,Xr,qs,jr,Ou,La,Bu,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(n,e,t,i,s,r){as.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ws.x=r*as.x-s*as.y,Ws.y=s*as.x+r*as.y):Ws.copy(as),n.copy(e),n.x+=Ws.x,n.y+=Ws.y,n.applyMatrix4(_h)}const zu=new F,ku=new tt,Vu=new tt,K_=new F,Hu=new ze,$r=new F,Ia=new Nn,Gu=new ze,Da=new ko;class J_ extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gl,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$r),this.boundingBox.expandByPoint($r)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$r),this.boundingSphere.expandByPoint($r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(s),e.ray.intersectsSphere(Ia)!==!1&&(Gu.copy(s).invert(),Da.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&Da.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Da)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;ku.fromBufferAttribute(s.attributes.skinIndex,e),Vu.fromBufferAttribute(s.attributes.skinWeight,e),zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Vu.getComponent(r);if(o!==0){const a=ku.getComponent(r);Hu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(K_.copy(zu).applyMatrix4(Hu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class xh extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mh extends wt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Lt,u=Lt,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wu=new ze,Z_=new ze;class _l{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Z_;Wu.multiplyMatrices(a,t[r]),Wu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new _l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Mh(t,e,e,vn,An);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xh),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=i[s];e.boneInverses.push(a.toArray())}return e}}class Uc extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cs=new ze,qu=new ze,Kr=[],Xu=new Cn,Q_=new ze,Xs=new Ke,js=new Nn;class yh extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Q_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cs),Xu.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(Xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cs),js.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(i),e.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),qu.multiplyMatrices(i,cs),Xs.matrixWorld=qu,Xs.raycast(e,Kr);for(let o=0,a=Kr.length;o<a;o++){const c=Kr[o];c.instanceId=r,c.object=this,t.push(c)}Kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mh(new Float32Array(s*this.count),s,this.count,ll,An));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class xl extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Co=new F,Po=new F,ju=new ze,Ys=new ko,Jr=new Nn,Ua=new F,Yu=new F;class Ml extends pt{constructor(e=new tn,t=new xl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Co.fromBufferAttribute(t,s-1),Po.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Co.distanceTo(Po);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;ju.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,h=g-1;v<h;v+=l){const m=u.getX(v),b=u.getX(v+1),x=Zr(this,e,Ys,c,m,b);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(g-1),h=u.getX(p),m=Zr(this,e,Ys,c,v,h);m&&t.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,h=g-1;v<h;v+=l){const m=Zr(this,e,Ys,c,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=Zr(this,e,Ys,c,g-1,p);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zr(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),Po.fromBufferAttribute(o,r),t.distanceSqToSegment(Co,Po,Ua,Yu)>i)return;Ua.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ua);if(!(c<e.near||c>e.far))return{distance:c,point:Yu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const $u=new F,Ku=new F;class bh extends Ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$u.fromBufferAttribute(t,s),Ku.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$u.distanceTo(Ku);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ex extends Ml{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Sh extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ju=new ze,Nc=new ko,Qr=new Nn,eo=new F;class tx extends pt{constructor(e=new tn,t=new Sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Ju.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(Ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,v=p;g<v;g++){const h=l.getX(g);eo.fromBufferAttribute(d,h),Zu(eo,h,c,s,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,v=p;g<v;g++)eo.fromBufferAttribute(d,g),Zu(eo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zu(n,e,t,i,s,r,o){const a=Nc.distanceSqToPoint(n);if(a<t){const c=new F;Nc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class xr extends wt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Go extends tn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new F,u=new Be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hr extends tn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new F,f=new F,p=[],g=[],v=[],h=[];for(let m=0;m<=i;m++){const b=[],x=m/i;let y=0;m===0&&o===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const E=A/t;d.x=-e*Math.cos(s+E*r)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),h.push(E+y,1-x),b.push(l++)}u.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){const x=u[m][b+1],y=u[m][b],A=u[m+1][b],E=u[m+1][b+1];(m!==0||o>0)&&p.push(x,y,E),(m!==i-1||c<Math.PI)&&p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mr extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fn extends Mr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class nx extends en{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xi extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function to(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sx(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Qu(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function Eh(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}class yr{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){const a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rx extends yr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ql:r=e,a=2*t-i;break;case Xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:o=e,c=2*i-t;break;case Xl:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,h=v*g,m=-f*h+2*f*v-f*g,b=(1+f)*h+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-p)*h+(1.5+p)*v+.5*g,y=p*h-p*v;for(let A=0;A!==a;++A)r[A]=m*o[u+A]+b*o[l+A]+x*o[c+A]+y*o[d+A];return r}}class ox extends yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}}class ax extends yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class On{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ax(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ox(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ix(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===na,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const d=a*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){const v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=lr;class Ns extends On{constructor(e,t,i){super(e,t,i)}}Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=cr;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Th extends On{}Th.prototype.ValueTypeName="color";class Ps extends On{}Ps.prototype.ValueTypeName="number";class cx extends yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Ls extends On{InterpolantFactoryMethodLinear(e){return new cx(this.times,this.values,this.getValueSize(),e)}}Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends On{constructor(e,t,i){super(e,t,i)}}Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=cr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends On{}Is.prototype.ValueTypeName="vector";class lx{constructor(e="",t=-1,i=[],s=op){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(dx(i[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(On.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=sx(c);c=Qu(c,1,u),l=Qu(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ps(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const d=u[1];let f=s[d];f||(s[d]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,f,p,g,v){if(p.length!==0){const h=[],m=[];Eh(p,h,m,g),h.length!==0&&v.push(new d(f,h,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const f=l[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)p[f[g].morphTargets[v]]=-1;for(const v in p){const h=[],m=[];for(let b=0;b!==f[g].morphTargets.length;++b){const x=f[g];h.push(x.time),m.push(x.morphTarget===v?1:0)}s.push(new Ps(".morphTargetInfluence["+v+"]",h,m))}c=p.length*o}else{const p=".bones["+t[d].name+"]";i(Is,p+".position",f,"pos",s),i(Ls,p+".quaternion",f,"rot",s),i(Is,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function ux(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ps;case"vector":case"vector2":case"vector3":case"vector4":return Is;case"color":return Th;case"quaternion":return Ls;case"bool":case"boolean":return Ns;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function dx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ux(n.type);if(n.times===void 0){const t=[],i=[];Eh(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const gi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ah{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const hx=new Ah;class Os{constructor(e){this.manager=e!==void 0?e:hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class fx extends Error{constructor(e,t){super(e),this.response=t}}class wh extends Os{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:i,onError:s});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:i,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Wn[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let v=0;const h=new ReadableStream({start(m){b();function b(){d.read().then(({done:x,value:y})=>{if(x)m.close();else{v+=y.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let E=0,M=u.length;E<M;E++){const R=u[E];R.onProgress&&R.onProgress(A)}m.enqueue(y),b()}},x=>{m.error(x)})}}});return new Response(h)}else throw new fx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{gi.add(e,l);const u=Wn[e];delete Wn[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Wn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Wn[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class px extends Os{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ur("img");function c(){u(),gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class mx extends Os{constructor(e){super(e)}load(e,t,i,s){const r=new wt,o=new px(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Wo extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Rh extends Wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new ze,ed=new F,td=new F;class yl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gx extends yl{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ch extends Wo{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const nd=new ze,$s=new F,Fa=new F;class vx extends yl{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),i.position.copy($s),Fa.copy(i.position),Fa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Fa),i.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),nd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd)}}class bl extends Wo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _x extends yl{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sl extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new _x}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class xx extends Os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(e,c),r.manager.itemStart(e)}}const El="\\[\\]\\.:\\/",Mx=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",yx="[^"+El.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Sx=/(WCOD+)?/.source.replace("WCOD",yx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Ax=new RegExp("^"+bx+Sx+Ex+Tx+"$"),wx=["material","materials","bones","map"];class Rx{constructor(e,t,i){const s=i||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class at{constructor(e,t,i){this.path=t,this.parsedPath=i||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,i):new at(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(e){const t=Ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=Rx;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Cx extends bh{constructor(e=10,t=10,i=4473924,s=8947848){i=new Te(i),s=new Te(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const v=f===r?i:s;v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3}const u=new tn;u.setAttribute("position",new Ut(c,3)),u.setAttribute("color",new Ut(l,3));const d=new xl({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);function id(n,e){if(e===ap)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Lc||e===Qd){let t=n.getIndex();if(t===null){const o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Lc)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class Px extends Os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Hx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new $x(t)})}load(e,t,i,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=rr.extractUrlBase(e);o=rr.resolveURL(l,this.path)}else o=rr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ph){try{o[Ye.KHR_BINARY_GLTF]=new Kx(e)}catch(d){s&&s(d);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new lM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case Ye.KHR_MATERIALS_UNLIT:o[d]=new Dx;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[d]=new Jx(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[d]=new Zx;break;case Ye.KHR_MESH_QUANTIZATION:o[d]=new Qx;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function Lx(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ix{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Te(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Nt);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Sl(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bl(u),l.distance=d;break;case"spot":l=new Ch(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}}class Dx{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,i){const s=[];e.color=new Te(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}}class Ux{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Nx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}}class Fx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ox{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Bx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class zx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class kx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}}class Vx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Hx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}}class Gx{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Wx{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class qx{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Xx{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=i.textureLoader;if(a.uri){const l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class jx{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=i.textureLoader;if(a.uri){const l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Yx{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,s.mode,s.filter),p})})}else return null}}class $x{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const l of s.primitives)if(l.mode!==mn.TRIANGLES&&l.mode!==mn.TRIANGLE_STRIP&&l.mode!==mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,p=[];for(const g of d){const v=new ze,h=new F,m=new Un,b=new F(1,1,1),x=new yh(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(h,m,b));for(const y in c)if(y==="_COLOR_0"){const A=c[y];x.instanceColor=new Uc(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Ph="glTF",Ks=12,sd={JSON:1313821514,BIN:5130562};class Kx{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ks),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ph)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ks,r=new DataView(e,Ks);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===sd.JSON){const l=new Uint8Array(e,Ks+o,a);this.content=i.decode(l)}else if(c===sd.BIN){const l=Ks+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Jx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const d=Fc[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=Fc[u]||u.toLowerCase();if(o[u]!==void 0){const f=i.accessors[e.attributes[u]],p=Ms[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const v=p.attributes[g],h=c[g];h!==void 0&&(v.normalized=h)}d(p)},a,l,Nt,f)})})}}class Zx{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Qx{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}}class Lh extends yr{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(i-t)/u,f=d*d,p=f*d,g=e*l,v=g-l,h=-2*p+3*f,m=p-f,b=1-h,x=m-f+d;for(let y=0;y!==a;y++){const A=o[v+y+a],E=o[v+y+c]*u,M=o[g+y+a],R=o[g+y]*u;r[y]=b*A+x*E+h*M+m*R}return r}}const eM=new Un;class tM extends Lh{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return eM.fromArray(r).normalize().toArray(r),r}}const mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rd={9728:Lt,9729:un,9984:Gd,9985:oo,9986:er,9987:Yn},od={33071:mi,33648:Eo,10497:zi},Oa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nM={CUBICSPLINE:void 0,LINEAR:lr,STEP:cr},Ba={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Mr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),n.DefaultMaterial}function Pi(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sM(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];if(i){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(f)}if(s){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(f)}if(r){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function rM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oM(n){let e;const t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+za(t.attributes):e=n.indices+":"+za(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+za(n.targets[i]);return e}function za(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Oc(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const cM=new ze;class lM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new mx(this.options.manager):this.textureLoader=new xx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Pi(r,a,s),jn(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){i.load(rr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Oa[s.type],a=Ms[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new $t(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Oa[s.type],l=Ms[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,h;if(p&&p!==d){const m=Math.floor(f/p),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let x=t.cache.get(b);x||(v=new l(a,m*p,s.count*p/u),x=new vh(v,p/u),t.cache.add(b,x)),h=new dr(x,c,f%p/u,g)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),h=new $t(v,c,g);if(s.sparse!==void 0){const m=Oa.SCALAR,b=Ms[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new b(o[1],x,s.sparse.count*m),E=new l(o[2],y,s.sparse.count*c);a!==null&&(h=new $t(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let M=0,R=A.length;M<R;M++){const I=A[M];if(h.setX(I,E[M*c]),c>=2&&h.setY(I,E[M*c+1]),c>=3&&h.setZ(I,E[M*c+2]),c>=4&&h.setW(I,E[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=rd[f.magFilter]||un,u.minFilter=rd[f.minFilter]||Yn,u.wrapS=od[f.wrapS]||zi,u.wrapT=od[f.wrapT]||zi,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){const h=new wt(v);h.needsUpdate=!0,f(h)}),t.load(rr.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),jn(d,o),d.userData.mimeType=o.mimeType||aM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let c=this.cache.get(a);c||(c=new Sh,en.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let c=this.cache.get(a);c||(c=new xl,en.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Mr}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){const d=s[Ye.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Nt),a.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Tt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);const u=r.alphaMode||Ba.OPAQUE;if(u===Ba.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ba.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==At&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==At&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==At){const d=r.emissiveFactor;a.emissive=new Te().setRGB(d[0],d[1],d[2],Nt)}return r.emissiveTexture!==void 0&&o!==At&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),jn(d,r),t.associations.set(d,{materials:e}),r.extensions&&Pi(s,d,r),d})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ad(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=oM(l),d=s[u];if(d)o.push(d.promise);else{let f;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ad(new tn,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?iM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,g=u.length;p<g;p++){const v=u[p],h=o[p];let m;const b=l[p];if(h.mode===mn.TRIANGLES||h.mode===mn.TRIANGLE_STRIP||h.mode===mn.TRIANGLE_FAN||h.mode===void 0)m=r.isSkinnedMesh===!0?new J_(v,b):new Ke(v,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),h.mode===mn.TRIANGLE_STRIP?m.geometry=id(m.geometry,Qd):h.mode===mn.TRIANGLE_FAN&&(m.geometry=id(m.geometry,Lc));else if(h.mode===mn.LINES)m=new bh(v,b);else if(h.mode===mn.LINE_STRIP)m=new Ml(v,b);else if(h.mode===mn.LINE_LOOP)m=new ex(v,b);else if(h.mode===mn.POINTS)m=new tx(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(m.geometry.morphAttributes).length>0&&rM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),jn(m,r),h.extensions&&Pi(s,m,h),t.assignFinalMaterial(m),d.push(m)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Pi(s,d[0],r),d[0];const f=new nt;r.extensions&&Pi(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(Up.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Vo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const d=o[l];if(d){a.push(d);const f=new ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _l(a,c)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){const p=s.channels[d],g=s.samplers[p.sampler],v=p.target,h=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",h)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const f=d[0],p=d[1],g=d[2],v=d[3],h=d[4],m=[];for(let b=0,x=f.length;b<x;b++){const y=f[b],A=p[b],E=g[b],M=v[b],R=h[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const I=i._createAnimationTracks(y,A,E,M,R);if(I)for(let _=0;_<I.length;_++)m.push(I[_])}return new lx(r,void 0,m)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,cM)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new xh:l.length>1?u=new nt:l.length===1?u=l[0]:u=new pt,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),jn(u,r),r.extensions&&Pi(i,u,r),r.matrix!==void 0){const d=new ze;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new nt;i.name&&(r.name=s.createUniqueName(i.name)),jn(r,i),i.extensions&&Pi(t,r,i);const o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);const l=u=>{const d=new Map;for(const[f,p]of s.associations)(f instanceof en||f instanceof wt)&&d.set(f,p);return u.traverse(f=>{const p=s.associations.get(f);p!=null&&d.set(f,p)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];ui[r.path]===ui.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ui[r.path]){case ui.weights:l=Ps;break;case ui.rotation:l=Ls;break;case ui.position:case ui.scale:l=Is;break;default:switch(i.itemSize){case 1:l=Ps;break;case 2:case 3:default:l=Is;break}break}const u=s.interpolation!==void 0?nM[s.interpolation]:lr,d=this._getArrayFromAccessor(i);for(let f=0,p=c.length;f<p;f++){const g=new l(c[f]+"."+ui[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Oc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Ls?tM:Lh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uM(n,e,t){const i=e.attributes,s=new Cn;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){const u=Oc(Ms[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new F,c=new F;for(let l=0,u=r.length;l<u;l++){const d=r[l];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const v=Oc(Ms[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;const o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ad(n,e,t){const i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(const o in i){const a=Fc[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return Qe.workingColorSpace!==Nt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),jn(n,e),uM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sM(n,e.targets,t):n})}function dM(n){const e=new Map,t=new Map,i=n.clone();return Ih(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Ih(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Ih(n.children[i],e.children[i],t)}const mo=globalThis.__FICHIERS__,cd=n=>{if(!mo)return n;const e=n.replace(/^\.\//,""),t=Object.keys(mo).find(i=>e===i||e.endsWith("/"+i));return t?mo[t]:n};class hM{constructor(e){Zt(this,"templates",new Map);Zt(this,"clips",new Map);Zt(this,"placeholders",new Map);Zt(this,"loader",new Px(mo?(()=>{const e=new Ah;return e.setURLModifier(cd),e})():void 0));this.baseUrl=e}setPlaceholder(e,t){this.placeholders.set(e,t)}async load(){const e=[];let t;try{const i=await fetch(cd(`${this.baseUrl}manifest.json`));if(!i.ok)return e;t=await i.json()}catch{return e}return await Promise.all(Object.entries(t.models??{}).map(async([i,s])=>{try{const r=await this.loader.loadAsync(`${this.baseUrl}${s.file}`),o=r.scene;o.scale.setScalar(s.scale??1),o.rotation.y=s.rotY??0,o.traverse(c=>{const l=c;if(!l.isMesh)return;const u=Array.isArray(l.material)?l.material:[l.material];for(const d of u){const f=d.map;f&&(f.magFilter=Lt,f.minFilter=Lt,f.needsUpdate=!0)}});const a=new nt;a.add(o),this.templates.set(i,a),this.clips.set(i,r.animations??[]),e.push(i)}catch(r){console.warn(`Modèle « ${i} » introuvable ou illisible, forme simple conservée.`,r)}})),e}animations(e){return this.clips.get(e)??[]}has(e){return this.templates.has(e)}create(e){const t=this.templates.get(e);if(t)return dM(t);const i=this.placeholders.get(e);if(i)return i();const s=new Ke(new Pn(.8,.8,.8),new Mr({color:16711935}));return s.position.y=.4,s}}function fM(n,e,t,i={}){const s=new Y_({canvas:n,antialias:!1,powerPreference:"low-power"});s.setPixelRatio(Math.min(window.devicePixelRatio,1.5));const r=new $_;r.background=new Te(i.background??1909552);const o=new Vo(-1,1,1,-1,.1,200),a=(e-1)/2,c=(t-1)/2;if(o.position.set(a+20,22,c+20),o.lookAt(a,0,c),i.lights!==!1){r.add(new Rh(16777215,3359829,1.1));const d=new Sl(16777215,1.2);d.position.set(6,12,4),r.add(d)}if(i.floor!==!1){const d=new Ke(new Yt(e+4,t+4),new Mr({color:2765122}));d.rotation.x=-Math.PI/2,d.position.set(a,-.01,c),r.add(d);const f=new Cx(Math.max(e,t)+4,Math.max(e,t)+4,4477034,3489106);f.position.set(a+(Math.max(e,t)%2===0?.5:0),0,c+(Math.max(e,t)%2===0?.5:0)),r.add(f)}const l=Math.max(e,t)*.75+2;function u(){const d=n.clientWidth||800,f=n.clientHeight||600;s.setSize(d,f,!1);const p=d/f;o.left=-l*p,o.right=l*p,o.top=l,o.bottom=-l,o.updateProjectionMatrix()}return u(),{scene:r,camera:o,renderer:s,render:()=>s.render(r,o),resize:u}}const pM=9,ti=30,Tn=1/ti,mM=22,ld=9,gM=14,Dh=4,vM=10,_M=5,ls=4.5,ka=9.5,xM=1.5,Fi=5,Uh=5,MM=1.6,yM=.8,ud=8,Lo=6,dd="reload",qo={zombie:{vitesse:1.25,min:5,max:8,balance:.3},squelette:{vitesse:1.6,min:6,max:12,balance:.4},fantome:{vitesse:1.4,min:7,max:12,balance:.6},"chauve-souris":{vitesse:2.6,min:2,max:4,balance:.7},araignee:{vitesse:2.2,min:3,max:5,balance:.5},loup:{vitesse:3,min:4,max:6,balance:.55},chien:{vitesse:2.7,min:3,max:5,balance:.55},cochon:{vitesse:1.9,min:4,max:7,balance:.35},citrouille:{vitesse:1.8,min:4,max:7,balance:.4},ours:{vitesse:1.5,min:6,max:10,balance:.3},hyene:{vitesse:2.4,min:4,max:6,balance:.6},lutin:{vitesse:2,min:3,max:6,balance:.6},epouvantail:{vitesse:1.1,min:6,max:10,balance:.25},sorciere:{vitesse:2.3,min:4,max:8,balance:.8},"homme-citrouille":{vitesse:1.4,min:5,max:8,balance:.35},renne:{vitesse:2.6,min:5,max:8,balance:.4},"pere-noel":{vitesse:.9,min:8,max:40,balance:.2},poulpe:{vitesse:.8,min:8,max:40,balance:.15},golem:{vitesse:.7,min:8,max:40,balance:.1},emetteur:{vitesse:0,min:8,max:40,balance:0},geant:{vitesse:1,min:8,max:40,balance:.25},momie:{vitesse:.9,min:8,max:40,balance:.2},choix:{vitesse:0,min:4,max:12,balance:0},"potion-sang":{vitesse:0,min:4,max:7,balance:0},"potion-gel":{vitesse:0,min:4,max:7,balance:0}},bM=.18,SM=9,EM=5,fr=[{id:"tranquille",mpm:10,vitesse:.3,points:1,charges:1},{id:"normal",mpm:20,vitesse:.68,points:2,charges:1},{id:"rapide",mpm:30,vitesse:1,points:3,charges:2},{id:"cauchemar",mpm:45,vitesse:1.5,points:5,charges:2}],or=n=>n.choixDe===void 0&&!n.potion;function vt(n){n.graine=n.graine+1831565813|0;let e=n.graine;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Io(n,e){const t=Array.from({length:e},(i,s)=>s);for(let i=e-1;i>0;i--){const s=Math.floor(vt(n)*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}function TM(n,e=fr[1]){const t={niveau:n,rythme:e,tick:0,phase:"jeu",ennemis:[],cible:null,vies:Fi,balles:Lo,recharge:0,recharges:0,score:0,serie:0,meilleureSerie:0,justes:0,erreurs:0,mots:0,reponsesJustes:0,reponsesFausses:0,ticksActifs:0,vague:-1,aVenir:0,chefAVenir:!1,attente:Uh*ti,entreVagues:!0,gel:0,scenette:0,distance:0,cachettes:[],cachetteSuivante:0,cachetteEnCours:null,attenteEscorte:0,renforts:0,attenteRenfort:0,potionFaite:!1,potions:0,retourQuart:0,vus:[],journal:[],evenements:[],graine:n.graine|0,paquet:[],curseur:0,paquetChef:[],curseurChef:0,curseurQuestion:0,prochainId:1};return t.paquet=Io(t,n.mots.length),t.paquetChef=Io(t,n.expressions.length),n.trajet&&(t.attente=CM*ti,t.evenements.push({t:"trajet",quoi:n.trajet})),Nh(t,0),t}const Xo=n=>n.niveau.vagues[n.vague],In=n=>Math.max(1,Math.round(n*ti)),Bc=n=>1+Math.min(3,Math.floor(n/3));function AM(n){const e=hn(n.mot);return e.length>=4&&!hn(n.def).includes(e)}function pi(n,e,t=[],i=()=>!0){const s=qo[e],r=n.niveau.mots,o=new Set([...n.ennemis.map(l=>l.cle[0]),...t.map(l=>l[0])]),a=new Set([...n.ennemis.map(l=>l.cle),...t]),c=[l=>l.length>=s.min&&l.length<=s.max&&!o.has(l[0]),l=>!o.has(l[0]),()=>!0];for(const l of c)for(let u=0;u<r.length;u++){const d=(n.curseur+u)%r.length,f=r[n.paquet[d]],p=hn(f.mot);if(!(a.has(p)||!i(f)||!l(p)))return[n.paquet[d],n.paquet[n.curseur]]=[n.paquet[n.curseur],n.paquet[d]],n.curseur=(n.curseur+1)%r.length,n.curseur===0&&(n.paquet=Io(n,r.length)),f}return r[0]}function no(n,e){var s;const t=(((s=Xo(n))==null?void 0:s.vitesse)??1)*n.rythme.vitesse,i=qo[e.sorte].vitesse>2?.75:1;return In((5+vt(n)*7)*i/t)}function us(n,e,t,i=0,s=!1,r=0){var b;const o=Xo(n),a=i>0,c=(vt(n)*2-1)*(a?.3:.7),l=(!!(o!=null&&o.deFace)||!!(o!=null&&o.regard))&&!a&&!s,u=!!(o!=null&&o.tombes)&&!a&&!s&&r===0;u&&(s=!0);const d=a||s?c:l?(vt(n)*2-1)*1.2:(r||(vt(n)<.5?-1:1))*(1.7+vt(n)*.5),f=e==="poulpe"||e==="emetteur"||e==="golem";f&&(s=!0);let p=e==="emetteur"?9:e==="golem"?ud+2:f?ud:a?7:u?ls+vt(n)*(ka-ls):s?3.6+vt(n)*1.4:ls+vt(n)*(ka-ls),g=c;if(!a&&(!s||u)){const x=n.ennemis.filter(or);let y=-1;for(let A=0;A<4;A++){const E=A?(vt(n)*2-1)*.7:c,M=A?ls+vt(n)*(ka-ls):p,R=x.reduce((I,_)=>Math.min(I,Math.hypot((_.x0-E)*3.4,_.dPoste-M)),99);R>y&&(y=R,g=E,p=M)}}const v=n.cachetteEnCours;n.cachetteEnCours=null,v&&(g=v[0],p=Math.max(3.6,(v[1]-n.distance)*Mt));const h=s?p:a?mM:Math.max(p+Dh,l?11.5+vt(n)*4:ld+vt(n)*(gM-ld)),m={id:n.prochainId++,sorte:e,mot:t,cle:hn(t.mot),fait:0,x:v?v[0]:u?g:d,x0:g,xSortie:v?v[0]:u?g:d,dSortie:h,d:h,dPoste:p,vitesse:qo[e].vitesse*((o==null?void 0:o.vitesse)??1)*n.rythme.vitesse,phase:vt(n)*Math.PI*2,mode:s?"surgit":"sortie",depuis:0,attente:0,...a?{chef:{coups:i,total:i,question:null,...(b=o==null?void 0:o.chef)!=null&&b.vicieux?{vicieux:!0}:{}}}:{},...s&&!a?{surprise:!0}:{},...v||u?{cache:!0}:{}};return n.ennemis.push(m),n.evenements.push(s?{t:"surgit",id:m.id}:{t:"apparition",id:m.id}),m}function Nh(n,e){const t=n.niveau.vagues[e];if(n.cachettes=[],n.cachetteSuivante=0,!(t!=null&&t.surprises))return;const[i,s]=pr(n.niveau,e);let r=Math.max(i,n.distance)+3;const o=Math.round(t.nombre*t.surprises),a=Math.min(Math.max(3,Fh*(t.intervalle/n.rythme.vitesse)),Math.max(4,s-r-1.5)/(o*1.3));for(let c=0;c<o;c++)r+=a*(.7+vt(n)*.6),n.cachettes.push([(vt(n)*2-1)*.85,r]);n.evenements.push({t:"cachettes",places:n.cachettes.map(([c,l])=>[c,l-n.distance])})}const Mt=1/.6,Fh=1,wM=1.4,RM=2.5,zc=n=>n==="poulpe"||n==="golem",CM=9,hd=22,Do=2.5,Oh=3,PM=6.5;function kc(n){var e;return n.phase!=="jeu"?0:ys(n)?n.niveau.trajet==="voiture"&&n.attente<=Do*ti?hd*(n.attente/(Do*ti))**1.5:hd:n.distance>=Vc(n)-1e-6||n.entreVagues&&n.retourQuart>0?0:n.entreVagues?wM:n.scenette>0||n.ennemis.some(t=>t.chef)||(e=n.niveau.vagues[n.vague])!=null&&e.regard?0:wl(n)?RM:n.ennemis.some(or)?0:Fh}const ys=n=>n.entreVagues&&n.vague<0&&!!n.niveau.trajet&&n.attente>0;function Al(n){const e=[0];for(const t of n)e.push(e[e.length-1]+t.longueur);return e}const LM=n=>Al(n.plan)[n.plan.length];function fd(n,e){var t;for(let i=e;i>=0;i--){const s=(t=n.vagues[i])==null?void 0:t.lieu;if(s!==void 0)return s}return 0}function pr(n,e){var l;const t=Al(n.plan),i=fd(n,e),s=n.plan[i].longueur,r=n.vagues.map((u,d)=>d).filter(u=>fd(n,u)===i),o=r.indexOf(e),a=r.length,c=(l=n.vagues[e])==null?void 0:l.jusqua;return[t[i]+s*o/a,c!==void 0?t[c+1]:t[i]+s*(o+1)/a]}function Vc(n){if(!n.entreVagues)return pr(n.niveau,n.vague)[1];const e=n.vague+1;return e<n.niveau.vagues.length?pr(n.niveau,e)[0]:LM(n.niveau)}function Bh(n,e){const t=Al(n.plan);for(let i=0;i<n.plan.length;i++)if(e<t[i+1])return i;return n.plan.length-1}const wl=n=>{var e;return!n.entreVagues&&((e=n.niveau.vagues[n.vague])==null?void 0:e.allure)==="fuite"};function IM(n){const e=n.vies<Fi?"sang":"gel",t=e==="sang"?"potion-sang":"potion-gel",i=pi(n,t),s=(vt(n)<.5?-1:1)*(.75+vt(n)*.2),r=4.5+vt(n)*2;n.ennemis.push({id:n.prochainId++,sorte:t,mot:i,cle:hn(i.mot),fait:0,x:s,x0:s,xSortie:s,dSortie:r,d:r,dPoste:r,vitesse:0,phase:0,mode:"rode",depuis:0,attente:0,potion:e,reste:In(SM/Math.max(.6,n.rythme.vitesse))}),n.evenements.push({t:"apparition",id:n.prochainId-1})}function DM(n){n.vague++;const e=Xo(n);if(!e){n.phase="gagne",n.evenements.push({t:"fin",gagne:!0});return}n.aVenir=e.nombre,n.chefAVenir=!!e.chef,n.entreVagues=!1,n.attente=e.regard?In(Oh):0,n.potionFaite=n.vague===0,n.evenements.push({t:"vague",n:n.vague+1}),e.scenette&&(n.scenette=In(pM),n.evenements.push({t:"scenette",scenette:e.scenette}))}function zh(n,e){const t=n.niveau.message??[];return t[Math.min(e,t.length-1)]??jo(n)}function jo(n){const e=n.niveau.expressions[n.paquetChef[n.curseurChef%n.paquetChef.length]];return n.curseurChef++,e}function UM(n,e){e.cle="",e.fait=0;const t=pi(n,"choix",[],AM),i=[t];for(;i.length<3;)i.push(pi(n,"choix",i.map(a=>hn(a.mot))));const s=Io(n,i.length),r=s.map(a=>i[a]),o={def:t.def,choix:r,bonne:s.indexOf(0)};e.chef.question=o,r.forEach((a,c)=>{n.ennemis.push({id:n.prochainId++,sorte:"choix",mot:a,cle:hn(a.mot),fait:0,x:e.x,x0:e.x0,xSortie:e.x,dSortie:e.d,d:e.d,dPoste:e.dPoste,vitesse:0,phase:0,mode:"rode",depuis:0,attente:0,choixDe:e.id,juste:c===o.bonne,decalage:(c-1)*.62})}),n.evenements.push({t:"question",id:e.id,question:o})}function pd(n,e){const t=e.chef;return t.coups--,t.question=null,n.ennemis=n.ennemis.filter(i=>i.choixDe!==e.id),n.evenements.push({t:"blesse",id:e.id,coups:t.coups}),t.coups<=0?!0:(e.mode="recul",e.depuis=0,t.ruse=!1,e.sorte==="emetteur"?(e.mode="rode",e.mot=zh(n,t.total-t.coups),e.cle=hn(e.mot.mot),e.fait=0):(t.total-t.coups)%2===1?UM(n,e):(e.mot=jo(n),e.cle=hn(e.mot.mot),e.fait=0),!1)}function gs(n,e){n.ennemis=n.ennemis.filter(t=>t!==e&&t.choixDe!==e.id),n.cible!==null&&!n.ennemis.some(t=>t.id===n.cible)&&(n.cible=null)}function md(n,e){n.vies--,n.serie=0,e.mode="recul",e.depuis=0,n.evenements.push({t:"morsure",id:e.id,vies:n.vies}),n.vies<=0&&(n.phase="perdu",n.evenements.push({t:"fin",gagne:!1}))}function NM(n,e){var s;if(e.depuis++,e.sorte==="emetteur"){e.mode="rode";return}const t=e.depuis*Tn,i=qo[e.sorte];switch(e.mode){case"surgit":e.chef?t>=1.2&&(e.mode="rode",e.depuis=0,e.attente=no(n,e)):e.cache?t>=.5&&(e.mode="rode",e.depuis=0,e.attente=no(n,e)):t>=.5&&(e.mode="menace",e.depuis=0,n.evenements.push({t:"menace",id:e.id}));break;case"sortie":{e.d-=(e.chef?_M:vM)*Tn;const r=Math.max(0,1-(e.dSortie-e.d)/Dh);e.x=e.x0+(e.xSortie-e.x0)*r*r,e.d<=e.dPoste&&(e.d=e.dPoste,e.x0=e.x,e.mode="rode",e.depuis=0,e.attente=no(n,e));break}case"rode":{const r=.6+e.vitesse*.35;if(e.x=Math.max(-1.05,Math.min(1.05,e.x0+i.balance*Math.sin(t*r*1.7))),e.d=e.dPoste+.7*Math.sin(t*r*1.1),(s=e.chef)!=null&&s.question)break;--e.attente<=0&&n.ennemis.filter(o=>o.mode==="menace"||o.mode==="charge").length<n.rythme.charges&&(e.mode="menace",e.depuis=0,n.evenements.push({t:"menace",id:e.id}));break}case"menace":t>=MM*(e.surprise?2.2:1)/Math.max(.5,n.rythme.vitesse)&&(e.mode="charge",e.depuis=0,e.surprise=!1);break;case"charge":if(zc(e.sorte)){t>=yM/Math.max(.5,n.rythme.vitesse)&&md(n,e);break}e.d-=(1.6+e.vitesse*.9)*Tn,e.x*=1-.6*Tn,e.d<=xM&&md(n,e);break;case"recul":e.d+=6*Tn,e.d>=e.dPoste&&(e.x0=Math.max(-.75,Math.min(.75,e.x)),e.dPoste=e.d,e.mode="rode",e.depuis=0,e.attente=no(n,e));break}}function FM(n){var t,i,s;if(n.phase!=="jeu")return;n.tick++,n.ennemis.some(or)&&n.ticksActifs++,n.gel>0&&n.gel--,n.retourQuart>0&&n.retourQuart--;const e=ys(n)?0:Math.min(kc(n)*Tn,Math.max(0,Vc(n)-n.distance));n.distance+=e;for(const r of[...n.ennemis])r.potion&&(r.d+=e*Mt*(wl(n)?1:-1),r.dPoste=r.d,r.d<-1&&gs(n,r));if(n.entreVagues)n.vague<0&&n.niveau.trajet==="voiture"&&n.attente===Math.round(Do*ti)+1&&n.evenements.push({t:"freine"}),--n.attente<=0&&n.distance>=Vc(n)-1e-6&&DM(n);else{const r=Xo(n);!n.potionFaite&&n.aVenir<=r.nombre/2&&!(n.scenette>0&&((t=r.scenette)!=null&&t.calme))&&(n.potionFaite=!0,IM(n)),n.scenette>0&&--n.scenette===0&&r.scenette&&(n.renforts=r.scenette.renforts,n.attenteRenfort=0,n.evenements.push({t:"scenette-fin",scenette:r.scenette})),n.renforts>0&&r.scenette&&--n.attenteRenfort<=0&&(us(n,"zombie",pi(n,"zombie"),0,!1,r.scenette.cote),n.renforts--,n.attenteRenfort=In(1.8/n.rythme.vitesse));const o=n.scenette>0&&!!((i=r.scenette)!=null&&i.calme);for(;!o&&n.cachetteSuivante<n.cachettes.length&&(n.cachettes[n.cachetteSuivante][1]-n.distance)*Mt<=PM;){n.cachetteEnCours=n.cachettes[n.cachetteSuivante++];const c=r.sortes[Math.floor(vt(n)*r.sortes.length)];us(n,c,pi(n,"araignee"),0,!0),n.aVenir--}const a=n.cachettes.length-n.cachetteSuivante;if((s=r.chef)!=null&&s.escorte&&n.ennemis.some(c=>c.chef)&&!n.ennemis.some(c=>c.escorte)&&--n.attenteEscorte<=0&&(us(n,r.chef.escorte,pi(n,r.chef.escorte)).escorte=!0,n.attenteEscorte=In(7/n.rythme.vitesse)),!o)if(n.aVenir>0||n.chefAVenir){if(!(n.aVenir>0&&n.aVenir<=a)){if(!(n.aVenir>0&&r.maxPresents&&n.ennemis.filter(or).length>=r.maxPresents)){if(--n.attente<=0){if(n.aVenir>0){const c=r.sortes[Math.floor(vt(n)*r.sortes.length)];n.vague>=1&&r.surprises===void 0&&!r.tombes&&vt(n)<bM?us(n,c,pi(n,"araignee"),0,!0):us(n,c,pi(n,c)),n.aVenir--}else us(n,r.chef.sorte,r.chef.sorte==="emetteur"?zh(n,0):jo(n),r.chef.coups),n.chefAVenir=!1,n.attenteEscorte=In(4/n.rythme.vitesse);n.attente=In(r.intervalle/n.rythme.vitesse)}}}}else!n.ennemis.some(or)&&n.scenette<=0&&n.renforts<=0&&(n.ennemis=n.ennemis.filter(c=>c.potion),n.cible=null,n.entreVagues=!0,n.evenements.push({t:"marche",vers:n.vague+2}),n.attente=n.vague+1>=n.niveau.vagues.length?1:Uh*ti,r.regard&&(n.retourQuart=In(Oh),n.attente=Math.max(n.attente,n.retourQuart)),Nh(n,n.vague+1))}for(const r of[...n.ennemis]){if(r.potion){--r.reste<=0&&gs(n,r);continue}if(!(r.choixDe!==void 0||n.gel>0)&&(NM(n,r),n.phase!=="jeu"))return}for(const r of n.ennemis){if(r.choixDe===void 0)continue;const o=n.ennemis.find(a=>a.id===r.choixDe);o&&(r.x=o.x+(r.decalage??0),r.d=o.d)}}function OM(n,e){var r;if(n.phase!=="jeu")return!1;const t=hn(e);if(t.length!==1)return!1;if(n.journal.push([n.tick,t]),n.balles<=0)return dd[n.recharge]!==t?Va(n,t):(n.justes++,++n.recharge>=dd.length&&(n.balles=Lo,n.recharge=0,n.recharges++,n.evenements.push({t:"recharge"})),!0);let i=n.cible===null?void 0:n.ennemis.find(o=>o.id===n.cible);if(i){if(i.cle[i.fait]!==t)return Va(n,t)}else{n.cible=null;for(const o of n.ennemis)o.cle[0]===t&&(!i||o.d<i.d)&&(i=o);if(!i)return Va(n,t);n.cible=i.id}if(i.fait++,n.justes++,n.score+=10*Bc(n.serie)*n.rythme.points,n.evenements.push({t:"tir",id:i.choixDe??i.id}),(r=i.chef)!=null&&r.vicieux&&!i.chef.ruse&&i.fait===Math.ceil(i.cle.length/2))return i.chef.ruse=!0,i.mot=jo(n),i.cle=hn(i.mot.mot),i.fait=0,n.cible=null,n.evenements.push({t:"ruse",id:i.id}),!0;if(i.fait<i.cle.length)return!0;n.cible=null,--n.balles<=0&&n.evenements.push({t:"vide"});let s=i.cle.length*10*Bc(n.serie)*n.rythme.points;if(i.choixDe!==void 0){const o=n.ennemis.find(c=>c.id===i.choixDe),a=o.chef.question;return n.evenements.push({t:"reponse",id:o.id,question:a,choisi:a.choix.indexOf(i.mot),juste:!!i.juste}),i.juste?(n.reponsesJustes++,s*=3,gd(n,i.mot,s),pd(n,o)&&(gs(n,o),n.evenements.push({t:"mort",id:o.id,mot:i.mot,points:s})),!0):(n.reponsesFausses++,n.serie=0,n.ennemis=n.ennemis.filter(c=>c!==i),o.mode!=="charge"&&(o.mode="charge",o.depuis=0),!0)}return gd(n,i.mot,s),i.potion?(i.potion==="sang"?n.vies=Math.min(Fi,n.vies+1):n.gel=In(EM),n.potions++,gs(n,i),n.evenements.push({t:"potion",effet:i.potion,mot:i.mot}),!0):i.chef?(pd(n,i)&&(gs(n,i),n.evenements.push({t:"mort",id:i.id,mot:i.mot,points:s})),!0):(gs(n,i),n.evenements.push({t:"mort",id:i.id,mot:i.mot,points:s}),!0)}function gd(n,e,t){n.score+=t,n.mots++,n.serie++,n.meilleureSerie=Math.max(n.meilleureSerie,n.serie),n.vus.includes(e)||n.vus.push(e)}function Va(n,e){return n.erreurs++,n.serie=0,n.evenements.push({t:"erreur",c:e}),!1}function BM(n){if(n.phase!=="jeu"||n.cible===null)return;n.journal.push([n.tick,"\b"]);const e=n.ennemis.find(t=>t.id===n.cible);e&&(e.fait=0),n.cible=null}function zM(n){const e=n.evenements;return n.evenements=[],e}function Yo(n){const e=n.ticksActifs*Tn,t=n.justes+n.erreurs;return{score:n.score,mpm:e>0?Math.round(n.justes/5/e*60*10)/10:0,motsParSeconde:e>0?Math.round(n.mots/e*100)/100:0,precision:t?Math.round(n.justes/t*100):100,mots:n.mots,erreurs:n.erreurs,meilleureSerie:n.meilleureSerie,secondes:Math.round(e),distance:Math.round(n.distance),reponsesJustes:n.reponsesJustes,reponsesFausses:n.reponsesFausses}}const mt=3.4,an=72,kM=3.2,Jn=1.7,vd=2.6,VM=1,Rn=new F(0,2.7,2.4),Ha=13115434,mr=2.2,Oi={zombie:{echelle:1,altitude:0,bipede:!0,couleur:8827738},squelette:{echelle:1,altitude:0,bipede:!0,couleur:15262932},ours:{echelle:1.3,altitude:0,bipede:!1,couleur:5913896},hyene:{echelle:1.15,altitude:0,bipede:!1,couleur:11047775},poulpe:{echelle:1.45,altitude:0,bipede:!1,couleur:8010378},golem:{echelle:2.7,altitude:0,bipede:!1,couleur:3353646},epouvantail:{echelle:1.05,altitude:0,bipede:!0,couleur:13216882},"homme-citrouille":{echelle:1.05,altitude:0,bipede:!0,couleur:15237674},sorciere:{echelle:1,altitude:1.5,bipede:!0,couleur:1840164},lutin:{echelle:.78,altitude:0,bipede:!0,couleur:3111482},renne:{echelle:1.3,altitude:0,bipede:!1,couleur:6965808},"pere-noel":{echelle:1.85,altitude:0,bipede:!0,couleur:Ha},emetteur:{echelle:3.2,altitude:0,bipede:!1,couleur:9080730},geant:{echelle:1.6,altitude:0,bipede:!0,couleur:Ha},momie:{echelle:1.75,altitude:0,bipede:!0,couleur:Ha},fantome:{echelle:1.1,altitude:.35,bipede:!1,couleur:16251391},"chauve-souris":{echelle:1.3,altitude:1.9,bipede:!1,couleur:4863584},araignee:{echelle:1.05,altitude:0,bipede:!1,couleur:1908006},loup:{echelle:1.25,altitude:0,bipede:!1,couleur:7304320},chien:{echelle:1.05,altitude:0,bipede:!1,couleur:9416290},cochon:{echelle:1.15,altitude:0,bipede:!1,couleur:12175754},citrouille:{echelle:1,altitude:0,bipede:!1,couleur:15237674},choix:{echelle:.75,altitude:0,bipede:!1,couleur:14270602},"potion-sang":{echelle:.8,altitude:.9,bipede:!1,couleur:13115434},"potion-gel":{echelle:.8,altitude:.9,bipede:!1,couleur:2781142}},kh={village:5,marecage:14,ville:4,chateau:8,gare:6,usine:3,foret:14,maison:0,etage:0,cuisine:1,montagne:9,bibliotheque:0,passage:2,base:0,tunnel:3,lave:10},Uo=["255, 60, 50","60, 220, 90","70, 130, 255","255, 210, 60","255, 120, 220"],Vh={lanterne:{hauteur:16,rvb:"255, 200, 90",taille:2.6},lampadaire:{hauteur:18.5,rvb:"255, 240, 170",taille:3.4},torche:{hauteur:16,rvb:"255, 140, 50",taille:2.8},coulee:{hauteur:.6,rvb:"255, 110, 30",taille:5}},_d={loup:.34,ours:.42,hyene:.32,poulpe:.75,golem:1.1,lutin:.2,renne:.32,"pere-noel":.55},yi=["lutin","lutin-b","lutin-c"],Hc="255, 40, 30",Hh="255, 255, 255";function HM(n){const{scene:e,catalogue:t,monde:i,epaves:s}=n,r=new F,o=new xi({color:2760212});function a(f,p){const g=new nt,v=t.create("tombe");v.scale.multiplyScalar(2.4),v.position.set(0,0,-1.1),v.rotation.set(-.7,Math.random()-.5,(Math.random()-.5)*.4);const h=new Ke(new Pn(1.6,.35,2.4),o);h.position.set(0,.12,.3),h.rotation.y=Math.random()-.5,g.add(v,h),g.position.set(f,0,p),e.add(g),n.planActif?i.attach(g):s.push(g)}const c=[];function l(f){f.forEach(([p,g],v)=>{const h=t.create("baril");h.scale.multiplyScalar(2.3);const m=g*Mt,b=0;if(h.position.set(p*mt+(v*.37%1-.5)*.5,0,-m+1.1-b),h.rotation.y=v*1.3%3,e.add(h),n.planActif&&i.attach(h),c.push({o:h,x:h.position.x,depart:h.position.x,t:1,v:null}),v%3===0){const x=t.create("baril");x.scale.multiplyScalar(2.3),x.position.set(-p*mt*.8,0,-m-1.5-b),e.add(x),n.planActif&&i.attach(x),c.push({o:x,x:x.position.x,depart:x.position.x,t:1,v:null})}})}function u(f,p){const g=h=>(h.o.getWorldPosition(r),Math.hypot(r.x-f,r.z-p));let v=c.filter(h=>!h.v).sort((h,m)=>g(h)-g(m))[0];if(v&&e.attach(v.o),!v||g(v)>3){const h=t.create("baril");h.scale.multiplyScalar(2.3),e.add(h),v={o:h,x:f,depart:f,t:1,v:null},c.push(v)}v.o.position.set(f,0,p+.9),v.v=new F((Math.random()-.5)*6,7,3+Math.random()*2)}function d(f,p){for(let g=c.length-1;g>=0;g--){const v=c[g];if(v.o.parent!==i){if(v.o.position.z+=p,v.v)v.v.y-=16*f,v.o.position.addScaledVector(v.v,f),v.o.rotation.x+=f*7,v.o.rotation.z+=f*5,v.o.position.y<0&&(v.o.position.y=0,v.v.set(v.v.x*.5,-v.v.y*.35,v.v.z*.5),Math.abs(v.v.y)<.6&&(v.v=null,v.o.rotation.set(Math.PI/2,0,v.o.rotation.z),v.o.position.y=.4,v.t=1,v.x=v.depart=v.o.position.x));else if(v.t<1){v.t+=f*1.1;const h=Math.min(1,Math.max(0,v.t)),m=1-(1-h)*(1-h);v.o.position.x=v.depart+(v.x-v.depart)*m,h<1?(v.o.rotation.set(Math.PI/2,0,-Math.sign(v.x-v.depart)*v.t*9),v.o.position.y=.4):(v.o.rotation.set(0,g*1.3%3,0),v.o.position.y=0)}v.o.position.z>9&&(e.remove(v.o),c.splice(g,1))}}}return{barils:c,ouvrirTombe:a,poserBarils:l,renverserBaril:u,majBarils:d}}const io={nom:"epave",echelle:4.4,x:[5.4,8],couleur:5925498,travers:!0},Js={nom:"debris",echelle:2.8,x:[4.2,8],couleur:7031342,travers:!0},xd={nom:"cloture-cassee",echelle:3,x:[5,6],couleur:8017462,travers:!0},gr={village:{ciel:1317427,sol:2375724,chemin:5917240,brume:[14,40],pas:4.6,elements:[{nom:"maison",echelle:6,x:[10.5,14],couleur:13218442},{nom:"cloture",echelle:3,x:[5.2,5.8],couleur:8017462},{nom:"lanterne",echelle:3.2,x:[4.7,5.3],couleur:16765498},{nom:"arbre-mort",echelle:4,x:[6.5,12],couleur:3878698},{nom:"maison",echelle:5.2,x:[10,14.5],couleur:13218442},xd,Js,io]},marecage:{ciel:859932,sol:1520943,chemin:3820080,brume:[10,32],pas:3.2,elements:[{nom:"arbre-mort",echelle:4.4,x:[6,13],couleur:3878698},{nom:"roseaux",echelle:2.8,x:[4.6,8],couleur:5208626},{nom:"nenuphar",echelle:3,x:[5.5,12],couleur:4160058},{nom:"souche",echelle:2.8,x:[5,10],couleur:4864812},{nom:"roseaux",echelle:3.4,x:[6.5,13],couleur:5208626},{nom:"tombe",echelle:2.4,x:[5,7],couleur:9080730},io]},ville:{ciel:1053738,sol:2303535,chemin:3422015,brume:[16,44],pas:5.4,elements:[{nom:"immeuble",echelle:9,x:[12,15.5],couleur:3818072},{nom:"lampadaire",echelle:4.6,x:[4.8,5.3],couleur:16774064},{nom:"voiture",echelle:4.4,x:[6.2,7.8],couleur:11745850,travers:!0},{nom:"immeuble",echelle:7,x:[11.5,14.5],couleur:3818072},io,io,Js,{nom:"lampadaire",echelle:4.6,x:[5,6.2],couleur:16774064,travers:!0}]},chateau:{ciel:1708068,sol:2762288,chemin:4867664,brume:[12,38],pas:4.6,elements:[{nom:"mur",echelle:5,x:[8.8,9.6],couleur:7106688},{nom:"tour",echelle:6,x:[12,15],couleur:7567496},{nom:"torche",echelle:3.2,x:[4.7,5.3],couleur:16747050},{nom:"tombe",echelle:2.4,x:[5.2,7],couleur:9080730},{nom:"mur",echelle:5,x:[8.8,9.6],couleur:7106688},Js,xd,{nom:"croix",echelle:2.4,x:[5,7.5],couleur:10133416,travers:!0}]},etage:{ciel:2760728,sol:6965806,chemin:8000544,brume:[26,70],pas:4.2,lumiere:4.2,interieur:{plafond:9071174,hauteur:11.4,mur:"mur-maison",echelle:6.2,x:9.8,largeur:6.97},elements:[{nom:"lit",echelle:3.6,x:[6.4,7.6],couleur:15261904},{nom:"lit",echelle:3.6,x:[6.4,7.6],couleur:15261904,travers:!0},{nom:"cadeau",echelle:2.4,x:[4.6,8.4],couleur:2052e3},{nom:"cheval-bascule",echelle:2.8,x:[4.8,8],couleur:13208138,travers:!0},{nom:"sucre-orge",echelle:3,x:[4.6,8.6],couleur:13115434,travers:!0}]},cuisine:{ciel:789776,sol:3355706,chemin:4868946,brume:[9,30],pas:3,interieur:{plafond:1710622,hauteur:8,mur:"mur-maison",echelle:5,x:7.6,largeur:5.62},elements:[{nom:"table-cuisine",echelle:3,x:[4.8,5.8],couleur:9071174},{nom:"baril",echelle:2.3,x:[4.6,6.4],couleur:11031839},{nom:"outils",echelle:2.2,x:[4.6,6],couleur:10489880,travers:!0},{nom:"lanterne",echelle:3,x:[4.6,5.2],couleur:16765498}]},montagne:{ciel:922660,sol:2764344,chemin:4869720,brume:[16,52],pas:2.8,elements:[{nom:"rocher",echelle:4.4,x:[5,14],couleur:5659238},{nom:"rocher",echelle:7,x:[10,17],couleur:5659238},{nom:"sapin",echelle:4.4,x:[6.5,16],couleur:1323039},{nom:"neige",echelle:2.6,x:[4.4,12],couleur:14673650},{nom:"neige",echelle:3.4,x:[5,15],couleur:14673650},{nom:"arbre-mort",echelle:4,x:[6,13],couleur:3878698}]},gare:{ciel:1053727,sol:2369067,chemin:4474445,brume:[14,46],pas:4.4,elements:[{nom:"lampadaire",echelle:4.6,x:[4.8,5.3],couleur:16774064},{nom:"cloture",echelle:3,x:[5.2,5.8],couleur:8017462},{nom:"buisson",echelle:2.6,x:[12.5,16],couleur:1849890},{nom:"arbre-mort",echelle:4.2,x:[13,17],couleur:3878698},Js,{nom:"baril",echelle:2.3,x:[5,6.2],couleur:11031839,travers:!0},{nom:"maison",echelle:6,x:[14,17],couleur:13218442}]},usine:{ciel:724240,sol:2040358,chemin:3553858,brume:[9,34],pas:3.2,interieur:{plafond:1382428,hauteur:9.4,mur:"mur-usine",echelle:5.6,x:9.6,largeur:6.3},elements:[{nom:"machine-usine",echelle:3.6,x:[6.2,8],couleur:4020842},{nom:"baril",echelle:2.3,x:[5,8.4],couleur:11031839},{nom:"baril",echelle:2.3,x:[5,8.4],couleur:11031839,travers:!0},Js,{nom:"lanterne",echelle:3.2,x:[4.8,5.4],couleur:16765498}]},maison:{ciel:1182220,sol:16777215,chemin:16777215,brume:[12,40],pas:2.4,interieur:{plafond:2759186,hauteur:11.4,mur:"mur-maison",echelle:6.2,x:9.8,largeur:6.97,damier:!0},elements:[{nom:"cheval-bascule",echelle:2.8,x:[4.6,8.5],couleur:13208138,travers:!0},{nom:"sucre-orge",echelle:3.2,x:[4.5,8.8],couleur:13115434},{nom:"sucre-orge",echelle:2.6,x:[4.5,8.8],couleur:13115434,travers:!0},{nom:"sucette",echelle:3,x:[4.6,8.8],couleur:13115434},{nom:"train-miniature",echelle:2.6,x:[4.4,8],couleur:3111482,travers:!0},{nom:"cadeau",echelle:2.4,x:[4.6,8.6],couleur:2052e3},{nom:"outils",echelle:2.4,x:[4.6,8],couleur:10489880,travers:!0},{nom:"sapin-noel",echelle:4.6,x:[6.6,8.2],couleur:2054698}]},bibliotheque:{ciel:1708556,sol:4861984,chemin:8000544,brume:[14,40],pas:3,lumiere:1.8,interieur:{plafond:3811352,hauteur:11.4,mur:"bibliotheque",echelle:6.2,x:9.8,largeur:6.97},elements:[{nom:"table-cuisine",echelle:3,x:[4.6,6],couleur:9071174},{nom:"lanterne",echelle:3,x:[4.6,5.4],couleur:16765498}]},passage:{ciel:394760,sol:2763312,chemin:3816002,brume:[8,24],pas:2.6,lumiere:1.5,teinte:[16752720,2101256],interieur:{plafond:1710622,hauteur:6.5,mur:"mur-pierre",echelle:3.5,x:3,largeur:3.94},elements:[{nom:"torche",echelle:2.4,x:[3.8,4.1],couleur:16747050}]},base:{ciel:790548,sol:2764340,chemin:3817293,brume:[16,50],pas:3.2,lumiere:2.4,teinte:[14217471,3159098],interieur:{plafond:2106410,hauteur:9.4,mur:"mur-base",echelle:5,x:8,largeur:5.62},elements:[{nom:"bureau-pc",echelle:3.2,x:[4.4,7],couleur:9080730},{nom:"baie-serveur",echelle:2.4,x:[6,7.6],couleur:1842210},{nom:"bureau-pc",echelle:3.2,x:[4.4,7],couleur:9080730,travers:!0}]},tunnel:{ciel:656901,sol:2761248,chemin:3812906,brume:[10,34],pas:3.4,lumiere:.9,teinte:[16738864,2099206],interieur:{plafond:1709074,hauteur:7.8,mur:"mur-pierre",echelle:4.2,x:7,largeur:4.73},elements:[{nom:"roche-lave",echelle:2.6,x:[4.4,6.2],couleur:2761766,travers:!0},{nom:"torche",echelle:3,x:[5.8,6.4],couleur:16747050}]},lave:{ciel:2755078,sol:1839116,chemin:3022360,brume:[14,46],pas:3.6,lumiere:1.4,teinte:[16742970,3803652],elements:[{nom:"roche-lave",echelle:4,x:[5,12],couleur:2761766,travers:!0},{nom:"coulee",echelle:3.5,x:[10,16],couleur:16734746},{nom:"roche-lave",echelle:3,x:[5,9],couleur:2761766},{nom:"roche-lave",echelle:6.5,x:[9,16],couleur:2761766},{nom:"rocher",echelle:5,x:[8,15],couleur:3813942}]},foret:{ciel:660496,sol:1254426,chemin:3814180,brume:[9,34],pas:1.9,elements:[{nom:"sapin",echelle:5,x:[5.5,16],couleur:1323039},{nom:"sapin",echelle:3.8,x:[5,15],couleur:1323039},{nom:"sapin",echelle:6,x:[8,17],couleur:1323039},{nom:"rocher",echelle:2.8,x:[4.6,9],couleur:5659238},{nom:"buisson",echelle:2.6,x:[4.4,8],couleur:1849890},{nom:"souche",echelle:2.8,x:[4.8,9],couleur:4864812},{nom:"arbre-mort",echelle:4.4,x:[6,13],couleur:3878698}]}};function di(n,e){const t=new nt,i=new Ke(new Pn(.6,e,.6),new xi({color:n}));return i.position.y=e/2,t.add(i),t}async function GM(){const n=new hM("./assets/models/");for(const[e,t]of Object.entries(Oi))n.setPlaceholder(e,()=>di(t.couleur,t.bipede?1.6:.7));for(const e of Object.values(gr))for(const t of e.elements)n.setPlaceholder(t.nom,()=>di(t.couleur,.9));n.setPlaceholder("arme",()=>di(3817293,.3)),n.setPlaceholder("pave",()=>di(1710626,.03)),n.setPlaceholder("brume",()=>new nt),n.setPlaceholder("eglise",()=>di(7567496,2.5)),n.setPlaceholder("croix",()=>di(10133416,.7)),n.setPlaceholder("tombe",()=>di(9080730,.6));for(const[e,t,i]of[["marche-bois",8017462,.2],["marche-pierre",5921894,.2],["marche-fer",4870232,.2],["cadre-porte",4862752,2.4],["sas",3817293,2.6],["mur-pierre",4869206,1.9],["mur-base",5922920,1.9],["ecran-mural",1842210,.9],["console-radio",4870232,.7],["porte-bunker",4869720,2.5],["coulee",16734746,.03]])n.setPlaceholder(e,()=>di(t,i));return await n.load(),n}const Md=new Map;function Vt(n){let e=Md.get(n);if(e)return e;const t=document.createElement("canvas");t.width=t.height=64;const i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,`rgba(${n}, 0.9)`),s.addColorStop(.25,`rgba(${n}, 0.35)`),s.addColorStop(1,`rgba(${n}, 0)`),i.fillStyle=s,i.fillRect(0,0,64,64),e=new xr(t),Md.set(n,e),e}function WM(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(50,48,8,64,64,66);t.addColorStop(0,"#fbf8e6"),t.addColorStop(.7,"#d9d6c2"),t.addColorStop(1,"#8f90a0"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=(r,o,a,c)=>{e.fillStyle=`rgba(110, 112, 130, ${c})`,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()};i(44,40,17,.28),i(74,56,22,.22),i(58,86,13,.25),i(90,88,9,.2),i(30,72,8,.22);for(const[r,o,a]of[[84,30,5],[100,62,4],[38,98,4],[66,26,3],[24,50,3],[72,104,3]])i(r,o,a,.3),e.fillStyle="rgba(255, 255, 240, 0.25)",e.beginPath(),e.arc(r-1,o-1,a*.6,0,Math.PI*2),e.fill();const s=new xr(n);return s.colorSpace=Tt,s}function qM(){const n=document.createElement("canvas");n.width=1024,n.height=512;const e=n.getContext("2d");let t=20261208;const i=()=>(t=t*1103515245+12345&2147483647,t/2147483647),s=(o,a)=>[o*n.width,n.height*(.78-o*.62)+a];for(let o=0;o<90;o++){const[a,c]=s(i(),(i()-.5)*70),l=30+i()*70,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,`rgba(${170+i()*60|0}, ${170+i()*50|0}, 255, 0.07)`),u.addColorStop(1,"rgba(160, 170, 255, 0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<2600;o++){const[a,c]=s(i(),(i()+i()+i()-1.5)*60);e.fillStyle=`rgba(255, ${235+i()*20|0}, ${210+i()*45|0}, ${.25+i()*.6})`,e.fillRect(a,c,1,1)}for(let o=0;o<12;o++){const[a,c]=s(i(),(i()-.5)*30),l=18+i()*30,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,"rgba(8, 10, 24, 0.55)"),u.addColorStop(1,"rgba(8, 10, 24, 0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<500;o++){const a=i()<.06?2:1;e.fillStyle=`rgba(255, 255, ${220+i()*35|0}, ${.35+i()*.65})`,e.fillRect(i()*n.width,i()*n.height,a,a)}const r=new xr(n);return r.colorSpace=Tt,r}function Rl(n,e,t){const i=n.getObjectByName("tete");if(!i)return[];n.updateMatrixWorld(!0);const s=new Cn().setFromObject(i),r=s.max.x-s.min.x,o=s.max.y-s.min.y,a=s.max.z-s.min.z,c=i.getWorldScale(new F).x||1;return[-1,1].map(l=>{const u=new kt(new Dt({map:Vt(e),blending:Et,depthWrite:!1})),d=new F((s.min.x+s.max.x)/2+l*r*.26,s.min.y+o*.6,s.max.z-a*.3);return u.position.copy(i.worldToLocal(d)),u.scale.setScalar(t/c),i.add(u),u})}function XM(n,e){n.fog=new vl(1317427,14,40);const t=new Rh(4872858,657426,.5);n.add(t);const i=new Sl(9413864,.75);i.position.set(-9,11,-4),n.add(i);const s=new Ch(16773328,140,34,.5,.75,1.5);s.position.set(.35,-.3,-2.1),s.target.position.set(0,-.6,-12),e.add(s,s.target);const r=new Ke(new Go(5,32),new At({map:WM(),fog:!1}));r.position.set(-22,24,-90);const o=new kt(new Dt({map:Vt("200, 215, 255"),blending:Et,fog:!1,depthWrite:!1,opacity:.55}));o.scale.setScalar(34),o.position.copy(r.position),o.position.z+=1,n.add(o,r);const a=new Ke(new Yt(330,165),new At({map:qM(),transparent:!0,fog:!1,depthWrite:!1}));a.position.set(0,Rn.y+82.5,-125);const c=new Ke(new Yt(330,165),new At({color:1317427,fog:!1,depthWrite:!1}));return c.position.set(0,Rn.y+82.5,-126),c.renderOrder=-2,a.renderOrder=-1,n.add(c),n.add(a),{ambiante:t,disque:r,halo:o,ciel:a,voute:c}}function jM(n){const{scene:e,eclats:t}=n,i=new hr(.1,8,6),s=new At({color:16769126,fog:!1}),r=new Pn(.14,.14,.14),o=[],a=new F(.45,2.05,.9);function c(x,y){const A=new Ke(i,s);A.scale.setScalar(y?1.8:1),e.add(A);const E=x.racine.position.clone();E.y+=(x.hauteur-x.alt)*.55,o.push({mesh:A,de:a.clone(),vers:E,t:0,duree:y?.14:.1}),n.recul=y?1:.45}function l(x,y,A,E=1){for(let M=0;M<A;M++){const R=new Ke(r,new At({color:y}));R.scale.setScalar(E),R.position.copy(x.racine.position),R.position.y+=(x.hauteur-x.alt)*(.4+M%4*.1),e.add(R);const I=M/A*Math.PI*2;t.push({mesh:R,v:new F(Math.cos(I)*2.4*E,2.5+M%3*E,Math.sin(I)*2.2+1.5),t:0})}}function u(x){for(let y=o.length-1;y>=0;y--){const A=o[y];A.t+=x,A.mesh.position.lerpVectors(A.de,A.vers,Math.min(1,A.t/A.duree)),A.t>=A.duree&&(e.remove(A.mesh),o.splice(y,1))}for(let y=t.length-1;y>=0;y--){const A=t[y];A.t+=x,A.v.y-=12*x,A.mesh.position.addScaledVector(A.v,x),A.mesh.rotation.x+=x*9,A.mesh.rotation.y+=x*7,(A.t>.9||A.mesh.position.y<0)&&(e.remove(A.mesh),A.mesh.material.dispose(),t.splice(y,1))}}const d=new hr(1,10,8),f=[],p=new bl(16742960,0,60,1.4);e.add(p);let g=0,v=0;function h(x,y,A,E){for(const[M,R]of[[16773280,.6],[16747050,1]]){const I=new Ke(d,new At({color:M,transparent:!0,blending:Et,depthWrite:!1,fog:!1}));I.position.set(x,y,A),e.add(I),f.push({mesh:I,t:0,taille:E*R})}for(let M=0;M<14;M++){const R=new Ke(r,new At({color:M%3?1710623:16752688}));R.scale.setScalar(1.5+M%4),R.position.set(x,y,A),e.add(R);const I=M/14*Math.PI*2;t.push({mesh:R,v:new F(Math.cos(I)*(3+M%5),5+M%6,Math.sin(I)*(3+M%4)),t:-.6})}p.position.set(x,y+2,A),g=1,v=1,n.secousse=Math.max(n.secousse,.45)}function m(x){for(let y=f.length-1;y>=0;y--){const A=f[y];A.t+=x;const E=A.t/.7;A.mesh.scale.setScalar(A.taille*(.2+Math.sqrt(Math.min(1,E))*.8)),A.mesh.material.opacity=Math.max(0,1-E),E>=1&&(e.remove(A.mesh),A.mesh.material.dispose(),f.splice(y,1))}g=Math.max(0,g-x*2.5),!n.scenette&&!n.epaves.length&&(v=Math.max(0,v-x*.5)),p.intensity=g*900+v*(55+Math.sin(performance.now()*.02)*20)}function b(){for(const x of f.splice(0))e.remove(x.mesh);v=0,g=0}return{geoEclat:r,tirer:c,eclater:l,majProjectiles:u,exploser:h,majFeu:m,viderFeu:b}}const Gh=n=>!(n==="fantome"||n==="squelette"||n==="citrouille"||n==="choix"||n.startsWith("potion"));function YM(n){const{scene:e}=n,t=360,i=new yh(new hr(.06,5,4),new At({color:7997968}),t);i.frustumCulled=!1;const s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t);let a=0;const c=new ze,l=new F,u=new F,d=new Un,f=new Un,p=new F(0,1,0);c.makeScale(0,0,0);for(let E=0;E<t;E++)i.setMatrixAt(E,c);e.add(i);const g=40,v=new Go(1,9),h=Array.from({length:g},()=>{const E=new Ke(v,new At({color:5900044,transparent:!0,depthWrite:!1}));return E.rotation.x=-Math.PI/2,E.visible=!1,e.add(E),{m:E,age:0}});let m=0;function b(E,M,R){const I=h[m++%g];I.m.position.set(E,.03,M),I.m.scale.set(R*(.7+Math.random()*.8),R*(.7+Math.random()*.8),1),I.m.rotation.z=Math.random()*Math.PI,I.m.visible=!0,I.age=0}function x(E,M,R){y(E.racine.position.x,E.racine.position.y+(E.hauteur-E.alt)*.6,E.racine.position.z+.3,M,R)}function y(E,M,R,I,_){for(let S=0;S<I;S++){const O=a++%t,P=Math.random()*Math.PI*2,D=Math.random()**2;s[O*3]=E+(Math.random()-.5)*.3,s[O*3+1]=M+(Math.random()-.5)*.4,s[O*3+2]=R,r[O*3]=Math.cos(P)*D*3.2*_,r[O*3+1]=(1+Math.random()*4.2)*_,r[O*3+2]=(.8+Math.random()*3.2+Math.sin(P)*D*1.5)*_,o[O]=.5+Math.random()**3*2.2}}function A(E,M){for(let R=0;R<t;R++){if(!o[R])continue;const I=R*3;if(r[I+1]=r[I+1]-13*E,s[I]=s[I]+r[I]*E,s[I+1]=s[I+1]+r[I+1]*E,s[I+2]=s[I+2]+r[I+2]*E+M,s[I+1]<=.02)(o[R]>1.1||Math.random()<.12)&&b(s[I],s[I+2],.1+o[R]*.14),o[R]=0,c.makeScale(0,0,0);else{u.set(r[I],r[I+1],r[I+2]);const _=u.length();f.setFromUnitVectors(p,u.divideScalar(_||1)),l.set(o[R],o[R]*(1+Math.min(2.5,_*.25)),o[R]),c.compose(u.set(s[I],s[I+1],s[I+2]),_?f:d,l)}i.setMatrixAt(R,c)}i.instanceMatrix.needsUpdate=!0;for(const R of h)R.m.visible&&(R.age+=E,R.m.position.z+=M,R.m.material.opacity=Math.min(.85,Math.max(0,(9-R.age)/3)),(R.age>9||R.m.position.z>8)&&(R.m.visible=!1))}return{gerbe:x,gerbeEn:y,majSang:A}}function $M(n,e,t,i){const{scene:s,catalogue:r}=n,o=new F,a=new F,c=new Pn(1,1,1),l=new Map,u=["corps","tete","bras-g","bras-d","jambe-g","jambe-d","aile-g","aile-d","queue","patte-avg","patte-avd","patte-arg","patte-ard",...[1,2,3,4].flatMap(h=>[`patte-g${h}`,`patte-d${h}`])];function d(h,m){const b=Oi[m],x=new nt,y=new nt,A=r.create(m==="lutin"?yi[h%yi.length]:m);y.add(A),x.add(y),x.rotation.y=-Math.PI/2,x.scale.setScalar(b.echelle*Jn);const E=new Map;for(const O of u){const P=A.getObjectByName(O);P&&E.set(O,P)}const M=new Cn().setFromObject(x);s.add(x);const R=_d[m],I=R?Rl(x,m==="pere-noel"?Hh:Hc,R):[],_=[],S=[];if(zc(m)){const O=r.create(m==="golem"?"coulee":"mare");if(O.scale.multiplyScalar(m==="golem"?8:5.5),_.push(O),m==="golem"){const P=new kt(new Dt({map:Vt("255, 110, 30"),blending:Et,depthWrite:!1}));P.scale.setScalar(16),O.add(P)}for(let P=0;P<2;P++){const D=new Ke(c,new At({color:m==="golem"?16747034:16722463,transparent:!0,blending:Et,depthWrite:!1,fog:!1}));D.visible=!1,S.push(D),_.push(D)}s.add(..._)}return{id:h,sorte:m,app:b,racine:x,bascule:y,parts:E,phase:h*1.7,hauteur:M.max.y+.2,etat:"vivant",t:0,sursaut:0,alt:b.altitude,sousTerre:0,materiaux:null,yeux:I,extras:_,lasers:S}}function f(h){var m;s.remove(h.racine,...h.extras);for(const b of h.yeux)b.material.dispose();for(const b of h.lasers)b.material.dispose();(m=h.materiaux)==null||m.forEach(b=>b.dispose()),l.delete(h.id)}function p(h){const m=new Map;return h.racine.traverse(b=>{const x=b;if(!x.isMesh)return;const y=A=>{let E=m.get(A);return E||(E=A.clone(),E.transparent=!0,m.set(A,E)),E};x.material=Array.isArray(x.material)?x.material.map(y):y(x.material)}),[...m.values()]}function g(h,m,b,x="rode"){const y=h.parts,A=Math.sin(h.phase),E=Math.cos(h.phase),M=(S,O,P)=>{const D=y.get(S);D&&(D.rotation[O]=P)},R=x==="menace",I=x==="charge";if(h.etat!=="tombe"&&h.sorte!=="choix")if(h.phase+=m*(3+b*3.2)*(I?1.8:1),h.app.bipede){const S=R?2.6:1.4;M("bras-g","z",S+A*.1),M("bras-d","z",S-A*.1),M("jambe-g","z",A*.55),M("jambe-d","z",-A*.55),M("tete","x",.22+E*.08),h.bascule.rotation.z=(I?-.38:-.14)+A*.03,h.bascule.rotation.x=E*.07}else{M("bras-g","z",(R?2.2:1)+A*.25),M("bras-d","z",(R?2.2:1)-A*.25),M("aile-g","x",-Math.sin(h.phase*2.2)*.9),M("aile-d","x",Math.sin(h.phase*2.2)*.9),M("patte-avg","z",A*.75),M("patte-ard","z",A*.75),M("patte-avd","z",-A*.75),M("patte-arg","z",-A*.75);for(let S=1;S<=4;S++)M(`patte-g${S}`,"y",Math.sin(h.phase*1.6+S*1.6)*.4),M(`patte-d${S}`,"y",Math.sin(h.phase*1.6+S*1.6+Math.PI)*.4);M("queue","y",Math.sin(h.phase*1.4)*.5),M("tete","z",A*.06+(R?.5:0)),h.bascule.rotation.z=R?.35:I?-.2:0}let _=h.alt;h.etat!=="tombe"&&(h.sorte==="citrouille"&&(_+=Math.abs(A)*.55),(h.sorte==="fantome"||h.sorte==="chauve-souris")&&(_+=Math.sin(h.phase*.7)*.18),h.sorte==="sorciere"&&(_+=Math.sin(h.phase*.5)*.45,h.bascule.rotation.x=Math.sin(h.phase*.35)*.25),R&&(_+=Math.abs(Math.sin(h.phase*6))*.12),h.sorte.startsWith("potion")&&(_+=Math.sin(h.phase*.5)*.15,h.racine.rotation.y+=m*1.8)),h.sousTerre>0&&(h.sousTerre=Math.max(0,h.sousTerre-m*3.2),_-=h.hauteur*h.sousTerre*h.sousTerre-Math.sin((1-h.sousTerre)*Math.PI)*.5),h.racine.position.y=_,h.sursaut>0&&(h.sursaut=Math.max(0,h.sursaut-m*6)),h.racine.scale.setScalar(h.app.echelle*Jn*(1+h.sursaut*.12))}function v(h,m){if(h)for(const b of h.ennemis){let x=l.get(b.id);if(x||(x=d(b.id,b.sorte),l.set(b.id,x),b.mode==="surgit"?x.sousTerre=1:b.mode==="sortie"&&(x.sursaut=3)),x.etat==="vivant"&&(x.racine.position.x=b.x*mt,x.racine.position.z=-b.d+(b.sorte==="choix"?1.6:0),g(x,h.gel>0&&!b.potion?0:m,b.vitesse,b.mode),x.racine.position.y+=i(b.d),zc(x.sorte))){x.extras[0].position.set(x.racine.position.x,.03,x.racine.position.z);const y=b.mode==="menace",A=b.mode==="charge";x.lasers.forEach((E,M)=>{if(E.visible=(y||A)&&!!x.yeux[M],!E.visible)return;x.yeux[M].getWorldPosition(o),a.set(Rn.x+(M?.18:-.18)+(y?Math.sin(x.phase*9+M)*.5:0),Rn.y-.5,Rn.z-.6);const R=o.distanceTo(a),I=A?.16+Math.abs(Math.sin(x.phase*30))*.08:.035;E.position.copy(o).lerp(a,.5),E.lookAt(a),E.scale.set(I,I,R),E.material.opacity=A?.95:.55});for(const E of x.yeux)E.scale.setScalar(_d[x.sorte]*(A?2.4:y?1.6:1)/(x.app.echelle*Jn))}}for(const b of[...l.values()]){if(b.etat==="vivant"){(!h||!h.ennemis.some(E=>E.id===b.id))&&f(b);continue}b.t+=m;for(const E of b.yeux)E.visible=!1;for(const E of b.lasers)E.visible=!1;if(b.etat==="touche"){if(g(b,m,0),b.t>=.14){b.etat="tombe",b.t=0;const E=b.app.echelle>1.5;Gh(b.sorte)?e(b,E?140:55,E?1.6:1.1):t(b,b.app.couleur,9,1)}continue}const x=Math.min(1,b.t/.45),y=1-(1-x)*(1-x),A=x>=1?Math.max(0,Math.sin(Math.min(1,(b.t-.45)/.25)*Math.PI))*.08:0;if(b.app.bipede?(b.bascule.rotation.z=-.14+(Math.PI/2+.14)*y-A,b.bascule.rotation.x=0):(b.bascule.rotation.z=0,b.bascule.rotation.x=Math.PI/2*y-A),b.alt=b.app.altitude*(1-y),g(b,m,0),b.t>.45+vd){b.materiaux??(b.materiaux=p(b));const E=Math.max(0,1-(b.t-.45-vd)/VM);for(const M of b.materiaux)M.opacity=E;E<=0&&f(b)}}}return{vues:l,retirer:f,majEnnemis:v}}const KM=new F(0,1,0);function JM(n,e){const{camera:t,catalogue:i}=n,s=new nt,r=i.create("arme");r.rotation.y=Math.PI/2,s.add(r),s.scale.setScalar(.85);const o=new F(.5,-.62,-1.25);s.position.copy(o),t.add(s);function a(c,l,u){const d=(c==null?void 0:c.phase)==="perdu";n.secousse=Math.max(0,n.secousse-l);const{secousse:f,balancement:p}=n;t.position.set(Rn.x+Math.sin(f*70)*f*.5+(u?Math.sin(p*.5)*.05:0),Rn.y+n.montee+Math.cos(f*55)*f*.3+(u?Math.abs(Math.sin(p))*.09:0)-(d?1.6:0),Rn.z),t.quaternion.copy(e),n.lacet&&t.rotateOnWorldAxis(KM,n.lacet),d&&t.rotateZ(.5),n.recul=Math.max(0,n.recul-l*7);const{recul:g,baisse:v}=n;s.position.set(o.x,o.y-(v?.28:0)+(u?Math.sin(p)*.02:0),o.z+g*.12),s.rotation.x=g*.22-(v?.5:0),(!c||c.phase!=="jeu"||c.balles>0)&&(n.baisse=0)}return{arme:s,majVue:a}}const ds=Math.PI/2,ZM=-Math.PI/2;function QM(n,e){const{scene:t,catalogue:i,eclats:s}=n;function r(c,l,u,d,f,p,g,v){const h=new nt,m=i.create(l);h.add(m),h.scale.setScalar(u),h.position.set(d,0,f),h.rotation.y=ZM,t.add(h);const b=Rl(h,p,g);for(const x of b)x.visible=!1;return t.remove(h),h.rotation.y=ds,c.add(h),{racine:h,yeux:b,delai:v,tourne:0,parts:["bras-g","bras-d","tete"].map(x=>m.getObjectByName(x))}}function o(c,l){const u=new nt;l?(u.position.set(0,l.y,l.z),l.parent.add(u)):(u.position.z=-c,t.add(u));const d=i.create("trone");d.scale.multiplyScalar(3.2),d.position.set(0,0,-20),d.rotation.y=ds,u.add(d);const f=r(u,"pere-noel",Oi["pere-noel"].echelle*Jn,0,-20.4,Hh,.55,5.4);f.racine.position.y=-.3;const p=[[-6,-18.5,.5],[6,-18.5,-.5],[-8,-15.5,.9],[8,-15.5,-.9]].map(([h,m,b],x)=>{const y=r(u,"renne",Oi.renne.echelle*Jn,h,m,Hc,.32,6.6+x*.2);return y.racine.rotation.y=ds+b,y.tete=y.parts[2],y}),g=[];for(let h=0;h<3;h++)for(let m=0;m<5;m++){if(h===2&&m===2)continue;const b=h===0&&m===2;g.push(r(u,yi[(m+h*2)%yi.length],Oi.lutin.echelle*Jn,(m-2)*1.9+h%2*.7,-10.5-h*2.1-m%2*.5,Hc,.2,b?2.3:4+(m*3+h*5)%7*.17))}g.sort((h,m)=>h.delai-m.delai);const v=i.create("figurine");v.scale.multiplyScalar(1.3),v.position.set(.5,0,-1.3),u.add(v),n.tableau={groupe:u,lutins:g,pere:f,rennes:p,figurine:v,t:-1,bataille:!1,craque:!1}}function a(c,l){const u=n.tableau;if(!u)return;u.groupe.parent===t&&(u.groupe.position.z+=l),u.t>=0&&(u.t+=c);const d=u.t<1.6,f=performance.now()/1e3,p=v=>(u.t>=v.delai&&(v.tourne=Math.min(1,v.tourne+c*2.6)),v.tourne);u.lutins.forEach((v,h)=>{const m=p(v);v.racine.rotation.y=ds-m*Math.PI,v.racine.position.y=d?Math.abs(Math.sin(f*9+h*1.7))*.16:0;for(const x of v.yeux)x.visible=m>.5;const b=m*(h===0&&u.t<4?2.8:1.4);v.parts[0]&&(v.parts[0].rotation.z=b),v.parts[1]&&(v.parts[1].rotation.z=b)});const g=p(u.pere);u.pere.racine.position.y=-.3+g*1.5,u.pere.racine.rotation.y=ds-g*Math.PI;for(const v of u.pere.yeux)v.visible=g>.5;u.pere.parts[0]&&(u.pere.parts[0].rotation.z=g*2.2),u.pere.parts[1]&&(u.pere.parts[1].rotation.z=g*2.2);for(const v of u.rennes){const h=p(v);v.tete&&(v.tete.rotation.y=h*Math.PI*(v.racine.rotation.y>ds?-.85:.85));for(const m of v.yeux)m.visible=h>.5}if(u.t>=1.6&&!u.craque){u.craque=!0,u.figurine.scale.y*=.25;for(let v=0;v<8;v++){const h=new Ke(e,new At({color:[13115434,16765498,2052e3][v%3]}));u.figurine.getWorldPosition(h.position),h.position.y+=.3,t.add(h);const m=v/8*Math.PI*2;s.push({mesh:h,v:new F(Math.cos(m)*2,2.5+v%3,Math.sin(m)*2),t:0})}n.secousse=Math.max(n.secousse,.12)}}return{poserTableau:o,majTableau:a}}const go=n=>[-Math.sin(n),-Math.cos(n)];function ey(n,e){const{catalogue:t}=n,i=new Map,s=c=>{let l=i.get(c);return l||(l=new xi({color:c,side:ln}),i.set(c,l)),l};function r(c,l,u,d,f,p,g,v){const h=u-c,m=d-l,b=g-f,x=v-p,y=h*x-m*b;if(Math.abs(y)<1e-9)return null;const A=((f-c)*x-(p-l)*b)/y,E=((f-c)*m-(p-l)*h)/y;return A>=-.02&&A<=1.02&&E>=0&&E<=1?E:null}function o(c,l,u,d,f,p){const g=c.groupe.matrix.clone().invert(),v=Math.hypot(d-l,f-u),h=[];for(const m of n.plan.troncons){const[b,x]=go(m.depart.cap),y=m.t.longueur*Mt,A=new F(m.depart.x,m.depart.y,m.depart.z).applyMatrix4(g),E=new F(m.depart.x+b*y,m.depart.y+(m.t.monte??0)*Mt,m.depart.z+x*y).applyMatrix4(g),M=r(A.x,A.z,E.x,E.z,l,u,d,f);if(M===null)continue;const R=(A.y+E.y)/2;R>-1.5&&R<p-1&&h.push(M*v)}return h}function a(c,l){var E;const{t:u,groupe:d}=c,f=gr[u.decor],p=u.longueur*Mt,g=(u.monte??0)*Mt;let v=l*7919+u.decor.length*131+Math.round(u.longueur*10);const h=()=>(v=v*1103515245+12345&2147483647,v/2147483647),m=(M,R,I,_,S,O=0)=>{const P=t.create(M);return P.scale.multiplyScalar(R),P.position.set(I,_,S),P.rotation.y=O,d.add(P),P},b=(M,R,I)=>{const _=Vh[M];if(!_)return;const S=new kt(new Dt({map:Vt(_.rvb),blending:Et,depthWrite:!1}));S.scale.setScalar(_.taille),S.position.set(R.position.x,R.position.y+_.hauteur/16*I,R.position.z),d.add(S)},x=(M,R,I,_,S,O=0,P=0)=>{const D=new Ke(new Yt(M,Math.hypot(R,_)),S instanceof en?S:s(S));return D.rotation.x=-Math.PI/2+Math.atan2(_,R),D.position.set(O,I+_/2,P-R/2),d.add(D),D},y=n.plan.troncons.slice(0,l).reverse().find(M=>M.t.salle);if(g!==0&&(u.dans||f.interieur)){const M=Math.max(4,Math.round(Math.abs(g)/.42)),R=u.decor==="maison"?"marche-bois":u.decor==="usine"?"marche-fer":"marche-pierre";for(let I=0;I<M;I++){const _=t.create(R);_.scale.set(p/M/(5/16),Math.abs(g)/M/(3/16),mt*1.7),_.rotation.y=-Math.PI/2;const S=g>0?g*(I+1)/M:g*I/M;_.position.set(0,S-Math.abs(g)/M,-((I+.5)*p)/M),d.add(_)}}else if(u.dans&&y&&c.depart.y-y.depart.y>.3){const M=t.create("marche-fer");M.scale.set(p/(5/16),.25/(3/16),mt*1.7),M.rotation.y=-Math.PI/2,M.position.set(0,-.25,-p/2),d.add(M)}if(u.dans)return;const A=f.interieur;if(A){const M=u.salle?u.salle.largeur*Mt:A.x*2,R=u.salle?Math.max(u.salle.longueur*Mt,p):p;let I=s(f.sol);if(A.damier){const L=e.clone();L.repeat.set(M/(mr*2),R/(mr*2)),L.needsUpdate=!0,I=new xi({map:L})}(u.salle||g===0)&&(x(M,R,0,0,I),A.damier||x(mt*2+1.6,p,.01,0,f.chemin)),x(M,R,A.hauteur,u.salle?0:g,A.plafond);let _=0,S=R,O=0,P=R;if(!u.salle){const L=n.plan.troncons[l+1],H=re=>re&&re.interieur&&!re.t.salle?Math.sign(re.t.tourne??0):0,z=(E=n.plan.troncons[l-1])!=null&&E.interieur&&!n.plan.troncons[l-1].t.salle?Math.sign(u.tourne??0):0,ee=H(L);_=z*M/2,O=-z*M/2,S=R-ee*M/2,P=R+ee*M/2}const D=[[-M/2,-_,-M/2,-S,0],[M/2,-O,M/2,-P,Math.PI]];u.salle&&D.push([-M/2,0,M/2,0,Math.PI/2],[-M/2,-R,M/2,-R,-Math.PI/2]);for(const[L,H,z,ee,re]of D){const pe=Math.hypot(z-L,ee-H),Fe=u.salle?o(c,L,H,z,ee,A.hauteur):[],ke=Math.max(1,Math.round(pe/A.largeur));for(let Y=0;Y<ke;Y++){const te=(Y+.5)*pe/ke;if(Fe.some(Ae=>Math.abs(Ae-te)<A.largeur*.62))continue;const me=L+(z-L)*te/pe,j=H+(ee-H)*te/pe,de=m(A.mur,A.echelle*(pe/ke/A.largeur),me,u.salle?0:g*Math.min(1,Math.max(0,-j/p)),j,re);de.scale.y=A.echelle}}const N=M/2-1;if(N>mt+.4)for(const L of[-1,1])for(let H=-1.5;H>-R+1;H-=f.pas*(.7+h()*.6)){const z=f.elements[Math.floor(h()*f.elements.length)],ee=L*Math.min(N,Math.max(mt+.6,z.x[0]+h()*(z.x[1]-z.x[0]))),re=m(z.nom,z.echelle,ee,u.salle?0:g*-H/p,H,(L<0?0:Math.PI)+(h()-.5)*.3);z.travers&&(re.rotation.y=h()*Math.PI*2,re.rotation.z=(h()-.5)*.3),b(z.nom,re,z.echelle)}if(u.decor==="passage")for(let L=-1,H=-1;L>-p;L-=2.6,H=-H){const z=m("torche",1.6,H*(M/2-.3),g*-L/p+2,L,H<0?0:Math.PI);b("torche",z,1.6)}if(u.decor==="maison"){let L=0;for(const H of[-1,1])for(let z=-.5;z>-R;z-=1.15){const ee=new kt(new Dt({map:Vt(Uo[L++%Uo.length]),blending:Et,depthWrite:!1}));ee.scale.setScalar(.9),ee.position.set(H*(M/2-.5),7.4-Math.abs(Math.sin(z*.45))*1.3,z),d.add(ee)}}if(u.decor==="etage"||u.decor==="bibliotheque")for(let L=-3;L>-R;L-=6){const H=new kt(new Dt({map:Vt("255, 235, 180"),blending:Et,depthWrite:!1}));H.scale.setScalar(6),H.position.set(0,A.hauteur-1.8,L),d.add(H)}if(u.decor==="etage"&&u.salle&&M>12)for(let L=-4;L>-R+3;L-=3.5+h()*4){const H=m("mare-sang",2.4+h()*2,(h()<.5?-1:1)*(mt+1+h()*(M/2-mt-2)),.04,L,h()*Math.PI*2);h()<.55&&m(yi[Math.floor(h()*yi.length)],Oi.lutin.echelle*Jn,H.position.x+(h()-.5),.25,L+(h()-.5)).rotation.set(0,h()*Math.PI*2,Math.PI/2)}if(u.decor==="base"&&u.salle){for(const L of[-1,1])for(let H=-3;H>-R+2;H-=7)m("ecran-mural",3.2,L*(M/2-.4),3.6,H,L<0?0:Math.PI);for(let L=0;L<3;L++){const H=new kt(new Dt({map:Vt("200, 235, 255"),blending:Et,depthWrite:!1,opacity:.6}));H.scale.set(8,2,1),H.position.set(0,A.hauteur-.6,-((L+.5)*R)/3),d.add(H)}}}else{const M=u.decor==="montagne"||u.decor==="lave",R=-.015*(l%3),I=l===n.plan.troncons.length-1,_=I?80:40;if(x(M?16:120,p+_,R-20*g/p,g*(p+_)/p,f.sol,0,20),u.decor==="marecage"){const P=new nx({color:928816,specular:5933722,shininess:60,transparent:!0,opacity:.88}),D=l===n.plan.troncons.length-1;for(const N of D?[0]:[-1,1]){const L=new Ke(new Yt(D?120:50,p+40),P);L.rotation.x=-Math.PI/2,L.position.set(N*(mt+1.2+25),.06,-p/2),d.add(L)}for(let N=0;N<10;N++){const L=new kt(new Dt({map:Vt("150, 190, 210"),blending:Et,depthWrite:!1,opacity:.35}));L.scale.set(2.5+h()*3,.4,1),L.position.set((h()<.5?-1:1)*(mt+2+h()*10)*(D?h():1),.1,-h()*p),d.add(L)}}if(I&&x(mt*2+1.6,50,g+.01,0,f.chemin,0,-p),u.decor==="marecage"&&l===n.plan.troncons.length-1||x(mt*2+1.6,p,.08,g,f.chemin),M){const P=new Ke(new Yt(40,p+8),s(u.decor==="lave"?3809316:6975616));P.rotation.set(-Math.PI/2+Math.atan2(g,p),0,0),P.rotateY(-.62),P.position.set(-8-20*Math.cos(.62),g/2+20*Math.sin(.62)*.9,-p/2),d.add(P);const D=new Ke(new Yt(40,p+8),s(u.decor==="lave"?3804166:1843240));D.rotation.set(-Math.PI/2+Math.atan2(g,p),0,0),D.rotateY(-.42),D.position.set(8+20*Math.cos(.42),g/2-20*Math.sin(.42),-p/2),d.add(D)}const S=P=>{var D;return u.tourne&&P>-3||((D=n.plan.troncons[l+1])==null?void 0:D.t.tourne)&&P<-p+3};for(const P of[-1,1])for(let D=-1;D>-p;D-=f.pas*(.7+h()*.6)){const N=f.elements[Math.floor(h()*f.elements.length)];if(S(D)||u.repere==="eglise"&&P<0&&D>-13||c.ruelles.some(ee=>ee.cote===P&&Math.abs(D-ee.z)<8))continue;let L=P*(N.x[0]+h()*(N.x[1]-N.x[0])),H=g*-D/p;M&&Math.abs(L)>8&&(H+=P<0?(Math.abs(L)-8)*Math.tan(.62)*.9:-(Math.abs(L)-8)*Math.tan(.42)),M&&P>0&&N.nom!=="coulee"&&Math.abs(L)>9&&(L=P*(8+h()));const z=m(N.nom,N.echelle,L,H,D,(P<0?0:Math.PI)+(h()-.5)*.3);N.travers&&(z.rotation.y=h()*Math.PI*2,z.rotation.z=(h()-.5)*.45,z.rotation.x=(h()-.5)*.25),N.travers&&h()<.6||b(N.nom,z,N.echelle)}const O={ville:["immeuble",7,7],village:["maison",5.5,8],gare:["maison",5.5,8],foret:["sapin",5,3.5],chateau:["mur",5,5.5],montagne:["rocher",6,5],marecage:["arbre-mort",4.4,4],lave:["roche-lave",6,5]};for(const P of c.ruelles){const[D,N,L]=O[u.decor]??["mur",5,5.5];for(const z of[-1,1])for(let ee=mt+4;ee<52;ee+=L*(.85+h()*.3))m(D,N*(.9+h()*.2),P.cote*ee,g*-P.z/p,P.z+z*7.5,z<0?-Math.PI/2:Math.PI/2);for(let z=0;z<3;z++)m(h()<.5?"debris":"epave",3,P.cote*(mt+10+h()*25),g*-P.z/p,P.z+(h()-.5)*8,h()*Math.PI*2);const H=new kt(new Dt({map:Vt("255, 200, 120"),blending:Et,depthWrite:!1}));H.scale.setScalar(9),H.position.set(P.cote*46,5,P.z),d.add(H)}for(let P=-2;P>-p+1;P-=2.5+h()*3)m("pave",1.6,(h()*2-1)*mt,.02+g*-P/p,P,h()*Math.PI);for(let P=0;P<Math.round(kh[u.decor]*p/an);P++){const D=m("brume",2.2+h()*2.4,(h()*2-1)*11,.02,-h()*p,h()*Math.PI);D.position.y+=g*-D.position.z/p,D.traverse(N=>{const L=N.material;L&&(L.depthWrite=!1,L.transparent=!0)})}}if(u.porte==="porte"?m("cadre-porte",2.4,0,0,0,-Math.PI/2):u.porte==="sas"?m("sas",2.4,0,0,0,-Math.PI/2):u.porte==="bibliotheque"&&m("bibliotheque",4.2,mt*.9,0,-1.6,Math.PI),u.repere==="eglise"){const M=m("eglise",7,-22,0,-5);M.traverse(R=>{const I=R.material;I!=null&&I.isMeshStandardMaterial&&(I.emissive=new Te(10516544),I.emissiveMap=I.map,I.emissiveIntensity=.9)});for(const[R,I,_,S]of[[5.5,5,2,7],[5.5,5,-3,7],[6.5,4,9,6],[0,20,9,9]]){const O=new kt(new Dt({map:Vt("255, 200, 110"),blending:Et,depthWrite:!1,opacity:.8}));O.scale.setScalar(S),O.position.set(M.position.x+R,I,M.position.z+_),d.add(O)}for(let R=-5.6;R>-14;R-=1.9)for(let I=6;I>-11;I-=2.7){if(h()<.2)continue;m(h()<.7?"croix":"tombe",2.1+h()*.5,R+(h()-.5)*.5,0,I+(h()-.5)*.6).rotation.set((h()-.5)*.25,(h()-.5)*.4,(h()-.5)*.3)}}if(u.repere==="manoir"&&m("manoir",6,0,g,-p-.4,-Math.PI/2),u.repere==="bunker"&&m("porte-bunker",3.4,0,g,-p,-Math.PI/2),u.repere==="voie"){for(let M=0;M>-p;M-=3)m("voie",3,-9,.02+g*-M/p,M-1.5,Math.PI/2);h()<.6&&m("wagon",4.4,-9,0,-p*(.3+h()*.4),Math.PI/2)}if(u.repere==="faille"){for(const M of[-1,1])for(let R=-2;R>-p;R-=5)m("roche-lave",8+h()*3,M*(15+h()*4),-2,R,h()*Math.PI);for(let M=-20;M<=20;M+=8){const R=m("coulee",5,M,.05,-p-4,h()*Math.PI);b("coulee",R,5)}}}return a}function ty(n,e,t,i){const{monde:s}=n,r=ey(n,e);let o=0,a=0,c=0,l=!1;const u=.7,d=.9,f=new F;function p(y,A=!1){const E=n.plan.troncons;let M=E.findIndex(O=>A?y<O.debut+O.t.longueur:y<=O.debut+O.t.longueur+1e-9);M<0&&(M=E.length-1);const R=E[M],I=Math.min(Math.max(0,y-R.debut),R.t.longueur),[_,S]=go(R.depart.cap);return{i:M,x:R.depart.x+_*I*Mt,z:R.depart.z+S*I*Mt,y:R.depart.y+(R.t.monte??0)*I/R.t.longueur*Mt,cap:R.depart.cap}}function g(){for(const y of[...s.children])s.remove(y);n.plan=null,n.tronconVu=-1}function v(y){g();let A=0,E=0,M=0,R=0,I=0;const _=[];for(const O of y.plan){R+=(O.tourne??0)*Math.PI/180;const P=new nt;P.position.set(A,E,M),P.rotation.y=R,P.updateMatrix(),s.add(P),_.push({t:O,debut:I,depart:{x:A,y:E,z:M,cap:R},groupe:P,interieur:!!gr[O.decor].interieur,ruelles:[]});const[D,N]=go(R);A+=D*O.longueur*Mt,M+=N*O.longueur*Mt,E+=(O.monte??0)*Mt,I+=O.longueur}n.plan={troncons:_},y.vagues.forEach((O,P)=>{if(!O.regard||O.tombes)return;const D=pr(y,P)[0],N=_.find(L=>D<=L.debut+L.t.longueur+1e-9)??_[_.length-1];N.ruelles.push({z:-(D-N.debut)*Mt,cote:O.regard})}),_.forEach((O,P)=>r(O,P));const S=y.vagues.findIndex(O=>{var P;return((P=O.scenette)==null?void 0:P.quoi)==="noel"});if(S>=0){const O=pr(y,S)[0],P=p(O),D=_[P.i];i(0,{parent:D.groupe,y:P.y-D.depart.y,z:-(O-D.debut)*Mt})}o=0,a=0}function h(y){const A=n.plan.troncons,E=A[y],M=E.interieur,R=M?E.t.salle||E.t.dans?3:1:4;A.forEach((I,_)=>{I.groupe.visible=Math.abs(_-y)<=R&&(I.interieur===M||Math.abs(_-y)===1)})}function m(y,A){if(!n.plan||!n.planActif)return;const E=n.tronconVu<0;y&&(o=E?y.distance:o+(y.distance-o)*Math.min(1,A*10)),l=!!y&&wl(y);const M=p(o,l);M.i!==n.tronconVu&&(n.tronconVu=M.i,t(n.plan.troncons[M.i].t.decor),h(M.i));const R=y&&y.phase==="jeu"&&!y.entreVagues?y.niveau.vagues[y.vague]:void 0,I=R!=null&&R.regard?-R.regard*Math.PI/2:0,_=M.cap+(l?Math.PI:0)+I;E&&(a=_);const S=((_-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;E&&(c=0);const O=Math.sign(S)*Math.min(u,Math.sqrt(2*d*Math.abs(S)));c+=Math.sign(O-c)*Math.min(Math.abs(O-c),d*A),Math.abs(S)<.002&&Math.abs(c)<.05?(a=_,c=0):a+=Math.abs(c*A)>Math.abs(S)?S:c*A,s.rotation.y=-a;const[P,D]=go(a);s.position.copy(f.set(-(M.x+P*Rn.z),-M.y,-(M.z+D*Rn.z)).applyAxisAngle(b,-a))}const b=new F(0,1,0);function x(y){return!n.plan||!n.planActif?0:p(Math.max(0,o+(l?-1:1)*y/Mt),l).y-p(o,l).y}return{construirePlan:v,viderPlan:g,majPlan:m,solDevant:x}}function ny(n){const{scene:e,catalogue:t}=n;t.setPlaceholder("rodeur",()=>new nt),t.setPlaceholder("mare",()=>new nt);const i=["255, 220, 60","120, 255, 120","255, 255, 255","255, 150, 40"],s=Array.from({length:2},(a,c)=>{const l=new nt,u=t.create("rodeur");l.add(u),l.rotation.y=-Math.PI/2,l.scale.setScalar(1.6+c%3*.5),e.add(l);const d=Rl(l,i[c%i.length],.3+c%2*.1);return{racine:l,yeux:d,cote:c%2?1:-1,vitesse:2.2+c%4*.9,cligne:c*1.3,age:c*.8,vie:5,depart:9,pattes:["patte-avg","patte-avd","patte-arg","patte-ard"].map(f=>u.getObjectByName(f))}}),r=(a,c)=>{a.cote=Math.random()<.5?-1:1,a.depart=8+Math.random()*5,a.vie=3.5+Math.random()*3.5,a.age=-(20+Math.random()*30),a.racine.position.set(a.cote*a.depart,0,-12-Math.random()*16),a.racine.visible=!1};s.forEach((a,c)=>{r(a),a.age=-(12+c*22+Math.random()*10)});function o(a,c,l=!1){for(const u of s){if(l){u.racine.visible=!1;continue}if(u.age+=a,u.cligne+=a,u.age<0)continue;const d=u.age/u.vie,f=d<.2?d/.2:d<.65?1:1-(d-.65)/.35,p=d<.2||d>=.65;u.racine.position.x=u.cote*(u.depart-(u.depart-4.6)*f),u.racine.position.z+=c;const g=u.cote>0?Math.PI+.5:-.5;u.racine.rotation.y=d<.65?g:g+Math.PI,(d>=1||u.racine.position.z>5)&&r(u);const v=Math.max(0,Math.min(1,d*5,(1-d)*4)),h=u.cligne%3.1<.14;for(const b of u.yeux)b.visible=!h&&v>.02,b.material.opacity=v;u.racine.visible=v>.02;const m=p?Math.sin(u.cligne*14):0;u.pattes.forEach((b,x)=>{b&&(b.rotation.z=(x===0||x===3?m:-m)*.8)})}}return o}function iy(n){const e=new xi({color:2375724}),t=new xi({color:5917240}),i=new Ke(new Yt(160,120),e);i.rotation.x=-Math.PI/2,i.position.set(0,0,-40);const s=new Ke(new Yt(mt*2+1.6,120),t);s.rotation.x=-Math.PI/2,s.position.set(0,.01,-40),n.add(i,s);const r=new Ke(new Yt(60,160),new xi({color:1382428,side:ln}));r.rotation.x=Math.PI/2,r.position.set(0,10,-50),r.visible=!1,n.add(r);const o=(()=>{const a=document.createElement("canvas");a.width=a.height=2;const c=a.getContext("2d");c.fillStyle="#e8e4dc",c.fillRect(0,0,2,2),c.fillStyle="#16161c",c.fillRect(0,0,1,1),c.fillRect(1,1,1,1);const l=new xr(a);return l.magFilter=l.minFilter=Lt,l.wrapS=l.wrapT=zi,l.repeat.set(160/(mr*2),120/(mr*2)),l.colorSpace=Tt,l})();return{matSol:e,matChemin:t,sol:i,chemin:s,plafond:r,damier:o}}function sy(n,e,t){const{scene:i,catalogue:s}=n,{ambiante:r,disque:o,halo:a,ciel:c,voute:l}=e,{matSol:u,matChemin:d,sol:f,chemin:p,plafond:g,damier:v}=t,h=new Map;let m=null;function b(A){let E=h.get(A);if(E)return E;const M=new nt,R=gr[A];let I=A.length*7919+A.charCodeAt(0);const _=()=>(I=I*1103515245+12345&2147483647,I/2147483647);for(const D of[-1,1])for(let N=-1;N>-an+1;N-=R.pas*(.7+_()*.6)){const L=R.elements[Math.floor(_()*R.elements.length)],H=s.create(L.nom);H.scale.multiplyScalar(L.echelle),H.position.set(D*(L.x[0]+_()*(L.x[1]-L.x[0])),0,N),H.rotation.y=(D<0?0:Math.PI)+(_()-.5)*.3,L.travers&&(H.rotation.y=_()*Math.PI*2,H.rotation.z=(_()-.5)*.45,H.rotation.x=(_()-.5)*.25),M.add(H);const z=Vh[L.nom];if(z&&!(L.travers&&_()<.6)){const ee=new kt(new Dt({map:Vt(z.rvb),blending:Et,depthWrite:!1}));ee.scale.setScalar(z.taille),ee.position.set(H.position.x,z.hauteur/16*L.echelle,H.position.z),M.add(ee)}}for(let D=-2;D>-an+2;D-=2.5+_()*3){const N=s.create("pave");N.scale.multiplyScalar(1.6),N.position.set((_()*2-1)*mt,.01,D),N.rotation.y=_()*Math.PI,M.add(N)}const S=R.interieur;if(S)for(const D of[-1,1])for(let N=0;N>-an;N-=S.largeur){const L=s.create(S.mur);L.scale.multiplyScalar(S.echelle),L.position.set(D*S.x,0,N-S.largeur/2),L.rotation.y=D<0?0:Math.PI,M.add(L)}if(A==="maison"){let D=0;for(const L of[-1,1])for(let H=-.5;H>-an;H-=1.15){const z=new kt(new Dt({map:Vt(Uo[D++%Uo.length]),blending:Et,depthWrite:!1}));z.scale.setScalar(.9),z.position.set(L*(S.x-.5),7.4-Math.abs(Math.sin(H*.45))*1.3,H),M.add(z)}const N=s.create("escalier");N.scale.multiplyScalar(5),N.position.set(-7.4,0,-40),N.rotation.y=Math.PI/2,M.add(N)}if(A==="gare"){for(let D=0;D>-an;D-=3){const N=s.create("voie");N.scale.multiplyScalar(3),N.position.set(-9,0,D-1.5),N.rotation.y=Math.PI/2,M.add(N)}for(const D of[-30,-58]){const N=s.create("wagon");N.scale.multiplyScalar(4.4),N.position.set(-9,0,D),N.rotation.y=Math.PI/2,M.add(N)}}if(A==="etage"){for(let D=-3;D>-an;D-=6){const N=new kt(new Dt({map:Vt("255, 235, 180"),blending:Et,depthWrite:!1}));N.scale.setScalar(6),N.position.set(0,9.6,D),M.add(N)}for(let D=-4;D>-an+3;D-=3.5+_()*4){const N=s.create("mare-sang");if(N.scale.multiplyScalar(2.4+_()*2),N.position.set((_()*2-1)*7.5,.04,D),N.rotation.y=_()*Math.PI*2,M.add(N),_()<.55){const L=s.create(yi[Math.floor(_()*yi.length)]);L.scale.multiplyScalar(Oi.lutin.echelle*Jn),L.position.set(N.position.x+(_()-.5),.25,D+(_()-.5)),L.rotation.set(0,_()*Math.PI*2,Math.PI/2),M.add(L)}}}if(A==="village"){const D=s.create("eglise");D.scale.multiplyScalar(7),D.position.set(-17,0,-40),D.traverse(N=>{const L=N.material;L!=null&&L.isMeshStandardMaterial&&(L.emissive=new Te(10516544),L.emissiveMap=L.map,L.emissiveIntensity=.9)}),M.add(D);for(const[N,L,H,z]of[[5.5,5,2,7],[5.5,5,-3,7],[5.5,5,-8,7],[6.5,4,9,6],[0,20,9,9]]){const ee=new kt(new Dt({map:Vt("255, 200, 110"),blending:Et,depthWrite:!1,opacity:.8}));ee.scale.setScalar(z),ee.position.set(D.position.x+N,L,D.position.z+H),M.add(ee)}for(let N=-5.6;N>-11.5;N-=1.9)for(let L=-31;L>-47;L-=2.7){if(_()<.2)continue;const H=s.create(_()<.7?"croix":"tombe");H.scale.multiplyScalar(2.1+_()*.5),H.position.set(N+(_()-.5)*.5,0,L+(_()-.5)*.6),H.rotation.set((_()-.5)*.25,(_()-.5)*.4,(_()-.5)*.3),M.add(H)}}for(let D=0;D<kh[A];D++){const N=s.create("brume");N.scale.multiplyScalar(2.2+_()*2.4),N.position.set((_()*2-1)*11,.02,-2-_()*(an-4)),N.rotation.y=_()*Math.PI,N.traverse(L=>{const H=L.material;H&&(H.depthWrite=!1,H.transparent=!0)}),M.add(N)}M.updateMatrixWorld(!0),M.traverse(D=>{D!==M&&(D.matrixAutoUpdate=!1)});const O=M.clone(!0),P=new nt;return P.add(M,O),i.add(P),E={g:P,a:M,b:O},h.set(A,E),E}function x(){const A=b(n.courant),E=(n.avance%an+an)%an+10;A.a.position.z=E,A.b.position.z=E-an,v.offset.y=n.avance/(mr*2)%1}function y(A){var S,O;const E=gr[A];n.courant=A;for(const[P,D]of h)D.g.visible=!n.planActif&&P===A;n.planActif||(b(A).g.visible=!0,x()),f.visible=p.visible=!n.planActif,r.intensity=.5*(E.lumiere??1),r.color.setHex(((S=E.teinte)==null?void 0:S[0])??(E.lumiere?16773328:4872858)),r.groundColor.setHex(((O=E.teinte)==null?void 0:O[1])??(E.lumiere?6965808:657426)),A!==m&&!n.planActif&&(n.tableau&&A!=="maison"&&(i.remove(n.tableau.groupe),n.tableau=null),n.facade&&(i.remove(n.facade),n.facade=null),n.montee=0,m=A);const M=E.interieur;c.visible=o.visible=a.visible=l.visible=!M,l.material.color.setHex(E.ciel),g.visible=!!M&&!n.planActif,M&&(g.position.y=M.hauteur,g.material.color.setHex(M.plafond));const R=M!=null&&M.damier?v:null;u.map!==R&&(u.map=R,u.needsUpdate=!0),p.visible=!(M!=null&&M.damier)&&!n.planActif;const I=M?new Te(E.ciel):new Te(E.sol).lerp(new Te(E.ciel),.45).multiplyScalar(.75);i.background.copy(I);const _=i.fog;_.color.copy(I),_.near=E.brume[0],_.far=E.brume[1],u.color.setHex(E.sol),d.color.setHex(E.chemin)}return{decor:y,poserBandes:x}}const hs=2.4;function ry(n,e,t){const{scene:i,catalogue:s,epaves:r}=n;function o(d,f,p,g,v,h){const m=new nt,b=new nt,x=s.create(f);return b.add(x),m.add(b),m.scale.setScalar(Jn),m.position.set(p,0,g),m.visible=!1,d.add(m),{racine:m,bascule:b,parts:["jambe-g","jambe-d","bras-g","bras-d"].map(y=>x.getObjectByName(y)),depart:v,cible:null,etat:"attend",t:0,vitesse:h,butX:p,butZ:g}}function a(d,f){const p=new nt;i.add(p);const g=(d==="train"?["locomotive","wagon","wagon"]:["helicoptere"]).map(x=>{const y=s.create(x);return y.scale.multiplyScalar(d==="train"?4.4:4),p.add(y),y}),v=d==="helico"?["rotor","rotor-queue"].map(x=>g[0].getObjectByName(x)).filter(x=>!!x):[],h=[0,1,2].map(x=>{const y=o(p,"civil",f*(8.2-x*.5),-15+x*2.6,hs+.7+x*.45,3.1-x*.3);return y.butX=f*(5.6+x*.7),y.butZ=-3-x*1.5,y}),m=h.map((x,y)=>{const A=o(p,"zombie",f*(14+y),-19-y*2.2,hs+1.5+y*.3,4.4);return A.cible=x,A}),b=Array.from({length:4},(x,y)=>{const A=new kt(new Dt({map:Vt(y%2?"255, 120, 30":"255, 190, 60"),blending:Et,depthWrite:!1}));return A.visible=!1,p.add(A),A});n.scenette={quoi:d,cote:f,t:0,groupe:p,vehicules:g,rotors:v,civils:h,zombies:m,flammes:b,explosions:0,fini:!1}}function c(d,f,p){if(d.etat==="attend"){f.t>=d.depart&&(d.etat="court",d.racine.visible=!0);return}d.t+=p;const g=Math.sin(d.t*14),v=!!d.cible||d.etat==="mange";if(d.etat==="court"){const h=d.cible?d.cible.racine.position.x:d.butX,m=d.cible?d.cible.racine.position.z:d.butZ,b=h-d.racine.position.x,x=m-d.racine.position.z,y=Math.hypot(b,x)||1;y>.5&&(d.racine.position.x+=b/y*d.vitesse*p,d.racine.position.z+=x/y*d.vitesse*p),d.racine.rotation.y=Math.atan2(b,x)-Math.PI/2,d.bascule.rotation.z=-.25,d.parts[0]&&(d.parts[0].rotation.z=g*.9),d.parts[1]&&(d.parts[1].rotation.z=-g*.9),d.parts[2]&&(d.parts[2].rotation.z=v?1.4:2.9+g*.2),d.parts[3]&&(d.parts[3].rotation.z=v?1.4:2.9-g*.2),d.cible&&y<.9&&d.cible.etat==="court"?(d.cible.etat="tombe",d.cible.t=0,d.etat="mange",d.t=0,e(d.cible.racine.position.x,1.6,d.cible.racine.position.z+f.groupe.position.z,45,1)):!d.cible&&y<=.5&&(d.racine.rotation.y+=p*4)}else d.etat==="tombe"?d.bascule.rotation.z=Math.min(Math.PI/2,d.bascule.rotation.z+p*6):(d.bascule.rotation.z=-.9+Math.sin(d.t*9)*.12,d.parts[2]&&(d.parts[2].rotation.z=.6+g*.4),d.parts[3]&&(d.parts[3].rotation.z=.6-g*.4))}function l(d,f){for(let x=r.length-1;x>=0;x--)r[x].position.z+=f,r[x].position.z>45&&(i.remove(r[x]),r.splice(x,1));const p=n.scenette,g=p&&!p.fini?-p.cote*.62:0;if(n.lacet+=(g-n.lacet)*Math.min(1,d*2.2),!p)return;p.t+=d,p.groupe.position.z+=f;const v=Math.min(1,p.t/hs),h=1-(1-v)*(1-v),m=Math.min(1,Math.max(0,(p.t-hs)/.5));if(p.quoi==="train")p.vehicules.forEach((x,y)=>{x.position.set(p.cote*(9-m*(y===0?1.8:y===1?.4:-.8)),m*(y===1?.5:0),-78+h*63-y*6.8+m*y*1.2),x.rotation.set(m*(y===1?.5:0),Math.PI/2+p.cote*m*(y===0?-.55:y===1?.75:-.35),m*(y===0?.3:y===2?-.2:0))});else{const x=p.vehicules[0];x.position.set(-p.cote*20+h*p.cote*31,16-h*h*15,-55+h*40),x.rotation.set(m*.35,v*7+Math.PI/2,(1-m)*Math.sin(p.t*9)*.35+m*.55);for(const y of p.rotors)y.rotation[y.name==="rotor"?"y":"z"]+=d*30*(1-m)}for(;p.explosions<3&&p.t>=hs+p.explosions*.8;){const x=p.vehicules[p.explosions%p.vehicules.length];t(x.position.x+(p.explosions-1)*.8,2+p.explosions*.5,x.position.z+p.groupe.position.z,5+p.explosions),p.explosions++}p.t>hs&&p.flammes.forEach((x,y)=>{const A=p.vehicules[y%p.vehicules.length];x.visible=!0,x.position.set(A.position.x+Math.sin(y*2.1)*1.5,2.6+Math.sin(p.t*11+y*2)*.35+y*.3,A.position.z+Math.cos(y*1.7)*1.5),x.scale.setScalar(4.5+Math.sin(p.t*17+y*3)*1.2)});for(const x of p.civils)c(x,p,d);for(const x of p.zombies)c(x,p,d);const b=[...p.civils,...p.zombies].filter(x=>x.etat!=="attend");for(let x=0;x<b.length;x++)for(let y=x+1;y<b.length;y++){const A=b[x],E=b[y];if(A.cible===E||E.cible===A)continue;const M=E.racine.position.x-A.racine.position.x,R=E.racine.position.z-A.racine.position.z,I=Math.hypot(M,R),_=1.5;if(I>=_)continue;const S=(_-I)/2,O=I>.01?M/I:1,P=I>.01?R/I:0;A.etat==="court"&&(A.racine.position.x-=O*S,A.racine.position.z-=P*S),E.etat==="court"&&(E.racine.position.x+=O*S,E.racine.position.z+=P*S)}}function u(){if(n.scenette){for(const d of n.scenette.zombies)d.racine.visible=!1;n.scenette.fini=!0,r.push(n.scenette.groupe),n.scenette=null}}return{lancerScenette:a,majScenette:l,finirScenette:u}}function oy(){const n=document.createElement("canvas");n.width=128,n.height=160;const e=n.getContext("2d");e.fillStyle="#e8dcb4",e.fillRect(0,0,128,160),e.fillStyle="#3a2a1a",e.font="bold 14px serif",e.fillText("Jour 1",10,20);for(let i=34;i<150;i+=9){let s=10;for(;s<116;){const r=4+(s*7+i*3)%13;e.fillRect(s,i,Math.min(r,116-s),2),s+=r+3}}e.fillStyle="rgba(140, 10, 20, 0.85)";for(const[i,s,r]of[[96,40,14],[104,56,7],[30,120,10],[40,132,5],[70,150,8]])e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.fill();e.fillRect(92,50,4,30);const t=new xr(n);return t.colorSpace=Tt,t}function ay(n){const{scene:e,camera:t,catalogue:i}=n;i.setPlaceholder("portiere",()=>new Ke(new Pn(.15,1.5,2.3),new xi({color:9054762}))),i.setPlaceholder("page-carnet",()=>new Ke(new Yt(.42,.52),new At({map:oy(),fog:!1,side:ln})));function s(o){const a=new nt,c={groupe:a,t:0,regard:0,heli:null,alarme:[],approche:null,portiere:null,page:null},l=(d,f,p,g,v)=>{const h=new kt(new Dt({map:Vt(d),blending:Et,depthWrite:!1}));return h.scale.setScalar(f),h.position.set(p,g,v),a.add(h),h},u=(d,f,p,g,v,h=0)=>{const m=i.create(d);return m.scale.multiplyScalar(f),m.position.set(p,h,g),m.rotation.y=v,a.add(m),m};switch(o){case"1":{u("voiture",4.4,6,-14,Math.PI*.5),l("255, 240, 190",4,4.4,1.1,-11.6),l("255, 240, 190",4,7.6,1.1,-11.6);const d=new nt;d.position.set(4.6,.5,-13.2);const f=i.create("portiere");f.position.set(0,.75,-1.1),d.add(f),a.add(d),c.portiere=d,c.approche=new F(-5,0,10);const p=i.create("page-carnet");return p.position.set(.05,-.9,-1.05),p.rotation.x=-.15,p.visible=!1,t.add(p),c.page=p,c.regard=-.35,e.add(a),n.sortieEnCours=c,10}case"6":u("voiture",4.4,5.5,-11,Math.PI*.8),l("255, 240, 190",4,4.2,1.1,-8.8),l("255, 240, 190",4,6.4,1.1,-9.6),c.regard=-.42;break;case"2":u("locomotive",4.4,-7.5,-26,Math.PI/2),u("wagon",4.4,-7.5,-15,Math.PI/2);for(let d=0;d<4;d++)l("255, 220, 140",2.6,-5.8,2.6,-12-d*2.2);c.regard=.4;break;case"3":for(let d=-3;d>-40;d-=3)u("voie",3,0,d,Math.PI/2);u("lanterne",3.2,2.4,-10,0),l("255, 80, 40",3,2.4,3.3,-10);break;case"4":for(let d=-3;d>-18;d-=3)u("voie",3,0,d,Math.PI/2);u("mur-usine",5.6,-6.5,-20,-Math.PI/2),u("mur-usine",5.6,6.5,-20,-Math.PI/2),l("255, 200, 90",5,0,7,-19.5);break;case"5":c.heli=u("helicoptere",4,-30,-34,Math.PI/2,15),l("230, 240, 255",7,0,-1,0).position.copy(new F(-30,13,-34)),c.regard=0;break;case"7":l("255, 210, 60",6,0,7,-7),l("255, 60, 40",3,-3,6,-7),l("255, 60, 40",3,3,6,-7);break;case"8":c.alarme=[l("255, 40, 30",10,-5,7,-8),l("255, 40, 30",10,5,7,-14),l("255, 40, 30",8,0,3,-20)];break;default:return 0}return e.add(a),n.sortieEnCours=c,6}function r(o){const a=n.sortieEnCours;if(!a)return;a.t+=o;const c=Math.min(1,a.t/1.6);if(n.lacet=a.regard*(1-(1-c)*(1-c)),a.approche){const l=Math.min(1,a.t/3.2),u=l*l*(3-2*l);if(a.groupe.position.copy(a.approche).multiplyScalar(u),a.t<3.2&&(n.balancement+=o*9),a.portiere&&(a.portiere.rotation.y=-1.25*Math.min(1,Math.max(0,(a.t-3.4)/1.4))),a.page){const d=Math.min(1,Math.max(0,(a.t-5.2)/.8));a.page.visible=a.t>5.2,a.page.position.y=-.9+d*.9,a.page.rotation.z=Math.sin(a.t*1.3)*.03}}if(a.heli){a.heli.position.x+=o*9,a.groupe.children.at(-1).position.x=a.heli.position.x;const l=a.heli.getObjectByName("rotor");l&&(l.rotation.y+=o*30)}a.alarme.forEach((l,u)=>{l.material.opacity=.35+.65*Math.abs(Math.sin(a.t*4+u))})}return{poserSortie:s,majSortie:r}}function cy(n){const{scene:e,camera:t,catalogue:i}=n;i.setPlaceholder("tableau-de-bord",()=>new nt),i.setPlaceholder("interieur-wagon",()=>new nt);const s=i.create("tableau-de-bord");s.scale.multiplyScalar(1.5),s.rotation.y=-Math.PI/2,s.position.set(0,-1.05,-1.7),s.visible=!1,t.add(s);const r=new nt;for(const d of[-1,1]){const f=i.create("interieur-wagon");f.scale.multiplyScalar(3.4),f.rotation.y=d<0?0:Math.PI,f.position.set(d*2.7,-2.6,-3.2),r.add(f)}const o=new bl(16773320,26,14,1.3);o.position.set(0,.7,-2.5),r.add(o),r.visible=!1,t.add(r);let a=null;function c(){const d=i.create("arbre-mort");d.scale.multiplyScalar(6),d.rotation.set(0,.25,Math.PI/2-.12),d.position.set(6,.8,-36.66666666666667-2.5),e.add(d),a=d}function l(d,f,p){s.visible=d==="voiture",r.visible=d==="train",d==="voiture"&&f&&f.attente<=Do*ti&&!a&&c(),a&&d!=="voiture"&&(e.remove(a),a=null),a&&(a.position.z+=p)}function u(){a&&(e.remove(a),a=null)}return{majTrajet:l,viderTrajet:u}}async function ly(n){const e=fM(n,1,1,{floor:!1,lights:!1,background:1317427}),{scene:t,renderer:i}=e,s=new Xt(62,1,.1,200);s.position.copy(Rn),s.lookAt(0,2.1,-10);const r=s.quaternion.clone();t.add(s);const o=XM(t,s),a=iy(t),c=await GM(),l=new nt,u={scene:t,camera:s,catalogue:c,monde:l,plan:null,planActif:!1,tronconVu:-1,courant:"village",avance:0,facade:null,montee:0,tableau:null,scenette:null,epaves:[],sortieEnCours:null,eclats:[],lacet:0,balancement:0,secousse:0,recul:0,baisse:0},{arme:d,majVue:f}=JM(u,r),{majTrajet:p,viderTrajet:g}=cy(u),{decor:v,poserBandes:h}=sy(u,o,a);t.add(l);const{poserSortie:m,majSortie:b}=ay(u),{barils:x,ouvrirTombe:y,poserBarils:A,renverserBaril:E,majBarils:M}=HM(u),R=ny(u),{gerbe:I,gerbeEn:_,majSang:S}=YM(u),{geoEclat:O,tirer:P,eclater:D,majProjectiles:N,exploser:L,majFeu:H,viderFeu:z}=jM(u),{lancerScenette:ee,majScenette:re,finirScenette:pe}=ry(u,_,L),{poserTableau:Fe,majTableau:ke}=QM(u,O),{construirePlan:Y,viderPlan:te,majPlan:me,solDevant:j}=ty(u,a.damier,v,Fe),{vues:de,retirer:Ae,majEnnemis:qe}=$M(u,I,D,j),Xe=new F;function Oe(V,ae,ce){var ne,Z,Se,he,_e,Je;for(const K of ae)if(K.t==="tir"){const se=de.get(K.id);se&&(P(se,!1),se.sursaut=1,Gh(se.sorte)&&I(se,9,.7))}else if(K.t==="mort"){const se=de.get(K.id);se&&(P(se,!0),se.etat="touche",se.t=0)}else if(K.t==="ruse"){const se=de.get(K.id);se&&(se.sursaut=3)}else if(K.t==="blesse"){const se=de.get(K.id);se&&(se.sursaut=2.5,I(se,110,1.5))}else if(K.t==="morsure")u.secousse=.5;else if(K.t==="freine")u.secousse=Math.max(u.secousse,.3);else if(K.t==="surgit"){u.secousse=.22;const se=V==null?void 0:V.ennemis.find(Pe=>Pe.id===K.id);se&&u.courant==="usine"&&!se.chef&&E(se.x*mt,-se.d),se&&V&&!V.entreVagues&&((ne=V.niveau.vagues[V.vague])!=null&&ne.tombes)&&y(se.x*mt,-se.d)}else if(K.t==="cachettes")A(K.places);else if(K.t==="scenette")K.scenette.quoi==="noel"?u.tableau&&(u.tableau.t=0):ee(K.scenette.quoi,K.scenette.cote);else if(K.t==="scenette-fin")K.scenette.quoi==="noel"?u.tableau&&(u.tableau.bataille=!0):pe();else if(K.t==="apparition"&&((Z=u.tableau)!=null&&Z.bataille)){const se=u.tableau,Pe=V==null?void 0:V.ennemis.find(Le=>Le.id===K.id);if((Pe==null?void 0:Pe.sorte)==="pere-noel")se.pere.racine.visible=!1;else if(Pe){const Le=se.lutins.filter(xe=>xe.racine.visible).sort((xe,$e)=>Math.abs(xe.racine.position.x-Pe.x*mt)-Math.abs($e.racine.position.x-Pe.x*mt))[0];Le&&(Le.racine.visible=!1)}}else K.t==="vide"?u.baisse=1:K.t==="recharge"&&(u.baisse=0,u.recul=.8);const we=V?kc(V)*Mt:kM*.3,je=we>0,Ie=V&&!V.entreVagues?V.niveau.vagues[V.vague]:void 0,C=V!=null&&V.entreVagues?V.niveau.vagues[V.vague+1]:void 0,T=(Ie==null?void 0:Ie.allure)==="fuite"&&je,W=we*ce*(T?-1:1);if(u.planActif?u.montee=0:T?u.montee=Math.min(5.5,u.montee+ce*.7):C!=null&&C.passage&&je&&(u.montee+=ce*(C.passage==="descend"?-.55:C.passage==="monte"?.9:.25)),me(V,ce),V&&!u.planActif&&(C==null?void 0:C.passage)==="perron"&&!u.facade){const K=c.create("manoir");K.scale.multiplyScalar(6),K.rotation.y=-Math.PI/2,K.position.set(0,0,-(V.attente*Tn*we)-7),t.add(K),u.facade=K}u.facade&&(u.facade.position.z+=W);const J=V&&V.entreVagues&&V.vague<0&&V.phase==="jeu"?V.niveau.trajet:void 0;if(p(J,V,W),d.visible=!J&&!u.sortieEnCours,b(ce),W){u.avance+=W,u.balancement+=ce*9,u.planActif||h();for(const K of de.values())K.etat!=="vivant"&&(K.racine.position.z+=W)}qe(V,ce),N(ce),S(ce,W),R(ce,W,!!J||!!u.sortieEnCours||u.planActif&&!!((he=(Se=u.plan)==null?void 0:Se.troncons[u.tronconVu])!=null&&he.interieur)),re(ce,W),V&&!u.plan&&V.phase==="jeu"&&V.entreVagues&&!u.tableau&&((Je=(_e=V.niveau.vagues[V.vague+1])==null?void 0:_e.scenette)==null?void 0:Je.quoi)==="noel"&&Fe(V.attente*Tn*kc(V)*Mt),ke(ce,W),M(ce,W),H(ce),f(V,ce,je)}function U(){e.resize();const V=n.clientWidth||800,ae=n.clientHeight||600;s.aspect=V/ae,s.fov=s.aspect<1.2?74:62,s.updateProjectionMatrix()}return U(),v("village"),{maj:Oe,rendre:()=>i.render(t,s),ecran(V){const ae=de.get(V);return!ae||ae.etat!=="vivant"||(Xe.set(ae.racine.position.x,ae.racine.position.y+ae.hauteur,ae.racine.position.z).project(s),Xe.z>1||Xe.z<-1)?null:{x:(Xe.x*.5+.5)*n.clientWidth,y:(-Xe.y*.5+.5)*n.clientHeight}},decor:v,plan(V){u.tableau&&(u.tableau.groupe.removeFromParent(),u.tableau=null),V?Y(V):(te(),u.planActif=!1)},activerPlan(V){u.planActif=V&&!!u.plan,l.visible=u.planActif,u.tronconVu=-1,u.planActif||v(u.courant)},sortie:m,vider(){var V;u.sortieEnCours&&(t.remove(u.sortieEnCours.groupe),(V=u.sortieEnCours.page)==null||V.removeFromParent(),u.sortieEnCours=null),g();for(const ae of[...de.values()])Ae(ae);u.scenette&&(t.remove(u.scenette.groupe),u.scenette=null),u.tableau&&(u.tableau.groupe.removeFromParent(),u.tableau=null);for(const ae of u.epaves.splice(0))t.remove(ae);for(const ae of x.splice(0))ae.o.removeFromParent();z(),u.lacet=0},redimensionner:U}}const Cl="nuitclavier.scores",uy=[Cl,"nuitclavier.rythme","nuitclavier.son"],Wh=30,Ga=()=>({reussis:[],meilleurs:{},parties:[]}),Zs=n=>typeof n=="number"&&Number.isFinite(n);function dy(n){try{const e=JSON.parse(n.lire(Cl)??"null");if(!e||typeof e!="object")return Ga();const t=Ga();if(Array.isArray(e.reussis)&&(t.reussis=e.reussis.filter(i=>typeof i=="string")),e.meilleurs&&typeof e.meilleurs=="object")for(const[i,s]of Object.entries(e.meilleurs))s&&Zs(s.score)&&Zs(s.mpm)&&Zs(s.precision)&&(t.meilleurs[i]={score:s.score,mpm:s.mpm,precision:s.precision,date:String(s.date??"")});return Array.isArray(e.parties)&&(t.parties=e.parties.filter(i=>i&&Zs(i.score)&&Zs(i.mpm)&&typeof i.niveau=="string").slice(-Wh)),t}catch{return Ga()}}function hy(n,e,t,i,s,r){const o=n.meilleurs[e]??null,a=s.score>((o==null?void 0:o.score)??0),c=s.mots>=5&&s.mpm>((o==null?void 0:o.mpm)??0),l={date:r,niveau:e,rythme:t,gagne:i,score:s.score,mpm:s.mpm,motsParSeconde:s.motsParSeconde,precision:s.precision,mots:s.mots};return{sauvegarde:{reussis:i&&!n.reussis.includes(e)?[...n.reussis,e]:n.reussis,meilleurs:{...n.meilleurs,[e]:{score:Math.max(s.score,(o==null?void 0:o.score)??0),mpm:c?s.mpm:(o==null?void 0:o.mpm)??0,precision:a?s.precision:(o==null?void 0:o.precision)??s.precision,date:a||c?r:(o==null?void 0:o.date)??r}},parties:[...n.parties,l].slice(-Wh)},recordScore:a,recordVitesse:c,ancien:o}}function fy(n,e){n.ecrire(Cl,JSON.stringify(e))}function py(n,e,t){const i=e.indexOf(t);return i===0||i>0&&n.reussis.includes(e[i-1])}const qh="nuitclavier.son";let cn=null,Bi=null,br=!1;try{br=localStorage.getItem(qh)==="non"}catch{}const vo=()=>br;function my(n){br=n;try{localStorage.setItem(qh,n?"non":"oui")}catch{}}function xn(){if(br)return null;try{if(cn??(cn=new AudioContext),cn.state==="suspended"&&cn.resume(),!Bi){Bi=cn.createBuffer(1,cn.sampleRate*.5,cn.sampleRate);const n=Bi.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}return cn}catch{return null}}function St(n,e,t,i=0){const s=xn();if(!s||!Bi)return;const r=s.currentTime+i,o=s.createBufferSource();o.buffer=Bi;const a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(Math.max(80,e/8),r+n);const c=s.createGain();c.gain.setValueAtTime(t,r),c.gain.exponentialRampToValueAtTime(.001,r+n),o.connect(a).connect(c).connect(s.destination),o.start(r),o.stop(r+n+.02)}function ct(n,e,t,i,s="square",r=0){const o=xn();if(!o)return;const a=o.currentTime+r,c=o.createOscillator();c.type=s,c.frequency.setValueAtTime(n,a),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+t);const l=o.createGain();l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(l).connect(o.destination),c.start(a),c.stop(a+t+.02)}let Wa=null;function gy(n){if(Wa)return Wa;const e=n.createWaveShaper(),t=new Float32Array(1024);for(let s=0;s<t.length;s++){const r=s/(t.length-1)*2-1;t[s]=Math.tanh(r*3.5)}e.curve=t;const i=n.createDynamicsCompressor();return i.threshold.value=-18,i.ratio.value=8,i.attack.value=.001,i.release.value=.12,e.connect(i).connect(n.destination),Wa=e,e}function yd(n){const e=xn();if(!e||!Bi)return;const t=e.currentTime,i=gy(e),s=(a,c,l,u,d,f=.7)=>{const p=e.createBufferSource();p.buffer=Bi,p.playbackRate.value=.8+Math.random()*.4;const g=e.createBiquadFilter();g.type=a,g.Q.value=f,g.frequency.setValueAtTime(c,t),g.frequency.exponentialRampToValueAtTime(l,t+u);const v=e.createGain();v.gain.setValueAtTime(d,t),v.gain.exponentialRampToValueAtTime(.001,t+u),p.connect(g).connect(v).connect(i),p.start(t,Math.random()*.2),p.stop(t+u+.02)};s("highpass",2500,1200,.035,1.6),s("bandpass",1400,350,.11+n*.14,1.1,.9),s("lowpass",900,120,.25+n*.45,.35+n*.35);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(170-n*40,t),r.frequency.exponentialRampToValueAtTime(38,t+.1+n*.12);const o=e.createGain();o.gain.setValueAtTime(.9+n*.5,t),o.gain.exponentialRampToValueAtTime(.001,t+.12+n*.16),r.connect(o).connect(i),r.start(t),r.stop(t+.35)}const Hi=new Map;let Gc=!1;function Wc(n){Gc||(Gc=!0,(async()=>{try{const e=await(await fetch("./assets/sons/sons.json")).json();await Promise.all(Object.entries(e).map(async([t,i])=>{const s=await(await fetch(`./assets/sons/${i}`)).arrayBuffer();Hi.set(t,await n.decodeAudioData(s))}))}catch{}})())}function xt(n,e,t,i=0,s=0,r=!1){const o=xn(),a=Hi.get(n);if(!o||!a)return!1;const c=o.currentTime+s,l=o.createBufferSource();l.buffer=a,l.playbackRate.value=t*(.94+Math.random()*.12);const u=o.createGain();u.gain.setValueAtTime(e,c),i&&(u.gain.setValueAtTime(e,c+i*.5),u.gain.exponentialRampToValueAtTime(.001,c+i));let d=l;if(r){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=2200,l.connect(f),d=f}return d.connect(u).connect(o.destination),l.start(c),i&&l.stop(c+i+.02),!0}const Pl=n=>440*2**((n-69)/12);function vy(){const n=xn();if(!n)return;const e=n.createBiquadFilter();e.type="lowpass",e.frequency.value=850;const t=n.createGain();t.gain.value=.055;const i=n.createDelay(1);i.delayTime.value=.37;const s=n.createGain();s.gain.value=.5,e.connect(t).connect(n.destination),t.connect(i).connect(s).connect(i),s.connect(n.destination);let r=n.currentTime+.1;const o=(c,l,u)=>{for(const[d,f]of[[.5,.3],[1,.55],[2,.3],[3,.12],[4,.07]]){const p=n.createOscillator();p.frequency.value=Pl(c)*d;const g=n.createGain();g.gain.setValueAtTime(1e-4,l),g.gain.exponentialRampToValueAtTime(f,l+.03),g.gain.setValueAtTime(f,l+u),g.gain.exponentialRampToValueAtTime(1e-4,l+u+.25),p.connect(g).connect(e),p.start(l),p.stop(l+u+.3)}},a=(c,l)=>{for(const[u,d]of c)o(u,r,d),r+=d;r+=l};a([[81,.13],[79,.13],[81,1.3]],.3),a([[79,.11],[77,.11],[76,.11],[74,.11],[73,.7],[74,1.3]],.6),a([[69,.13],[67,.13],[69,1.2]],.3),a([[64,.16],[65,.16],[61,.65],[62,1.3]],.6),a([[57,.13],[55,.13],[57,1.2]],.3),a([[55,.11],[53,.11],[52,.11],[50,.11],[49,.7],[50,1.3]],.5),o(38,r,6.4),[49,52,55,58,61,64].forEach((c,l)=>o(c,r+.5+l*.36,3.4-l*.36)),[50,54,57,62].forEach(c=>o(c,r+4.2,2.4))}const bd=[[79,1.5],[81,.5],[79,1],[76,3],[79,1.5],[81,.5],[79,1],[76,3],[86,2],[86,1],[83,3],[84,2],[84,1],[79,3],[81,2],[81,1],[84,1.5],[83,.5],[81,1],[79,1.5],[81,.5],[79,1],[76,3],[81,2],[81,1],[84,1.5],[83,.5],[81,1],[79,1.5],[81,.5],[79,1],[76,3],[86,2],[86,1],[89,1.5],[86,.5],[83,1],[84,3],[88,3],[84,1],[79,1],[76,1],[79,1.5],[77,.5],[74,1],[72,6]];let fs=null;function Xh(n){const e=cn;if(fs){const u=fs;fs=null,u.minuterie&&clearTimeout(u.minuterie),e&&u.gain.gain.setTargetAtTime(0,e.currentTime,.4)}const t=n?xn():null;if(!t)return;const i=t.createGain();i.gain.value=.16;const s=t.createDelay(1);s.delayTime.value=.23;const r=t.createGain();r.gain.value=.35,i.connect(t.destination),i.connect(s).connect(r).connect(s),r.connect(t.destination);const o={gain:i,minuterie:null};fs=o;let a=0;const c=(u,d,f)=>{for(const[p,g,v]of[[1,.5,1.6],[4.07,.12,.35],[2,.08,.8]]){const h=t.createOscillator();h.type="sine",h.frequency.value=Pl(u)*p*2**(f/1200);const m=t.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(g,d+.004),m.gain.exponentialRampToValueAtTime(1e-4,d+v),h.connect(m).connect(i),h.start(d),h.stop(d+v+.05)}},l=()=>{if(fs!==o)return;const u=a++%4,d=.24*(1+u*.12);let f=t.currentTime+.1;bd.forEach(([p,g],v)=>{const h=1+v/bd.length*.15*(u+1);Math.random()>.06&&c(p-u*.5,f,(Math.random()-.5)*70+(v%7===3?-45:0)),f+=g*d*h}),o.minuterie=setTimeout(l,(f-t.currentTime+1.2)*1e3)};l()}const Sd=["chouette","loup","fantome","corbeau","orgue","hyene","chouette","ours","sorciere","corbeau","loup","chouette","orgue"],_y={chien:["chien",.55,1,1.6],cochon:["cochon",.6,1,1.8],"chauve-souris":["chauve-souris",.45,1,1.1],loup:["ours",.45,1.5,1.5],ours:["ours",.7,1,2.4],hyene:["hyene",.8,.85,1.2],poulpe:["ours",.8,.5,3],golem:["ours",.55,.7,3],lutin:["rire-mauvais",.5,1.7,1.3],fantome:["fantome",.55,1,3.5],sorciere:["sorciere",.7,1,3],epouvantail:["corbeau",.6,.85,2],"homme-citrouille":["rire-mauvais",.55,.8,1.8],renne:["ours",.6,1.25,1.6],"pere-noel":["hohoho",1.2,.58,2.6],geant:["ours",.85,.8,2.8],momie:["ours",.8,.62,3]};let Qs=null,xy=0,so=null;function Ed(n){const e=cn;if(so&&e){const r=so;so=null,r.gain.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>{try{r.src.stop()}catch{}},1500)}const t=Hi.get("grillons");if(!n||!e||br||!t)return;const i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createGain();s.gain.setValueAtTime(0,e.currentTime),s.gain.linearRampToValueAtTime(.16,e.currentTime+2),i.connect(s).connect(e.destination),i.start(),so={src:i,gain:s}}let ro=null;function qc(n){const e=cn;if(ro&&e){const o=ro;ro=null,o.gain.gain.setTargetAtTime(0,e.currentTime,.15),setTimeout(()=>{try{o.src.stop()}catch{}},800)}const t=n?xn():null,i=Hi.get("moteur");if(!t||!i)return;const s=t.createBufferSource();s.buffer=i,s.loop=!0,s.loopStart=.2,s.loopEnd=i.duration-.2;const r=t.createGain();r.gain.setValueAtTime(0,t.currentTime),r.gain.linearRampToValueAtTime(.55,t.currentTime+1.5),s.connect(r).connect(t.destination),s.start(),ro={src:s,gain:r}}const My={geant:{tempo:138,gamme:[62,63,65,66,69,70,74,75],basse:[38,38,45,38,39,38,44,45],haut:"piano",bas:"cuivre",tambour:4,graine:11},momie:{tempo:126,gamme:[64,65,68,69,71,72,74,76],basse:[40,41,40,44,40,41,47,44],haut:"luth",bas:"luth",tambour:2,graine:23},poulpe:{tempo:112,gamme:[60,62,64,66,68,70,72,74],basse:[36,42,36,40,36,42,44,38],haut:"piano",bas:"orgue",tambour:0,graine:37},"pere-noel":{tempo:168,gamme:[67,68,70,72,74,75,79,80],basse:[43,43,50,43,44,43,50,49],haut:"carillon",bas:"piano",tambour:8,graine:41},emetteur:{tempo:144,gamme:[69,71,72,74,76,77,79,81],basse:[45,45,45,52,45,45,48,52],haut:"bip",bas:"orgue",tambour:4,graine:53},golem:{tempo:96,gamme:[48,49,54,55,60,61,66,67],basse:[24,24,30,24,25,24,30,31],haut:"cuivre",bas:"orgue",tambour:2,graine:67}};let hi=null;function jh(n){if(hi&&hi.sorte===n)return;const e=cn;if(hi){const p=hi;if(hi=null,p.minuterie&&clearTimeout(p.minuterie),e&&p.gain.gain.setTargetAtTime(0,e.currentTime,.5),p.source&&e){const g=p.source;setTimeout(()=>{try{g.stop()}catch{}},2500)}}const t=n?Hi.get(`boss-${n}`):void 0;if(n&&t){const p=xn();if(!p)return;const g=p.createGain();g.gain.setValueAtTime(0,p.currentTime),g.gain.linearRampToValueAtTime(.5,p.currentTime+1.5),g.connect(p.destination);const v=p.createBufferSource();v.buffer=t,v.loop=!0,v.connect(g),v.start(),hi={gain:g,minuterie:null,sorte:n,source:v};return}const i=n?My[n]:void 0,s=i?xn():null;if(!i||!s)return;const r=s.createGain();r.gain.setValueAtTime(0,s.currentTime),r.gain.linearRampToValueAtTime(.2,s.currentTime+1.2),r.connect(s.destination);const o={gain:r,minuterie:null,sorte:n};hi=o;let a=i.graine;const c=()=>(a=a*1103515245+12345&2147483647,a/2147483647),l=(p,g,v,h,m)=>{const b=Pl(p),x=h==="piano"?[["triangle",1,.5],["sine",2,.18],["square",4,.03]]:h==="cuivre"?[["sawtooth",1,.32],["sawtooth",1.005,.25]]:h==="luth"?[["triangle",1,.45],["sawtooth",2,.06]]:h==="carillon"?[["sine",1,.4],["sine",2.76,.14],["sine",5.4,.06]]:h==="bip"?[["square",1,.18]]:[["sine",1,.45],["triangle",2,.12]],y=h==="carillon"?v*3:h==="orgue"?v*.95:h==="bip"?v*.5:v*1.6,A=s.createBiquadFilter();A.type="lowpass",A.frequency.value=h==="cuivre"?900+m*900:5e3,A.connect(r);for(const[E,M,R]of x){const I=s.createOscillator();I.type=E,I.frequency.value=b*M,n==="poulpe"&&(I.frequency.setValueAtTime(b*M*.985,g),I.frequency.linearRampToValueAtTime(b*M,g+v));const _=s.createGain();_.gain.setValueAtTime(1e-4,g),_.gain.exponentialRampToValueAtTime(R*(.5+m*.5),g+(h==="orgue"?.03:.004)),_.gain.exponentialRampToValueAtTime(1e-4,g+y),I.connect(_).connect(A),I.start(g),I.stop(g+y+.05)}},u=(p,g)=>{const v=s.createOscillator();v.frequency.setValueAtTime(110,p),v.frequency.exponentialRampToValueAtTime(40,p+.25);const h=s.createGain();h.gain.setValueAtTime(.5*g,p),h.gain.exponentialRampToValueAtTime(1e-4,p+.3),v.connect(h).connect(r),v.start(p),v.stop(p+.32)};let d=0;const f=()=>{if(hi!==o)return;const p=60/i.tempo/4,g=s.currentTime+.05;for(let m=0;m<8;m++)l(i.basse[(m+d*8)%i.basse.length],g+m*2*p,2*p,i.bas,m%2?.5:.8),i.tambour&&m%(i.tambour/2||1)===0&&u(g+m*2*p,m===0?1:.6);let v=0,h=Math.floor(c()*i.gamme.length);for(;v<16;){const m=2+Math.floor(c()*(d%4===3?6:4)),b=c()<.5?-1:1;for(let x=0;x<m&&v<16;x++,v++)h=Math.max(0,Math.min(i.gamme.length-1,h+b*(c()<.75?1:2))),l(i.gamme[h],g+v*p,p,i.haut,x===0?1:.6),x===0&&c()<.35&&l(i.gamme[h]+1,g+v*p,p,i.haut,.5);v+=Math.floor(c()*3)}if(n==="pere-noel"&&d%2===1)for(let m=0;m<8;m++)St(.06,9e3,.05,g+m*2*p+p);d++,o.minuterie=setTimeout(f,(g+16*p-s.currentTime-.08)*1e3)};f()}function Yh(n){n!==!!fs&&Xh(n)}function $h(n){if(Qs&&(clearTimeout(Qs),Qs=null),Ed(!1),n||(Xh(!1),qc(!1),jh(null)),!n)return;let e=0;const t=()=>{Qs!==null&&(Hi.has("grillons")?Ed(!0):e++<20&&setTimeout(t,500))};setTimeout(t,300);const i=s=>{Qs=setTimeout(()=>{const r=Sd[xy++%Sd.length];r==="orgue"?vy():r==="hyene"?xt("hyene",.3,.8,0,0,!0):r==="ours"?xt("ours",.22,.9,3.5,0,!0):xt(r,r==="loup"?.3:.22,1,r==="loup"?10:0,0,!0),i(8e3+Math.random()*9e3)},s)};i(5e3)}async function yy(n){try{cn??(cn=new AudioContext);const e=Object.entries(await(await fetch("./assets/sons/sons.json")).json());let t=0;await Promise.all(e.map(async([i,s])=>{try{Hi.set(i,await cn.decodeAudioData(await(await fetch(`./assets/sons/${s}`)).arrayBuffer()))}catch{}n(++t,e.length)})),Gc=!0}catch{}}function Kh(){const n=xn();n&&Wc(n)}const Ue={bip(){for(let n=0;n<4;n++)ct(1180,1180,.16,.06,"square",n*.55)},freinage(){ct(1400,700,1.4,.05,"sawtooth"),St(1.6,4200,.22),St(.6,700,.5,1.5)},tir(){const n=xn();n&&Wc(n),xt("tir",.18,1.2,.35)||yd(.15)},coup(){const n=xn();n&&Wc(n),!xt("coup",1,1)&&!xt("tir",1,.85)&&yd(1)},faute(){const n=xt("clic",2.6,1,.3);n&&xt("clic",2.4,1.08,.3,.15);for(const e of n?[0,.15]:[0,.11])St(.018,7e3,.5,e),ct(2400,1500,.02,.12,"square",e)},vide(){Ue.faute()},recharge(){St(.05,5e3,.3),St(.07,2500,.35,.14),ct(300,600,.08,.12,"triangle",.14)},cri(n,e=!1){const t=_y[n];return!!t&&xt(t[0],t[1]*(e?.5:1),t[2],t[3])},menace(){ct(110,70,.4,.18,"sawtooth")},rires(n){xt("rires",.55,1.2,n),xt("rires",.4,1.5,Math.max(.5,n-.4),.4),xt("rire-mauvais",.35,1.45,n,.2);for(let e=.3;e<n-.8;e+=2.3)xt("hohoho",1,.62,0,e)},hohoho(n=0){xt("hohoho",1.2,.58,0,n)},pereNoel(n=0){xt("hohoho",1.3,.58,0,n),xt("rire-mauvais",1,.62,5,n+2.1)},grince(n=6){xt("escalier",.9,1,n)},crac(n=0){St(.05,6e3,.7,n),ct(1500,400,.05,.25,"square",n),St(.03,3e3,.4,n+.07)},hurle(n=0){xt("cri",1,1.3,0,n)},gronde(n=0){xt("rire-mauvais",.9,.55,4,n),ct(70,38,1.6,.4,"sawtooth",n)},voiture(){qc(!1),xt("depart-course",.9,1)||(ct(55,110,2.2,.16,"sawtooth"),St(8.5,500,.1))},moteur(n){qc(n)},wagon(){St(8.8,380,.14);for(let n=.3;n<8.6;n+=.62)St(.05,1600,.22,n),St(.05,1300,.18,n+.13)},explosion(n=0){xt("tir",1,.38,0,n),St(1.2,500,.6,n),ct(70,28,.9,.5,"sine",n)},train(){for(let n=0;n<12;n++)St(.22,300+n*40,.12+n*.03,n*.19);ct(880,860,.9,.14,"square",.6),ct(1108,1090,.9,.1,"square",.6),St(.9,5e3,.35,2.1)},helico(){for(let n=0;n<26;n++)St(.07,420,.3,n*.085+(n>16?(n-16)*.012:0));ct(520,200,2.2,.08,"sawtooth",.2)},laser(){ct(220,2400,1.5,.13,"sawtooth"),ct(330,3200,1.5,.08,"square"),ct(2600,300,.5,.25,"sawtooth",1.5),St(.4,6e3,.3,1.5)},surgit(){ct(180,950,.28,.3,"sawtooth"),ct(190,1010,.3,.2,"square"),St(.3,4e3,.3)},potion(){[520,660,880].forEach((n,e)=>ct(n,n*1.02,.14,.15,"sine",e*.08))},morsure(){St(.3,900,.5),ct(240,60,.35,.3,"sawtooth")},blesse(){St(.3,1500,.5),ct(90,40,.45,.4,"sawtooth")},juste(){ct(520,520,.09,.16,"triangle"),ct(780,780,.14,.16,"triangle",.09)},faux(){ct(200,90,.4,.25,"sawtooth")},vague(){ct(196,196,.18,.14,"triangle"),ct(147,147,.3,.14,"triangle",.18)},gagne(){[392,494,587,784].forEach((n,e)=>ct(n,n,.2,.16,"triangle",e*.14))},perdu(){[294,247,196,131].forEach((n,e)=>ct(n,n*.97,.3,.18,"sawtooth",e*.22))}},by=400;class Sy{constructor(e,t){Zt(this,"debut");Zt(this,"clics",0);Zt(this,"touches",0);Zt(this,"defils",0);Zt(this,"dernierDefil",-1/0);Zt(this,"distance",0);Zt(this,"devant");Zt(this,"devantDepuis");Zt(this,"tempsDevant",0);this.debut=e,this.devant=t,this.devantDepuis=e}clic(){this.clics++}touche(){this.touches++}defil(e){e-this.dernierDefil>by&&this.defils++,this.dernierDefil=e}souris(e,t,i){i>0&&(this.distance+=Math.hypot(e,t)/i)}premierPlan(e,t){e!==this.devant&&(this.devant&&(this.tempsDevant+=t-this.devantDepuis),this.devant=e,this.devantDepuis=t)}relever(e){const t=this.tempsDevant+(this.devant?e-Math.max(this.devantDepuis,this.debut):0),i={clics:this.clics,touches:this.touches,defil:this.defils,souris:Math.round(this.distance*100)/100,premier:Math.min(60,Math.round(t/100)/10)};return this.debut=e,this.devantDepuis=e,this.clics=this.touches=this.defils=0,this.distance=0,this.tempsDevant=0,i}}const Ey=(n,e)=>e?Math.round(100*n/e):0,ps=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ty(n,e="#1f5fbf"){const t=Math.min(...n.map(f=>f[0])),i=Math.max(...n.map(f=>f[1])),s=560,r=90,o=20,a=70,c=10,l=f=>c+(f-t)/(i-t||1)*(s-2*c);let u="",d="";for(const[f,p,g]of n){const v=g?o:a;u+=`${u?"L":"M"}${l(f).toFixed(1)},${v} L${l(p).toFixed(1)},${v} `,d+=`<line x1="${l(f).toFixed(1)}" y1="8" x2="${l(f).toFixed(1)}" y2="${r-8}" stroke="#bbb" stroke-dasharray="3 3"/><text x="${((l(f)+l(p))/2).toFixed(1)}" y="${r-2}" text-anchor="middle" font-size="13" fill="#555">${g}</text>`}return`<svg viewBox="0 0 ${s} ${r+6}" width="100%" style="max-width:${s}px;display:block;margin:8px auto" role="img" aria-label="${ps("Chronogramme : "+n.map(f=>f[2]).join(" "))}">`+d+`<path d="${u}" fill="none" stroke="${e}" stroke-width="4" stroke-linejoin="round"/></svg>`}const Ay="ABCDEFGH",Td="#1e7a3c",qa="#2d5d8a";function wy(n,e){var o;const t=((o=n.votes)==null?void 0:o.reduce((a,c)=>a+c,0))??0,i=n.question.choix.map((a,c)=>{var x,y;const l=n.montre&&c===n.bonne,u=n.montre&&c!==n.bonne,d=n.moi===c,f=((x=n.votes)==null?void 0:x[c])??0,p=Ey(f,t),g=l?Td:d?qa:"#c9c2b4",v=n.montre?`linear-gradient(90deg,${l?"rgba(30,122,60,.22)":"rgba(178,58,46,.14)"} ${p}%,#fff ${p}%)`:d?"#e3edf7":"#fff",h=[d?`<span style="background:${qa};color:#fff;border-radius:6px;padding:1px 7px;font-size:13px">${n.montre?"ta réponse":"ton choix"}</span>`:"",l?`<span style="color:${Td};font-weight:700">✓ bonne réponse</span>`:"",n.montre?`<span style="margin-left:auto;font-weight:700;white-space:nowrap">${f} élève${f>1?"s":""} · ${p} %</span>`:""].join(" "),m=n.montre&&((y=n.pourquoi)!=null&&y[c])?`<div style="margin-top:6px;font-size:15px;color:${u?"#5a3a36":"#1d4a2c"}">${ps(n.pourquoi[c])}</div>`:"",b=n.montre?"div":"button";return`<${b} ${b==="button"?`type="button" data-choix="${c}"`:""} style="display:block;width:100%;text-align:left;margin:8px 0;padding:10px 14px;border:3px solid ${g};border-radius:10px;background:${v};color:#222;font:inherit;${b==="button"?"cursor:pointer;":""}"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><strong style="font-size:18px">${Ay[c]}</strong><span style="flex:1 1 60%">${ps(a)}</span>${h}</div>${m}</${b}>`}).join(""),s=`${n.repondu} élève${n.repondu>1?"s ont":" a"} répondu sur ${n.presents} connecté${n.presents>1?"s":""}`,r=n.montre?`${t} réponse${t>1?"s":""}. On en parle ensemble ; le professeur passera ensuite à la suite.`:(n.moi!==void 0&&n.moi>=0?"Réponse envoyée. Tu peux encore changer d'avis jusqu'à ce que le professeur montre les réponses.":"Choisis ta réponse : personne ne verra ton nom, seulement combien d'élèves ont pris chaque choix.")+` <span style="color:#666">(${s})</span>`;return`<div style="font-size:14px;color:#666;letter-spacing:.02em">CORRECTION COLLECTIVE · ${ps(n.titre)} · question ${n.rang+1} sur ${n.total}</div>`+(n.question.notion?`<div style="font-size:14px;color:${qa};margin-top:2px">Notion : ${ps(n.question.notion)}</div>`:"")+`<h2 style="font-size:22px;line-height:1.3;margin:10px 0">${ps(n.question.enonce)}</h2>`+(n.question.signal?Ty(n.question.signal):"")+i+`<p style="margin:12px 0 0;font-size:15px">${r}</p>`}const qn=1,Xc={pseudo:20,journal:50,reponse:500},Ry=1e4,jc={attendVisa:"attend-visa",lu:"lu",document:"document"},Cy=25e3,Py=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),Ly=4e4;function Iy(n,e=Ly){if(n.length>e)return null;try{const t=JSON.parse(n);return Py(t)?t:null}catch{return null}}function Dy(n){const e=Iy(n,1/0);return!e||typeof e.t!="string"||typeof e.v!="number"?null:e}const Jh={texte:1e3,image:6e5},Uy=1600;async function Zh(n){let e,t,i;if(n instanceof Blob){const r=await createImageBitmap(n);e=r,t=r.width,i=r.height}else e=n,t=n.videoWidth,i=n.videoHeight;if(!t||!i)throw new Error("Image vide.");let s=Math.min(Uy,Math.max(t,i));for(let r=0;r<8;r++){const o=s/Math.max(t,i),a=document.createElement("canvas");a.width=Math.max(1,Math.round(t*o)),a.height=Math.max(1,Math.round(i*o));const c=a.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,a.width,a.height),c.drawImage(e,0,0,a.width,a.height);const l=a.toDataURL("image/jpeg",r<2?.82:.7);if(l.length<=Jh.image)return l;s=Math.round(s*.75)}throw new Error("Image trop grande.")}function Ny(n){var e;for(const t of((e=n.clipboardData)==null?void 0:e.items)??[])if(t.kind==="file"&&t.type.startsWith("image/"))return t.getAsFile();return null}const Fy=()=>{var n;return typeof navigator<"u"&&!!((n=navigator.mediaDevices)!=null&&n.getDisplayMedia)};async function Oy(){const n={video:{displaySurface:"browser"},audio:!1,preferCurrentTab:!0,selfBrowserSurface:"include"},e=await navigator.mediaDevices.getDisplayMedia(n);try{const t=document.createElement("video");return t.muted=!0,t.srcObject=e,await t.play(),await new Promise(i=>setTimeout(i,300)),await Zh(t)}finally{for(const t of e.getTracks())t.stop()}}const Li="#2d5d8a",By='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-4 4v-4H4z"/><path d="M8 9h8M8 12h5" stroke-linecap="round"/></svg>',zy=12e3;function ky(){if(document.getElementById("dlm-chat-style"))return;const n=document.createElement("style");n.id="dlm-chat-style",n.textContent=`@keyframes dlm-chat-secoue{0%,100%{transform:rotate(0)}15%{transform:rotate(-16deg) scale(1.12)}30%{transform:rotate(14deg) scale(1.12)}45%{transform:rotate(-10deg)}60%{transform:rotate(8deg)}75%{transform:rotate(-4deg)}}
.dlm-chat-secoue{animation:dlm-chat-secoue .7s ease-in-out 2}
@media (prefers-reduced-motion:reduce){.dlm-chat-secoue{animation:none;outline:4px solid #e0a030}}
#dlm-chat-bouton:focus-visible,#dlm-chat button:focus-visible,#dlm-chat textarea:focus-visible{outline:3px solid #e0a030;outline-offset:2px}`,document.head.appendChild(n)}const Vy=n=>new Date(n).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});function dt(n,e,t){const i=document.createElement(n);return i.style.cssText=e,t!==void 0&&(i.textContent=t),i}function Bt(n,e){n.style.display=e?n.dataset.affichage??"":"none"}function Hy(n){const e=dt("div","position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:16px;box-sizing:border-box"),t=dt("img","max-width:100%;max-height:100%;object-fit:contain;background:#fff;border-radius:4px");t.src=n,t.alt="Image du chat en grand",e.appendChild(t);const i=()=>{e.remove(),removeEventListener("keydown",s,!0)},s=r=>{r.key==="Escape"&&(r.stopPropagation(),i())};e.onclick=i,addEventListener("keydown",s,!0),document.body.appendChild(e)}function Gy(n,e,t){ky();const i="dlm.suivi.chatvu."+e;let s=Number(t.lire(i))||0,r=[],o=!1,a=null,c=0,l=!1;const u=dt("button",`position:fixed;right:16px;bottom:64px;z-index:99990;width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:${Li};color:#fff;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:0`);u.id="dlm-chat-bouton",u.type="button",u.dataset.affichage="flex",Bt(u,!1),u.innerHTML=By,u.title="Discussion de la classe",u.setAttribute("aria-label","Discussion de la classe");const d=dt("span","position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;border-radius:11px;background:#c0392b;color:#fff;font:700 13px/22px system-ui,sans-serif;text-align:center;padding:0 5px;box-sizing:border-box;border:2px solid #fff");Bt(d,!1),u.appendChild(d);const f=dt("section","position:fixed;right:16px;bottom:132px;z-index:99991;width:min(380px,calc(100vw - 32px));height:min(520px,calc(100vh - 150px));display:flex;flex-direction:column;background:#fbf8f1;color:#222;border:3px solid "+Li+";border-radius:14px;box-shadow:0 10px 36px rgba(0,0,0,.4);font:15px/1.4 system-ui,sans-serif;overflow:hidden");f.id="dlm-chat",f.dataset.affichage="flex",Bt(f,!1),f.setAttribute("aria-label","Discussion de la classe");const p=dt("div",`display:flex;align-items:center;gap:8px;padding:10px 12px;background:${Li};color:#fff`),g=dt("strong","flex:1","Discussion de la classe"),v=dt("button","border:0;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 4px","×");v.type="button",v.setAttribute("aria-label","Fermer la discussion"),p.append(g,v);const h=dt("div","flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px");h.setAttribute("role","log");const m=dt("p","margin:auto 0;color:#6c675d;text-align:center;font-size:14px","Écris ici, ou envoie une capture de ton écran. Toute la classe et le professeur voient tes messages."),b=dt("form","display:grid;gap:6px;padding:10px 12px;border-top:1px solid #d6cfbf;background:#f4efe4"),x=dt("div","display:flex;align-items:center;gap:8px;font-size:13px");x.dataset.affichage="flex",Bt(x,!1);const y=dt("img","max-height:60px;max-width:120px;border:1px solid #aaa;border-radius:4px");y.alt="Image prête à partir";const A=dt("button","border:1px solid #999;background:#fff;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:13px","Retirer l'image");A.type="button",x.append(y,A);const E=dt("textarea","box-sizing:border-box;width:100%;resize:none;font:15px system-ui,sans-serif;padding:6px 8px;border:2px solid #888;border-radius:8px;background:#fff;color:#222");E.rows=2,E.maxLength=1e3,E.placeholder="Écris à la classe (Ctrl+V colle une capture)",E.setAttribute("aria-label","Message à la classe");const M=dt("div","display:flex;flex-wrap:wrap;gap:6px"),R=`font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:6px;border:2px solid ${Li};background:#fff;color:${Li};cursor:pointer`,I=dt("button",R,"Capturer mon écran");I.type="button",Fy()||Bt(I,!1);const _=dt("button",R,"Joindre une image");_.type="button";const S=dt("input","display:none");S.type="file",S.accept="image/*";const O=dt("button",`margin-left:auto;font:700 14px system-ui,sans-serif;padding:6px 14px;border:0;border-radius:6px;background:${Li};color:#fff;cursor:pointer`,"Envoyer");M.append(I,_,S,O);const P=dt("p","margin:0;font-size:13px;color:#b8442b;min-height:0");P.setAttribute("role","status"),b.append(x,E,M,P),f.append(p,h,b);for(const j of["keydown","keyup","keypress","pointerdown","mousedown","click","wheel","touchstart"])f.addEventListener(j,de=>de.stopPropagation());u.addEventListener("pointerdown",j=>j.stopPropagation());const D=j=>j.de!==n.moi();function N(){return r.filter(j=>D(j)&&j.ts>s)}const L=()=>N().some(j=>j.de==="prof");function H(){const j=r.filter(D).pop();j&&j.ts>s&&(s=j.ts,t.ecrire(i,String(s))),Bt(d,!1)}function z(){u.classList.remove("dlm-chat-secoue"),u.offsetWidth,u.classList.add("dlm-chat-secoue")}function ee(){const j=N().length;d.textContent=j>9?"9+":String(j),Bt(d,j>0&&!o),u.title=j?`${j} nouveau${j>1?"x":""} message${j>1?"s":""}`:"Discussion de la classe"}function re(j){const de=j.de==="prof",Ae=j.de===n.moi(),Oe=dt("div",`max-width:85%;align-self:${Ae?"flex-end":"flex-start"};background:${de?"#fff8dc":Ae?"#dbe8f5":"#f1eee6"};border:2px solid ${de?Li:Ae?"#9fb9d3":"#cfc9bb"};border-radius:12px;padding:6px 10px;display:grid;gap:4px`),U=dt("div","font-size:12px;color:#6c675d",`${de?"Professeur"+(j.a==="tous"?"":", à toi"):Ae?"Toi":j.pseudo} · ${Vy(j.ts)}`);if(Oe.appendChild(U),j.texte){const V=dt("div","white-space:pre-wrap;overflow-wrap:anywhere");V.textContent=j.texte,Oe.appendChild(V)}if(j.image){const V=dt("img","max-width:100%;max-height:180px;border-radius:6px;cursor:zoom-in;justify-self:start");V.src=j.image,V.alt=de?"Image du professeur":Ae?"Ta capture":"Capture de "+j.pseudo,V.onclick=()=>Hy(j.image),V.onload=()=>{h.scrollTop=h.scrollHeight},Oe.appendChild(V)}else j.imageRetiree&&Oe.appendChild(dt("div","font-size:12px;font-style:italic;color:#6c675d","(image plus disponible)"));return Oe}function pe(){h.replaceChildren(...r.length?r.map(re):[m]),h.scrollTop=h.scrollHeight}function Fe(){var de;const j=n.etat()==="connecte";j&&(Bt(u,!0),l=!0),O.disabled=I.disabled=_.disabled=!j,!j&&l?P.textContent="Pas connecté au suivi : ton message ne peut pas partir pour l'instant.":(de=P.textContent)!=null&&de.startsWith("Pas connecté")&&(P.textContent="")}function ke(j){o=j,Bt(f,j),u.setAttribute("aria-expanded",String(j)),j&&(H(),pe(),E.focus()),ee()}function Y(j){a=j,y.src=j,Bt(x,!0),P.textContent=""}async function te(j){P.textContent="";try{Y(await Zh(j))}catch{P.textContent="Cette image ne peut pas être lue."}}u.onclick=()=>ke(!o),v.onclick=()=>ke(!1),A.onclick=()=>{a=null,Bt(x,!1)},_.onclick=()=>S.click(),S.onchange=()=>{var de;const j=(de=S.files)==null?void 0:de[0];S.value="",j&&te(j)},E.addEventListener("paste",j=>{const de=Ny(j);de&&(j.preventDefault(),te(de))}),E.addEventListener("keydown",j=>{j.key==="Enter"&&!j.shiftKey&&(j.preventDefault(),b.requestSubmit()),j.key==="Escape"&&ke(!1)}),I.onclick=async()=>{P.textContent="",Bt(f,!1),Bt(u,!1);try{Y(await Oy())}catch{P.textContent="Capture annulée."}finally{Bt(u,!0),Bt(f,o),E.focus()}},b.addEventListener("submit",j=>{j.preventDefault();const de=E.value.trim();if(!de&&!a){E.focus();return}if(Date.now()<c){P.textContent="Attends quelques secondes avant d'envoyer encore.";return}if(!n.chat({...de?{texte:de}:{},...a?{image:a}:{}})){Fe();return}c=Date.now()+(a?3e3:1e3),E.value="",a=null,Bt(x,!1),P.textContent=""}),n.surEtat(Fe),n.surChat((j,de)=>{r=j,o&&(H(),pe()),ee(),(de?de.de==="prof"&&!o:L())&&z()}),setInterval(()=>{!o&&l&&L()&&z()},zy);const me=()=>document.body.append(u,f);document.body?me():addEventListener("DOMContentLoaded",me),Fe()}const Wy=500,qy=1e3,Ad=[1e3,2e3,4e3,8e3,15e3],Xy=Xc.journal,jy=3e4,Yy=3e4,$y={maintenant:()=>Date.now(),plusTard:(n,e)=>setTimeout(n,e),annuler:n=>clearTimeout(n)},Ky=()=>{const n=new Map;return{lire:e=>n.get(e)??null,ecrire:(e,t)=>void n.set(e,t)}};function wd(){const n=()=>{};return{actif:!1,demarrer:n,position:n,vue:n,evenement:n,activite:n,surEtat:n,fermer:n,surAide:n,surMessage:n,surDeblocage:n,surReglages:n,lu:n,demanderVisa:n,repondre:n,surVerdict:n,surChat:n,surCorrection:n,surPause:n,enPause:()=>!1,voter:()=>!1,chat:()=>!1,moi:()=>null,etat:()=>"inactif",visaRequis:()=>!1}}const Jy=(n,e)=>!!n&&!!e&&n.niveau===e.niveau&&n.etape===e.etape&&n.detail===e.detail;function Zy(n){const e=n.horloge??$y,t=n.stockage??Ky(),i="dlm.suivi.vu."+n.salle;let s=Math.max(0,parseInt(t.lire(i)??"0",10)||0),r="attente",o="",a=null,c=!1,l=!1,u=!1,d=!1,f=null,p=!1,g=0,v=null,h=null,m=null,b=null,x=-1/0,y=null,A=null,E=null,M=0,R=!1,I=!1,_=null,S=null,O=-1/0;const P=[];let D=[];const N={etat:[],aide:[],message:[],deblocage:[],reglages:[],verdict:[],chat:[],correction:[],pause:[]};let L=null,H=!1;function z(V){if(V!==H){H=V;for(const ae of N.pause)ae(V)}}function ee(V){if(!(V===null&&L===null)){L=V;for(const ae of N.correction)ae(V)}}function re(V){if(V!==r){r=V;for(const ae of N.etat)ae(V)}}function pe(){const V=U.visaRequis();if(V!==I){I=V;for(const ae of N.reglages)ae(V)}}function Fe(V){p=V,pe()}function ke(V){if(c){Y(V);return}P.push(V),P.length>Xy&&P.shift()}function Y(V){a==null||a.envoyer(JSON.stringify(V))}function te(){!c||!_||Jy(_,S)||(S=_,O=e.maintenant(),Y({v:qn,t:"position",position:_}))}function me(){if(h!==null)return;const V=O+Wy-e.maintenant();if(V<=0){te();return}h=e.plusTard(()=>{h=null,te()},V)}function j(){!c||m===null||m===b||(b=m,x=e.maintenant(),a==null||a.envoyer(`{"v":${qn},"t":"vue","vue":${m}}`))}function de(){if(y!==null)return;const V=x+qy-e.maintenant();if(V<=0){j();return}y=e.plusTard(()=>{y=null,j()},V)}function Ae(V){var ce,we;if(V.n<=s)return;if(s=V.n,t.ecrire(i,String(s)),V.genre==="debloquer"){for(const je of N.deblocage)je(V.niveau);return}if(V.genre==="verdict"){if(!N.verdict.length){(ce=n.affichageParDefaut)==null||ce.call(n,V,U);return}for(const je of N.verdict)je(V.question,V.juste,V.indice,V.n);return}if(!(V.genre==="aide"?N.aide:N.message).length){(we=n.affichageParDefaut)==null||we.call(n,V,U);return}if(V.genre==="aide")for(const je of N.aide)je(V.aide,V.n);else for(const je of N.message)je(V.texte,V.n)}function qe(){E!==null&&e.annuler(E),E=e.plusTard(()=>{E=null;const V=a;M++,V==null||V.fermer(),Xe()},Cy)}function Xe(){if(c=!1,ee(null),z(!1),a=null,E!==null&&(e.annuler(E),E=null),l)return;if(u){re("fermee"),v=e.plusTard(()=>{v=null,Oe()},Yy);return}re("connexion"),A===null&&!R&&(A=e.plusTard(()=>{A=null,R=!0,pe()},jy));const V=Ad[Math.min(g,Ad.length-1)];g++,v=e.plusTard(()=>{v=null,Oe()},V)}function Oe(){if(l)return;re("connexion"),c=!1;const V=++M;a=n.transport({ouvert:()=>{var ae;if(V===M){c=!0,Y({v:qn,t:"bonjour",salle:n.salle,pseudo:o,appareil:n.appareil,...n.page?{page:n.page}:{},jeu:n.jeu,version:n.version,niveaux:n.niveaux,aides:n.aides??[],vu:s}),(ae=n.qcm)!=null&&ae.length&&Y({v:qn,t:"qcm",questions:n.qcm}),S=null,te(),b=null,j();for(const ce of P.splice(0))Y(ce)}},message:ae=>{if(V!==M)return;const ce=Dy(ae);if(ce)switch((ce.t==="battement"||E!==null)&&qe(),ce.t){case"bienvenue":g=0,u=!1,d=!0,f=ce.eleve,R=!1,A!==null&&(e.annuler(A),A=null),re("connecte"),Fe(ce.visa),z(ce.pause===!0);break;case"reglages":Fe(ce.visa);break;case"pause":z(ce.pause);break;case"ordre":Ae(ce.ordre);break;case"correction":ee(ce.correction);break;case"chat-histoire":D=ce.bulles;for(const we of N.chat)we(D,null);break;case"chat":if(D.some(we=>we.n===ce.bulle.n))break;D=[...D,ce.bulle];for(const we of N.chat)we(D,ce.bulle);break;case"erreur":if(ce.code==="salle-fermee"){u=!0,Fe(!1);break}(ce.code==="salle-inconnue"||ce.code==="salle-pleine"||ce.code==="version")&&(Fe(!1),l=!0,re("refuse"));break}},ferme:()=>{V===M&&Xe()}})}const U={actif:!0,demarrer(V){o||l||(o=V.trim().slice(0,Xc.pseudo)||"?",Oe())},position(V){_={...V},c&&me()},vue(V){m=JSON.stringify(V),c&&de()},evenement(V,ae){ke({v:qn,t:"evenement",nom:V,...ae?{donnees:ae}:{}})},repondre(V,ae){const ce=ae.trim().slice(0,Xc.reponse);ce&&ke({v:qn,t:"reponse",question:V,texte:ce})},surVerdict(V){N.verdict.push(V)},activite(V,ae){c&&Y({v:qn,t:"activite",tranche:V,ecran:ae})},etat:()=>r,surEtat(V){N.etat.push(V)},surAide(V){N.aide.push(V)},surMessage(V){N.message.push(V)},surDeblocage(V){N.deblocage.push(V)},surReglages(V){N.reglages.push(V)},lu(V){U.evenement(jc.lu,{n:V})},chat(V){var ce;if(!c||r!=="connecte")return!1;const ae=(ce=V.texte)==null?void 0:ce.trim().slice(0,Jh.texte);return!ae&&!V.image?!1:(Y({v:qn,t:"chat",...ae?{texte:ae}:{},...V.image?{image:V.image}:{}}),!0)},surChat(V){N.chat.push(V)},voter(V,ae){return!c||r!=="connecte"?!1:(Y({v:qn,t:"vote",question:V,choix:ae}),!0)},surCorrection(V){N.correction.push(V),L&&V(L)},surPause(V){N.pause.push(V),H&&V(!0)},enPause:()=>H,moi:()=>f,visaRequis:()=>n.visa!==!1&&d&&p&&!l&&!R,demanderVisa(V){U.evenement(jc.attendVisa,{niveau:V})},fermer(){l=!0,v!==null&&e.annuler(v),h!==null&&e.annuler(h),y!==null&&e.annuler(y),A!==null&&e.annuler(A),E!==null&&e.annuler(E),a==null||a.fermer()}};return U}function Qy(n){let e=null,t=null,i=null;const s=a=>{var l;if(!e)return;const c=a.target;(l=c==null?void 0:c.closest)!=null&&l.call(c,"#dlm-chat")||a.stopPropagation()};addEventListener("keydown",s,!0),addEventListener("keyup",s,!0);function r(){e=document.createElement("div"),e.id="dlm-correction",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Correction collective"),e.style.cssText="position:fixed;inset:0;z-index:99980;background:rgba(10,12,16,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px;box-sizing:border-box;font:17px/1.4 system-ui,sans-serif",t=document.createElement("div"),t.style.cssText="width:min(760px,100%);background:#fbf8f1;color:#222;border-radius:14px;padding:18px 22px;box-shadow:0 10px 40px rgba(0,0,0,.5);box-sizing:border-box",e.appendChild(t),t.addEventListener("click",a=>{const c=a.target.closest("[data-choix]");if(!c||!i||i.montre)return;const l=Number(c.dataset.choix);n.voter(i.question.id,l)&&(i={...i,moi:l},o())}),document.body.appendChild(e)}function o(){if(!i){e==null||e.remove(),e=null,t=null;return}e||r(),t.innerHTML=wy(i)}n.surCorrection(a=>{const c=a&&(i==null?void 0:i.question.id)!==a.question.id;i=a,o(),c&&(e==null||e.scrollTo(0,0))})}const eb=["pointerdown","pointerup","pointermove","mousedown","mouseup","mousemove","click","dblclick","contextmenu","wheel","touchstart","touchmove","touchend"];function tb(n){let e=null;const t=r=>{e&&r.stopPropagation()};addEventListener("keydown",t,!0),addEventListener("keypress",t,!0);function i(){if(!e){e=document.createElement("div"),e.id="dlm-pause",e.setAttribute("role","alertdialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Pause : regardez le tableau"),e.tabIndex=-1,e.style.cssText="position:fixed;inset:0;z-index:100001;background:rgba(12,16,24,.94);color:#fbf8f1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px;box-sizing:border-box;font:20px/1.4 system-ui,sans-serif;cursor:default;user-select:none",e.innerHTML=`<div aria-hidden="true" style="display:flex;gap:18px"><span style="width:26px;height:90px;border-radius:6px;background:#f2c14e"></span><span style="width:26px;height:90px;border-radius:6px;background:#f2c14e"></span></div><div style="font-size:clamp(40px,9vw,84px);font-weight:800;letter-spacing:.04em">PAUSE</div><div style="font-size:clamp(22px,4vw,34px);font-weight:600">Regardez le tableau.</div><div style="font-size:17px;opacity:.75">Le professeur a mis la classe en pause. Ton jeu t'attend, tel quel.</div>`;for(const r of eb)e.addEventListener(r,o=>{o.stopPropagation(),o.cancelable&&r!=="touchmove"&&o.preventDefault()});document.activeElement instanceof HTMLElement&&document.activeElement.blur(),document.body.appendChild(e),e.focus()}}function s(){e==null||e.remove(),e=null}n.surPause(r=>r?i():s())}const nb=new TextEncoder;async function ib(n){return new Uint8Array(await crypto.subtle.digest("SHA-256",nb.encode(n)))}async function sb(n){return crypto.subtle.importKey("raw",await ib("dlm-suivi:"+n),"AES-GCM",!1,["encrypt","decrypt"])}function rb(n){if(!/^[A-Za-z0-9_-]+$/.test(n))return null;try{const e=atob(n.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-n.length%4)%4));return Uint8Array.from(e,t=>t.charCodeAt(0))}catch{return null}}const ob=/^wss?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/;async function Rd(n){const e=n.indexOf(".");if(e<=0)return null;const t=n.slice(0,e).toUpperCase(),i=rb(n.slice(e+1));if(!i||i.length<29)return null;try{const s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},await sb(t),i.slice(12)),r=new TextDecoder().decode(s);return ob.test(r)?{salle:t,serveur:r}:null}catch{return null}}function ab(n){return e=>{let t;try{t=new WebSocket(n)}catch{return setTimeout(()=>e.ferme(),0),{envoyer(){},fermer(){}}}return t.onopen=()=>e.ouvert(),t.onmessage=i=>{typeof i.data=="string"&&e.message(i.data)},t.onclose=()=>e.ferme(),{envoyer:i=>{t.readyState===WebSocket.OPEN&&t.send(i)},fermer:()=>t.close()}}}function Cd(n){const e=new URLSearchParams(n.search).get("serveur");return e||(n.protocol==="https:"?"wss://":"ws://")+n.host+"/ws"}function cb(n){return new Promise(e=>{const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(10,12,16,.75);font:16px system-ui,sans-serif";const i=document.createElement("form");i.style.cssText="background:#f4efe4;color:#222;padding:24px 28px;border-radius:10px;max-width:340px;box-shadow:0 8px 30px rgba(0,0,0,.4)",i.innerHTML='<p style="margin:0 0 12px">Ton professeur suit la séance.<br>Écris ton prénom (ou un pseudo).</p><input maxlength="20" autocomplete="off" style="width:100%;box-sizing:border-box;font-size:18px;padding:8px;border:2px solid #555;border-radius:6px"><button style="margin-top:12px;font-size:16px;padding:8px 16px;border:0;border-radius:6px;background:#2d5d8a;color:#fff;cursor:pointer">Entrer</button>';const s=i.querySelector("input");s.value=n,i.addEventListener("submit",r=>{r.preventDefault();const o=s.value.trim();if(!o){s.focus();return}t.remove(),e(o)}),t.appendChild(i),document.body.appendChild(t),s.focus()})}const Pd="dlm-suivi-bulles";function Xa(n,e,t){let i=document.getElementById(Pd);i||(i=document.createElement("div"),i.id=Pd,i.style.cssText="position:fixed;top:14px;right:14px;z-index:99998;display:flex;flex-direction:column;gap:10px;max-width:min(360px,calc(100vw - 28px));font:16px/1.4 system-ui,sans-serif",document.body.appendChild(i));const s=document.createElement("div");s.setAttribute("role","status"),s.style.cssText="background:#fff8dc;color:#222;border:3px solid #2d5d8a;border-radius:12px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.35)";const r=document.createElement("div");r.textContent=n,r.style.cssText="font-weight:700;color:#2d5d8a;margin-bottom:4px";const o=document.createElement("p");o.textContent=e,o.style.margin="0 0 10px";const a=document.createElement("button");a.textContent="J'ai lu",a.style.cssText="font-size:15px;padding:6px 14px;border:0;border-radius:6px;background:#2d5d8a;color:#fff;cursor:pointer",a.onclick=()=>{s.remove(),t()},s.append(r,o,a),i.appendChild(s)}const lb={1:"Un rappel du professeur",2:"Une piste du professeur",3:"Un gros coup de pouce du professeur"};function ub(n,e){return n?{titre:"Réponse validée par le professeur",texte:e||"Bravo, ta réponse est juste."}:{titre:"Réponse à revoir",texte:e||"Relis la question, puis envoie une nouvelle réponse."}}const Ld="dlm.suivi.appareil",Id="dlm.suivi.pseudo";function _o(n){try{return localStorage.getItem(n)}catch{return null}}function xo(n,e){try{localStorage.setItem(n,e)}catch{}}function db(){let n=_o(Ld);return n||(n=Math.random().toString(36).slice(2,10)+Date.now().toString(36),xo(Ld,n)),n}const hb=Math.random().toString(36).slice(2,10)+Date.now().toString(36),Dd=()=>document.visibilityState==="visible"&&document.hasFocus();function fb(){return{fenetre:[innerWidth,innerHeight],ecran:[screen.width,screen.height],zoom:Math.round(devicePixelRatio*100)/100,pleinEcran:!!document.fullscreenElement}}function pb(n){const e=new Sy(Date.now(),Dd()),t={capture:!0,passive:!0};let i=null,s=null;addEventListener("pointerdown",()=>e.clic(),t),addEventListener("keydown",()=>e.touche(),t),addEventListener("wheel",()=>e.defil(Date.now()),t),addEventListener("touchmove",()=>e.defil(Date.now()),t),addEventListener("pointermove",a=>{a.pointerType==="mouse"&&i!==null&&s!==null&&e.souris(a.clientX-i,a.clientY-s,innerWidth),i=a.clientX,s=a.clientY},t);const r=()=>e.premierPlan(Dd(),Date.now()),o=()=>n.activite(e.relever(Date.now()),fb());addEventListener("focus",r,t),addEventListener("blur",r,t),document.addEventListener("visibilitychange",()=>{r(),document.visibilityState==="hidden"&&o()}),setInterval(o,Ry)}const mb=/\.(pdf|docx?|odt|pptx?|odp|xlsx?|ods|zip)$/i;function gb(n){const e=n.dataset.suiviDocument;if(e==="non")return null;let t;try{t=new URL(n.href,location.href).pathname}catch{return null}if(!(e!==void 0||n.hasAttribute("download")||mb.test(t)))return null;let i=t.split("/").pop()||t;try{i=decodeURIComponent(i)}catch{}const s=(e||n.textContent||"").replace(/\s+/g," ").trim().slice(0,80);return{fichier:i,titre:s||i}}function vb(n){const e=t=>{var r,o;if(t.type==="auxclick"&&t.button!==1)return;const i=(o=(r=t.target)==null?void 0:r.closest)==null?void 0:o.call(r,"a[href]");if(!(i instanceof HTMLAnchorElement))return;const s=gb(i);s&&n.evenement(jc.document,{...s,resume:`A ouvert « ${s.titre} »`})};addEventListener("click",e,{capture:!0,passive:!0}),addEventListener("auxclick",e,{capture:!0,passive:!0})}const _b={connecter(n){var a,c,l;if(typeof location>"u")return wd();const e=new URLSearchParams(location.search),t=(a=e.get("t"))==null?void 0:a.trim(),i=(c=t?t.split(".")[0]:e.get("salle"))==null?void 0:c.trim().toUpperCase();if(!i)return wd();let s="";const r=t?Rd(t).then(u=>(u&&(s=u.serveur),!!u),()=>!1):Promise.resolve((s=Cd(location),!0)),o=Zy({salle:i,appareil:db(),page:hb,jeu:n.jeu,version:n.version,niveaux:n.niveaux,aides:n.aides??[],...(l=n.qcm)!=null&&l.length?{qcm:n.qcm}:{},...n.visa===!1?{visa:!1}:{},transport:u=>ab(s)(u),stockage:{lire:_o,ecrire:xo},affichageParDefaut:(u,d)=>{if(u.genre==="aide")Xa(lb[u.aide.palier],u.aide.texte,()=>d.lu(u.n));else if(u.genre==="message")Xa("Message du professeur",u.texte,()=>d.lu(u.n));else if(u.genre==="verdict"){const f=ub(u.juste,u.indice);Xa(f.titre,f.texte,()=>d.lu(u.n))}}});return pb(o),vb(o),n.chat!==!1&&Gy(o,i,{lire:_o,ecrire:xo}),Qy(o),tb(o),r.then(u=>{if(!u){console.warn("Suivi : lien abîmé, le jeu continue sans suivi.");return}const d=e.get("pseudo");d?o.demarrer(d):cb(_o(Id)??"").then(f=>{xo(Id,f),o.demarrer(f)})}),o},async palmares(n){var s,r;if(typeof location>"u")return null;const e=new URLSearchParams(location.search),t=(s=e.get("t"))==null?void 0:s.trim(),i=t?((r=await Rd(t).catch(()=>null))==null?void 0:r.serveur)??"":e.get("salle")?Cd(location):"";if(!i)return null;try{const o=await fetch(`${i.replace(/^ws/,"http").replace(/\/ws$/,"")}/palmares/${encodeURIComponent(n)}`,{cache:"no-store"});return o.ok?await o.json():null}catch{return null}}},Qh={titre:"Contractuel Evil",accroche:"Tu avances dans la rue. Ils sortent de partout. Chacun porte un mot de la leçon : tape-le, le coup part.","regles.1":"Tape la première lettre d'un mot pour viser celui qui le porte, puis finis le mot.","regles.2":"Pas besoin des accents ni des majuscules : pour « é », tape « e ».","regles.3":"Un mot fini, une cartouche. Chargeur vide : tape « reload ».","regles.4":"Retour arrière lâche le mot commencé, pour viser celui qui te fonce dessus.","regles.5":"Un boss pose une question : tape la bonne réponse. Une mauvaise réponse, et il te charge.","regles.6":"Une fiole au bord du chemin ? Tape son mot pour la boire.","potion.sang":"Potion de sang : une goutte de plus !","potion.gel":"Potion de gel : ils sont figés !","rythme.titre":"Difficulté","rythme.tranquille":"Facile","rythme.normal":"Normal","rythme.rapide":"Difficile","rythme.cauchemar":"Cauchemar","rythme.detail":"{mpm} mots par minute","rythme.points":"points × {points}","niveau.numero":"Niveau {n}","niveau.inconnu":"? ? ?","niveau.jouer":"Jouer","niveau.ferme":"Gagne le niveau {n} pour ouvrir celui-ci.","niveau.record":"Ton record : {score} points, {mpm} mots par minute","niveau.jamais":"Pas encore joué","mission.titre":"Dossier n° {n}","mission.partir":"En route","mission.retour":"Retour","mission.difficulte":"Difficulté : {nom}, {mpm} mots par minute.","carnet.bouton":"Le carnet","carnet.titre":"Le carnet de Camille Ferrand, journaliste","carnet.vide":"Tu n'as encore trouvé aucune page. Il y en a une à la fin de chaque niveau gagné.","carnet.manque":"Page pas encore trouvée (niveau {n}).","carnet.trouvee":"Par terre, une page tachée de sang :","annonce.decor.maison":"Le grand hall","annonce.decor.etage":"L'étage","annonce.decor.cuisine":"La cuisine","annonce.decor.montagne":"La montagne","annonce.decor.bibliotheque":"La bibliothèque","annonce.decor.passage":"Un passage secret...","annonce.decor.base":"La base","annonce.decor.tunnel":"Le tunnel","annonce.decor.lave":"La montagne s'ouvre !","annonce.chef.golem":"Quelque chose sort de la lave !","annonce.passage.perron":"Les marches grincent...","annonce.passage.monte":"Vite, l'escalier !","annonce.passage.descend":"Un passage secret...","annonce.trajet.voiture":"En voiture...","annonce.trajet.train":"Le train de nuit...","annonce.freine":"La route est barrée ! À pied.","annonce.bruit.gauche":"Un bruit, à gauche !","annonce.bruit.droite":"Un bruit, à droite !","annonce.ruse":"Il change de mot !","annonce.chef.emetteur":"L'émetteur ! Envoie le message.","annonce.crac":"Crac !","scores.bouton":"Mes parties","scores.titre":"Mes dernières parties","scores.vide":"Aucune partie pour l'instant.","scores.ligne":"{date} : niveau {niveau}, {score} points, {mpm} mots par minute, {precision} % de frappes justes ({rythme}, {issue})","scores.gagne":"gagné","scores.perdu":"perdu","scores.fermer":"Fermer","son.oui":"Son : oui","son.non":"Son : coupé","hud.sang":"Sang","hud.balles":"Cartouches","hud.score":"Points","hud.serie":"Série","hud.vitesse":"mots/min","hud.distance":"mètres","fin.distance":"Distance","fin.distance.valeur":"{metres} m","fin.distance.detail":"parcourus dans ce niveau.","niveau.scores":"Scores","scores.niveau.titre":"Scores du niveau {n} : {titre}","scores.niveau.record":"Ton record : {score} points, {mpm} mots par minute, {precision} % de frappes justes.","scores.classe.absent":"Le classement de la classe s'affichera ici quand le jeu sera relié au serveur de suivi.","scores.classe.titre":"La classe","hud.vague":"Vague {n} sur {total}","hud.pause":"Pause (Échap)","recharge.mot":"RELOAD","recharge.consigne":"Chargeur vide ! Tape « reload »","annonce.vague":"Vague {n}","annonce.marche":"La voie est libre...","annonce.chef.geant":"Le géant arrive !","annonce.chef.momie":"La momie arrive !","annonce.chef.poulpe":"Le poulpe sort de l'eau !","annonce.chef.pere-noel":"Il se lève...","annonce.scenette.noel":"Des rires, au fond...","annonce.decor.village":"Le village","annonce.decor.marecage":"Le marécage","annonce.decor.ville":"La ville","annonce.decor.chateau":"Le château","annonce.decor.gare":"La voie ferrée","annonce.decor.usine":"L'usine","annonce.decor.foret":"La forêt","annonce.scenette.train":"Le train déraille !","annonce.scenette.helico":"L'hélicoptère tombe !","annonce.scenette.fin":"Ils se retournent contre toi !","question.enonce":"Quel mot veut dire : « {def} » ?","question.consigne":"Tape la bonne réponse.","question.juste":"Oui ! {mot} : {def}","question.faux":"Non. « {mot} », c'est : {def}","pause.titre":"Pause","pause.reprendre":"Reprendre","pause.quitter":"Quitter la partie","fin.gagne":"NIVEAU {n} RÉUSSI","fin.perdu":"Ils t'ont eu !","fin.perdu.detail":"Tu as tenu jusqu'à la vague {n} sur {total}. Recommence : les mêmes mots reviennent.","fin.score":"Points","fin.vitesse":"Vitesse","fin.vitesse.valeur":"{mpm} mots par minute","fin.vitesse.detail":"{mps} mot de la leçon par seconde. Pour les dactylos, 5 caractères font un mot.","fin.precision":"Frappes justes","fin.precision.valeur":"{precision} %","fin.precision.detail":"{erreurs} fautes de frappe, meilleure série : {serie} mots sans faute.","fin.questions":"Questions des boss","fin.questions.valeur":"{justes} sur {total}","fin.questions.detail":"bonnes réponses du premier coup ou non : chaque erreur compte.","fin.record.score":"Nouveau record de points ! Avant : {avant}.","fin.record.vitesse":"Nouveau record de vitesse ! Avant : {avant} mots par minute.","fin.premiere":"C'est ta première partie sur ce niveau : ce score est celui à battre.","fin.conseil.precision":"Tu vas plus vite quand tu ne te trompes pas : ralentis un peu, et vise 95 % de frappes justes.","fin.conseil.vitesse":"Presque aucune faute : tu peux essayer la difficulté au-dessus.","fin.mots":"Les mots que tu as tapés","fin.rejouer":"Rejouer","fin.suivant":"Niveau suivant","fin.accueil":"Retour au début","prof.effacer":"Effacer l'enregistrement","prof.effacer.confirmer":"Effacer les scores, les niveaux ouverts et le carnet de Contractuel Evil sur cet ordinateur ? Les autres jeux et le prénom du suivi ne sont pas touchés.",chargement:"La nuit tombe...","chargement.modeles":"Les monstres se préparent : {fait} sur {total}","chargement.sons":"On accorde les cris : {fait} sur {total}","suivi.vue":"Vague {vague} sur {total}, {score} points, {mpm} mots/min, {precision} % de frappes justes, sang : {vies} sur {max}","suivi.fin.gagne":"Niveau {n} réussi ({rythme}) : {score} points, {mpm} mots/min ({mps} mot/s), {precision} % de frappes justes, {mots} mots, questions : {justes} sur {questions}","suivi.fin.perdu":"Niveau {n} perdu à la vague {vague} sur {total} ({rythme}) : {score} points, {mpm} mots/min ({mps} mot/s), {precision} % de frappes justes, {mots} mots, questions : {justes} sur {questions}","suivi.record":" Record battu.","suivi.question":"Question du boss : {enonce} Réponse tapée : « {mot} » ({issue}).","suivi.question.juste":"juste","suivi.question.faux":"faux"};function ie(n,e={}){return Qh[n].replace(/\{(\w+)\}/g,(t,i)=>String(e[i]??""))}const lt=n=>n.toLocaleString("fr-FR"),xb="2026-12-08";function Mb(){return _b.connecter({jeu:"nuit-du-clavier",version:xb,niveaux:Dn.map(n=>({id:n.id,titre:n.titre})),visa:!1})}function ef(n,e,t){if(!n.actif)return;const i=e.niveau.vagues.length,s=Math.max(1,Math.min(i,e.vague+1));n.position({niveau:e.niveau.id,etape:`vague ${s}/${i}`,detail:`${lt(t.score)} pts, ${lt(t.mpm)} mots/min`}),n.vue({titre:`Niveau ${e.niveau.id} : ${e.niveau.titre}`.slice(0,80),resume:ie("suivi.vue",{vague:s,total:i,score:lt(t.score),mpm:lt(t.mpm),precision:t.precision,vies:e.vies,max:Fi})})}function yb(n,e,t,i,s){var o;if(!n.actif)return;const r=ie("question.enonce",{def:t.def});n.evenement("question",{niveau:e.niveau.id,juste:s,qcm:{enonce:r.slice(0,300),choix:t.choix.map(a=>a.mot),choisi:i,bonne:t.bonne},resume:ie("suivi.question",{enonce:r,mot:((o=t.choix[i])==null?void 0:o.mot)??"?",issue:ie(s?"suivi.question.juste":"suivi.question.faux")}).slice(0,300)})}function bb(n,e,t,i){if(!n.actif)return;const s=e.phase==="gagne",r=e.niveau.vagues.length,o={n:e.niveau.id,rythme:`${e.rythme.id}, ${e.rythme.mpm} mots/min visés`,score:lt(t.score),mpm:lt(t.mpm),mps:lt(t.motsParSeconde),precision:t.precision,mots:t.mots,vague:Math.max(1,Math.min(r,e.vague+1)),total:r,justes:t.reponsesJustes,questions:t.reponsesJustes+t.reponsesFausses};n.evenement(s?"reussite":"echec",{niveau:e.niveau.id,rythme:e.rythme.id,score:t.score,mpm:t.mpm,motsParSeconde:t.motsParSeconde,precision:t.precision,mots:t.mots,erreurs:t.erreurs,serie:t.meilleureSerie,secondes:t.secondes,distance:t.distance,reponsesJustes:t.reponsesJustes,reponsesFausses:t.reponsesFausses,record:i,resume:(ie(s?"suivi.fin.gagne":"suivi.fin.perdu",o)+(i?ie("suivi.record"):"")).slice(0,300)}),n.position({niveau:e.niveau.id,etape:s?"réussi":"perdu",detail:`${lt(t.score)} pts, ${lt(t.mpm)} mots/min, ${t.precision} %`})}const tf=new URLSearchParams(location.search);tf.has("prof");const nf="nuitclavier.rythme",$o={lire:n=>{try{return localStorage.getItem(n)}catch{return null}},ecrire:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}};function Sb(){for(const n of uy)try{localStorage.removeItem(n)}catch{}}tf.has("raz")&&Sb();const We=n=>document.getElementById(n);function le(n,e="",t=""){const i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i}for(const n of document.querySelectorAll("[data-tx]"))n.textContent=Qh[n.dataset.tx]??"";let dn=dy($o),Kn=fr.find(n=>n.id===$o.lire(nf))??fr[0],ue=null,Zn=!1,Gt;const vr=Mb(),Ll=Dn.map(n=>n.id),Eb=()=>{const n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},Sr=n=>ie(`rythme.${n}`),Tb=["accueil","mission","fin","pause","scores"];function Ab(){const n=le("h1","titre-sang",ie("titre"));for(let e=0;e<9;e++){const t=le("i","coulure-titre");t.style.left=`${7+e*10.5+e%3*1.5}%`,t.style.setProperty("--longueur",`${14+e*37%34}px`),t.style.animationDelay=`${e*.37%2.2}s`,n.append(t)}return n}function sf(n){const e=le("div","page-carnet"),t=Nd[n];return t&&e.append(le("div","jour",t.jour),le("p","",t.texte)),e}function wb(n){const e=We("mission");e.replaceChildren(le("div","numero",ie("mission.titre",{n:n.id})),le("h2","",n.titre)),n.id===Dn[0].id&&e.append(le("p","recit",gf)),e.append(le("p","recit",vf[n.id]??""),le("p","lib",ie("mission.difficulte",{nom:Sr(Kn.id),mpm:Kn.mpm})));const t=le("div","bas");t.append(jt(ie("mission.partir"),()=>Yc(n),"principal"),jt(ie("mission.retour"),bi)),e.append(t),ni("mission")}function Rb(){const n=We("scores");n.replaceChildren(le("h2","",ie("carnet.titre"))),dn.reussis.length||n.append(le("p","",ie("carnet.vide")));for(const e of Dn)dn.reussis.includes(e.id)?n.append(sf(e.id)):dn.reussis.length&&n.append(le("p","cadenas",ie("carnet.manque",{n:e.id})));Dn.every(e=>dn.reussis.includes(e.id))&&n.append(le("p","recit",Fd)),n.append(jt(ie("scores.fermer"),bi,"principal")),ni("scores")}function ni(n){for(const t of Tb)We(t).hidden=t!==n;We("etiquettes").hidden=n!==null,$h(n===null&&!!ue);const e=!!ue&&n!=="accueil"&&n!=="scores";We("hud").hidden=!e,We("chargeur").hidden=!e||n==="fin",(!e||n==="fin")&&(We("recharge").hidden=!0)}function jt(n,e,t=""){const i=le("button",t,n);return i.addEventListener("click",e),i}function bi(){ue=null,Gt.vider(),Gt.plan(null),Gt.decor("village"),Jo();const n=We("accueil");n.replaceChildren(),n.append(Ab(),le("p","accroche",ie("accroche")));const e=le("ul","regles");for(const r of["regles.1","regles.2","regles.3","regles.4","regles.5","regles.6"])e.append(le("li","",ie(r)));n.append(e);const t=le("div","rythmes");t.append(le("span","lib",ie("rythme.titre")));for(const r of fr){const o=jt(Sr(r.id),()=>{Kn=r,$o.ecrire(nf,r.id),bi()},r===Kn?"rythme choisi":"rythme");o.setAttribute("aria-pressed",String(r===Kn)),o.append(le("small","",ie("rythme.detail",{mpm:r.mpm})),le("small","",ie("rythme.points",{points:r.points}))),t.append(o)}n.append(t);const i=le("div","niveaux");Dn.forEach((r,o)=>{const a=py(dn,Ll,r.id),c=le("div",a?"niveau":"niveau ferme");if(c.append(le("div","numero",ie("niveau.numero",{n:r.id})),le("h2","",a?r.titre:ie("niveau.inconnu"))),a){c.append(le("p","",r.sousTitre));const l=dn.meilleurs[r.id];c.append(le("p","record",l?ie("niveau.record",{score:lt(l.score),mpm:lt(l.mpm)}):ie("niveau.jamais")))}if(a){const l=le("div","bas");l.append(jt(ie("niveau.jouer"),()=>wb(r),"principal"),jt(ie("niveau.scores"),()=>Cb(r))),c.append(l)}else c.append(le("p","cadenas",ie("niveau.ferme",{n:Dn[o-1].id})));i.append(c)}),n.append(i);const s=le("div","bas");s.append(jt(ie("carnet.bouton"),Rb),jt(ie("scores.bouton"),Pb)),n.append(s),ni("accueil")}function Cb(n){const e=We("scores");e.replaceChildren(le("h2","",ie("scores.niveau.titre",{n:n.id,titre:n.titre})));const t=dn.meilleurs[n.id];e.append(le("p","record",t?ie("scores.niveau.record",{score:lt(t.score),mpm:lt(t.mpm),precision:t.precision}):ie("niveau.jamais")));const i=le("ol","parties");for(const s of dn.parties.filter(r=>r.niveau===n.id).reverse())i.append(le("li","",ie("scores.ligne",{date:s.date.split("-").reverse().join("/"),niveau:s.niveau,score:lt(s.score),mpm:lt(s.mpm),precision:s.precision,rythme:Sr(s.rythme).toLowerCase(),issue:ie(s.gagne?"scores.gagne":"scores.perdu")})));e.append(i,le("h3","",ie("scores.classe.titre")),le("p","cadenas",ie("scores.classe.absent")),jt(ie("scores.fermer"),bi,"principal")),ni("scores")}function Pb(){const n=We("scores");n.replaceChildren(le("h2","",ie("scores.titre"))),dn.parties.length||n.append(le("p","",ie("scores.vide")));const e=le("ol","parties");for(const t of[...dn.parties].reverse())e.append(le("li","",ie("scores.ligne",{date:t.date.split("-").reverse().join("/"),niveau:t.niveau,score:lt(t.score),mpm:lt(t.mpm),precision:t.precision,rythme:Sr(t.rythme).toLowerCase(),issue:ie(t.gagne?"scores.gagne":"scores.perdu")})));n.append(e,jt(ie("scores.fermer"),bi,"principal")),ni("scores")}function Yc(n){Kh(),ue=TM(n,Kn),Zn=!1,So=0,Gt.vider();const e=Dn[Ll.indexOf(n.id)-1];No=ys(ue)&&e?e.plan.at(-1).decor:n.plan[Bh(n,ue.distance)].decor,Gt.plan(n),Gt.decor(No),Gt.activerPlan(!ys(ue)),Mo=ys(ue),Jo(),ni(null),of(),zt(ie("annonce.marche")),vr.evenement("debut",{niveau:n.id,rythme:Kn.id,resume:`Commence le niveau ${n.id} (${Sr(Kn.id)}, ${Kn.mpm} mots/min visés)`}),ef(vr,ue,Yo(ue))}function Ko(n){!ue||ue.phase!=="jeu"||(Zn=n,n?(We("pause").replaceChildren(le("h2","",ie("pause.titre")),jt(ie("pause.reprendre"),()=>Ko(!1),"principal"),jt(ie("pause.quitter"),bi)),ni("pause")):ni(null))}let No="village",Mo=!1;function Lb(){var t;if(!ue)return;if(Mo&&!ys(ue)){Mo=!1;const i=We("fondu");i.classList.remove("passe"),i.offsetWidth,i.classList.add("passe"),setTimeout(()=>Gt.activerPlan(!0),260)}if(Mo)return;const n=ue.niveau.plan[Bh(ue.niveau,ue.distance)].decor,e=ue.phase==="jeu"?(t=ue.ennemis.find(i=>i.chef))==null?void 0:t.sorte:void 0;jh(e??null),Yh(!e&&ue.phase==="jeu"&&!Zn&&(n==="maison"||n==="etage"||n==="bibliotheque")),n!==No&&(No=n,zt(ie(`annonce.decor.${n}`)))}let rf=0,bs=null;function $c(){var d;if(bs&&(clearTimeout(bs),bs=null),!ue)return;const n=ue,e=Yo(n),t=n.phase==="gagne",i=hy(dn,n.niveau.id,n.rythme.id,t,e,Eb());dn=i.sauvegarde,fy($o,dn),bb(vr,n,e,i.recordScore||i.recordVitesse),rf=performance.now(),t?Ue.gagne():Ue.perdu();const s=n.niveau.vagues.length,r=We("fin");r.replaceChildren(),r.append(le("h1",t?"gagne":"perdu",t?ie("fin.gagne",{n:n.niveau.id}):ie("fin.perdu"))),t?(r.append(le("p","recit",((d=Nd[n.niveau.id])==null?void 0:d.lieu)??ie("carnet.trouvee")),sf(n.niveau.id)),n.niveau.id===Dn.at(-1).id&&r.append(le("p","recit",Fd))):r.append(le("p","",ie("fin.perdu.detail",{n:Math.max(1,Math.min(s,n.vague+1)),total:s})));const o=le("div","stats"),a=(f,p,g="")=>{const v=le("div","stat");v.append(le("span","lib",f),le("b","",p)),g&&v.append(le("small","",g)),o.append(v)};a(ie("fin.score"),lt(e.score)),a(ie("fin.vitesse"),ie("fin.vitesse.valeur",{mpm:lt(e.mpm)}),ie("fin.vitesse.detail",{mps:lt(e.motsParSeconde)})),a(ie("fin.precision"),ie("fin.precision.valeur",{precision:e.precision}),ie("fin.precision.detail",{erreurs:e.erreurs,serie:e.meilleureSerie})),a(ie("fin.distance"),ie("fin.distance.valeur",{metres:lt(e.distance)}),ie("fin.distance.detail"));const c=e.reponsesJustes+e.reponsesFausses;if(c&&a(ie("fin.questions"),ie("fin.questions.valeur",{justes:e.reponsesJustes,total:c}),ie("fin.questions.detail")),r.append(o),i.ancien?(i.recordScore&&r.append(le("p","record",ie("fin.record.score",{avant:lt(i.ancien.score)}))),i.recordVitesse&&r.append(le("p","record",ie("fin.record.vitesse",{avant:lt(i.ancien.mpm)})))):r.append(le("p","record",ie("fin.premiere"))),e.precision<90?r.append(le("p","conseil",ie("fin.conseil.precision"))):t&&e.precision>=97&&n.rythme!==fr.at(-1)&&r.append(le("p","conseil",ie("fin.conseil.vitesse"))),n.vus.length){r.append(le("h3","",ie("fin.mots")));const f=le("dl","lexique");for(const p of n.vus)f.append(le("dt","",p.mot),le("dd","",p.def));r.append(f)}const l=le("div","bas"),u=Dn[Ll.indexOf(n.niveau.id)+1];t&&u&&l.append(jt(ie("fin.suivant"),()=>Yc(u),"principal")),l.append(jt(ie("fin.rejouer"),()=>Yc(n.niveau),t&&u?"":"principal"),jt(ie("fin.accueil"),bi)),r.append(l),Jo(),ni("fin")}function of(){if(!ue)return;const n=Yo(ue),e=We("gouttes");e.childElementCount!==Fi&&e.replaceChildren(...Array.from({length:Fi},()=>le("i","goutte"))),[...e.children].forEach((i,s)=>i.classList.toggle("vide",s>=ue.vies)),We("vies-texte").textContent=`${ue.vies}/${Fi}`;const t=We("cartouches");t.childElementCount!==Lo&&t.replaceChildren(...Array.from({length:Lo},()=>le("i","cartouche"))),[...t.children].forEach((i,s)=>i.classList.toggle("vide",s>=ue.balles)),We("hud-score").textContent=lt(ue.score),We("hud-serie").textContent=String(ue.serie),We("hud-multi").textContent=` × ${Bc(ue.serie)}`,We("hud-vitesse").textContent=lt(Math.round(n.mpm)),We("hud-distance").textContent=lt(n.distance),We("hud-vague").textContent=ie("hud.vague",{n:Math.max(1,Math.min(ue.niveau.vagues.length,ue.vague+1)),total:ue.niveau.vagues.length}),af()}function af(){const n=!!ue&&ue.phase==="jeu"&&ue.balles<=0;if(We("recharge").hidden=!n,!n||!ue)return;const e=ie("recharge.mot");We("recharge-mot").replaceChildren(le("span","fait",e.slice(0,ue.recharge)),le("span","suivant",e.slice(ue.recharge,ue.recharge+1)),le("span","",e.slice(ue.recharge+1)))}let yo=0;function zt(n,e=""){const t=We("annonce");t.textContent=n,t.className=`visible ${e}`,yo=performance.now()+2200}let bo=0;function ja(n,e,t=""){const i=We("definition");i.replaceChildren(le("b","",n),document.createTextNode(e?` : ${e}`:"")),i.className=`visible ${t}`,bo=performance.now()+4500}function Ib(n){const e=le("div","question");return e.append(le("div","enonce",ie("question.enonce",{def:n.def})),le("div","consigne",ie("question.consigne"))),e}function Db(){const n=We("sang-ecran");n.classList.remove("coule"),n.offsetWidth,n.classList.add("coule"),n.replaceChildren(...Array.from({length:7},(e,t)=>{const i=le("i","coulure");return i.style.left=`${6+t*14+t%2*5}%`,i.style.height=`${18+t*37%30}%`,i.style.animationDelay=`${t%3*.08}s`,i}))}function Ub(n){var i;if(!ue)return;let e=!1,t=0;for(const s of n)switch(s.t){case"vague":{const r=ue.niveau.vagues[s.n-1];if(r!=null&&r.regard){zt(ie(r.regard<0?"annonce.bruit.gauche":"annonce.bruit.droite"),"chef"),Ue.grince(1.5),Ue.cri(r.sortes[0]??"")||Ue.menace();break}zt(ie("annonce.vague",{n:s.n})),Ue.vague(),e=!0;break}case"apparition":{const r=ue.ennemis.find(o=>o.id===s.id);(r==null?void 0:r.sorte)==="pere-noel"?(zt(ie("annonce.chef.pere-noel"),"chef"),Ue.pereNoel()):r!=null&&r.chef?(zt(ie(`annonce.chef.${r.sorte}`),"chef"),Ue.cri(r.sorte)||Ue.menace()):r&&Math.random()<.45&&Ue.cri(r.sorte,!0);break}case"marche":{const r=ue.niveau.vagues[s.vers-1];((i=r==null?void 0:r.scenette)==null?void 0:i.quoi)==="noel"&&(zt(ie("annonce.scenette.noel")),Ue.rires(5)),r!=null&&r.passage&&(zt(ie(`annonce.passage.${r.passage}`)),Ue.grince(5));break}case"trajet":zt(ie(`annonce.trajet.${s.quoi}`)),s.quoi==="voiture"?Ue.voiture():Ue.wagon();break;case"ruse":zt(ie("annonce.ruse"),"chef"),Ue.pereNoel();break;case"scenette":if(s.scenette.quoi==="noel"){Ue.rires(1.6),Ue.crac(1.6),setTimeout(()=>{(ue==null?void 0:ue.phase)==="jeu"&&zt(ie("annonce.crac"),"chef")},1600),Ue.hurle(3.3),Ue.gronde(5.4),Ue.hohoho(6.6);break}zt(ie(`annonce.scenette.${s.scenette.quoi}`),"chef"),s.scenette.quoi==="train"?Ue.train():Ue.helico();for(const r of[2.4,3.2,4])Ue.explosion(r);break;case"scenette-fin":s.scenette.quoi!=="noel"&&(zt(ie("annonce.scenette.fin"),"chef"),Ue.menace());break;case"tir":t++;break;case"mort":ja(s.mot.mot,s.mot.def),Ue.coup(),e=!0;break;case"blesse":Ue.blesse();break;case"menace":{const r=ue.ennemis.find(o=>o.id===s.id);(r==null?void 0:r.sorte)==="poulpe"||(r==null?void 0:r.sorte)==="golem"?Ue.laser():(r==null?void 0:r.sorte)==="pere-noel"?Ue.pereNoel():(!r||!Ue.cri(r.sorte))&&Ue.menace();break}case"morsure":Db(),Ue.morsure(),e=!0;break;case"vide":Ue.vide();break;case"recharge":Ue.recharge();break;case"question":Ue.menace();break;case"surgit":{const r=ue.ennemis.find(o=>o.id===s.id);Ue.surgit(),Ue.cri((r==null?void 0:r.sorte)??""),r!=null&&r.chef&&zt(ie(`annonce.chef.${r.sorte}`),"chef");break}case"potion":zt(ie(s.effet==="sang"?"potion.sang":"potion.gel"),"potion"),ja(s.mot.mot,s.mot.def),Ue.potion(),e=!0;break;case"reponse":{const r=s.question.choix[s.choisi];ja(ie(s.juste?"question.juste":"question.faux",{mot:r.mot,def:r.def}),"",s.juste?"juste":"faux"),s.juste?Ue.juste():Ue.faux(),yb(vr,ue,s.question,s.choisi,s.juste);break}case"erreur":{Ue.faute();const r=We("etiquettes");r.classList.remove("faute"),r.offsetWidth,r.classList.add("faute");break}case"fin":{const r=s.gagne?Gt.sortie(ue.niveau.id):0;if(!r){$c();break}Jo(),Yh(!1),ue.niveau.id==="1"?(Ue.moteur(!0),Ue.bip(),setTimeout(()=>Ue.grince(1.2),3400)):ue.niveau.id==="6"&&Ue.bip(),bs=setTimeout(()=>{bs=null,$c()},r*1e3);break}case"freine":zt(ie("annonce.freine"),"chef"),Ue.freinage();break}t&&Ue.tir(),n.length&&of(),e&&ue.phase==="jeu"&&ef(vr,ue,Yo(ue))}const nr=new Map;function Jo(){We("etiquettes").replaceChildren(),nr.clear()}function Nb(){var t,i;const n=We("etiquettes");if(!ue||ue.phase!=="jeu")return;const e=new Set;for(const s of ue.ennemis){e.add(s.id);let r=nr.get(s.id);const o=ue.cible===s.id;r||(r={racine:le("div","mot"),cle:""},nr.set(s.id,r),n.append(r.racine));const a=s.mode==="menace"||s.mode==="charge",c=((t=s.chef)==null?void 0:t.question)??null,l=`${s.mot.mot}|${s.cle}|${s.fait}|${o}|${a}|${((i=s.chef)==null?void 0:i.coups)??""}|${(c==null?void 0:c.def)??""}`;if(r.cle!==l){r.cle=l;const d=s.mot.mot;if(r.racine.replaceChildren(),s.chef){const f=le("div","coups");for(let p=0;p<s.chef.total;p++)f.append(le("i",p<s.chef.coups?"coup":"coup pris"));r.racine.append(f)}c&&r.racine.append(Ib(c)),s.cle&&r.racine.append(le("span","fait",d.slice(0,s.fait)),le("span","suivant",d.slice(s.fait,s.fait+1)),le("span","reste",d.slice(s.fait+1))),r.racine.className=`mot${o?" cible":""}${s.chef?" chef":""}${s.sorte==="choix"?" choix":""}${s.potion?" potion":""}${a?" danger":""}${c?" pose":""}`}const u=Gt.ecran(s.id);r.racine.style.display=u?"":"none",u&&(r.racine.style.transform=`translate(-50%, -100%) translate(${Math.round(u.x)}px, ${Math.round(Math.max(c?250:104,u.y))}px)`,r.racine.style.zIndex=String(o?999:a?500:100-Math.round(s.d)))}for(const[s,r]of nr)e.has(s)||(r.racine.remove(),nr.delete(s))}addEventListener("keydown",n=>{const e=n.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))&&ue){if(n.key==="Escape"){ue.phase==="jeu"&&Ko(!Zn);return}if(ue.phase!=="jeu"){if(bs&&(n.key===" "||n.key==="Enter")){n.preventDefault(),$c();return}performance.now()-rf<1500&&(n.key===" "||n.key==="Enter")&&n.preventDefault();return}if(!(Zn||n.ctrlKey||n.metaKey||n.altKey)){if(n.key==="Backspace"){n.preventDefault(),BM(ue);return}n.key.length===1&&(n.preventDefault(),OM(ue,n.key),af())}}});We("bouton-pause").addEventListener("click",n=>{n.currentTarget.blur(),Ko(!0)});function cf(){We("bouton-son").textContent=ie(vo()?"son.non":"son.oui")}We("bouton-son").addEventListener("click",n=>{n.currentTarget.blur(),my(!vo()),cf(),vo()||Kh(),$h(!vo()&&!!ue&&ue.phase==="jeu"&&!Zn)});cf();document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Ko(!0)});addEventListener("resize",()=>Gt==null?void 0:Gt.redimensionner());let Ud=performance.now(),So=0;function lf(n){requestAnimationFrame(lf);const e=n-Ud;e<31||(Ud=n,Fb(Math.min(.1,e/1e3),n))}function Fb(n,e){let t=[];if(ue&&ue.phase==="jeu"&&!Zn){for(So+=n;So>=Tn&&ue.phase==="jeu";)FM(ue),So-=Tn;t=zM(ue)}Zn||Gt.maj(ue,t,n),Gt.rendre(),Ub(t),Lb(),Nb(),ue&&ue.phase==="jeu"&&!Zn&&ue.tick%6===0&&(We("hud-distance").textContent=lt(Math.round(ue.distance))),yo&&e>yo&&(We("annonce").className="",yo=0),bo&&e>bo&&(We("definition").className="",bo=0)}async function Ob(){const n=(s,r,o,a)=>{We("barre-pleine").style.width=`${Math.round(s*100)}%`,We("barre-texte").textContent=ie(r,{fait:o,total:a})};let e=1,t=0;try{e=Object.keys((await(await fetch("./assets/models/manifest.json")).json()).models).length}catch{}const i=new PerformanceObserver(s=>{t+=s.getEntries().filter(r=>r.name.split("?")[0].endsWith(".glb")).length,n(Math.min(.6,t/e*.6),"chargement.modeles",Math.min(t,e),e)});i.observe({type:"resource"}),n(0,"chargement.modeles",0,e),Gt=await ly(We("scene")),i.disconnect(),await yy((s,r)=>n(.6+s/r*.4,"chargement.sons",s,r)),We("chargement").remove(),bi(),requestAnimationFrame(lf)}Ob();
