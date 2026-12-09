var Lf=Object.defineProperty;var If=(n,e,t)=>e in n?Lf(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Tn=(n,e,t)=>If(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Df="Val-Brume ne répond plus depuis cinq jours. Ni téléphone, ni radio, ni personne sur la route. Tu es l'agent envoyé voir. Ta mission : comprendre ce qui s'est passé, et trouver un remède s'il en existe un.",Uf={1:"Tu entres dans Val-Brume à pied, à la nuit tombée. Les rues sont vides, les volets fermés. Commence par la place du village, puis suis le chemin du marais : le dernier appel est parti de là.",2:"Au bord du marais, une voiture, les clés sur le contact. La ville est à dix minutes par la route. Avant la panne, la mairie a copié des fichiers quelque part : cherche aux archives, tout en haut, au château.",3:"Les archives du château parlent d'un homme : le premier à avoir respiré le brouillard, sur la place, le soir du marché de Noël. Il vit au village, là où tout a commencé. Le train de nuit y passe encore : monte dedans. Au bout de la grand-rue, une maison est restée allumée.",4:"Tu as son sang dans une fiole : le premier ingrédient du remède. La porte de la cuisine donne sur le chemin de la gare. Des caisses ont quitté Val-Brume par le rail, la troisième nuit. Suis la voie.",5:"Les rails mènent à une usine fermée depuis des années. Quelqu'un y a pourtant travaillé il y a peu. Entre, et regarde ce qu'on y fabriquait.",6:"Derrière l'usine, la forêt. On entend un rotor, quelque part au-dessus des sapins : le ministère cherche quelque chose. Ou quelqu'un.",7:"La mallette de l'hélicoptère avait une carte : une base militaire, creusée sous la montagne, au bout de la route du col. Le laboratoire est là. Une voiture t'attend en lisière de forêt.",8:"La porte du bunker est ouverte. Dedans, il y a les ordinateurs du laboratoire, la formule du remède, et un émetteur assez puissant pour être entendu de partout. Envoie le message.",9:"Ton message est parti. Une alarme hurle dans toute la base : quelqu'un a lancé l'effacement. Sors par le tunnel du fond, avant que la montagne ne t'efface aussi."},lh={1:{lieu:"Au bord de la mare, accrochée aux roseaux, une page tachée de sang :",jour:"Jour 1",texte:"Je suis le préfet depuis un mois, pour mon article. Ce soir la place de Val-Brume est pleine : on manifeste contre la fermeture de l'usine. Dans la voiture, je l'ai entendu au téléphone : « Demain, ils seront calmes. » J'ai cru à une façon de parler."},2:{lieu:"Devant le château, une voiture en flammes, la portière ouverte. Sur le siège, une page tachée de sang :",jour:"Jour 2",texte:"Des camions sans plaque sont arrivés derrière la mairie. Sur un dossier oublié, un mot : ACCALMIE. Dessous : « aérosol apaisant, essais non terminés ». Je l'ai photographié. Personne ne lâcherait un produit pas fini sur des gens. Je n'y crois pas."},3:{lieu:"Dans la poche du grand manteau rouge, pliée en quatre, une page tachée de sang :",jour:"Jour 3",texte:"Ils l'ont fait. À 18 heures, un brouillard est tombé sur la place, en plein marché de Noël. Les cris se sont arrêtés d'un coup. Sur l'estrade, l'homme en manteau rouge qui donnait des sucres d'orge aux enfants l'a respiré le premier. Le préfet a souri : « Vous voyez. »"},4:{lieu:"Sous un siège du wagon renversé, une page tachée de sang :",jour:"Jour 3, la nuit",texte:"Les gens sont restés debout sur la place, sans bouger, les yeux ouverts. Toute la nuit. Le train de nuit a emporté les caisses qui restaient, vers l'usine. Je suis montée dans le dernier wagon."},5:{lieu:"Glissée sous l'étiquette d'un baril, une page tachée de sang :",jour:"Jour 4",texte:"Le calme n'a pas duré. Ils se sont remis à marcher, tous ensemble, vers ceux qui n'avaient pas respiré le brouillard. J'ai retrouvé l'usine où l'on remplissait les barils. Sur chacun, une étiquette : « Ne pas utiliser sur des personnes ». Ils le savaient."},6:{lieu:"Dans les débris de l'hélicoptère, une mallette ouverte. Dedans, une page tachée de sang :",jour:"Jour 5",texte:"Une chercheuse m'a écrit en secret. Le produit a été fabriqué dans une ancienne base militaire, sous la montagne. La formule du remède y est restée, dans les ordinateurs : il lui manque le sang du premier malade. Un hélicoptère du ministère doit venir « nettoyer ». Ils ne viennent pas nous sauver. Ils viennent effacer."},7:{lieu:"Sur la porte du bunker, coincée dans la poignée, une page tachée de sang :",jour:"Jour 5, le soir",texte:"La route du col est barrée. Je suis montée à pied. La porte de la base était ouverte, la chercheuse m'attendait. Elle a dit : « Ici, tout est écrit. Il suffit que quelqu'un le dise au monde. » La préfecture a coupé les relais de la vallée. Il ne reste que l'émetteur de la base."},8:{lieu:"Sous le micro de l'émetteur, une page tachée de sang :",jour:"Jour 6",texte:"La chercheuse n'est plus là. Les écrans sont restés allumés : la formule est complète, il ne manque que le sang. J'ai essayé l'émetteur ; il faut le code du préfet, je ne l'ai pas. Si quelqu'un réussit, qu'il dise tout : ACCALMIE, la place, les barils, et que le remède existe."},9:{lieu:"Dehors, au pied de la montagne ouverte, sur une pierre encore chaude, la dernière page :",jour:"Dernière page",texte:"Ce qui vivait sous la base, c'était le premier essai d'ACCALMIE : le gardien de la montagne, laissé là quand les essais ont mal tourné. Si quelqu'un lit ceci, c'est qu'il est sorti vivant. Publiez tout."}},uh="Tu as le sang du premier malade et la formule : le remède peut être fabriqué. Ton message a fait le tour du pays. Et tu as neuf pages que tout le monde doit lire.",Ic=[{mot:"bit",def:"un 0 ou un 1 : la plus petite information"},{mot:"un",def:"le niveau haut du signal : le fil est sous tension"},{mot:"zéro",def:"le repos du signal : le fil n'est pas sous tension"},{mot:"fil",def:"il porte le signal électrique d'une machine à l'autre"},{mot:"pile",def:"elle met le fil sous tension : 4,5 V entre ses bornes"},{mot:"volt",def:"l'unité de la tension électrique (V)"},{mot:"code",def:"la suite de bits qui représente une lettre"},{mot:"port",def:"la prise par où l'on parle à la machine"},{mot:"lire",def:"la machine mesure le fil pour savoir si c'est un 0 ou un 1"},{mot:"stop",def:"le bit qui termine la trame"},{mot:"start",def:"le bit à 1 qui annonce le début de la trame"},{mot:"trame",def:"le message complet : start, bits de données, stop"},{mot:"repos",def:"quand personne ne parle, le fil reste à 0"},{mot:"câble",def:"plusieurs fils réunis entre deux machines"},{mot:"signal",def:"la tension du fil qui change au cours du temps"},{mot:"debug",def:"chercher les pannes d'une machine en l'observant"},{mot:"hacker",def:"il explore une machine pour la comprendre, avec l'accord de son propriétaire"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"tension",def:"elle se mesure en volts ; niveau haut : 1, repos : 0"},{mot:"vitesse",def:"le nombre de bits envoyés par seconde"},{mot:"message",def:"ce que l'émetteur veut dire au récepteur"},{mot:"envoyer",def:"mettre les bits sur le fil, l'un après l'autre"},{mot:"recevoir",def:"lire les bits sur le fil, au bon moment"},{mot:"décoder",def:"retrouver la lettre à partir de ses bits"},{mot:"silence",def:"le fil au repos, avant le bit de start"},{mot:"commande",def:"un caractère qui fait agir la machine"},{mot:"émetteur",def:"la machine qui envoie le message"},{mot:"récepteur",def:"la machine qui lit le message"},{mot:"protocole",def:"les règles que les deux machines suivent pour se comprendre"},{mot:"paramètre",def:"la valeur envoyée après une commande"},{mot:"synchroniser",def:"régler les deux machines à la même vitesse"},{mot:"chronogramme",def:"le dessin du signal au cours du temps"}],Na=[{mot:"bit de start",def:"un 1 avant les données : sans lui, la machine ne sait pas où le message commence"},{mot:"bit de stop",def:"un 0 après les données : la trame est finie"},{mot:"liaison série",def:"les bits passent sur un seul fil, l'un après l'autre"},{mot:"bits par seconde",def:"l'unité de la vitesse d'une liaison"},{mot:"niveau haut",def:"le fil sous tension, lu comme un 1"}],Dc=[{mot:"ff",def:"un octet en hexadécimal : 255, la plus grande valeur"},{mot:"0a",def:"un octet en hexadécimal : 10"},{mot:"41",def:"un octet en hexadécimal : 65, le code ASCII de la lettre A"},{mot:"20",def:"un octet en hexadécimal : 32, le code ASCII de l'espace"},{mot:"7f",def:"un octet en hexadécimal : 127"},{mot:"c4",def:"un octet en hexadécimal : 196"},{mot:"bit",def:"un 0 ou un 1 ; il en faut 8 pour un octet"},{mot:"hexa",def:"le petit nom de l'hexadécimal"},{mot:"clé",def:"la clé USB garde les fichiers sans courant"},{mot:"copie",def:"un deuxième fichier avec les mêmes octets"},{mot:"octet",def:"8 bits : une valeur de 0 à 255, deux chiffres en hexadécimal"},{mot:"ASCII",def:"la table qui donne un code à chaque caractère"},{mot:"texte",def:"un fichier dont chaque octet est le code d'un caractère"},{mot:"taille",def:"le nombre d'octets d'un fichier"},{mot:"ligne",def:"dans l'éditeur, 16 octets côte à côte"},{mot:"disque",def:"il stocke les fichiers quand l'ordinateur est éteint"},{mot:"format",def:"la façon de ranger les octets dans un fichier"},{mot:"valeur",def:"le nombre écrit dans un octet"},{mot:"seize",def:"le nombre de chiffres de l'hexadécimal : de 0 à 9, puis de A à F"},{mot:"adresse",def:"le numéro d'un octet dans le fichier, compté à partir de 0"},{mot:"fichier",def:"une suite d'octets rangée sous un nom"},{mot:"dossier",def:"il range des fichiers et d'autres dossiers"},{mot:"mémoire",def:"là où la machine garde ses octets"},{mot:"données",def:"les octets qu'un programme lit ou écrit"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"comparer",def:"chercher les octets qui changent entre deux fichiers"},{mot:"stockage",def:"garder des données pour plus tard"},{mot:"corrompu",def:"un fichier dont des octets ont changé par erreur"},{mot:"extension",def:"la fin du nom d'un fichier, qui annonce son format"},{mot:"caractère",def:"une lettre, un chiffre ou un signe d'un texte"},{mot:"différence",def:"un octet qui n'a pas la même valeur dans les deux fichiers"},{mot:"sauvegarde",def:"un fichier qui garde l'état d'une partie ou d'un travail"},{mot:"kilooctet",def:"mille octets"},{mot:"hexadécimal",def:"la base seize : deux chiffres suffisent pour un octet"}],Fa=[{mot:"somme de contrôle",def:"un nombre calculé avec tous les octets : s'il change, le fichier a changé"},{mot:"éditeur hexadécimal",def:"le programme qui montre les octets d'un fichier, un par un"},{mot:"comparer deux fichiers",def:"changer une seule chose, sauvegarder, puis chercher l'octet qui a changé"},{mot:"code ASCII",def:"le nombre qui représente un caractère dans un fichier texte"},{mot:"clé USB",def:"un stockage qu'on emporte dans sa poche"}],dh=[{mot:"si",def:"en français, le mot de la condition : en Python on écrit if"},{mot:"if",def:"le mot-clé qui commence une condition"},{mot:"def",def:"le mot-clé qui commence une fonction"},{mot:"for",def:"le mot-clé d'une boucle qui répète un nombre de fois connu"},{mot:"int",def:"le type des nombres entiers"},{mot:"str",def:"le type des textes"},{mot:"bug",def:"une erreur dans un programme"},{mot:"else",def:"le mot-clé du « sinon » d'une condition"},{mot:"vrai",def:"une condition respectée : True"},{mot:"faux",def:"une condition qui n'est pas respectée : False"},{mot:"test",def:"on lance le programme pour voir s'il fait ce qu'on attend"},{mot:"print",def:"la fonction qui affiche à l'écran"},{mot:"input",def:"la fonction qui attend ce que tape l'utilisateur"},{mot:"while",def:"le mot-clé d'une boucle qui répète tant qu'une condition est vraie"},{mot:"range",def:"la suite des nombres parcourus par une boucle for"},{mot:"liste",def:"plusieurs valeurs rangées dans l'ordre, entre crochets"},{mot:"ligne",def:"une instruction par ligne, exécutées de haut en bas"},{mot:"sinon",def:"ce que le programme fait quand la condition est fausse"},{mot:"boucle",def:"elle répète les mêmes instructions"},{mot:"python",def:"le langage de programmation du lycée"},{mot:"entier",def:"un nombre sans virgule"},{mot:"valeur",def:"ce qui est rangé dans une variable"},{mot:"script",def:"un fichier de programme"},{mot:"erreur",def:"le programme s'arrête et dit à quelle ligne"},{mot:"virgule",def:"elle sépare deux valeurs"},{mot:"variable",def:"un nom qui désigne une valeur gardée en mémoire"},{mot:"fonction",def:"des instructions regroupées sous un nom, qu'on appelle"},{mot:"afficher",def:"écrire à l'écran : c'est le rôle de print"},{mot:"résultat",def:"ce qu'une fonction renvoie"},{mot:"condition",def:"un test qui est vrai ou faux"},{mot:"programme",def:"une suite d'instructions pour la machine"},{mot:"guillemets",def:"ils entourent un texte"},{mot:"instruction",def:"un ordre donné à la machine"},{mot:"indentation",def:"le décalage en début de ligne, qui dit ce qui est dans la boucle"}],hu=[{mot:"boucle for",def:"elle répète un nombre de fois connu d'avance"},{mot:"boucle while",def:"elle répète tant que la condition est vraie"},{mot:"message d'erreur",def:"il dit quelle ligne pose problème, et pourquoi"},{mot:"ligne de code",def:"une instruction du programme"},{mot:"nom de variable",def:"sans espace ni accent, il dit ce que la variable contient"}],Uc=[{mot:"un",def:"le courant passe"},{mot:"bus",def:"les fils qui relient les parties de l'ordinateur"},{mot:"bit",def:"un 0 ou un 1"},{mot:"puce",def:"un circuit gravé dans du silicium"},{mot:"zéro",def:"le courant ne passe pas"},{mot:"code",def:"le nombre qui désigne une instruction"},{mot:"porte",def:"un petit circuit qui combine des bits"},{mot:"octet",def:"8 bits"},{mot:"cache",def:"une petite mémoire très rapide, près du processeur"},{mot:"écran",def:"une sortie : il montre le résultat"},{mot:"calcul",def:"ce que fait le processeur avec des nombres"},{mot:"entrée",def:"ce qui arrive dans la machine : clavier, souris"},{mot:"sortie",def:"ce qui sort de la machine : écran, son"},{mot:"disque",def:"il garde les données quand la machine est éteinte"},{mot:"donnée",def:"une valeur rangée en mémoire"},{mot:"signal",def:"une tension qui change au cours du temps"},{mot:"mémoire",def:"des cases numérotées où sont rangés les octets"},{mot:"adresse",def:"le numéro d'une case de la mémoire"},{mot:"horloge",def:"elle donne le rythme : un pas à chaque battement"},{mot:"circuit",def:"des composants reliés par des fils"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"clavier",def:"une entrée : chaque touche envoie un code"},{mot:"courant",def:"l'électricité qui circule dans les fils"},{mot:"registre",def:"une case de mémoire dans le processeur"},{mot:"compteur",def:"il dit quelle instruction vient ensuite"},{mot:"addition",def:"l'opération que le processeur fait le plus souvent"},{mot:"programme",def:"une suite d'instructions rangée en mémoire"},{mot:"processeur",def:"il exécute les instructions, une par une"},{mot:"transistor",def:"un interrupteur minuscule, commandé par un courant"},{mot:"instruction",def:"un ordre très simple pour le processeur"}],Oa=[{mot:"carte mère",def:"la grande carte qui relie tous les composants"},{mot:"porte logique",def:"un circuit qui combine deux bits pour en faire un"},{mot:"mémoire vive",def:"la mémoire de travail, effacée quand on éteint"},{mot:"unité de calcul",def:"la partie du processeur qui fait les opérations"},{mot:"compteur de programme",def:"le registre qui contient l'adresse de la prochaine instruction"}],hh=[{mot:"ia",def:"un programme qui a appris à partir de beaucoup d'exemples"},{mot:"mot",def:"le modèle écrit sa réponse un mot après l'autre"},{mot:"test",def:"on essaie, puis on vérifie la réponse"},{mot:"biais",def:"une erreur qui penche toujours du même côté"},{mot:"doute",def:"ce qu'on garde tant que la réponse n'est pas vérifiée"},{mot:"outil",def:"ce qu'est une IA : elle aide, elle ne décide pas"},{mot:"robot",def:"une machine qui agit ; une IA n'en est pas forcément un"},{mot:"texte",def:"ce que produit un modèle de langage"},{mot:"image",def:"une IA peut en fabriquer une qui n'a jamais existé"},{mot:"citer",def:"dire d'où vient une information"},{mot:"preuve",def:"ce qui montre qu'une réponse est juste"},{mot:"source",def:"l'endroit d'où vient une information"},{mot:"modèle",def:"le programme entraîné qui produit les réponses"},{mot:"prompt",def:"la demande qu'on écrit à une IA"},{mot:"erreur",def:"une IA peut en faire en ayant l'air sûre d'elle"},{mot:"hasard",def:"la même demande ne donne pas toujours la même réponse"},{mot:"résumé",def:"un texte plus court qui garde l'essentiel"},{mot:"relire",def:"ce qu'on fait toujours avant d'utiliser une réponse"},{mot:"réseau",def:"des neurones artificiels reliés entre eux"},{mot:"données",def:"les exemples qui ont servi à entraîner le modèle"},{mot:"réponse",def:"ce que rend l'IA : à vérifier"},{mot:"neurone",def:"une petite unité de calcul d'un réseau"},{mot:"prédire",def:"choisir le mot le plus probable pour la suite"},{mot:"exemple",def:"un modèle apprend à partir de millions d'exemples"},{mot:"vérifier",def:"comparer la réponse à une source sûre"},{mot:"déléguer",def:"confier une tâche à quelqu'un d'autre, ou à une IA"},{mot:"apprendre",def:"s'améliorer avec des exemples"},{mot:"entraîner",def:"régler un modèle avec beaucoup de données"},{mot:"assistant",def:"une IA à qui l'on parle par écrit"},{mot:"brouillon",def:"un premier texte à corriger : ce que donne souvent une IA"},{mot:"réfléchir",def:"ce qu'on fait d'abord, avant de demander à l'IA"},{mot:"confiance",def:"elle se mérite : on vérifie avant de l'accorder"}],fu=[{mot:"intelligence artificielle",def:"des programmes qui font des tâches qu'on croyait réservées aux humains"},{mot:"vérifier la source",def:"le réflexe devant une réponse d'IA"},{mot:"réseau de neurones",def:"le type de programme qui apprend à partir d'exemples"},{mot:"esprit critique",def:"ne pas croire une réponse sans la vérifier"},{mot:"réfléchir d'abord",def:"ce qu'on fait avant de déléguer, pour ne pas rouiller"}],Nc=[{mot:"ip",def:"le début de « adresse IP » : le numéro d'une machine sur le réseau"},{mot:"web",def:"les pages reliées par des liens, qu'on lit avec un navigateur"},{mot:"lien",def:"un clic dessus mène à une autre page"},{mot:"site",def:"des pages web rangées sous une même adresse"},{mot:"wifi",def:"un réseau sans fil, par ondes radio"},{mot:"onde",def:"elle porte le signal dans l'air, sans fil"},{mot:"route",def:"le chemin que suit un paquet, de routeur en routeur"},{mot:"débit",def:"la quantité de données transmises par seconde"},{mot:"fibre",def:"un fil de verre qui porte le signal sous forme de lumière"},{mot:"câble",def:"il relie deux machines du réseau"},{mot:"paquet",def:"un petit morceau de message, qui voyage seul sur le réseau"},{mot:"réseau",def:"des machines reliées entre elles pour échanger des données"},{mot:"client",def:"la machine qui demande une page ou un fichier"},{mot:"serveur",def:"la machine qui répond aux demandes des autres"},{mot:"routeur",def:"il lit l'adresse d'un paquet et l'envoie dans la bonne direction"},{mot:"adresse",def:"elle dit à quelle machine un paquet doit arriver"},{mot:"antenne",def:"elle envoie et reçoit les ondes radio"},{mot:"message",def:"il est découpé en paquets avant de partir"},{mot:"requête",def:"la demande qu'un client envoie à un serveur"},{mot:"réponse",def:"ce que le serveur renvoie au client"},{mot:"internet",def:"le réseau qui relie les réseaux du monde entier"},{mot:"émetteur",def:"il envoie le signal"},{mot:"récepteur",def:"il reçoit le signal"},{mot:"protocole",def:"les règles que suivent deux machines pour se comprendre"},{mot:"navigateur",def:"le programme qui affiche les pages web"},{mot:"fréquence",def:"le nombre de vibrations d'une onde par seconde"},{mot:"transmettre",def:"faire passer un message d'une machine à une autre"},{mot:"satellite",def:"il relaie les signaux depuis l'espace"}],Ba=[{mot:"adresse ip",def:"le numéro d'une machine sur le réseau"},{mot:"nom de domaine",def:"l'adresse d'un site, écrite avec des mots"},{mot:"réseau local",def:"les machines d'une maison ou d'un lycée, reliées entre elles"},{mot:"onde radio",def:"elle porte le signal de l'antenne jusqu'au récepteur"},{mot:"perte de paquets",def:"des morceaux du message ne sont pas arrivés"}],Nf=[{mot:"ici val-brume",def:"message envoyé : le quartier général sait où tu es"},{mot:"le gaz accalmie",def:"message envoyé : ils savent ce qui a été lâché sur la place"},{mot:"ils le savaient",def:"message envoyé : les étiquettes des barils sont la preuve"},{mot:"le remède existe",def:"message envoyé. Une voix répond : « Restez où vous êtes, on vient. »"}],Fc=(...n)=>n.flat().filter((e,t,i)=>i.findIndex(s=>Bn(s.mot)===Bn(e.mot))===t),Ff=Fc(Ic,Dc,dh,Uc,Nc,hh),ci=[{id:"1",titre:"La nuit des bits",sousTitre:"Le vocabulaire de la communication binaire",graine:1977,mots:Ic,expressions:Na,plan:[{decor:"village",longueur:22,repere:"eglise"},{decor:"village",longueur:22,tourne:15},{decor:"marecage",longueur:22,tourne:-25},{decor:"marecage",longueur:20,tourne:10},{decor:"marecage",longueur:26,tourne:-10}],vagues:[{nombre:6,intervalle:4.5,vitesse:.75,sortes:["zombie","chien"],lieu:0},{nombre:8,intervalle:4,vitesse:.85,sortes:["zombie","citrouille","cochon","chien"],lieu:1,chef:{sorte:"geant",coups:3}},{nombre:9,intervalle:3.6,vitesse:.95,sortes:["zombie","chauve-souris","fantome","araignee"],lieu:2},{nombre:10,intervalle:3.3,vitesse:1,sortes:["squelette","fantome","araignee","loup","ours"],lieu:3},{nombre:12,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","chauve-souris","araignee","loup","hyene","ours"],lieu:4,chef:{sorte:"poulpe",coups:4}}]},{id:"2",titre:"Le cimetière des fichiers",sousTitre:"Fichiers, stockage et comparaison en hexadécimal",graine:4096,mots:Dc,expressions:Fa,trajet:"voiture",plan:[{decor:"ville",longueur:22},{decor:"ville",longueur:22,tourne:90},{decor:"chateau",longueur:22,tourne:-20,monte:3},{decor:"chateau",longueur:20},{decor:"chateau",longueur:24,tourne:15}],vagues:[{nombre:7,intervalle:4.2,vitesse:.85,sortes:["zombie","chien","chauve-souris"],lieu:0},{nombre:9,intervalle:3.7,vitesse:.95,sortes:["zombie","cochon","araignee","chien"],lieu:1,chef:{sorte:"geant",coups:3}},{nombre:10,intervalle:3.4,vitesse:1,sortes:["squelette","fantome","chauve-souris","citrouille"],lieu:2},{nombre:11,intervalle:3.1,vitesse:1.1,sortes:["squelette","araignee","loup","fantome","ours","hyene"],lieu:3},{nombre:13,intervalle:2.8,vitesse:1.2,sortes:["zombie","squelette","fantome","chauve-souris","araignee","loup","chien","cochon"],lieu:4,chef:{sorte:"momie",coups:5}}]},{id:"3",titre:"Une nuit d'hiver",sousTitre:"Révision : communication binaire, fichiers et stockage",graine:2512,mots:Fc(Ic,Dc),expressions:[...Na,...Fa],trajet:"train",plan:[{decor:"village",longueur:24},{decor:"village",longueur:22,tourne:-15},{decor:"village",longueur:4,tourne:15,monte:1.2,repere:"manoir"},{decor:"maison",longueur:24,porte:"porte",salle:{largeur:14,longueur:38}},{decor:"maison",longueur:7,tourne:180,dans:!0},{decor:"maison",longueur:8.5,tourne:-45,dans:!0},{decor:"maison",longueur:9,tourne:45,monte:5,dans:!0},{decor:"maison",longueur:1,tourne:-90,dans:!0},{decor:"etage",longueur:14,porte:"porte",salle:{largeur:5,longueur:14}},{decor:"etage",longueur:22,porte:"porte",salle:{largeur:16,longueur:22}},{decor:"bibliotheque",longueur:11,porte:"porte",salle:{largeur:8,longueur:11}},{decor:"passage",longueur:5,porte:"bibliotheque",monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"cuisine",longueur:18,porte:"porte",salle:{largeur:10,longueur:18}},{decor:"village",longueur:5,porte:"porte"}],vagues:[{nombre:7,intervalle:3.8,vitesse:.95,sortes:["zombie","chien","loup"],lieu:0},{nombre:7,intervalle:3.5,vitesse:1,sortes:["zombie","loup","hyene","chauve-souris","citrouille"],lieu:1},{nombre:5,intervalle:4,vitesse:.9,sortes:["chauve-souris","araignee","fantome"],lieu:3,passage:"perron"},{nombre:8,intervalle:2.6,vitesse:1,sortes:["lutin","lutin","lutin","renne"],lieu:4,jusqua:7,deFace:!0,maxPresents:3,allure:"fuite",scenette:{quoi:"noel",cote:0,renforts:0,calme:!0}},{nombre:7,intervalle:3.2,vitesse:1,sortes:["lutin"],lieu:8,passage:"monte",surprises:.6},{nombre:7,intervalle:3,vitesse:1.05,sortes:["lutin","lutin","renne"],lieu:9,surprises:.4},{nombre:4,intervalle:3.4,vitesse:1,sortes:["lutin"],lieu:15,passage:"descend",chef:{sorte:"pere-noel",coups:5,escorte:"renne",vicieux:!0}}]},{id:"4",titre:"Le quai désert",sousTitre:"Le vocabulaire de Python",graine:2026,mots:dh,expressions:hu,plan:[{decor:"village",longueur:8},{decor:"gare",longueur:22,tourne:-20,repere:"voie"},{decor:"gare",longueur:22,repere:"voie"},{decor:"gare",longueur:24,tourne:10,repere:"voie"},{decor:"gare",longueur:22,tourne:-10,repere:"voie"}],vagues:[{nombre:8,intervalle:4,vitesse:.9,sortes:["zombie","chien","chauve-souris"],lieu:1},{nombre:10,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","chien","araignee"],lieu:2,chef:{sorte:"geant",coups:4}},{nombre:10,intervalle:3.3,vitesse:1.05,sortes:["zombie","fantome","loup","hyene","chauve-souris"],lieu:3,scenette:{quoi:"train",cote:-1,renforts:3}},{nombre:11,intervalle:3.1,vitesse:1.05,sortes:["zombie","squelette","fantome","ours","loup","chien","araignee"],lieu:4,chef:{sorte:"momie",coups:4}}]},{id:"5",titre:"L'usine abandonnée",sousTitre:"Dans la machine : processeur et mémoire",graine:6502,mots:Uc,expressions:Oa,plan:[{decor:"gare",longueur:22,repere:"voie"},{decor:"usine",longueur:20,porte:"porte",salle:{largeur:18,longueur:52}},{decor:"usine",longueur:8,monte:4,dans:!0},{decor:"usine",longueur:20,dans:!0},{decor:"usine",longueur:4,monte:-4,dans:!0},{decor:"usine",longueur:20,porte:"porte",salle:{largeur:12,longueur:20}}],vagues:[{nombre:8,intervalle:3.8,vitesse:.95,sortes:["zombie","araignee","chien"],lieu:0},{nombre:10,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","cochon","chauve-souris"],lieu:1,surprises:.7,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.4,vitesse:1,sortes:["squelette","fantome","hyene","araignee","loup"],lieu:3,surprises:.6},{nombre:8,intervalle:3.5,vitesse:1,sortes:["zombie","squelette","ours","hyene","chien","araignee","chauve-souris"],lieu:5,surprises:.5,chef:{sorte:"momie",coups:4}}]},{id:"6",titre:"Les grands sapins",sousTitre:"Le bon usage de l'intelligence artificielle",graine:1956,mots:hh,expressions:fu,plan:[{decor:"foret",longueur:22},{decor:"foret",longueur:22,tourne:20},{decor:"foret",longueur:24,tourne:-30},{decor:"foret",longueur:22,tourne:15}],vagues:[{nombre:9,intervalle:3.8,vitesse:.95,sortes:["loup","hyene","chauve-souris","zombie"],lieu:0},{nombre:10,intervalle:3.2,vitesse:1.05,sortes:["zombie","squelette","fantome","hyene","ours","chauve-souris"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.6,vitesse:1,sortes:["zombie","ours","loup","araignee"],lieu:2,scenette:{quoi:"helico",cote:1,renforts:2}},{nombre:11,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","ours","loup","hyene","araignee","chauve-souris"],lieu:3,chef:{sorte:"momie",coups:5}}]},{id:"7",titre:"La route du col",sousTitre:"Réseaux et Internet",graine:1969,mots:Nc,expressions:Ba,trajet:"voiture",plan:[{decor:"montagne",longueur:22,monte:3},{decor:"montagne",longueur:22,tourne:20,monte:4.5},{decor:"montagne",longueur:22,tourne:-30,monte:-3},{decor:"montagne",longueur:22,tourne:15,monte:4,repere:"bunker"}],vagues:[{nombre:8,intervalle:3.8,vitesse:.95,sortes:["loup","chauve-souris","zombie"],lieu:0},{nombre:9,intervalle:3.4,vitesse:1,sortes:["loup","ours","hyene","araignee"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.3,vitesse:1.05,sortes:["zombie","squelette","loup","chauve-souris"],lieu:2},{nombre:8,intervalle:3.3,vitesse:1.05,sortes:["loup","ours","hyene","zombie"],lieu:3,chef:{sorte:"momie",coups:4}}]},{id:"8",titre:"Sous la roche",sousTitre:"Révision : la machine et le réseau",graine:1984,mots:Fc(Uc,Nc),expressions:[...Oa,...Ba],message:Nf,plan:[{decor:"montagne",longueur:6,repere:"bunker"},{decor:"base",longueur:14,porte:"sas",salle:{largeur:5,longueur:14}},{decor:"base",longueur:22,porte:"porte",salle:{largeur:16,longueur:22}},{decor:"base",longueur:16,porte:"porte",salle:{largeur:12,longueur:16}}],vagues:[{nombre:7,intervalle:3.6,vitesse:.95,sortes:["zombie","squelette","araignee"],lieu:1},{nombre:8,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","chien","chauve-souris"],lieu:2,surprises:.5},{nombre:8,intervalle:3.2,vitesse:1.05,sortes:["zombie","fantome","araignee","cochon"],lieu:2,chef:{sorte:"geant",coups:4}},{nombre:4,intervalle:3.4,vitesse:1,sortes:["loup","hyene"],lieu:3,chef:{sorte:"emetteur",coups:4,escorte:"loup"}}]},{id:"9",titre:"La sortie",sousTitre:"Révision : les mots de tous les niveaux",graine:1815,mots:Ff,expressions:[...Na,...Fa,...hu,...Oa,...Ba,...fu],plan:[{decor:"tunnel",longueur:20},{decor:"tunnel",longueur:20,tourne:30,monte:-2},{decor:"lave",longueur:22,tourne:-20,repere:"faille"},{decor:"lave",longueur:26,tourne:10}],vagues:[{nombre:8,intervalle:3.5,vitesse:1,sortes:["zombie","squelette","araignee","chauve-souris"],lieu:0},{nombre:9,intervalle:3.2,vitesse:1.05,sortes:["zombie","fantome","ours","loup","chauve-souris"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:10,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","loup","hyene","ours"],lieu:2},{nombre:8,intervalle:3,vitesse:1.1,sortes:["fantome","chauve-souris","squelette","loup"],lieu:3,chef:{sorte:"golem",coups:6}}]}];function Bn(n){return n.toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[’‘]/g,"'").normalize("NFD").replace(/[̀-ͯ]/g,"")}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="169",Of=0,pu=1,Bf=2,fh=1,zf=2,bi=3,Ri=0,Rn=1,Wn=2,Xi=0,Xs=1,sn=2,mu=3,gu=4,kf=5,ds=100,Vf=101,Hf=102,Gf=103,Wf=104,qf=200,Xf=201,jf=202,Yf=203,Oc=204,Bc=205,$f=206,Kf=207,Zf=208,Jf=209,Qf=210,ep=211,tp=212,np=213,ip=214,zc=0,kc=1,Vc=2,Zs=3,Hc=4,Gc=5,Wc=6,qc=7,zl=0,sp=1,rp=2,ji=0,op=1,ap=2,cp=3,lp=4,up=5,dp=6,hp=7,_u="attached",fp="detached",ph=300,Js=301,Qs=302,Xc=303,jc=304,va=306,ms=1e3,Gi=1001,ra=1002,en=1003,mh=1004,Nr=1005,Nn=1006,Go=1007,Ti=1008,Ci=1009,gh=1010,_h=1011,Gr=1012,kl=1013,gs=1014,Jn=1015,Zr=1016,Vl=1017,Hl=1018,er=1020,vh=35902,xh=1021,Mh=1022,Xn=1023,yh=1024,Sh=1025,js=1026,tr=1027,Gl=1028,Wl=1029,bh=1030,ql=1031,Xl=1033,Wo=33776,qo=33777,Xo=33778,jo=33779,Yc=35840,$c=35841,Kc=35842,Zc=35843,Jc=36196,Qc=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,cl=37815,ll=37816,ul=37817,dl=37818,hl=37819,fl=37820,pl=37821,Yo=36492,ml=36494,gl=36495,Eh=36283,_l=36284,vl=36285,xl=36286,Wr=2300,qr=2301,za=2302,vu=2400,xu=2401,Mu=2402,pp=2500,mp=0,Th=1,Ml=2,gp=3200,_p=3201,jl=0,vp=1,Vi="",Qt="srgb",an="srgb-linear",Yl="display-p3",xa="display-p3-linear",oa="linear",Bt="srgb",aa="rec709",ca="p3",Ss=7680,yu=519,xp=512,Mp=513,yp=514,Ah=515,Sp=516,bp=517,Ep=518,Tp=519,yl=35044,Su="300 es",Ai=2e3,la=2001;class ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const Br=Math.PI/180,nr=180/Math.PI;function Qn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function hn(n,e,t){return Math.max(e,Math.min(t,n))}function $l(n,e){return(n%e+e)%e}function Ap(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function wp(n,e,t){return n!==e?(t-n)/(e-n):0}function zr(n,e,t){return(1-t)*n+t*e}function Rp(n,e,t,i){return zr(n,e,1-Math.exp(-t*i))}function Cp(n,e=1){return e-Math.abs($l(n,e*2)-e)}function Pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Lp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ip(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dp(n,e){return n+Math.random()*(e-n)}function Up(n){return n*(.5-Math.random())}function Np(n){n!==void 0&&(bu=n);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fp(n){return n*Br}function Op(n){return n*nr}function Bp(n){return(n&n-1)===0&&n!==0}function zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vp(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hp={DEG2RAD:Br,RAD2DEG:nr,generateUUID:Qn,clamp:hn,euclideanModulo:$l,mapLinear:Ap,inverseLerp:wp,lerp:zr,damp:Rp,pingpong:Cp,smoothstep:Pp,smootherstep:Lp,randInt:Ip,randFloat:Dp,randFloatSpread:Up,seededRandom:Np,degToRad:Fp,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:zp,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Vp,normalize:Rt,denormalize:Kn};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,i,s,r,o,a,c,l){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],A=s[1],x=s[4],T=s[7],F=s[2],P=s[5],R=s[8];return r[0]=o*_+a*A+c*F,r[3]=o*p+a*x+c*P,r[6]=o*m+a*T+c*R,r[1]=l*_+u*A+d*F,r[4]=l*p+u*x+d*P,r[7]=l*m+u*T+d*R,r[2]=h*_+f*A+g*F,r[5]=h*p+f*x+g*P,r[8]=h*m+f*T+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*l-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new ut;function wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){const n=Xr("canvas");return n.style.display="block",n}const Eu={};function $o(n){n in Eu||(Eu[n]=!0,console.warn(n))}function Wp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function qp(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tu=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Au=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vr={[an]:{transfer:oa,primaries:aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Qt]:{transfer:Bt,primaries:aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[xa]:{transfer:oa,primaries:ca,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Au),fromReference:n=>n.applyMatrix3(Tu)},[Yl]:{transfer:Bt,primaries:ca,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Au),fromReference:n=>n.applyMatrix3(Tu).convertLinearToSRGB()}},jp=new Set([an,xa]),Et={enabled:!0,_workingColorSpace:an,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!jp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=vr[e].toReference,s=vr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return vr[n].primaries},getTransfer:function(n){return n===Vi?oa:vr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(vr[e].luminanceCoefficients)}};function Ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bs;class Yp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=Xr("canvas")),bs.width=e.width,bs.height=e.height;const i=bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ys(t[i]/255)*255):t[i]=Ys(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $p=0;class Rh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kp=0;class Yt extends ar{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,i=Gi,s=Gi,r=Nn,o=Ti,a=Xn,c=Ci,l=Yt.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Qn(),this.name="",this.source=new Rh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ph;Yt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,T=(f+1)/2,F=(m+1)/2,P=(u+h)/4,R=(d+_)/4,V=(g+p)/4;return x>T&&x>F?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=P/i,r=R/i):T>F?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=P/s,r=V/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=R/r,s=V/r),this.set(i,s,r,t),this}let A=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(d-_)/A,this.z=(h-u)/A,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends ar{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Yt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Rh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends Zp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ch extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==h||l!==f||u!==g){let p=1-a;const m=c*h+l*f+u*g+d*_,A=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const F=Math.sqrt(x),P=Math.atan2(F,m*A);p=Math.sin(p*P)/F,a=Math.sin(a*P)/F}const T=a*A;if(c=c*p+h*T,l=l*p+f*T,u=u*p+g*T,d=d*p+_*T,p===1-a){const F=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=F,l*=F,u*=F,d*=F}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new I,wu=new li;class ti{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),co.subVectors(this.max,xr),Es.subVectors(e.a,xr),Ts.subVectors(e.b,xr),As.subVectors(e.c,xr),Ii.subVectors(Ts,Es),Di.subVectors(As,Ts),es.subVectors(Es,As);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-es.y,es.x,0];return!Wa(t,Es,Ts,As,co)||(t=[1,0,0,0,1,0,0,0,1],!Wa(t,Es,Ts,As,co))?!1:(lo.crossVectors(Ii,Di),t=[lo.x,lo.y,lo.z],Wa(t,Es,Ts,As,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,ao=new ti,Es=new I,Ts=new I,As=new I,Ii=new I,Di=new I,es=new I,xr=new I,co=new I,lo=new I,ts=new I;function Wa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ts.fromArray(n,r);const a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Qp=new ti,Mr=new I,qa=new I;class ui{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(qa)),this.expandByPoint(Mr.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new I,Xa=new I,uo=new I,Ui=new I,ja=new I,ho=new I,Ya=new I;class Ma{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xa.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Xa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(uo),a=Ui.dot(this.direction),c=-Ui.dot(uo),l=Ui.lengthSq(),u=Math.abs(1-o*o);let d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xa).addScaledVector(uo,h),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,r){ja.subVectors(t,e),ho.subVectors(i,e),Ya.crossVectors(ja,ho);let o=this.direction.dot(Ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,e);const c=a*this.direction.dot(ho.crossVectors(Ui,ho));if(c<0)return null;const l=a*this.direction.dot(ja.cross(Ui));if(l<0||c+l>o)return null;const u=-a*Ui.dot(Ya);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,s,r,o,a,c,l,u,d,h,f,g,_,p){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,_,p)}set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,i){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ni.crossVectors(i,Pn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ni.crossVectors(i,Pn)),Ni.normalize(),fo.crossVectors(Pn,Ni),s[0]=Ni.x,s[4]=fo.x,s[8]=Pn.x,s[1]=Ni.y,s[5]=fo.y,s[9]=Pn.y,s[2]=Ni.z,s[6]=fo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],A=i[3],x=i[7],T=i[11],F=i[15],P=s[0],R=s[4],V=s[8],ue=s[12],v=s[1],E=s[5],ee=s[9],W=s[13],ie=s[2],ne=s[6],j=s[10],le=s[14],Z=s[3],we=s[7],Se=s[11],be=s[15];return r[0]=o*P+a*v+c*ie+l*Z,r[4]=o*R+a*E+c*ne+l*we,r[8]=o*V+a*ee+c*j+l*Se,r[12]=o*ue+a*W+c*le+l*be,r[1]=u*P+d*v+h*ie+f*Z,r[5]=u*R+d*E+h*ne+f*we,r[9]=u*V+d*ee+h*j+f*Se,r[13]=u*ue+d*W+h*le+f*be,r[2]=g*P+_*v+p*ie+m*Z,r[6]=g*R+_*E+p*ne+m*we,r[10]=g*V+_*ee+p*j+m*Se,r[14]=g*ue+_*W+p*le+m*be,r[3]=A*P+x*v+T*ie+F*Z,r[7]=A*R+x*E+T*ne+F*we,r[11]=A*V+x*ee+T*j+F*Se,r[15]=A*ue+x*W+T*le+F*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*c*d-s*l*d-r*a*h+i*l*h+s*a*f-i*c*f)+_*(+t*c*f-t*l*h+r*o*h-s*o*f+s*l*u-r*c*u)+p*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+m*(-s*a*u-t*c*d+t*a*h+s*o*d-i*o*h+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],A=d*p*l-_*h*l+_*c*f-a*p*f-d*c*m+a*h*m,x=g*h*l-u*p*l-g*c*f+o*p*f+u*c*m-o*h*m,T=u*_*l-g*d*l+g*a*f-o*_*f-u*a*m+o*d*m,F=g*d*c-u*_*c-g*a*h+o*_*h+u*a*p-o*d*p,P=t*A+i*x+s*T+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/P;return e[0]=A*R,e[1]=(_*h*r-d*p*r-_*s*f+i*p*f+d*s*m-i*h*m)*R,e[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*R,e[3]=(d*c*r-a*h*r-d*s*l+i*h*l+a*s*f-i*c*f)*R,e[4]=x*R,e[5]=(u*p*r-g*h*r+g*s*f-t*p*f-u*s*m+t*h*m)*R,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*R,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*f+t*c*f)*R,e[8]=T*R,e[9]=(g*d*r-u*_*r-g*i*f+t*_*f+u*i*m-t*d*m)*R,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*m+t*a*m)*R,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*R,e[12]=F*R,e[13]=(u*_*s-g*d*s+g*i*h-t*_*h-u*i*p+t*d*p)*R,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*p-t*a*p)*R,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*h+t*a*h)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,_=o*u,p=o*d,m=a*d,A=c*l,x=c*u,T=c*d,F=i.x,P=i.y,R=i.z;return s[0]=(1-(_+m))*F,s[1]=(f+T)*F,s[2]=(g-x)*F,s[3]=0,s[4]=(f-T)*P,s[5]=(1-(h+m))*P,s[6]=(p+A)*P,s[7]=0,s[8]=(g+x)*R,s[9]=(p-A)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ws.set(s[0],s[1],s[2]).length();const o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);const l=1/r,u=1/o,d=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ai){const c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===la)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ai){const c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),h=(t+e)*l,f=(i+s)*u;let g,_;if(a===Ai)g=(o+r)*d,_=-2*d;else if(a===la)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ws=new I,Yn=new ot,em=new I(0,0,0),tm=new I(1,1,1),Ni=new I,fo=new I,Pn=new I,Ru=new ot,Cu=new li;class ei{constructor(e=0,t=0,i=0,s=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nm=0;const Pu=new I,Rs=new li,gi=new ot,po=new I,yr=new I,im=new I,sm=new li,Lu=new I(1,0,0),Iu=new I(0,1,0),Du=new I(0,0,1),Uu={type:"added"},rm={type:"removed"},Cs={type:"childadded",child:null},$a={type:"childremoved",child:null};class zt extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new I,t=new ei,i=new li,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ut}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?po.copy(e):po.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(yr,po,this.up):gi.lookAt(po,yr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(gi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}zt.DEFAULT_UP=new I(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new I,_i=new I,Ka=new I,vi=new I,Ps=new I,Ls=new I,Nu=new I,Za=new I,Ja=new I,Qa=new I,ec=new At,tc=new At,nc=new At;class qn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$n.subVectors(e,t),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$n.subVectors(s,t),_i.subVectors(i,t),Ka.subVectors(e,t);const o=$n.dot($n),a=$n.dot(_i),c=$n.dot(Ka),l=_i.dot(_i),u=_i.dot(Ka),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,i),nc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(tc,r.y),o.addScaledVector(nc,r.z),o}static isFrontFacing(e,t,i,s){return $n.subVectors(i,t),_i.subVectors(e,t),$n.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),$n.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ps.subVectors(s,i),Ls.subVectors(r,i),Za.subVectors(e,i);const c=Ps.dot(Za),l=Ls.dot(Za);if(c<=0&&l<=0)return t.copy(i);Ja.subVectors(e,s);const u=Ps.dot(Ja),d=Ls.dot(Ja);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ps,o);Qa.subVectors(e,r);const f=Ps.dot(Qa),g=Ls.dot(Qa);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ls,a);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Nu.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Nu,a);const m=1/(p+_+h);return o=_*m,a=h*m,t.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=$l(e,1),t=hn(t,0,1),i=hn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ic(o,r,e+1/3),this.g=ic(o,r,e),this.b=ic(o,r,e-1/3)}return Et.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const i=Lh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Et.fromWorkingColorSpace(un.copy(this),e),Math.round(hn(un.r*255,0,255))*65536+Math.round(hn(un.g*255,0,255))*256+Math.round(hn(un.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(un.copy(this),t);const i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Qt){Et.fromWorkingColorSpace(un.copy(this),e);const t=un.r,i=un.g,s=un.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(mo);const i=zr(Fi.h,mo.h,t),s=zr(Fi.s,mo.s,t),r=zr(Fi.l,mo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new je;je.NAMES=Lh;let om=0;class On extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Xs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oc&&(i.blendSrc=this.blendSrc),this.blendDst!==Bc&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rn extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new I,go=new rt;class yn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yl&&(e.usage=this.usage),e}}class Ih extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Dh extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class on extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let am=0;const Vn=new ot,sc=new zt,Is=new I,Ln=new ti,Sr=new ti,Zt=new I;class Cn extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Dh:Ih)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new on(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Ln.min,Sr.min),Ln.expandByPoint(Zt),Zt.addVectors(Ln.max,Sr.max),Ln.expandByPoint(Zt)):(Ln.expandByPoint(Sr.min),Ln.expandByPoint(Sr.max))}Ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Zt.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(e,l),Zt.add(Is)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let V=0;V<i.count;V++)a[V]=new I,c[V]=new I;const l=new I,u=new I,d=new I,h=new rt,f=new rt,g=new rt,_=new I,p=new I;function m(V,ue,v){l.fromBufferAttribute(i,V),u.fromBufferAttribute(i,ue),d.fromBufferAttribute(i,v),h.fromBufferAttribute(r,V),f.fromBufferAttribute(r,ue),g.fromBufferAttribute(r,v),u.sub(l),d.sub(l),f.sub(h),g.sub(h);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(E),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),a[V].add(_),a[ue].add(_),a[v].add(_),c[V].add(p),c[ue].add(p),c[v].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let V=0,ue=A.length;V<ue;++V){const v=A[V],E=v.start,ee=v.count;for(let W=E,ie=E+ee;W<ie;W+=3)m(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const x=new I,T=new I,F=new I,P=new I;function R(V){F.fromBufferAttribute(s,V),P.copy(F);const ue=a[V];x.copy(ue),x.sub(F.multiplyScalar(F.dot(ue))).normalize(),T.crossVectors(P,ue);const E=T.dot(c[V])<0?-1:1;o.setXYZW(V,x.x,x.y,x.z,E)}for(let V=0,ue=A.length;V<ue;++V){const v=A[V],E=v.start,ee=v.count;for(let W=E,ie=E+ee;W<ie;W+=3)R(e.getX(W+0)),R(e.getX(W+1)),R(e.getX(W+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new yn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fu=new ot,ns=new Ma,_o=new ui,Ou=new I,vo=new I,xo=new I,Mo=new I,rc=new I,yo=new I,Bu=new I,So=new I;class Tt extends zt{constructor(e=new Cn,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(rc.fromBufferAttribute(d,e),o?yo.addScaledVector(rc,u):yo.addScaledVector(rc.sub(t),u))}t.add(yo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(_o.containsPoint(ns.origin)===!1&&(ns.intersectSphere(_o,Ou)===null||ns.origin.distanceToSquared(Ou)>(e.far-e.near)**2))&&(Fu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Fu),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=o[p.materialIndex],A=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=A,F=x;T<F;T+=3){const P=a.getX(T),R=a.getX(T+1),V=a.getX(T+2);s=bo(this,m,e,i,l,u,d,P,R,V),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const A=a.getX(p),x=a.getX(p+1),T=a.getX(p+2);s=bo(this,o,e,i,l,u,d,A,x,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=o[p.materialIndex],A=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=A,F=x;T<F;T+=3){const P=T,R=T+1,V=T+2;s=bo(this,m,e,i,l,u,d,P,R,V),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const A=p,x=p+1,T=p+2;s=bo(this,o,e,i,l,u,d,A,x,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function cm(n,e,t,i,s,r,o,a){let c;if(e.side===Rn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ri,a),c===null)return null;So.copy(a),So.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:n}}function bo(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,vo),n.getVertexPosition(c,xo),n.getVertexPosition(l,Mo);const u=cm(n,e,t,i,vo,xo,Mo,Bu);if(u){const d=new I;qn.getBarycoord(Bu,vo,xo,Mo,d),s&&(u.uv=qn.getInterpolatedAttribute(s,a,c,l,d,new rt)),r&&(u.uv1=qn.getInterpolatedAttribute(r,a,c,l,d,new rt)),o&&(u.normal=qn.getInterpolatedAttribute(o,a,c,l,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new I,materialIndex:0};qn.getNormal(vo,xo,Mo,h.normal),u.face=h,u.barycoord=d}return u}class Pi extends Cn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(d,2));function g(_,p,m,A,x,T,F,P,R,V,ue){const v=T/R,E=F/V,ee=T/2,W=F/2,ie=P/2,ne=R+1,j=V+1;let le=0,Z=0;const we=new I;for(let Se=0;Se<j;Se++){const be=Se*E-W;for(let Be=0;Be<ne;Be++){const We=Be*v-ee;we[_]=We*A,we[p]=be*x,we[m]=ie,l.push(we.x,we.y,we.z),we[_]=0,we[p]=0,we[m]=P>0?1:-1,u.push(we.x,we.y,we.z),d.push(Be/R),d.push(1-Se/V),le+=1}}for(let Se=0;Se<V;Se++)for(let be=0;be<R;be++){const Be=h+be+ne*Se,We=h+be+ne*(Se+1),te=h+(be+1)+ne*(Se+1),he=h+(be+1)+ne*Se;c.push(Be,We,he),c.push(We,te,he),Z+=6}a.addGroup(f,Z,ue),f+=Z,h+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=ir(n[t]);for(const s in i)e[s]=i[s]}return e}function lm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const um={clone:ir,merge:vn};var dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Nh extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new I,zu=new rt,ku=new rt;class xn extends Nh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,zu,ku),t.subVectors(ku,zu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Br*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ds=-90,Us=1;class fm extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Ds,Us,e,t);s.layers=this.layers,this.add(s);const r=new xn(Ds,Us,e,t);r.layers=this.layers,this.add(r);const o=new xn(Ds,Us,e,t);o.layers=this.layers,this.add(o);const a=new xn(Ds,Us,e,t);a.layers=this.layers,this.add(a);const c=new xn(Ds,Us,e,t);c.layers=this.layers,this.add(c);const l=new xn(Ds,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fh extends Yt{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pm extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new $i({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Xi});r.uniforms.tEquirect.value=t;const o=new Tt(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Nn),new fm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const oc=new I,mm=new I,gm=new ut;class ls{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=oc.subVectors(i,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gm.getNormalMatrix(e),s=this.coplanarPoint(oc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new ui,Eo=new I;class Kl{constructor(e=new ls,t=new ls,i=new ls,s=new ls,r=new ls,o=new ls){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],A=s[13],x=s[14],T=s[15];if(i[0].setComponents(c-r,h-l,p-f,T-m).normalize(),i[1].setComponents(c+r,h+l,p+f,T+m).normalize(),i[2].setComponents(c+o,h+u,p+g,T+A).normalize(),i[3].setComponents(c-o,h-u,p-g,T-A).normalize(),i[4].setComponents(c-a,h-d,p-_,T-x).normalize(),t===Ai)i[5].setComponents(c+a,h+d,p+_,T+x).normalize();else if(t===la)i[5].setComponents(a,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _m(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Gn extends Cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const A=m*h-o;for(let x=0;x<l;x++){const T=x*d-r;g.push(T,-A,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<a;A++){const x=A+l*m,T=A+l*(m+1),F=A+1+l*(m+1),P=A+1+l*m;f.push(x,T,P),f.push(T,F,P)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.widthSegments,e.heightSegments)}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`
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
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`struct PhysicalMaterial {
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
}`,_g=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:vm,alphahash_pars_fragment:xm,alphamap_fragment:Mm,alphamap_pars_fragment:ym,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:Em,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:wm,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:km,common:Vm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Wm,displacementmap_vertex:qm,emissivemap_fragment:Xm,emissivemap_pars_fragment:jm,colorspace_fragment:Ym,colorspace_pars_fragment:$m,envmap_fragment:Km,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:tg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:cg,lights_pars_begin:lg,lights_toon_fragment:dg,lights_toon_pars_fragment:hg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:_g,lights_fragment_maps:vg,lights_fragment_end:xg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:bg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:wg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ug,normal_fragment_begin:Ng,normal_fragment_maps:Fg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Wg,opaque_fragment:qg,packing:Xg,premultiplied_alpha_fragment:jg,project_vertex:Yg,dithering_fragment:$g,dithering_pars_fragment:Kg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:e0,shadowmap_vertex:t0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:c0,tonemapping_fragment:l0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:h0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:_0,background_frag:v0,backgroundCube_vert:x0,backgroundCube_frag:M0,cube_vert:y0,cube_frag:S0,depth_vert:b0,depth_frag:E0,distanceRGBA_vert:T0,distanceRGBA_frag:A0,equirect_vert:w0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:I0,meshlambert_vert:D0,meshlambert_frag:U0,meshmatcap_vert:N0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:k0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:q0,points_frag:X0,shadow_vert:j0,shadow_frag:Y0,sprite_vert:$0,sprite_frag:K0},Ae={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ai={basic:{uniforms:vn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:vn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:vn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:vn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:vn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:vn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:vn([Ae.points,Ae.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:vn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:vn([Ae.common,Ae.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:vn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:vn([Ae.sprite,Ae.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:vn([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:vn([Ae.lights,Ae.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ai.physical={uniforms:vn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const To={r:0,b:0,g:0},ss=new ei,Z0=new ot;function J0(n,e,t,i,s,r,o){const a=new je(0);let c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(A){let x=A.isScene===!0?A.background:null;return x&&x.isTexture&&(x=(A.backgroundBlurriness>0?t:e).get(x)),x}function _(A){let x=!1;const T=g(A);T===null?m(a,c):T&&T.isColor&&(m(T,1),x=!0);const F=n.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(A,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===va)?(u===void 0&&(u=new Tt(new Pi(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:ir(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ss.copy(x.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(ss)),u.material.toneMapped=Et.getTransfer(T.colorSpace)!==Bt,(d!==T||h!==T.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Tt(new Gn(2,2),new $i({name:"BackgroundMaterial",uniforms:ir(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Et.getTransfer(T.colorSpace)!==Bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,x){A.getRGB(To,Uh(n)),i.buffers.color.setClear(To.r,To.g,To.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(A,x=1){a.set(A),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(a,c)},render:_,addToRenderList:p}}function Q0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(v,E,ee,W,ie){let ne=!1;const j=d(W,ee,E);r!==j&&(r=j,l(r.object)),ne=f(v,W,ee,ie),ne&&g(v,W,ee,ie),ie!==null&&e.update(ie,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,T(v,E,ee,W),ie!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function d(v,E,ee){const W=ee.wireframe===!0;let ie=i[v.id];ie===void 0&&(ie={},i[v.id]=ie);let ne=ie[E.id];ne===void 0&&(ne={},ie[E.id]=ne);let j=ne[W];return j===void 0&&(j=h(c()),ne[W]=j),j}function h(v){const E=[],ee=[],W=[];for(let ie=0;ie<t;ie++)E[ie]=0,ee[ie]=0,W[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:ee,attributeDivisors:W,object:v,attributes:{},index:null}}function f(v,E,ee,W){const ie=r.attributes,ne=E.attributes;let j=0;const le=ee.getAttributes();for(const Z in le)if(le[Z].location>=0){const Se=ie[Z];let be=ne[Z];if(be===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),Se===void 0||Se.attribute!==be||be&&Se.data!==be.data)return!0;j++}return r.attributesNum!==j||r.index!==W}function g(v,E,ee,W){const ie={},ne=E.attributes;let j=0;const le=ee.getAttributes();for(const Z in le)if(le[Z].location>=0){let Se=ne[Z];Se===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor));const be={};be.attribute=Se,Se&&Se.data&&(be.data=Se.data),ie[Z]=be,j++}r.attributes=ie,r.attributesNum=j,r.index=W}function _(){const v=r.newAttributes;for(let E=0,ee=v.length;E<ee;E++)v[E]=0}function p(v){m(v,0)}function m(v,E){const ee=r.newAttributes,W=r.enabledAttributes,ie=r.attributeDivisors;ee[v]=1,W[v]===0&&(n.enableVertexAttribArray(v),W[v]=1),ie[v]!==E&&(n.vertexAttribDivisor(v,E),ie[v]=E)}function A(){const v=r.newAttributes,E=r.enabledAttributes;for(let ee=0,W=E.length;ee<W;ee++)E[ee]!==v[ee]&&(n.disableVertexAttribArray(ee),E[ee]=0)}function x(v,E,ee,W,ie,ne,j){j===!0?n.vertexAttribIPointer(v,E,ee,ie,ne):n.vertexAttribPointer(v,E,ee,W,ie,ne)}function T(v,E,ee,W){_();const ie=W.attributes,ne=ee.getAttributes(),j=E.defaultAttributeValues;for(const le in ne){const Z=ne[le];if(Z.location>=0){let we=ie[le];if(we===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(we=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(we=v.instanceColor)),we!==void 0){const Se=we.normalized,be=we.itemSize,Be=e.get(we);if(Be===void 0)continue;const We=Be.buffer,te=Be.type,he=Be.bytesPerElement,Re=te===n.INT||te===n.UNSIGNED_INT||we.gpuType===kl;if(we.isInterleavedBufferAttribute){const $=we.data,Ce=$.stride,Ve=we.offset;if($.isInstancedInterleavedBuffer){for(let st=0;st<Z.locationSize;st++)m(Z.location+st,$.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let st=0;st<Z.locationSize;st++)p(Z.location+st);n.bindBuffer(n.ARRAY_BUFFER,We);for(let st=0;st<Z.locationSize;st++)x(Z.location+st,be/Z.locationSize,te,Se,Ce*he,(Ve+be/Z.locationSize*st)*he,Re)}else{if(we.isInstancedBufferAttribute){for(let $=0;$<Z.locationSize;$++)m(Z.location+$,we.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let $=0;$<Z.locationSize;$++)p(Z.location+$);n.bindBuffer(n.ARRAY_BUFFER,We);for(let $=0;$<Z.locationSize;$++)x(Z.location+$,be/Z.locationSize,te,Se,be*he,be/Z.locationSize*$*he,Re)}}else if(j!==void 0){const Se=j[le];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(Z.location,Se);break;case 3:n.vertexAttrib3fv(Z.location,Se);break;case 4:n.vertexAttrib4fv(Z.location,Se);break;default:n.vertexAttrib1fv(Z.location,Se)}}}}A()}function F(){V();for(const v in i){const E=i[v];for(const ee in E){const W=E[ee];for(const ie in W)u(W[ie].object),delete W[ie];delete E[ee]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;const E=i[v.id];for(const ee in E){const W=E[ee];for(const ie in W)u(W[ie].object),delete W[ie];delete E[ee]}delete i[v.id]}function R(v){for(const E in i){const ee=i[E];if(ee[v.id]===void 0)continue;const W=ee[v.id];for(const ie in W)u(W[ie].object),delete W[ie];delete ee[v.id]}}function V(){ue(),o=!0,r!==s&&(r=s,l(r.object))}function ue(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:ue,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:A}}function e_(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];for(let _=0;_<h.length;_++)t.update(g,i,h[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Xn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const V=R===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!V)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){const R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:A,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:F,maxSamples:P}}function n_(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new ls,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const A=r?0:i,x=A*4;let T=m.clippingState||null;c.value=T,T=u(g,h,x,f);for(let F=0;F!==x;++F)T[F]=t[F];m.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,T=f;x!==_;++x,T+=4)o.copy(d[x]).applyMatrix4(A,a),o.normal.toArray(p,T),p[T+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function i_(n){let e=new WeakMap;function t(o,a){return a===Xc?o.mapping=Js:a===jc&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xc||a===jc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new pm(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class ya extends Nh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ws=4,Vu=[.125,.215,.35,.446,.526,.582],hs=20,ac=new ya,Hu=new je;let cc=null,lc=0,uc=0,dc=!1;const us=(1+Math.sqrt(5))/2,Ns=1/us,Gu=[new I(-us,Ns,0),new I(us,Ns,0),new I(-Ns,0,us),new I(Ns,0,us),new I(0,us,-Ns),new I(0,us,Ns),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Wu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,lc,uc),this._renderer.xr.enabled=dc,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Zr,format:Xn,colorSpace:an,depthBuffer:!1},s=qu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s_(r)),this._blurMaterial=r_(r,e,t)}return s}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,ac)}_sceneToCubeUV(e,t,i,s){const a=new xn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Hu),u.toneMapping=ji,u.autoClear=!1;const f=new rn({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new Tt(new Pi,f);let _=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(Hu),_=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):A===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;Ao(s,A*x,m>2?x:0,x,x),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ao(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ac)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gu[(s-r-1)%Gu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Tt(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):hs;p>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hs}`);const m=[];let A=0;for(let R=0;R<hs;++R){const V=R/_,ue=Math.exp(-V*V/2);m.push(ue),R===0?A+=ue:R<p&&(A+=2*ue)}for(let R=0;R<m.length;R++)m[R]=m[R]/A;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-i;const T=this._sizeLods[s],F=3*T*(s>x-Ws?s-x+Ws:0),P=4*(this._cubeSize-T);Ao(t,F,P,3*T,2*T),c.setRenderTarget(t),c.render(d,ac)}}function s_(n){const e=[],t=[],i=[];let s=n;const r=n-Ws+1+Vu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ws?c=Vu[o-n+Ws-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,p=2,m=1,A=new Float32Array(_*g*f),x=new Float32Array(p*g*f),T=new Float32Array(m*g*f);for(let P=0;P<f;P++){const R=P%3*2/3-1,V=P>2?0:-1,ue=[R,V,0,R+2/3,V,0,R+2/3,V+1,0,R,V,0,R+2/3,V+1,0,R,V+1,0];A.set(ue,_*g*P),x.set(h,p*g*P);const v=[P,P,P,P,P,P];T.set(v,m*g*P)}const F=new Cn;F.setAttribute("position",new yn(A,_)),F.setAttribute("uv",new yn(x,p)),F.setAttribute("faceIndex",new yn(T,m)),e.push(F),s>Ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qu(n,e,t){const i=new _s(n,e,t);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function r_(n,e,t){const i=new Float32Array(hs),s=new I(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Xu(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function ju(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function o_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Xc||c===jc,u=c===Js||c===Qs;if(l||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Wu(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Wu(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function a_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&$o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function c_(n,e,t,i){const s={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const g in h)e.update(h[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],n.ARRAY_BUFFER)}}function l(d){const h=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const A=f.array;_=f.version;for(let x=0,T=A.length;x<T;x+=3){const F=A[x+0],P=A[x+1],R=A[x+2];h.push(F,P,P,R,R,F)}}else if(g!==void 0){const A=g.array;_=g.version;for(let x=0,T=A.length/3-1;x<T;x+=3){const F=x+0,P=x+1,R=x+2;h.push(F,P,P,R,R,F)}}else return;const p=new(wh(h)?Dh:Ih)(h,1);p.version=_;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function l_(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function l(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function d(h,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,_,0,g);let m=0;for(let A=0;A<g;A++)m+=f[A];for(let A=0;A<_.length;A++)t.update(m,i,_[A])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function u_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,e,t){const i=new WeakMap,s=new At;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let v=function(){V.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var f=v;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let T=0;g===!0&&(T=1),_===!0&&(T=2),p===!0&&(T=3);let F=a.attributes.position.count*T,P=1;F>e.maxTextureSize&&(P=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const R=new Float32Array(F*P*4*d),V=new Ch(R,F,P,d);V.type=Jn,V.needsUpdate=!0;const ue=T*4;for(let E=0;E<d;E++){const ee=m[E],W=A[E],ie=x[E],ne=F*P*4*E;for(let j=0;j<ee.count;j++){const le=j*ue;g===!0&&(s.fromBufferAttribute(ee,j),R[ne+le+0]=s.x,R[ne+le+1]=s.y,R[ne+le+2]=s.z,R[ne+le+3]=0),_===!0&&(s.fromBufferAttribute(W,j),R[ne+le+4]=s.x,R[ne+le+5]=s.y,R[ne+le+6]=s.z,R[ne+le+7]=0),p===!0&&(s.fromBufferAttribute(ie,j),R[ne+le+8]=s.x,R[ne+le+9]=s.y,R[ne+le+10]=s.z,R[ne+le+11]=ie.itemSize===4?s.w:1)}}h={count:d,texture:V,size:new rt(F,P)},i.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function h_(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Bh extends Yt{constructor(e,t,i,s,r,o,a,c,l,u=js){if(u!==js&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===js&&(i=gs),i===void 0&&u===tr&&(i=er),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zh=new Yt,Yu=new Bh(1,1),kh=new Ch,Vh=new Jp,Hh=new Fh,$u=[],Ku=[],Zu=new Float32Array(16),Ju=new Float32Array(9),Qu=new Float32Array(4);function cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sa(n,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function m_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function g_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function __(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Qu.set(i),n.uniformMatrix2fv(this.addr,!1,Qu),Kt(t,i)}}function v_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Ju.set(i),n.uniformMatrix3fv(this.addr,!1,Ju),Kt(t,i)}}function x_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Zu.set(i),n.uniformMatrix4fv(this.addr,!1,Zu),Kt(t,i)}}function M_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function S_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function b_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function E_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function A_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function w_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function R_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yu.compareFunction=Ah,r=Yu):r=zh,t.setTexture2D(e||r,s)}function C_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vh,s)}function P_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hh,s)}function L_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kh,s)}function I_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return v_;case 35676:return x_;case 5124:case 35670:return M_;case 35667:case 35671:return y_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return T_;case 36295:return A_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function D_(n,e){n.uniform1fv(this.addr,e)}function U_(n,e){const t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function N_(n,e){const t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function F_(n,e){const t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function O_(n,e){const t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B_(n,e){const t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z_(n,e){const t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k_(n,e){n.uniform1iv(this.addr,e)}function V_(n,e){n.uniform2iv(this.addr,e)}function H_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function W_(n,e){n.uniform1uiv(this.addr,e)}function q_(n,e){n.uniform2uiv(this.addr,e)}function X_(n,e){n.uniform3uiv(this.addr,e)}function j_(n,e){n.uniform4uiv(this.addr,e)}function Y_(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zh,r[o])}function $_(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vh,r[o])}function K_(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hh,r[o])}function Z_(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kh,r[o])}function J_(n){switch(n){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return V_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return q_;case 36295:return X_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}class Q_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}}class ev{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J_(t.type)}}class tv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const hc=/(\w+)(\])?(\[|\.)?/g;function ed(n,e){n.seq.push(e),n.map[e.id]=e}function nv(n,e,t){const i=n.name,s=i.length;for(hc.lastIndex=0;;){const r=hc.exec(i),o=hc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ed(t,l===void 0?new Q_(a,n,e):new ev(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new tv(a),ed(t,d)),t=d}}}class Ko{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);nv(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function td(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const iv=37297;let sv=0;function rv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function ov(n){const e=Et.getPrimaries(Et.workingColorSpace),t=Et.getPrimaries(n);let i;switch(e===t?i="":e===ca&&t===aa?i="LinearDisplayP3ToLinearSRGB":e===aa&&t===ca&&(i="LinearSRGBToLinearDisplayP3"),n){case an:case xa:return[i,"LinearTransferOETF"];case Qt:case Yl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function nd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+rv(n.getShaderSource(e),o)}else return s}function av(n,e){const t=ov(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function cv(n,e){let t;switch(e){case op:t="Linear";break;case ap:t="Reinhard";break;case cp:t="Cineon";break;case lp:t="ACESFilmic";break;case dp:t="AgX";break;case hp:t="Neutral";break;case up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wo=new I;function lv(){Et.getLuminanceCoefficients(wo);const n=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function dv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fr(n){return n!==""}function id(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(n){return n.replace(fv,mv)}const pv=new Map;function mv(n,e){let t=lt[e];if(t===void 0){const i=pv.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sl(t)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(gv,_v)}function _v(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function xv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function yv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zl:e="ENVMAP_BLENDING_MULTIPLY";break;case sp:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function Sv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function bv(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=vv(t),l=xv(t),u=Mv(t),d=yv(t),h=Sv(t),f=uv(t),g=dv(r),_=s.createProgram();let p,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`)):(p=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?lt.tonemapping_pars_fragment:"",t.toneMapping!==ji?cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,av("linearToOutputTexel",t.outputColorSpace),lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Sl(o),o=id(o,t),o=sd(o,t),a=Sl(a),a=id(a,t),a=sd(a,t),o=rd(o),a=rd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=A+p+o,T=A+m+a,F=td(s,s.VERTEX_SHADER,x),P=td(s,s.FRAGMENT_SHADER,T);s.attachShader(_,F),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(E){if(n.debug.checkShaderErrors){const ee=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(F).trim(),ie=s.getShaderInfoLog(P).trim();let ne=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,F,P);else{const le=nd(s,F,"vertex"),Z=nd(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+ee+`
`+le+`
`+Z)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(W===""||ie==="")&&(j=!1);j&&(E.diagnostics={runnable:ne,programLog:ee,vertexShader:{log:W,prefix:p},fragmentShader:{log:ie,prefix:m}})}s.deleteShader(F),s.deleteShader(P),V=new Ko(s,_),ue=hv(s,_)}let V;this.getUniforms=function(){return V===void 0&&R(this),V};let ue;this.getAttributes=function(){return ue===void 0&&R(this),ue};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,iv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=P,this}let Ev=0;class Tv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Av(e),t.set(e,i)),i}}class Av{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}}function wv(n,e,t,i,s,r,o){const a=new Ph,c=new Tv,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,E,ee,W,ie){const ne=W.fog,j=ie.geometry,le=v.isMeshStandardMaterial?W.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||le),we=Z&&Z.mapping===va?Z.image.height:null,Se=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Be=be!==void 0?be.length:0;let We=0;j.morphAttributes.position!==void 0&&(We=1),j.morphAttributes.normal!==void 0&&(We=2),j.morphAttributes.color!==void 0&&(We=3);let te,he,Re,$;if(Se){const tn=ai[Se];te=tn.vertexShader,he=tn.fragmentShader}else te=v.vertexShader,he=v.fragmentShader,c.update(v),Re=c.getVertexShaderID(v),$=c.getFragmentShaderID(v);const Ce=n.getRenderTarget(),Ve=ie.isInstancedMesh===!0,st=ie.isBatchedMesh===!0,ft=!!v.map,K=!!v.matcap,C=!!Z,Ye=!!v.aoMap,tt=!!v.lightMap,at=!!v.bumpMap,Ze=!!v.normalMap,Lt=!!v.displacementMap,et=!!v.emissiveMap,w=!!v.metalnessMap,M=!!v.roughnessMap,H=v.anisotropy>0,re=v.clearcoat>0,fe=v.dispersion>0,oe=v.iridescence>0,He=v.sheen>0,ve=v.transmission>0,Ue=H&&!!v.anisotropyMap,vt=re&&!!v.clearcoatMap,_e=re&&!!v.clearcoatNormalMap,Fe=re&&!!v.clearcoatRoughnessMap,Ke=oe&&!!v.iridescenceMap,Je=oe&&!!v.iridescenceThicknessMap,Oe=He&&!!v.sheenColorMap,pt=He&&!!v.sheenRoughnessMap,Qe=!!v.specularMap,xt=!!v.specularColorMap,U=!!v.specularIntensityMap,Ie=ve&&!!v.transmissionMap,Q=ve&&!!v.thicknessMap,ce=!!v.gradientMap,Ee=!!v.alphaMap,xe=v.alphaTest>0,nt=!!v.alphaHash,wt=!!v.extensions;let cn=ji;v.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(cn=n.toneMapping);const mt={shaderID:Se,shaderType:v.type,shaderName:v.name,vertexShader:te,fragmentShader:he,defines:v.defines,customVertexShaderID:Re,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:st,batchingColor:st&&ie._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&ie.instanceColor!==null,instancingMorph:Ve&&ie.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:an,alphaToCoverage:!!v.alphaToCoverage,map:ft,matcap:K,envMap:C,envMapMode:C&&Z.mapping,envMapCubeUVHeight:we,aoMap:Ye,lightMap:tt,bumpMap:at,normalMap:Ze,displacementMap:f&&Lt,emissiveMap:et,normalMapObjectSpace:Ze&&v.normalMapType===vp,normalMapTangentSpace:Ze&&v.normalMapType===jl,metalnessMap:w,roughnessMap:M,anisotropy:H,anisotropyMap:Ue,clearcoat:re,clearcoatMap:vt,clearcoatNormalMap:_e,clearcoatRoughnessMap:Fe,dispersion:fe,iridescence:oe,iridescenceMap:Ke,iridescenceThicknessMap:Je,sheen:He,sheenColorMap:Oe,sheenRoughnessMap:pt,specularMap:Qe,specularColorMap:xt,specularIntensityMap:U,transmission:ve,transmissionMap:Ie,thicknessMap:Q,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Xs&&v.alphaToCoverage===!1,alphaMap:Ee,alphaTest:xe,alphaHash:nt,combine:v.combine,mapUv:ft&&p(v.map.channel),aoMapUv:Ye&&p(v.aoMap.channel),lightMapUv:tt&&p(v.lightMap.channel),bumpMapUv:at&&p(v.bumpMap.channel),normalMapUv:Ze&&p(v.normalMap.channel),displacementMapUv:Lt&&p(v.displacementMap.channel),emissiveMapUv:et&&p(v.emissiveMap.channel),metalnessMapUv:w&&p(v.metalnessMap.channel),roughnessMapUv:M&&p(v.roughnessMap.channel),anisotropyMapUv:Ue&&p(v.anisotropyMap.channel),clearcoatMapUv:vt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(v.sheenRoughnessMap.channel),specularMapUv:Qe&&p(v.specularMap.channel),specularColorMapUv:xt&&p(v.specularColorMap.channel),specularIntensityMapUv:U&&p(v.specularIntensityMap.channel),transmissionMapUv:Ie&&p(v.transmissionMap.channel),thicknessMapUv:Q&&p(v.thicknessMap.channel),alphaMapUv:Ee&&p(v.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ze||H),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:ie.isPoints===!0&&!!j.attributes.uv&&(ft||Ee),fog:!!ne,useFog:v.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:ie.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:We,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&ee.length>0,shadowMapType:n.shadowMap.type,toneMapping:cn,decodeVideoTexture:ft&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===Bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:wt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&v.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function A(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const ee in v.defines)E.push(ee),E.push(v.defines[ee]);return v.isRawShaderMaterial===!1&&(x(E,v),T(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function T(v,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),v.push(a.mask)}function F(v){const E=_[v.type];let ee;if(E){const W=ai[E];ee=um.clone(W.uniforms)}else ee=v.uniforms;return ee}function P(v,E){let ee;for(let W=0,ie=u.length;W<ie;W++){const ne=u[W];if(ne.cacheKey===E){ee=ne,++ee.usedTimes;break}}return ee===void 0&&(ee=new bv(n,E,v,r),u.push(ee)),ee}function R(v){if(--v.usedTimes===0){const E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),v.destroy()}}function V(v){c.remove(v)}function ue(){c.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:F,acquireProgram:P,releaseProgram:R,releaseShaderCache:V,programs:u,dispose:ue}}function Rv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ad(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,f,g,_,p){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),e++,m}function a(d,h,f,g,_,p){const m=o(d,h,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(d,h,f,g,_,p){const m=o(d,h,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(d,h){t.length>1&&t.sort(d||Cv),i.length>1&&i.sort(h||ad),s.length>1&&s.sort(h||ad)}function u(){for(let d=e,h=n.length;d<h;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Pv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new cd,n.set(i,[o])):s>=r.length?(o=new cd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new je};break;case"SpotLight":t={position:new I,direction:new I,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Iv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Dv=0;function Uv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Nv(n){const e=new Lv,t=Iv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new ot,o=new ot;function a(l){let u=0,d=0,h=0;for(let ue=0;ue<9;ue++)i.probe[ue].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,A=0,x=0,T=0,F=0,P=0,R=0;l.sort(Uv);for(let ue=0,v=l.length;ue<v;ue++){const E=l[ue],ee=E.color,W=E.intensity,ie=E.distance,ne=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=ee.r*W,d+=ee.g*W,h+=ee.b*W;else if(E.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(E.sh.coefficients[j],W);R++}else if(E.isDirectionalLight){const j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const le=E.shadow,Z=t.get(E);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=ne,i.directionalShadowMatrix[f]=E.shadow.matrix,A++}i.directional[f]=j,f++}else if(E.isSpotLight){const j=e.get(E);j.position.setFromMatrixPosition(E.matrixWorld),j.color.copy(ee).multiplyScalar(W),j.distance=ie,j.coneCos=Math.cos(E.angle),j.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),j.decay=E.decay,i.spot[_]=j;const le=E.shadow;if(E.map&&(i.spotLightMap[F]=E.map,F++,le.updateMatrices(E),E.castShadow&&P++),i.spotLightMatrix[_]=le.matrix,E.castShadow){const Z=t.get(E);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=ne,T++}_++}else if(E.isRectAreaLight){const j=e.get(E);j.color.copy(ee).multiplyScalar(W),j.halfWidth.set(E.width*.5,0,0),j.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=j,p++}else if(E.isPointLight){const j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),j.distance=E.distance,j.decay=E.decay,E.castShadow){const le=E.shadow,Z=t.get(E);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,Z.shadowCameraNear=le.camera.near,Z.shadowCameraFar=le.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=E.shadow.matrix,x++}i.point[g]=j,g++}else if(E.isHemisphereLight){const j=e.get(E);j.skyColor.copy(E.color).multiplyScalar(W),j.groundColor.copy(E.groundColor).multiplyScalar(W),i.hemi[m]=j,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const V=i.hash;(V.directionalLength!==f||V.pointLength!==g||V.spotLength!==_||V.rectAreaLength!==p||V.hemiLength!==m||V.numDirectionalShadows!==A||V.numPointShadows!==x||V.numSpotShadows!==T||V.numSpotMaps!==F||V.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+F-P,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,V.directionalLength=f,V.pointLength=g,V.spotLength=_,V.rectAreaLength=p,V.hemiLength=m,V.numDirectionalShadows=A,V.numPointShadows=x,V.numSpotShadows=T,V.numSpotMaps=F,V.numLightProbes=R,i.version=Dv++)}function c(l,u){let d=0,h=0,f=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,A=l.length;m<A;m++){const x=l[m];if(x.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(x.isSpotLight){const T=i.spot[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const T=i.rectArea[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),h++}else if(x.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function ld(n){const e=new Nv(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fv(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ld(n),e.set(s,[a])):r>=o.length?(a=new ld(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Ov extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bv extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`;function Vv(n,e,t){let i=new Kl;const s=new rt,r=new rt,o=new At,a=new Ov({depthPacking:_p}),c=new Bv,l={},u=t.maxTextureSize,d={[Ri]:Rn,[Rn]:Ri,[Wn]:Wn},h=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Cn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Tt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let m=this.type;this.render=function(P,R,V){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const ue=n.getRenderTarget(),v=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),ee=n.state;ee.setBlending(Xi),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const W=m!==bi&&this.type===bi,ie=m===bi&&this.type!==bi;for(let ne=0,j=P.length;ne<j;ne++){const le=P[ne],Z=le.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const we=Z.getFrameExtents();if(s.multiply(we),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/we.x),s.x=r.x*we.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/we.y),s.y=r.y*we.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||ie===!0){const be=this.type!==bi?{minFilter:en,magFilter:en}:{};Z.map!==null&&Z.map.dispose(),Z.map=new _s(s.x,s.y,be),Z.map.texture.name=le.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();const Se=Z.getViewportCount();for(let be=0;be<Se;be++){const Be=Z.getViewport(be);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),ee.viewport(o),Z.updateMatrices(le,be),i=Z.getFrustum(),T(R,V,Z.camera,le,this.type)}Z.isPointLightShadow!==!0&&this.type===bi&&A(Z,V),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(ue,v,E)};function A(P,R){const V=e.update(_);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new _s(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(R,null,V,h,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(R,null,V,f,_,null)}function x(P,R,V,ue){let v=null;const E=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(E!==void 0)v=E;else if(v=V.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const ee=v.uuid,W=R.uuid;let ie=l[ee];ie===void 0&&(ie={},l[ee]=ie);let ne=ie[W];ne===void 0&&(ne=v.clone(),ie[W]=ne,R.addEventListener("dispose",F)),v=ne}if(v.visible=R.visible,v.wireframe=R.wireframe,ue===bi?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,V.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const ee=n.properties.get(v);ee.light=V}return v}function T(P,R,V,ue,v){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===bi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);const W=e.update(P),ie=P.material;if(Array.isArray(ie)){const ne=W.groups;for(let j=0,le=ne.length;j<le;j++){const Z=ne[j],we=ie[Z.materialIndex];if(we&&we.visible){const Se=x(P,we,ue,v);P.onBeforeShadow(n,P,R,V,W,Se,Z),n.renderBufferDirect(V,null,W,Se,P,Z),P.onAfterShadow(n,P,R,V,W,Se,Z)}}}else if(ie.visible){const ne=x(P,ie,ue,v);P.onBeforeShadow(n,P,R,V,W,ne,null),n.renderBufferDirect(V,null,W,ne,P,null),P.onAfterShadow(n,P,R,V,W,ne,null)}}const ee=P.children;for(let W=0,ie=ee.length;W<ie;W++)T(ee[W],R,V,ue,v)}function F(P){P.target.removeEventListener("dispose",F);for(const V in l){const ue=l[V],v=P.target.uuid;v in ue&&(ue[v].dispose(),delete ue[v])}}}const Hv={[zc]:kc,[Vc]:Wc,[Hc]:qc,[Zs]:Gc,[kc]:zc,[Wc]:Vc,[qc]:Hc,[Gc]:Zs};function Gv(n){function e(){let U=!1;const Ie=new At;let Q=null;const ce=new At(0,0,0,0);return{setMask:function(Ee){Q!==Ee&&!U&&(n.colorMask(Ee,Ee,Ee,Ee),Q=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,xe,nt,wt,cn){cn===!0&&(Ee*=wt,xe*=wt,nt*=wt),Ie.set(Ee,xe,nt,wt),ce.equals(Ie)===!1&&(n.clearColor(Ee,xe,nt,wt),ce.copy(Ie))},reset:function(){U=!1,Q=null,ce.set(-1,0,0,0)}}}function t(){let U=!1,Ie=!1,Q=null,ce=null,Ee=null;return{setReversed:function(xe){Ie=xe},setTest:function(xe){xe?Re(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(xe){Q!==xe&&!U&&(n.depthMask(xe),Q=xe)},setFunc:function(xe){if(Ie&&(xe=Hv[xe]),ce!==xe){switch(xe){case zc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Vc:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Hc:n.depthFunc(n.EQUAL);break;case Gc:n.depthFunc(n.GEQUAL);break;case Wc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=xe}},setLocked:function(xe){U=xe},setClear:function(xe){Ee!==xe&&(n.clearDepth(xe),Ee=xe)},reset:function(){U=!1,Q=null,ce=null,Ee=null}}}function i(){let U=!1,Ie=null,Q=null,ce=null,Ee=null,xe=null,nt=null,wt=null,cn=null;return{setTest:function(mt){U||(mt?Re(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(mt){Ie!==mt&&!U&&(n.stencilMask(mt),Ie=mt)},setFunc:function(mt,tn,Sn){(Q!==mt||ce!==tn||Ee!==Sn)&&(n.stencilFunc(mt,tn,Sn),Q=mt,ce=tn,Ee=Sn)},setOp:function(mt,tn,Sn){(xe!==mt||nt!==tn||wt!==Sn)&&(n.stencilOp(mt,tn,Sn),xe=mt,nt=tn,wt=Sn)},setLocked:function(mt){U=mt},setClear:function(mt){cn!==mt&&(n.clearStencil(mt),cn=mt)},reset:function(){U=!1,Ie=null,Q=null,ce=null,Ee=null,xe=null,nt=null,wt=null,cn=null}}}const s=new e,r=new t,o=new i,a=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,h=[],f=null,g=!1,_=null,p=null,m=null,A=null,x=null,T=null,F=null,P=new je(0,0,0),R=0,V=!1,ue=null,v=null,E=null,ee=null,W=null;const ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,j=0;const le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(le)[1]),ne=j>=1):le.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),ne=j>=2);let Z=null,we={};const Se=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Be=new At().fromArray(Se),We=new At().fromArray(be);function te(U,Ie,Q,ce){const Ee=new Uint8Array(4),xe=n.createTexture();n.bindTexture(U,xe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<Q;nt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(Ie+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return xe}const he={};he[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Re(n.DEPTH_TEST),r.setFunc(Zs),tt(!1),at(pu),Re(n.CULL_FACE),C(Xi);function Re(U){l[U]!==!0&&(n.enable(U),l[U]=!0)}function $(U){l[U]!==!1&&(n.disable(U),l[U]=!1)}function Ce(U,Ie){return u[U]!==Ie?(n.bindFramebuffer(U,Ie),u[U]=Ie,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ie),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ve(U,Ie){let Q=h,ce=!1;if(U){Q=d.get(Ie),Q===void 0&&(Q=[],d.set(Ie,Q));const Ee=U.textures;if(Q.length!==Ee.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,nt=Ee.length;xe<nt;xe++)Q[xe]=n.COLOR_ATTACHMENT0+xe;Q.length=Ee.length,ce=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ce=!0);ce&&n.drawBuffers(Q)}function st(U){return f!==U?(n.useProgram(U),f=U,!0):!1}const ft={[ds]:n.FUNC_ADD,[Vf]:n.FUNC_SUBTRACT,[Hf]:n.FUNC_REVERSE_SUBTRACT};ft[Gf]=n.MIN,ft[Wf]=n.MAX;const K={[qf]:n.ZERO,[Xf]:n.ONE,[jf]:n.SRC_COLOR,[Oc]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[Zf]:n.DST_COLOR,[$f]:n.DST_ALPHA,[Yf]:n.ONE_MINUS_SRC_COLOR,[Bc]:n.ONE_MINUS_SRC_ALPHA,[Jf]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[tp]:n.ONE_MINUS_CONSTANT_COLOR,[np]:n.CONSTANT_ALPHA,[ip]:n.ONE_MINUS_CONSTANT_ALPHA};function C(U,Ie,Q,ce,Ee,xe,nt,wt,cn,mt){if(U===Xi){g===!0&&($(n.BLEND),g=!1);return}if(g===!1&&(Re(n.BLEND),g=!0),U!==kf){if(U!==_||mt!==V){if((p!==ds||x!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,x=ds),mt)switch(U){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sn:n.blendFunc(n.ONE,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,A=null,T=null,F=null,P.set(0,0,0),R=0,_=U,V=mt}return}Ee=Ee||Ie,xe=xe||Q,nt=nt||ce,(Ie!==p||Ee!==x)&&(n.blendEquationSeparate(ft[Ie],ft[Ee]),p=Ie,x=Ee),(Q!==m||ce!==A||xe!==T||nt!==F)&&(n.blendFuncSeparate(K[Q],K[ce],K[xe],K[nt]),m=Q,A=ce,T=xe,F=nt),(wt.equals(P)===!1||cn!==R)&&(n.blendColor(wt.r,wt.g,wt.b,cn),P.copy(wt),R=cn),_=U,V=!1}function Ye(U,Ie){U.side===Wn?$(n.CULL_FACE):Re(n.CULL_FACE);let Q=U.side===Rn;Ie&&(Q=!Q),tt(Q),U.blending===Xs&&U.transparent===!1?C(Xi):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const ce=U.stencilWrite;o.setTest(ce),ce&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){ue!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),ue=U)}function at(U){U!==Of?(Re(n.CULL_FACE),U!==v&&(U===pu?n.cullFace(n.BACK):U===Bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),v=U}function Ze(U){U!==E&&(ne&&n.lineWidth(U),E=U)}function Lt(U,Ie,Q){U?(Re(n.POLYGON_OFFSET_FILL),(ee!==Ie||W!==Q)&&(n.polygonOffset(Ie,Q),ee=Ie,W=Q)):$(n.POLYGON_OFFSET_FILL)}function et(U){U?Re(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function w(U){U===void 0&&(U=n.TEXTURE0+ie-1),Z!==U&&(n.activeTexture(U),Z=U)}function M(U,Ie,Q){Q===void 0&&(Z===null?Q=n.TEXTURE0+ie-1:Q=Z);let ce=we[Q];ce===void 0&&(ce={type:void 0,texture:void 0},we[Q]=ce),(ce.type!==U||ce.texture!==Ie)&&(Z!==Q&&(n.activeTexture(Q),Z=Q),n.bindTexture(U,Ie||he[U]),ce.type=U,ce.texture=Ie)}function H(){const U=we[Z];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(U){Be.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Be.copy(U))}function Oe(U){We.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),We.copy(U))}function pt(U,Ie){let Q=c.get(Ie);Q===void 0&&(Q=new WeakMap,c.set(Ie,Q));let ce=Q.get(U);ce===void 0&&(ce=n.getUniformBlockIndex(Ie,U.name),Q.set(U,ce))}function Qe(U,Ie){const ce=c.get(Ie).get(U);a.get(Ie)!==ce&&(n.uniformBlockBinding(Ie,ce,U.__bindingPointIndex),a.set(Ie,ce))}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},Z=null,we={},u={},d=new WeakMap,h=[],f=null,g=!1,_=null,p=null,m=null,A=null,x=null,T=null,F=null,P=new je(0,0,0),R=0,V=!1,ue=null,v=null,E=null,ee=null,W=null,Be.set(0,0,n.canvas.width,n.canvas.height),We.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Re,disable:$,bindFramebuffer:Ce,drawBuffers:Ve,useProgram:st,setBlending:C,setMaterial:Ye,setFlipSided:tt,setCullFace:at,setLineWidth:Ze,setPolygonOffset:Lt,setScissorTest:et,activeTexture:w,bindTexture:M,unbindTexture:H,compressedTexImage2D:re,compressedTexImage3D:fe,texImage2D:Fe,texImage3D:Ke,updateUBOMapping:pt,uniformBlockBinding:Qe,texStorage2D:vt,texStorage3D:_e,texSubImage2D:oe,texSubImage3D:He,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ue,scissor:Je,viewport:Oe,reset:xt}}function ud(n,e,t,i){const s=Wv(i);switch(t){case xh:return n*e;case yh:return n*e;case Sh:return n*e*2;case Gl:return n*e/s.components*s.byteLength;case Wl:return n*e/s.components*s.byteLength;case bh:return n*e*2/s.components*s.byteLength;case ql:return n*e*2/s.components*s.byteLength;case Mh:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case Xl:return n*e*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:case Zc:return Math.max(n,16)*Math.max(e,8)/4;case Yc:case Kc:return Math.max(n,8)*Math.max(e,8)/2;case Jc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yo:case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eh:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wv(n){switch(n){case Ci:case gh:return{byteLength:1,components:1};case Gr:case _h:case Zr:return{byteLength:2,components:1};case Vl:case Hl:return{byteLength:2,components:4};case gs:case kl:case Jn:return{byteLength:4,components:1};case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qv(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return f?new OffscreenCanvas(w,M):Xr("canvas")}function _(w,M,H){let re=1;const fe=et(w);if((fe.width>H||fe.height>H)&&(re=H/Math.max(fe.width,fe.height)),re<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const oe=Math.floor(re*fe.width),He=Math.floor(re*fe.height);d===void 0&&(d=g(oe,He));const ve=M?g(oe,He):d;return ve.width=oe,ve.height=He,ve.getContext("2d").drawImage(w,0,0,oe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+oe+"x"+He+")."),ve}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),w;return w}function p(w){return w.generateMipmaps&&w.minFilter!==en&&w.minFilter!==Nn}function m(w){n.generateMipmap(w)}function A(w,M,H,re,fe=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let oe=M;if(M===n.RED&&(H===n.FLOAT&&(oe=n.R32F),H===n.HALF_FLOAT&&(oe=n.R16F),H===n.UNSIGNED_BYTE&&(oe=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.R8UI),H===n.UNSIGNED_SHORT&&(oe=n.R16UI),H===n.UNSIGNED_INT&&(oe=n.R32UI),H===n.BYTE&&(oe=n.R8I),H===n.SHORT&&(oe=n.R16I),H===n.INT&&(oe=n.R32I)),M===n.RG&&(H===n.FLOAT&&(oe=n.RG32F),H===n.HALF_FLOAT&&(oe=n.RG16F),H===n.UNSIGNED_BYTE&&(oe=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RG8UI),H===n.UNSIGNED_SHORT&&(oe=n.RG16UI),H===n.UNSIGNED_INT&&(oe=n.RG32UI),H===n.BYTE&&(oe=n.RG8I),H===n.SHORT&&(oe=n.RG16I),H===n.INT&&(oe=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),H===n.UNSIGNED_INT&&(oe=n.RGB32UI),H===n.BYTE&&(oe=n.RGB8I),H===n.SHORT&&(oe=n.RGB16I),H===n.INT&&(oe=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),H===n.UNSIGNED_INT&&(oe=n.RGBA32UI),H===n.BYTE&&(oe=n.RGBA8I),H===n.SHORT&&(oe=n.RGBA16I),H===n.INT&&(oe=n.RGBA32I)),M===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),M===n.RGBA){const He=fe?oa:Et.getTransfer(re);H===n.FLOAT&&(oe=n.RGBA32F),H===n.HALF_FLOAT&&(oe=n.RGBA16F),H===n.UNSIGNED_BYTE&&(oe=He===Bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(w,M){let H;return w?M===null||M===gs||M===er?H=n.DEPTH24_STENCIL8:M===Jn?H=n.DEPTH32F_STENCIL8:M===Gr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gs||M===er?H=n.DEPTH_COMPONENT24:M===Jn?H=n.DEPTH_COMPONENT32F:M===Gr&&(H=n.DEPTH_COMPONENT16),H}function T(w,M){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==en&&w.minFilter!==Nn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function F(w){const M=w.target;M.removeEventListener("dispose",F),R(M),M.isVideoTexture&&u.delete(M)}function P(w){const M=w.target;M.removeEventListener("dispose",P),ue(M)}function R(w){const M=i.get(w);if(M.__webglInit===void 0)return;const H=w.source,re=h.get(H);if(re){const fe=re[M.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&V(w),Object.keys(re).length===0&&h.delete(H)}i.remove(w)}function V(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const H=w.source,re=h.get(H);delete re[M.__cacheKey],o.memory.textures--}function ue(w){const M=i.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let fe=0;fe<M.__webglFramebuffer[re].length;fe++)n.deleteFramebuffer(M.__webglFramebuffer[re][fe]);else n.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)n.deleteFramebuffer(M.__webglFramebuffer[re]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=w.textures;for(let re=0,fe=H.length;re<fe;re++){const oe=i.get(H[re]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(H[re])}i.remove(w)}let v=0;function E(){v=0}function ee(){const w=v;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),v+=1,w}function W(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function ie(w,M){const H=i.get(w);if(w.isVideoTexture&&Ze(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){const re=w.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{We(H,w,M);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function ne(w,M){const H=i.get(w);if(w.version>0&&H.__version!==w.version){We(H,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function j(w,M){const H=i.get(w);if(w.version>0&&H.__version!==w.version){We(H,w,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function le(w,M){const H=i.get(w);if(w.version>0&&H.__version!==w.version){te(H,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const Z={[ms]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},we={[en]:n.NEAREST,[mh]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Go]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},Se={[xp]:n.NEVER,[Tp]:n.ALWAYS,[Mp]:n.LESS,[Ah]:n.LEQUAL,[yp]:n.EQUAL,[Ep]:n.GEQUAL,[Sp]:n.GREATER,[bp]:n.NOTEQUAL};function be(w,M){if(M.type===Jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Nn||M.magFilter===Go||M.magFilter===Nr||M.magFilter===Ti||M.minFilter===Nn||M.minFilter===Go||M.minFilter===Nr||M.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Z[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Z[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Z[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,we[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,we[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Nr&&M.minFilter!==Ti||M.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Be(w,M){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",F));const re=M.source;let fe=h.get(re);fe===void 0&&(fe={},h.set(re,fe));const oe=W(M);if(oe!==w.__cacheKey){fe[oe]===void 0&&(fe[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),fe[oe].usedTimes++;const He=fe[w.__cacheKey];He!==void 0&&(fe[w.__cacheKey].usedTimes--,He.usedTimes===0&&V(M)),w.__cacheKey=oe,w.__webglTexture=fe[oe].texture}return H}function We(w,M,H){let re=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=n.TEXTURE_3D);const fe=Be(w,M),oe=M.source;t.bindTexture(re,w.__webglTexture,n.TEXTURE0+H);const He=i.get(oe);if(oe.version!==He.__version||fe===!0){t.activeTexture(n.TEXTURE0+H);const ve=Et.getPrimaries(Et.workingColorSpace),Ue=M.colorSpace===Vi?null:Et.getPrimaries(M.colorSpace),vt=M.colorSpace===Vi||ve===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let _e=_(M.image,!1,s.maxTextureSize);_e=Lt(M,_e);const Fe=r.convert(M.format,M.colorSpace),Ke=r.convert(M.type);let Je=A(M.internalFormat,Fe,Ke,M.colorSpace,M.isVideoTexture);be(re,M);let Oe;const pt=M.mipmaps,Qe=M.isVideoTexture!==!0,xt=He.__version===void 0||fe===!0,U=oe.dataReady,Ie=T(M,_e);if(M.isDepthTexture)Je=x(M.format===tr,M.type),xt&&(Qe?t.texStorage2D(n.TEXTURE_2D,1,Je,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Je,_e.width,_e.height,0,Fe,Ke,null));else if(M.isDataTexture)if(pt.length>0){Qe&&xt&&t.texStorage2D(n.TEXTURE_2D,Ie,Je,pt[0].width,pt[0].height);for(let Q=0,ce=pt.length;Q<ce;Q++)Oe=pt[Q],Qe?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Oe.width,Oe.height,Fe,Ke,Oe.data):t.texImage2D(n.TEXTURE_2D,Q,Je,Oe.width,Oe.height,0,Fe,Ke,Oe.data);M.generateMipmaps=!1}else Qe?(xt&&t.texStorage2D(n.TEXTURE_2D,Ie,Je,_e.width,_e.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Fe,Ke,_e.data)):t.texImage2D(n.TEXTURE_2D,0,Je,_e.width,_e.height,0,Fe,Ke,_e.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qe&&xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Je,pt[0].width,pt[0].height,_e.depth);for(let Q=0,ce=pt.length;Q<ce;Q++)if(Oe=pt[Q],M.format!==Xn)if(Fe!==null)if(Qe){if(U)if(M.layerUpdates.size>0){const Ee=ud(Oe.width,Oe.height,M.format,M.type);for(const xe of M.layerUpdates){const nt=Oe.data.subarray(xe*Ee/Oe.data.BYTES_PER_ELEMENT,(xe+1)*Ee/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,xe,Oe.width,Oe.height,1,Fe,nt,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Oe.width,Oe.height,_e.depth,Fe,Oe.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Je,Oe.width,Oe.height,_e.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Oe.width,Oe.height,_e.depth,Fe,Ke,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,Je,Oe.width,Oe.height,_e.depth,0,Fe,Ke,Oe.data)}else{Qe&&xt&&t.texStorage2D(n.TEXTURE_2D,Ie,Je,pt[0].width,pt[0].height);for(let Q=0,ce=pt.length;Q<ce;Q++)Oe=pt[Q],M.format!==Xn?Fe!==null?Qe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Oe.width,Oe.height,Fe,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,Je,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Oe.width,Oe.height,Fe,Ke,Oe.data):t.texImage2D(n.TEXTURE_2D,Q,Je,Oe.width,Oe.height,0,Fe,Ke,Oe.data)}else if(M.isDataArrayTexture)if(Qe){if(xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Je,_e.width,_e.height,_e.depth),U)if(M.layerUpdates.size>0){const Q=ud(_e.width,_e.height,M.format,M.type);for(const ce of M.layerUpdates){const Ee=_e.data.subarray(ce*Q/_e.data.BYTES_PER_ELEMENT,(ce+1)*Q/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,Fe,Ke,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Fe,Ke,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,_e.width,_e.height,_e.depth,0,Fe,Ke,_e.data);else if(M.isData3DTexture)Qe?(xt&&t.texStorage3D(n.TEXTURE_3D,Ie,Je,_e.width,_e.height,_e.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Fe,Ke,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Je,_e.width,_e.height,_e.depth,0,Fe,Ke,_e.data);else if(M.isFramebufferTexture){if(xt)if(Qe)t.texStorage2D(n.TEXTURE_2D,Ie,Je,_e.width,_e.height);else{let Q=_e.width,ce=_e.height;for(let Ee=0;Ee<Ie;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Je,Q,ce,0,Fe,Ke,null),Q>>=1,ce>>=1}}else if(pt.length>0){if(Qe&&xt){const Q=et(pt[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Je,Q.width,Q.height)}for(let Q=0,ce=pt.length;Q<ce;Q++)Oe=pt[Q],Qe?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Fe,Ke,Oe):t.texImage2D(n.TEXTURE_2D,Q,Je,Fe,Ke,Oe);M.generateMipmaps=!1}else if(Qe){if(xt){const Q=et(_e);t.texStorage2D(n.TEXTURE_2D,Ie,Je,Q.width,Q.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,Ke,_e)}else t.texImage2D(n.TEXTURE_2D,0,Je,Fe,Ke,_e);p(M)&&m(re),He.__version=oe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function te(w,M,H){if(M.image.length!==6)return;const re=Be(w,M),fe=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);const oe=i.get(fe);if(fe.version!==oe.__version||re===!0){t.activeTexture(n.TEXTURE0+H);const He=Et.getPrimaries(Et.workingColorSpace),ve=M.colorSpace===Vi?null:Et.getPrimaries(M.colorSpace),Ue=M.colorSpace===Vi||He===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const vt=M.isCompressedTexture||M.image[0].isCompressedTexture,_e=M.image[0]&&M.image[0].isDataTexture,Fe=[];for(let ce=0;ce<6;ce++)!vt&&!_e?Fe[ce]=_(M.image[ce],!0,s.maxCubemapSize):Fe[ce]=_e?M.image[ce].image:M.image[ce],Fe[ce]=Lt(M,Fe[ce]);const Ke=Fe[0],Je=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),pt=A(M.internalFormat,Je,Oe,M.colorSpace),Qe=M.isVideoTexture!==!0,xt=oe.__version===void 0||re===!0,U=fe.dataReady;let Ie=T(M,Ke);be(n.TEXTURE_CUBE_MAP,M);let Q;if(vt){Qe&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,pt,Ke.width,Ke.height);for(let ce=0;ce<6;ce++){Q=Fe[ce].mipmaps;for(let Ee=0;Ee<Q.length;Ee++){const xe=Q[Ee];M.format!==Xn?Je!==null?Qe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee,0,0,xe.width,xe.height,Je,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee,pt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee,0,0,xe.width,xe.height,Je,Oe,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee,pt,xe.width,xe.height,0,Je,Oe,xe.data)}}}else{if(Q=M.mipmaps,Qe&&xt){Q.length>0&&Ie++;const ce=et(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,pt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){Qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Fe[ce].width,Fe[ce].height,Je,Oe,Fe[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,pt,Fe[ce].width,Fe[ce].height,0,Je,Oe,Fe[ce].data);for(let Ee=0;Ee<Q.length;Ee++){const nt=Q[Ee].image[ce].image;Qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee+1,0,0,nt.width,nt.height,Je,Oe,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee+1,pt,nt.width,nt.height,0,Je,Oe,nt.data)}}else{Qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Je,Oe,Fe[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,pt,Je,Oe,Fe[ce]);for(let Ee=0;Ee<Q.length;Ee++){const xe=Q[Ee];Qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee+1,0,0,Je,Oe,xe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee+1,pt,Je,Oe,xe.image[ce])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),oe.__version=fe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function he(w,M,H,re,fe,oe){const He=r.convert(H.format,H.colorSpace),ve=r.convert(H.type),Ue=A(H.internalFormat,He,ve,H.colorSpace);if(!i.get(M).__hasExternalTextures){const _e=Math.max(1,M.width>>oe),Fe=Math.max(1,M.height>>oe);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,oe,Ue,_e,Fe,M.depth,0,He,ve,null):t.texImage2D(fe,oe,Ue,_e,Fe,0,He,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),at(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,fe,i.get(H).__webglTexture,0,tt(M)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,fe,i.get(H).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(w,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const re=M.depthTexture,fe=re&&re.isDepthTexture?re.type:null,oe=x(M.stencilBuffer,fe),He=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=tt(M);at(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,oe,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,oe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,oe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,w)}else{const re=M.textures;for(let fe=0;fe<re.length;fe++){const oe=re[fe],He=r.convert(oe.format,oe.colorSpace),ve=r.convert(oe.type),Ue=A(oe.internalFormat,He,ve,oe.colorSpace),vt=tt(M);H&&at(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Ue,M.width,M.height):at(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,Ue,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ie(M.depthTexture,0);const re=i.get(M.depthTexture).__webglTexture,fe=tt(M);if(M.depthTexture.format===js)at(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(M.depthTexture.format===tr)at(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ce(w){const M=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const re=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){const fe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",fe)};re.addEventListener("dispose",fe),M.__depthDisposeCallback=fe}M.__boundDepthTexture=re}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");$(M.__webglFramebuffer,w)}else if(H){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=n.createRenderbuffer(),Re(M.__webglDepthbuffer[re],w,!1);else{const fe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Re(M.__webglDepthbuffer,w,!1);else{const re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(w,M,H){const re=i.get(w);M!==void 0&&he(re.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ce(w)}function st(w){const M=w.texture,H=i.get(w),re=i.get(M);w.addEventListener("dispose",P);const fe=w.textures,oe=w.isWebGLCubeRenderTarget===!0,He=fe.length>1;if(He||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=M.version,o.memory.textures++),oe){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let Ue=0;Ue<M.mipmaps.length;Ue++)H.__webglFramebuffer[ve][Ue]=n.createFramebuffer()}else H.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)H.__webglFramebuffer[ve]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(He)for(let ve=0,Ue=fe.length;ve<Ue;ve++){const vt=i.get(fe[ve]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&at(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<fe.length;ve++){const Ue=fe[ve];H.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);const vt=r.convert(Ue.format,Ue.colorSpace),_e=r.convert(Ue.type),Fe=A(Ue.internalFormat,vt,_e,Ue.colorSpace,w.isXRRenderTarget===!0),Ke=tt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Fe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),be(n.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ue=0;Ue<M.mipmaps.length;Ue++)he(H.__webglFramebuffer[ve][Ue],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue);else he(H.__webglFramebuffer[ve],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let ve=0,Ue=fe.length;ve<Ue;ve++){const vt=fe[ve],_e=i.get(vt);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),be(n.TEXTURE_2D,vt),he(H.__webglFramebuffer,w,vt,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),p(vt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ve=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),be(ve,M),M.mipmaps&&M.mipmaps.length>0)for(let Ue=0;Ue<M.mipmaps.length;Ue++)he(H.__webglFramebuffer[Ue],w,M,n.COLOR_ATTACHMENT0,ve,Ue);else he(H.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,ve,0);p(M)&&m(ve),t.unbindTexture()}w.depthBuffer&&Ce(w)}function ft(w){const M=w.textures;for(let H=0,re=M.length;H<re;H++){const fe=M[H];if(p(fe)){const oe=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,He=i.get(fe).__webglTexture;t.bindTexture(oe,He),m(oe),t.unbindTexture()}}}const K=[],C=[];function Ye(w){if(w.samples>0){if(at(w)===!1){const M=w.textures,H=w.width,re=w.height;let fe=n.COLOR_BUFFER_BIT;const oe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(w),ve=M.length>1;if(ve)for(let Ue=0;Ue<M.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ue=0;Ue<M.length;Ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[Ue]);const vt=i.get(M[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,fe,n.NEAREST),c===!0&&(K.length=0,C.length=0,K.push(n.COLOR_ATTACHMENT0+Ue),w.depthBuffer&&w.resolveDepthBuffer===!1&&(K.push(oe),C.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ue=0;Ue<M.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,He.__webglColorRenderbuffer[Ue]);const vt=i.get(M[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,vt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function tt(w){return Math.min(s.maxSamples,w.samples)}function at(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ze(w){const M=o.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function Lt(w,M){const H=w.colorSpace,re=w.format,fe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==an&&H!==Vi&&(Et.getTransfer(H)===Bt?(re!==Xn||fe!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=E,this.setTexture2D=ie,this.setTexture2DArray=ne,this.setTexture3D=j,this.setTextureCube=le,this.rebindTextures=Ve,this.setupRenderTarget=st,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=he,this.useMultisampledRTT=at}function Xv(n,e){function t(i,s=Vi){let r;const o=Et.getTransfer(s);if(i===Ci)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gh)return n.BYTE;if(i===_h)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===xh)return n.ALPHA;if(i===Mh)return n.RGB;if(i===Xn)return n.RGBA;if(i===yh)return n.LUMINANCE;if(i===Sh)return n.LUMINANCE_ALPHA;if(i===js)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===Gl)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===Wo||i===qo||i===Xo||i===jo)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yc||i===$c||i===Kc||i===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Qc||i===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===Qc)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===ul||i===dl||i===hl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===ml||i===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===_l||i===vl||i===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class jv extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Pt extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yv={type:"move"};class fc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`;class Zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $i({vertexShader:$v,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends ar{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const _=new Zv,p=t.getContextAttributes();let m=null,A=null;const x=[],T=[],F=new rt;let P=null;const R=new xn;R.layers.enable(1),R.viewport=new At;const V=new xn;V.layers.enable(2),V.viewport=new At;const ue=[R,V],v=new jv;v.layers.enable(1),v.layers.enable(2);let E=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let he=x[te];return he===void 0&&(he=new fc,x[te]=he),he.getTargetRaySpace()},this.getControllerGrip=function(te){let he=x[te];return he===void 0&&(he=new fc,x[te]=he),he.getGripSpace()},this.getHand=function(te){let he=x[te];return he===void 0&&(he=new fc,x[te]=he),he.getHandSpace()};function W(te){const he=T.indexOf(te.inputSource);if(he===-1)return;const Re=x[he];Re!==void 0&&(Re.update(te.inputSource,te.frame,l||o),Re.dispatchEvent({type:te.type,data:te.inputSource}))}function ie(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",ne);for(let te=0;te<x.length;te++){const he=T[te];he!==null&&(T[te]=null,x[te].disconnect(he))}E=null,ee=null,_.reset(),e.setRenderTarget(m),f=null,h=null,d=null,s=null,A=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",ne),p.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){const he={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new _s(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let he=null,Re=null,$=null;p.depth&&($=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=p.stencil?tr:js,Re=p.stencil?er:gs);const Ce={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new _s(h.textureWidth,h.textureHeight,{format:Xn,type:Ci,depthTexture:new Bh(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(te){for(let he=0;he<te.removed.length;he++){const Re=te.removed[he],$=T.indexOf(Re);$>=0&&(T[$]=null,x[$].disconnect(Re))}for(let he=0;he<te.added.length;he++){const Re=te.added[he];let $=T.indexOf(Re);if($===-1){for(let Ve=0;Ve<x.length;Ve++)if(Ve>=T.length){T.push(Re),$=Ve;break}else if(T[Ve]===null){T[Ve]=Re,$=Ve;break}if($===-1)break}const Ce=x[$];Ce&&Ce.connect(Re)}}const j=new I,le=new I;function Z(te,he,Re){j.setFromMatrixPosition(he.matrixWorld),le.setFromMatrixPosition(Re.matrixWorld);const $=j.distanceTo(le),Ce=he.projectionMatrix.elements,Ve=Re.projectionMatrix.elements,st=Ce[14]/(Ce[10]-1),ft=Ce[14]/(Ce[10]+1),K=(Ce[9]+1)/Ce[5],C=(Ce[9]-1)/Ce[5],Ye=(Ce[8]-1)/Ce[0],tt=(Ve[8]+1)/Ve[0],at=st*Ye,Ze=st*tt,Lt=$/(-Ye+tt),et=Lt*-Ye;if(he.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(et),te.translateZ(Lt),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ce[10]===-1)te.projectionMatrix.copy(he.projectionMatrix),te.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const w=st+Lt,M=ft+Lt,H=at-et,re=Ze+($-et),fe=K*ft/M*w,oe=C*ft/M*w;te.projectionMatrix.makePerspective(H,re,fe,oe,w,M),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function we(te,he){he===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(he.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let he=te.near,Re=te.far;_.texture!==null&&(_.depthNear>0&&(he=_.depthNear),_.depthFar>0&&(Re=_.depthFar)),v.near=V.near=R.near=he,v.far=V.far=R.far=Re,(E!==v.near||ee!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,ee=v.far);const $=te.parent,Ce=v.cameras;we(v,$);for(let Ve=0;Ve<Ce.length;Ve++)we(Ce[Ve],$);Ce.length===2?Z(v,R,V):v.projectionMatrix.copy(R.projectionMatrix),Se(te,v,$)};function Se(te,he,Re){Re===null?te.matrix.copy(he.matrixWorld):(te.matrix.copy(Re.matrixWorld),te.matrix.invert(),te.matrix.multiply(he.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(he.projectionMatrix),te.projectionMatrixInverse.copy(he.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=nr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(te){c=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let be=null;function Be(te,he){if(u=he.getViewerPose(l||o),g=he,u!==null){const Re=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let $=!1;Re.length!==v.cameras.length&&(v.cameras.length=0,$=!0);for(let Ve=0;Ve<Re.length;Ve++){const st=Re[Ve];let ft=null;if(f!==null)ft=f.getViewport(st);else{const C=d.getViewSubImage(h,st);ft=C.viewport,Ve===0&&(e.setRenderTargetTextures(A,C.colorTexture,h.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(A))}let K=ue[Ve];K===void 0&&(K=new xn,K.layers.enable(Ve),K.viewport=new At,ue[Ve]=K),K.matrix.fromArray(st.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(st.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ft.x,ft.y,ft.width,ft.height),Ve===0&&(v.matrix.copy(K.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),$===!0&&v.cameras.push(K)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ve=d.getDepthInformation(Re[0]);Ve&&Ve.isValid&&Ve.texture&&_.init(e,Ve,s.renderState)}}for(let Re=0;Re<x.length;Re++){const $=T[Re],Ce=x[Re];$!==null&&Ce!==void 0&&Ce.update($,he,l||o)}be&&be(te,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}const We=new Oh;We.setAnimationLoop(Be),this.setAnimationLoop=function(te){be=te},this.dispose=function(){}}}const rs=new ei,Qv=new ot;function ex(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Uh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,A,x,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,A,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const A=e.get(m),x=A.envMap,T=A.envMapRotation;x&&(p.envMap.value=x,rs.copy(T),rs.x*=-1,rs.y*=-1,rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),p.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(rs)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,A,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*A,p.scale.value=x*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,A){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const A=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tx(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,x){const T=x.program;i.uniformBlockBinding(A,T)}function l(A,x){let T=s[A.id];T===void 0&&(g(A),T=u(A),s[A.id]=T,A.addEventListener("dispose",p));const F=x.program;i.updateUBOMapping(A,F);const P=e.render.frame;r[A.id]!==P&&(h(A),r[A.id]=P)}function u(A){const x=d();A.__bindingPointIndex=x;const T=n.createBuffer(),F=A.__size,P=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,F,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,T),T}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const x=s[A.id],T=A.uniforms,F=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let P=0,R=T.length;P<R;P++){const V=Array.isArray(T[P])?T[P]:[T[P]];for(let ue=0,v=V.length;ue<v;ue++){const E=V[ue];if(f(E,P,ue,F)===!0){const ee=E.__offset,W=Array.isArray(E.value)?E.value:[E.value];let ie=0;for(let ne=0;ne<W.length;ne++){const j=W[ne],le=_(j);typeof j=="number"||typeof j=="boolean"?(E.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,ee+ie,E.__data)):j.isMatrix3?(E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=0,E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=0,E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=0):(j.toArray(E.__data,ie),ie+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ee,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,x,T,F){const P=A.value,R=x+"_"+T;if(F[R]===void 0)return typeof P=="number"||typeof P=="boolean"?F[R]=P:F[R]=P.clone(),!0;{const V=F[R];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return F[R]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function g(A){const x=A.uniforms;let T=0;const F=16;for(let R=0,V=x.length;R<V;R++){const ue=Array.isArray(x[R])?x[R]:[x[R]];for(let v=0,E=ue.length;v<E;v++){const ee=ue[v],W=Array.isArray(ee.value)?ee.value:[ee.value];for(let ie=0,ne=W.length;ie<ne;ie++){const j=W[ie],le=_(j),Z=T%F,we=Z%le.boundary,Se=Z+we;T+=we,Se!==0&&F-Se<le.storage&&(T+=F-Se),ee.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=T,T+=le.storage}}}const P=T%F;return P>0&&(T+=F-P),A.__size=T,A.__cache={},this}function _(A){const x={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(x.boundary=4,x.storage=4):A.isVector2?(x.boundary=8,x.storage=8):A.isVector3||A.isColor?(x.boundary=16,x.storage=12):A.isVector4?(x.boundary=16,x.storage=16):A.isMatrix3?(x.boundary=48,x.storage=48):A.isMatrix4?(x.boundary=64,x.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),x}function p(A){const x=A.target;x.removeEventListener("dispose",p);const T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class nx{constructor(e={}){const{canvas:t=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=ji,this.toneMappingExposure=1;const x=this;let T=!1,F=0,P=0,R=null,V=-1,ue=null;const v=new At,E=new At;let ee=null;const W=new je(0);let ie=0,ne=t.width,j=t.height,le=1,Z=null,we=null;const Se=new At(0,0,ne,j),be=new At(0,0,ne,j);let Be=!1;const We=new Kl;let te=!1,he=!1;const Re=new ot,$=new ot,Ce=new I,Ve=new At,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function K(){return R===null?le:1}let C=i;function Ye(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bl}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",xe,!1),C===null){const N="webgl2";if(C=Ye(N,S),C===null)throw Ye(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let tt,at,Ze,Lt,et,w,M,H,re,fe,oe,He,ve,Ue,vt,_e,Fe,Ke,Je,Oe,pt,Qe,xt,U;function Ie(){tt=new a_(C),tt.init(),Qe=new Xv(C,tt),at=new t_(C,tt,e,Qe),Ze=new Gv(C),at.reverseDepthBuffer&&Ze.buffers.depth.setReversed(!0),Lt=new u_(C),et=new Rv,w=new qv(C,tt,Ze,et,at,Qe,Lt),M=new i_(x),H=new o_(x),re=new _m(C),xt=new Q0(C,re),fe=new c_(C,re,Lt,xt),oe=new h_(C,fe,re,Lt),Je=new d_(C,at,w),_e=new n_(et),He=new wv(x,M,H,tt,at,xt,_e),ve=new ex(x,et),Ue=new Pv,vt=new Fv(tt),Ke=new J0(x,M,H,Ze,oe,h,c),Fe=new Vv(x,oe,at),U=new tx(C,Lt,at,Ze),Oe=new e_(C,tt,Lt),pt=new l_(C,tt,Lt),Lt.programs=He.programs,x.capabilities=at,x.extensions=tt,x.properties=et,x.renderLists=Ue,x.shadowMap=Fe,x.state=Ze,x.info=Lt}Ie();const Q=new Jv(x,C);this.xr=Q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(S){S!==void 0&&(le=S,this.setSize(ne,j,!1))},this.getSize=function(S){return S.set(ne,j)},this.setSize=function(S,N,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=S,j=N,t.width=Math.floor(S*le),t.height=Math.floor(N*le),q===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ne*le,j*le).floor()},this.setDrawingBufferSize=function(S,N,q){ne=S,j=N,le=q,t.width=Math.floor(S*q),t.height=Math.floor(N*q),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(v)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,N,q,G){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,N,q,G),Ze.viewport(v.copy(Se).multiplyScalar(le).round())},this.getScissor=function(S){return S.copy(be)},this.setScissor=function(S,N,q,G){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,N,q,G),Ze.scissor(E.copy(be).multiplyScalar(le).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(S){Ze.setScissorTest(Be=S)},this.setOpaqueSort=function(S){Z=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(S=!0,N=!0,q=!0){let G=0;if(S){let O=!1;if(R!==null){const me=R.texture.format;O=me===Xl||me===ql||me===Wl}if(O){const me=R.texture.type,Te=me===Ci||me===gs||me===Gr||me===er||me===Vl||me===Hl,ze=Ke.getClearColor(),Pe=Ke.getClearAlpha(),Xe=ze.r,qe=ze.g,ke=ze.b;Te?(f[0]=Xe,f[1]=qe,f[2]=ke,f[3]=Pe,C.clearBufferuiv(C.COLOR,0,f)):(g[0]=Xe,g[1]=qe,g[2]=ke,g[3]=Pe,C.clearBufferiv(C.COLOR,0,g))}else G|=C.COLOR_BUFFER_BIT}N&&(G|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),q&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue.dispose(),vt.dispose(),et.dispose(),M.dispose(),H.dispose(),oe.dispose(),xt.dispose(),U.dispose(),He.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",io),Q.removeEventListener("sessionend",hr),ni.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=Lt.autoReset,N=Fe.enabled,q=Fe.autoUpdate,G=Fe.needsUpdate,O=Fe.type;Ie(),Lt.autoReset=S,Fe.enabled=N,Fe.autoUpdate=q,Fe.needsUpdate=G,Fe.type=O}function xe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){const N=S.target;N.removeEventListener("dispose",nt),wt(N)}function wt(S){cn(S),et.remove(S)}function cn(S){const N=et.get(S).programs;N!==void 0&&(N.forEach(function(q){He.releaseProgram(q)}),S.isShaderMaterial&&He.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,q,G,O,me){N===null&&(N=st);const Te=O.isMesh&&O.matrixWorld.determinant()<0,ze=La(S,N,q,G,O);Ze.setMaterial(G,Te);let Pe=q.index,Xe=1;if(G.wireframe===!0){if(Pe=fe.getWireframeAttribute(q),Pe===void 0)return;Xe=2}const qe=q.drawRange,ke=q.attributes.position;let Mt=qe.start*Xe,It=(qe.start+qe.count)*Xe;me!==null&&(Mt=Math.max(Mt,me.start*Xe),It=Math.min(It,(me.start+me.count)*Xe)),Pe!==null?(Mt=Math.max(Mt,0),It=Math.min(It,Pe.count)):ke!=null&&(Mt=Math.max(Mt,0),It=Math.min(It,ke.count));const Ft=It-Mt;if(Ft<0||Ft===1/0)return;xt.setup(O,G,ze,q,Pe);let pn,yt=Oe;if(Pe!==null&&(pn=re.get(Pe),yt=pt,yt.setIndex(pn)),O.isMesh)G.wireframe===!0?(Ze.setLineWidth(G.wireframeLinewidth*K()),yt.setMode(C.LINES)):yt.setMode(C.TRIANGLES);else if(O.isLine){let ye=G.linewidth;ye===void 0&&(ye=1),Ze.setLineWidth(ye*K()),O.isLineSegments?yt.setMode(C.LINES):O.isLineLoop?yt.setMode(C.LINE_LOOP):yt.setMode(C.LINE_STRIP)}else O.isPoints?yt.setMode(C.POINTS):O.isSprite&&yt.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)yt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))yt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const ye=O._multiDrawStarts,kt=O._multiDrawCounts,St=O._multiDrawCount,mn=Pe?re.get(Pe).bytesPerElement:1,fi=et.get(G).currentProgram.getUniforms();for(let gn=0;gn<St;gn++)fi.setValue(C,"_gl_DrawID",gn),yt.render(ye[gn]/mn,kt[gn])}else if(O.isInstancedMesh)yt.renderInstances(Mt,Ft,O.count);else if(q.isInstancedBufferGeometry){const ye=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,kt=Math.min(q.instanceCount,ye);yt.renderInstances(Mt,Ft,kt)}else yt.render(Mt,Ft)};function mt(S,N,q){S.transparent===!0&&S.side===Wn&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,Ji(S,N,q),S.side=Ri,S.needsUpdate=!0,Ji(S,N,q),S.side=Wn):Ji(S,N,q)}this.compile=function(S,N,q=null){q===null&&(q=S),p=vt.get(q),p.init(N),A.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==q&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const me=O.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const ze=me[Te];mt(ze,q,O),G.add(ze)}else mt(me,q,O),G.add(me)}),A.pop(),p=null,G},this.compileAsync=function(S,N,q=null){const G=this.compile(S,N,q);return new Promise(O=>{function me(){if(G.forEach(function(Te){et.get(Te).currentProgram.isReady()&&G.delete(Te)}),G.size===0){O(S);return}setTimeout(me,10)}tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let tn=null;function Sn(S){tn&&tn(S)}function io(){ni.stop()}function hr(){ni.start()}const ni=new Oh;ni.setAnimationLoop(Sn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(S){tn=S,Q.setAnimationLoop(S),S===null?ni.stop():ni.start()},Q.addEventListener("sessionstart",io),Q.addEventListener("sessionend",hr),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,R),p=vt.get(S,A.length),p.init(N),A.push(p),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),We.setFromProjectionMatrix($),he=this.localClippingEnabled,te=_e.init(this.clippingPlanes,he),_=Ue.get(S,m.length),_.init(),m.push(_),Q.enabled===!0&&Q.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&vs(me,N,-1/0,x.sortObjects)}vs(S,N,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Z,we),ft=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ft&&Ke.addToRenderList(_,S),this.info.render.frame++,te===!0&&_e.beginShadows();const q=p.state.shadowsArray;Fe.render(q,S,N),te===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=_.opaque,O=_.transmissive;if(p.setupLights(),N.isArrayCamera){const me=N.cameras;if(O.length>0)for(let Te=0,ze=me.length;Te<ze;Te++){const Pe=me[Te];fr(G,O,S,Pe)}ft&&Ke.render(S);for(let Te=0,ze=me.length;Te<ze;Te++){const Pe=me[Te];so(_,S,Pe,Pe.viewport)}}else O.length>0&&fr(G,O,S,N),ft&&Ke.render(S),so(_,S,N);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,N),xt.resetDefaultState(),V=-1,ue=null,A.pop(),A.length>0?(p=A[A.length-1],te===!0&&_e.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function vs(S,N,q,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||We.intersectsSprite(S)){G&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4($);const Te=oe.update(S),ze=S.material;ze.visible&&_.push(S,Te,ze,q,Ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||We.intersectsObject(S))){const Te=oe.update(S),ze=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ve.copy(Te.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4($)),Array.isArray(ze)){const Pe=Te.groups;for(let Xe=0,qe=Pe.length;Xe<qe;Xe++){const ke=Pe[Xe],Mt=ze[ke.materialIndex];Mt&&Mt.visible&&_.push(S,Te,Mt,q,Ve.z,ke)}}else ze.visible&&_.push(S,Te,ze,q,Ve.z,null)}}const me=S.children;for(let Te=0,ze=me.length;Te<ze;Te++)vs(me[Te],N,q,G)}function so(S,N,q,G){const O=S.opaque,me=S.transmissive,Te=S.transparent;p.setupLightsView(q),te===!0&&_e.setGlobalState(x.clippingPlanes,q),G&&Ze.viewport(v.copy(G)),O.length>0&&xs(O,N,q),me.length>0&&xs(me,N,q),Te.length>0&&xs(Te,N,q),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function fr(S,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new _s(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Zr:Ci,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const me=p.state.transmissionRenderTarget[G.id],Te=G.viewport||v;me.setSize(Te.z,Te.w);const ze=x.getRenderTarget();x.setRenderTarget(me),x.getClearColor(W),ie=x.getClearAlpha(),ie<1&&x.setClearColor(16777215,.5),x.clear(),ft&&Ke.render(q);const Pe=x.toneMapping;x.toneMapping=ji;const Xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),te===!0&&_e.setGlobalState(x.clippingPlanes,G),xs(S,q,G),w.updateMultisampleRenderTarget(me),w.updateRenderTargetMipmap(me),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ke=0,Mt=N.length;ke<Mt;ke++){const It=N[ke],Ft=It.object,pn=It.geometry,yt=It.material,ye=It.group;if(yt.side===Wn&&Ft.layers.test(G.layers)){const kt=yt.side;yt.side=Rn,yt.needsUpdate=!0,ro(Ft,q,G,pn,yt,ye),yt.side=kt,yt.needsUpdate=!0,qe=!0}}qe===!0&&(w.updateMultisampleRenderTarget(me),w.updateRenderTargetMipmap(me))}x.setRenderTarget(ze),x.setClearColor(W,ie),Xe!==void 0&&(G.viewport=Xe),x.toneMapping=Pe}function xs(S,N,q){const G=N.isScene===!0?N.overrideMaterial:null;for(let O=0,me=S.length;O<me;O++){const Te=S[O],ze=Te.object,Pe=Te.geometry,Xe=G===null?Te.material:G,qe=Te.group;ze.layers.test(q.layers)&&ro(ze,N,q,Pe,Xe,qe)}}function ro(S,N,q,G,O,me){S.onBeforeRender(x,N,q,G,O,me),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(x,N,q,G,S,me),O.transparent===!0&&O.side===Wn&&O.forceSinglePass===!1?(O.side=Rn,O.needsUpdate=!0,x.renderBufferDirect(q,N,G,O,S,me),O.side=Ri,O.needsUpdate=!0,x.renderBufferDirect(q,N,G,O,S,me),O.side=Wn):x.renderBufferDirect(q,N,G,O,S,me),S.onAfterRender(x,N,q,G,O,me)}function Ji(S,N,q){N.isScene!==!0&&(N=st);const G=et.get(S),O=p.state.lights,me=p.state.shadowsArray,Te=O.state.version,ze=He.getParameters(S,O.state,me,N,q),Pe=He.getProgramCacheKey(ze);let Xe=G.programs;G.environment=S.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(S.isMeshStandardMaterial?H:M).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",nt),Xe=new Map,G.programs=Xe);let qe=Xe.get(Pe);if(qe!==void 0){if(G.currentProgram===qe&&G.lightsStateVersion===Te)return pr(S,ze),qe}else ze.uniforms=He.getUniforms(S),S.onBeforeCompile(ze,x),qe=He.acquireProgram(ze,Pe),Xe.set(Pe,qe),G.uniforms=ze.uniforms;const ke=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=_e.uniform),pr(S,ze),G.needsLights=ys(S),G.lightsStateVersion=Te,G.needsLights&&(ke.ambientLightColor.value=O.state.ambient,ke.lightProbe.value=O.state.probe,ke.directionalLights.value=O.state.directional,ke.directionalLightShadows.value=O.state.directionalShadow,ke.spotLights.value=O.state.spot,ke.spotLightShadows.value=O.state.spotShadow,ke.rectAreaLights.value=O.state.rectArea,ke.ltc_1.value=O.state.rectAreaLTC1,ke.ltc_2.value=O.state.rectAreaLTC2,ke.pointLights.value=O.state.point,ke.pointLightShadows.value=O.state.pointShadow,ke.hemisphereLights.value=O.state.hemi,ke.directionalShadowMap.value=O.state.directionalShadowMap,ke.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ke.spotShadowMap.value=O.state.spotShadowMap,ke.spotLightMatrix.value=O.state.spotLightMatrix,ke.spotLightMap.value=O.state.spotLightMap,ke.pointShadowMap.value=O.state.pointShadowMap,ke.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=qe,G.uniformsList=null,qe}function Ms(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Ko.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function pr(S,N){const q=et.get(S);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function La(S,N,q,G,O){N.isScene!==!0&&(N=st),w.resetTextureUnits();const me=N.fog,Te=G.isMeshStandardMaterial?N.environment:null,ze=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:an,Pe=(G.isMeshStandardMaterial?H:M).get(G.envMap||Te),Xe=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!q.morphAttributes.position,Mt=!!q.morphAttributes.normal,It=!!q.morphAttributes.color;let Ft=ji;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=x.toneMapping);const pn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=pn!==void 0?pn.length:0,ye=et.get(G),kt=p.state.lights;if(te===!0&&(he===!0||S!==ue)){const En=S===ue&&G.id===V;_e.setState(G,S,En)}let St=!1;G.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==kt.state.version||ye.outputColorSpace!==ze||O.isBatchedMesh&&ye.batching===!1||!O.isBatchedMesh&&ye.batching===!0||O.isBatchedMesh&&ye.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ye.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ye.instancing===!1||!O.isInstancedMesh&&ye.instancing===!0||O.isSkinnedMesh&&ye.skinning===!1||!O.isSkinnedMesh&&ye.skinning===!0||O.isInstancedMesh&&ye.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ye.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ye.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ye.instancingMorph===!1&&O.morphTexture!==null||ye.envMap!==Pe||G.fog===!0&&ye.fog!==me||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==_e.numPlanes||ye.numIntersection!==_e.numIntersection)||ye.vertexAlphas!==Xe||ye.vertexTangents!==qe||ye.morphTargets!==ke||ye.morphNormals!==Mt||ye.morphColors!==It||ye.toneMapping!==Ft||ye.morphTargetsCount!==yt)&&(St=!0):(St=!0,ye.__version=G.version);let mn=ye.currentProgram;St===!0&&(mn=Ji(G,N,O));let fi=!1,gn=!1,zn=!1;const Ht=mn.getUniforms(),ii=ye.uniforms;if(Ze.useProgram(mn.program)&&(fi=!0,gn=!0,zn=!0),G.id!==V&&(V=G.id,gn=!0),fi||ue!==S){at.reverseDepthBuffer?(Re.copy(S.projectionMatrix),qp(Re),Xp(Re),Ht.setValue(C,"projectionMatrix",Re)):Ht.setValue(C,"projectionMatrix",S.projectionMatrix),Ht.setValue(C,"viewMatrix",S.matrixWorldInverse);const En=Ht.map.cameraPosition;En!==void 0&&En.setValue(C,Ce.setFromMatrixPosition(S.matrixWorld)),at.logarithmicDepthBuffer&&Ht.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ht.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),ue!==S&&(ue=S,gn=!0,zn=!0)}if(O.isSkinnedMesh){Ht.setOptional(C,O,"bindMatrix"),Ht.setOptional(C,O,"bindMatrixInverse");const En=O.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ht.setValue(C,"boneTexture",En.boneTexture,w))}O.isBatchedMesh&&(Ht.setOptional(C,O,"batchingTexture"),Ht.setValue(C,"batchingTexture",O._matricesTexture,w),Ht.setOptional(C,O,"batchingIdTexture"),Ht.setValue(C,"batchingIdTexture",O._indirectTexture,w),Ht.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Ht.setValue(C,"batchingColorTexture",O._colorsTexture,w));const mr=q.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0)&&Je.update(O,q,mn),(gn||ye.receiveShadow!==O.receiveShadow)&&(ye.receiveShadow=O.receiveShadow,Ht.setValue(C,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ii.envMap.value=Pe,ii.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(ii.envMapIntensity.value=N.environmentIntensity),gn&&(Ht.setValue(C,"toneMappingExposure",x.toneMappingExposure),ye.needsLights&&bn(ii,zn),me&&G.fog===!0&&ve.refreshFogUniforms(ii,me),ve.refreshMaterialUniforms(ii,G,le,j,p.state.transmissionRenderTarget[S.id]),Ko.upload(C,Ms(ye),ii,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ko.upload(C,Ms(ye),ii,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ht.setValue(C,"center",O.center),Ht.setValue(C,"modelViewMatrix",O.modelViewMatrix),Ht.setValue(C,"normalMatrix",O.normalMatrix),Ht.setValue(C,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const En=G.uniformsGroups;for(let gr=0,oo=En.length;gr<oo;gr++){const y=En[gr];U.update(y,mn),U.bind(y,mn)}}return mn}function bn(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ys(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,N,q){et.get(S.texture).__webglTexture=N,et.get(S.depthTexture).__webglTexture=q;const G=et.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=q===void 0,G.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const q=et.get(S);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,q=0){R=S,F=N,P=q;let G=!0,O=null,me=!1,Te=!1;if(S){const Pe=et.get(S);if(Pe.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Pe.__hasExternalTextures)w.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const ke=S.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&et.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}const Xe=S.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Te=!0);const qe=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?O=qe[N][q]:O=qe[N],me=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?O=et.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?O=qe[q]:O=qe,v.copy(S.viewport),E.copy(S.scissor),ee=S.scissorTest}else v.copy(Se).multiplyScalar(le).floor(),E.copy(be).multiplyScalar(le).floor(),ee=Be;if(Ze.bindFramebuffer(C.FRAMEBUFFER,O)&&G&&Ze.drawBuffers(S,O),Ze.viewport(v),Ze.scissor(E),Ze.setScissorTest(ee),me){const Pe=et.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pe.__webglTexture,q)}else if(Te){const Pe=et.get(S.texture),Xe=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.__webglTexture,q||0,Xe)}V=-1},this.readRenderTargetPixels=function(S,N,q,G,O,me,Te){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ze=ze[Te]),ze){Ze.bindFramebuffer(C.FRAMEBUFFER,ze);try{const Pe=S.texture,Xe=Pe.format,qe=Pe.type;if(!at.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&q>=0&&q<=S.height-O&&C.readPixels(N,q,G,O,Qe.convert(Xe),Qe.convert(qe),me)}finally{const Pe=R!==null?et.get(R).__webglFramebuffer:null;Ze.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,N,q,G,O,me,Te){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ze=ze[Te]),ze){const Pe=S.texture,Xe=Pe.format,qe=Pe.type;if(!at.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-G&&q>=0&&q<=S.height-O){Ze.bindFramebuffer(C.FRAMEBUFFER,ze);const ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.bufferData(C.PIXEL_PACK_BUFFER,me.byteLength,C.STREAM_READ),C.readPixels(N,q,G,O,Qe.convert(Xe),Qe.convert(qe),0);const Mt=R!==null?et.get(R).__webglFramebuffer:null;Ze.bindFramebuffer(C.FRAMEBUFFER,Mt);const It=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Wp(C,It,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,me),C.deleteBuffer(ke),C.deleteSync(It),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,q=0){S.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const G=Math.pow(2,-q),O=Math.floor(S.image.width*G),me=Math.floor(S.image.height*G),Te=N!==null?N.x:0,ze=N!==null?N.y:0;w.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,Te,ze,O,me),Ze.unbindTexture()},this.copyTextureToTexture=function(S,N,q=null,G=null,O=0){S.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],N=arguments[2],O=arguments[3]||0,q=null);let me,Te,ze,Pe,Xe,qe;q!==null?(me=q.max.x-q.min.x,Te=q.max.y-q.min.y,ze=q.min.x,Pe=q.min.y):(me=S.image.width,Te=S.image.height,ze=0,Pe=0),G!==null?(Xe=G.x,qe=G.y):(Xe=0,qe=0);const ke=Qe.convert(N.format),Mt=Qe.convert(N.type);w.setTexture2D(N,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const It=C.getParameter(C.UNPACK_ROW_LENGTH),Ft=C.getParameter(C.UNPACK_IMAGE_HEIGHT),pn=C.getParameter(C.UNPACK_SKIP_PIXELS),yt=C.getParameter(C.UNPACK_SKIP_ROWS),ye=C.getParameter(C.UNPACK_SKIP_IMAGES),kt=S.isCompressedTexture?S.mipmaps[O]:S.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,kt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,kt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pe),S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,O,Xe,qe,me,Te,ke,Mt,kt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,O,Xe,qe,kt.width,kt.height,ke,kt.data):C.texSubImage2D(C.TEXTURE_2D,O,Xe,qe,me,Te,ke,Mt,kt),C.pixelStorei(C.UNPACK_ROW_LENGTH,It),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft),C.pixelStorei(C.UNPACK_SKIP_PIXELS,pn),C.pixelStorei(C.UNPACK_SKIP_ROWS,yt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ye),O===0&&N.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Ze.unbindTexture()},this.copyTextureToTexture3D=function(S,N,q=null,G=null,O=0){S.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,G=arguments[1]||null,S=arguments[2],N=arguments[3],O=arguments[4]||0);let me,Te,ze,Pe,Xe,qe,ke,Mt,It;const Ft=S.isCompressedTexture?S.mipmaps[O]:S.image;q!==null?(me=q.max.x-q.min.x,Te=q.max.y-q.min.y,ze=q.max.z-q.min.z,Pe=q.min.x,Xe=q.min.y,qe=q.min.z):(me=Ft.width,Te=Ft.height,ze=Ft.depth,Pe=0,Xe=0,qe=0),G!==null?(ke=G.x,Mt=G.y,It=G.z):(ke=0,Mt=0,It=0);const pn=Qe.convert(N.format),yt=Qe.convert(N.type);let ye;if(N.isData3DTexture)w.setTexture3D(N,0),ye=C.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)w.setTexture2DArray(N,0),ye=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const kt=C.getParameter(C.UNPACK_ROW_LENGTH),St=C.getParameter(C.UNPACK_IMAGE_HEIGHT),mn=C.getParameter(C.UNPACK_SKIP_PIXELS),fi=C.getParameter(C.UNPACK_SKIP_ROWS),gn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qe),S.isDataTexture||S.isData3DTexture?C.texSubImage3D(ye,O,ke,Mt,It,me,Te,ze,pn,yt,Ft.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(ye,O,ke,Mt,It,me,Te,ze,pn,Ft.data):C.texSubImage3D(ye,O,ke,Mt,It,me,Te,ze,pn,yt,Ft),C.pixelStorei(C.UNPACK_ROW_LENGTH,kt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St),C.pixelStorei(C.UNPACK_SKIP_PIXELS,mn),C.pixelStorei(C.UNPACK_SKIP_ROWS,fi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,gn),O===0&&N.generateMipmaps&&C.generateMipmap(ye),Ze.unbindTexture()},this.initRenderTarget=function(S){et.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),Ze.unbindTexture()},this.resetState=function(){F=0,P=0,R=null,Ze.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Yl?"display-p3":"srgb",t.unpackColorSpace=Et.workingColorSpace===xa?"display-p3":"srgb"}}class Jl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=i}clone(){return new Jl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ix extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Gh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yl,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new I;class jr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new jr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class An extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const br=new I,Os=new I,Bs=new I,zs=new rt,Er=new rt,Wh=new ot,Ro=new I,Tr=new I,Co=new I,dd=new rt,pc=new rt,hd=new rt;class Dn extends zt{constructor(e=new An){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Cn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gh(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new jr(i,3,0,!1)),Fs.setAttribute("uv",new jr(i,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new rt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Wh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Po(Ro.set(-.5,-.5,0),Bs,o,Os,s,r),Po(Tr.set(.5,-.5,0),Bs,o,Os,s,r),Po(Co.set(.5,.5,0),Bs,o,Os,s,r),dd.set(0,0),pc.set(1,0),hd.set(1,1);let a=e.ray.intersectTriangle(Ro,Tr,Co,!1,br);if(a===null&&(Po(Tr.set(-.5,.5,0),Bs,o,Os,s,r),pc.set(0,1),a=e.ray.intersectTriangle(Ro,Co,Tr,!1,br),a===null))return;const c=e.ray.origin.distanceTo(br);c<e.near||c>e.far||t.push({distance:c,point:br.clone(),uv:qn.getInterpolation(br,Ro,Tr,Co,dd,pc,hd,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Po(n,e,t,i,s,r){zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Er.x=r*zs.x-s*zs.y,Er.y=s*zs.x+r*zs.y):Er.copy(zs),n.copy(e),n.x+=Er.x,n.y+=Er.y,n.applyMatrix4(Wh)}const fd=new I,pd=new At,md=new At,sx=new I,gd=new ot,Lo=new I,mc=new ui,_d=new ot,gc=new Ma;class rx extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lo),this.boundingSphere.expandByPoint(Lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),e.ray.intersectsSphere(mc)!==!1&&(_d.copy(s).invert(),gc.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new At,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;pd.fromBufferAttribute(s.attributes.skinIndex,e),md.fromBufferAttribute(s.attributes.skinWeight,e),fd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=md.getComponent(r);if(o!==0){const a=pd.getComponent(r);gd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(sx.copy(fd).applyMatrix4(gd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class qh extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xh extends Yt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=en,u=en,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vd=new ot,ox=new ot;class Ql{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:ox;vd.multiplyMatrices(a,t[r]),vd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ql(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Xh(t,e,e,Xn,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qh),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=i[s];e.boneInverses.push(a.toArray())}return e}}class bl extends yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new ot,xd=new ot,Io=[],Md=new ti,ax=new ot,Ar=new Tt,wr=new ui;class jh extends Tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Md.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(Md)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),wr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),xd.multiplyMatrices(i,ks),Ar.matrixWorld=xd,Ar.raycast(e,Io);for(let o=0,a=Io.length;o<a;o++){const c=Io[o];c.instanceId=r,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xh(new Float32Array(s*this.count),s,this.count,Gl,Jn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class eu extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ua=new I,da=new I,yd=new ot,Rr=new Ma,Do=new ui,_c=new I,Sd=new I;class tu extends zt{constructor(e=new Cn,t=new eu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ua.fromBufferAttribute(t,s-1),da.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ua.distanceTo(da);e.setAttribute("lineDistance",new on(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;yd.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(yd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){const m=u.getX(_),A=u.getX(_+1),x=Uo(this,e,Rr,c,m,A);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(f),m=Uo(this,e,Rr,c,_,p);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){const m=Uo(this,e,Rr,c,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=Uo(this,e,Rr,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uo(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(ua.fromBufferAttribute(o,s),da.fromBufferAttribute(o,r),t.distanceSqToSegment(ua,da,_c,Sd)>i)return;_c.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(_c);if(!(c<e.near||c>e.far))return{distance:c,point:Sd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const bd=new I,Ed=new I;class Yh extends tu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bd.distanceTo(Ed);e.setAttribute("lineDistance",new on(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cx extends tu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $h extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Td=new ot,El=new Ma,No=new ui,Fo=new I;class lx extends zt{constructor(e=new Cn,t=new $h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Td.copy(s).invert(),El.copy(e.ray).applyMatrix4(Td);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,_=f;g<_;g++){const p=l.getX(g);Fo.fromBufferAttribute(d,p),Ad(Fo,p,c,s,e,t,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,_=f;g<_;g++)Fo.fromBufferAttribute(d,g),Ad(Fo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ad(n,e,t,i,s,r,o){const a=El.distanceSqToPoint(n);if(a<t){const c=new I;El.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ba extends Yt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ha extends Cn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,u=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new on(o,3)),this.setAttribute("normal",new on(a,3)),this.setAttribute("uv",new on(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kr extends Cn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new I,h=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const A=[],x=m/i;let T=0;m===0&&o===0?T=.5/t:m===i&&c===Math.PI&&(T=-.5/t);for(let F=0;F<=t;F++){const P=F/t;d.x=-e*Math.cos(s+P*r)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(s+P*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(P+T,1-x),A.push(l++)}u.push(A)}for(let m=0;m<i;m++)for(let A=0;A<t;A++){const x=u[m][A+1],T=u[m][A],F=u[m+1][A],P=u[m+1][A+1];(m!==0||o>0)&&f.push(x,T,P),(m!==i-1||c<Math.PI)&&f.push(T,F,P)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jr extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class di extends Jr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Hs extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Oo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dx(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function wd(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function Kh(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}class Qr{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){const a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class hx extends Qr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=e,a=2*t-i;break;case Mu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xu:o=e,c=2*i-t;break;case Mu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-h*p+2*h*_-h*g,A=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,x=(-1-f)*p+(1.5+f)*_+.5*g,T=f*p-f*_;for(let F=0;F!==a;++F)r[F]=m*o[u+F]+A*o[l+F]+x*o[c+F]+T*o[d+F];return r}}class fx extends Qr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}}class px extends Qr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class hi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new px(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ux(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){const _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=qr;class lr extends hi{constructor(e,t,i){super(e,t,i)}}lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Wr;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zh extends hi{}Zh.prototype.ValueTypeName="color";class sr extends hi{}sr.prototype.ValueTypeName="number";class mx extends Qr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)li.slerpFlat(r,0,o,l-a,o,l,c);return r}}class rr extends hi{InterpolantFactoryMethodLinear(e){return new mx(this.times,this.values,this.getValueSize(),e)}}rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;class ur extends hi{constructor(e,t,i){super(e,t,i)}}ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Wr;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends hi{}or.prototype.ValueTypeName="vector";class gx{constructor(e="",t=-1,i=[],s=pp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(vx(i[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(hi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=dx(c);c=wd(c,1,u),l=wd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new sr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const d=u[1];let h=s[d];h||(s[d]=h=[]),h.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,h,f,g,_){if(f.length!==0){const p=[],m=[];Kh(f,p,m,g),p.length!==0&&_.push(new d(h,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let _=0;_<h[g].morphTargets.length;_++)f[h[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let A=0;A!==h[g].morphTargets.length;++A){const x=h[g];p.push(x.time),m.push(x.morphTarget===_?1:0)}s.push(new sr(".morphTargetInfluence["+_+"]",p,m))}c=f.length*o}else{const f=".bones["+t[d].name+"]";i(or,f+".position",h,"pos",s),i(rr,f+".quaternion",h,"rot",s),i(or,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _x(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sr;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return Zh;case"quaternion":return rr;case"bool":case"boolean":return lr;case"string":return ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function vx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_x(n.type);if(n.times===void 0){const t=[],i=[];Kh(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Wi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Jh{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const xx=new Jh;class dr{constructor(e){this.manager=e!==void 0?e:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}dr.DEFAULT_MATERIAL_NAME="__DEFAULT";const xi={};class Mx extends Error{constructor(e,t){super(e),this.response=t}}class Qh extends dr{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:i,onError:s});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:i,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=xi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){A();function A(){d.read().then(({done:x,value:T})=>{if(x)m.close();else{_+=T.byteLength;const F=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let P=0,R=u.length;P<R;P++){const V=u[P];V.onProgress&&V.onProgress(F)}m.enqueue(T),A()}},x=>{m.error(x)})}}});return new Response(p)}else throw new Mx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Wi.add(e,l);const u=xi[e];delete xi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=xi[e];if(u===void 0)throw this.manager.itemError(e),l;delete xi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class yx extends dr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Wi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Xr("img");function c(){u(),Wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Sx extends dr{constructor(e){super(e)}load(e,t,i,s){const r=new Yt,o=new yx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Ea extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ef extends Ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vc=new ot,Rd=new I,Cd=new I;class nu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kl,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bx extends nu{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class tf extends Ea{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Pd=new ot,Cr=new I,xc=new I;class Ex extends nu{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Cr),xc.copy(i.position),xc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(xc),i.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}}class Tl extends Ea{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ex}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Tx extends nu{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class iu extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Tx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ax extends dr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Wi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(e,c),r.manager.itemStart(e)}}const su="\\[\\]\\.:\\/",wx=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Rx="[^"+su.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",ru),Px=/(WCOD+)?/.source.replace("WCOD",Rx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Dx=new RegExp("^"+Cx+Px+Lx+Ix+"$"),Ux=["material","materials","bones","map"];class Nx{constructor(e,t,i){const s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Ct{constructor(e,t,i){this.path=t,this.parsedPath=i||Ct.parseTrackName(t),this.node=Ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Ct.Composite(e,t,i):new Ct(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(e){const t=Dx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ct.Composite=Nx;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fx extends Yh{constructor(e=10,t=10,i=4473924,s=8947848){i=new je(i),s=new je(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,f=0,g=-a;h<=t;h++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=h===r?i:s;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}const u=new Cn;u.setAttribute("position",new on(c,3)),u.setAttribute("color",new on(l,3));const d=new eu({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);function Ld(n,e){if(e===mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ml||e===Th){let t=n.getIndex();if(t===null){const o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Ml)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class Ox extends dr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hx(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new Qx(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new Zx(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new nM(t)})}load(e,t,i,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Vr.extractUrlBase(e);o=Vr.resolveURL(l,this.path)}else o=Vr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===nf){try{o[gt.KHR_BINARY_GLTF]=new iM(e)}catch(d){s&&s(d);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new gM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case gt.KHR_MATERIALS_UNLIT:o[d]=new kx;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[d]=new sM(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[d]=new rM;break;case gt.KHR_MESH_QUANTIZATION:o[d]=new oM;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function Bx(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class zx{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new je(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],an);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new iu(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Tl(u),l.distance=d;break;case"spot":l=new tf(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}}class kx{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,i){const s=[];e.color=new je(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],an),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}}class Vx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Hx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(a,a)}return Promise.all(r)}}class Gx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Wx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class qx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],an)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Xx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class jx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],an),Promise.all(r)}}class Yx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class $x{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],an),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Qt)),Promise.all(r)}}class Kx{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Zx{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:di}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Jx{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Qx{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=i.textureLoader;if(a.uri){const l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class eM{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=i.textureLoader;if(a.uri){const l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class tM{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}}class nM{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(const g of d){const _=new ot,p=new I,m=new li,A=new I(1,1,1),x=new jh(g.geometry,g.material,h);for(let T=0;T<h;T++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,T),c.SCALE&&A.fromBufferAttribute(c.SCALE,T),x.setMatrixAt(T,_.compose(p,m,A));for(const T in c)if(T==="_COLOR_0"){const F=c[T];x.instanceColor=new bl(F.array,F.itemSize,F.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&g.geometry.setAttribute(T,c[T]);zt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const nf="glTF",Pr=12,Id={JSON:1313821514,BIN:5130562};class iM{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Pr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Pr,r=new DataView(e,Pr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Id.JSON){const l=new Uint8Array(e,Pr+o,a);this.content=i.decode(l)}else if(c===Id.BIN){const l=Pr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const d=Al[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=Al[u]||u.toLowerCase();if(o[u]!==void 0){const h=i.accessors[e.attributes[u]],f=$s[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const _=f.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}d(f)},a,l,an,h)})})}}class rM{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class oM{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class sf extends Qr{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,_=g-l,p=-2*f+3*h,m=f-h,A=1-p,x=m-h+d;for(let T=0;T!==a;T++){const F=o[_+T+a],P=o[_+T+c]*u,R=o[g+T+a],V=o[g+T]*u;r[T]=A*F+x*P+p*R+m*V}return r}}const aM=new li;class cM extends sf{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return aM.fromArray(r).normalize().toArray(r),r}}const Hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dd={9728:en,9729:Nn,9984:mh,9985:Go,9986:Nr,9987:Ti},Ud={33071:Gi,33648:ra,10497:ms},Mc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Al={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lM={CUBICSPLINE:void 0,LINEAR:qr,STEP:Wr},yc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Jr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),n.DefaultMaterial}function os(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ei(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dM(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function hM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fM(n){let e;const t=n.extensions&&n.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sc(t.attributes):e=n.indices+":"+Sc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Sc(n.targets[i]);return e}function Sc(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function wl(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const mM=new ot;class gM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Sx(this.options.manager):this.textureLoader=new Ax(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return os(r,a,s),Ei(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){i.load(Vr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Mc[s.type],a=$s[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new yn(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Mc[s.type],l=$s[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,p;if(f&&f!==d){const m=Math.floor(h/f),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let x=t.cache.get(A);x||(_=new l(a,m*f,s.count*f/u),x=new Gh(_,f/u),t.cache.add(A,x)),p=new jr(x,c,h%f/u,g)}else a===null?_=new l(s.count*c):_=new l(a,h,s.count*c),p=new yn(_,c,g);if(s.sparse!==void 0){const m=Mc.SCALAR,A=$s[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,F=new A(o[1],x,s.sparse.count*m),P=new l(o[2],T,s.sparse.count*c);a!==null&&(p=new yn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,V=F.length;R<V;R++){const ue=F[R];if(p.setX(ue,P[R*c]),c>=2&&p.setY(ue,P[R*c+1]),c>=3&&p.setZ(ue,P[R*c+2]),c>=4&&p.setW(ue,P[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Dd[h.magFilter]||Nn,u.minFilter=Dd[h.minFilter]||Ti,u.wrapS=Ud[h.wrapS]||ms,u.wrapT=Ud[h.wrapT]||ms,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(_){const p=new Yt(_);p.needsUpdate=!0,h(p)}),t.load(Vr.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Ei(d,o),d.userData.mimeType=o.mimeType||pM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let c=this.cache.get(a);c||(c=new $h,On.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let c=this.cache.get(a);c||(c=new eu,On.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Jr}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[gt.KHR_MATERIALS_UNLIT]){const d=s[gt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],an),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Qt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wn);const u=r.alphaMode||yc.OPAQUE;if(u===yc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===yc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new rt(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==rn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rn){const d=r.emissiveFactor;a.emissive=new je().setRGB(d[0],d[1],d[2],an)}return r.emissiveTexture!==void 0&&o!==rn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Ei(d,r),t.associations.set(d,{materials:e}),r.extensions&&os(s,d,r),d})}createUniqueName(e){const t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Nd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=fM(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Nd(new Cn,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?uM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){const _=u[f],p=o[f];let m;const A=l[f];if(p.mode===Hn.TRIANGLES||p.mode===Hn.TRIANGLE_STRIP||p.mode===Hn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new rx(_,A):new Tt(_,A),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Hn.TRIANGLE_STRIP?m.geometry=Ld(m.geometry,Th):p.mode===Hn.TRIANGLE_FAN&&(m.geometry=Ld(m.geometry,Ml));else if(p.mode===Hn.LINES)m=new Yh(_,A);else if(p.mode===Hn.LINE_STRIP)m=new tu(_,A);else if(p.mode===Hn.LINE_LOOP)m=new cx(_,A);else if(p.mode===Hn.POINTS)m=new lx(_,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&hM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ei(m,r),p.extensions&&os(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&os(s,d[0],r),d[0];const h=new Pt;r.extensions&&os(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new xn(Hp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ya(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ei(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const d=o[l];if(d){a.push(d);const h=new ot;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ql(a,c)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){const f=s.channels[d],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,A=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",A)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],g=d[2],_=d[3],p=d[4],m=[];for(let A=0,x=h.length;A<x;A++){const T=h[A],F=f[A],P=g[A],R=_[A],V=p[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const ue=i._createAnimationTracks(T,F,P,R,V);if(ue)for(let v=0;v<ue.length;v++)m.push(ue[v])}return new gx(r,void 0,m)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,mM)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new qh:l.length>1?u=new Pt:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Ei(u,r),r.extensions&&os(i,u,r),r.matrix!==void 0){const d=new ot;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new Pt;i.name&&(r.name=s.createUniqueName(i.name)),Ei(r,i),i.extensions&&os(t,r,i);const o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);const l=u=>{const d=new Map;for(const[h,f]of s.associations)(h instanceof On||h instanceof Yt)&&d.set(h,f);return u.traverse(h=>{const f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Bi[r.path]===Bi.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Bi[r.path]){case Bi.weights:l=sr;break;case Bi.rotation:l=rr;break;case Bi.position:case Bi.scale:l=or;break;default:switch(i.itemSize){case 1:l=sr;break;case 2:case 3:default:l=or;break}break}const u=s.interpolation!==void 0?lM[s.interpolation]:qr,d=this._getArrayFromAccessor(i);for(let h=0,f=c.length;h<f;h++){const g=new l(c[h]+"."+Bi[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=wl(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof rr?cM:sf;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _M(n,e,t){const i=e.attributes,s=new ti;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const u=wl($s[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){const d=r[l];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const _=wl($s[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;const o=new ui;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Nd(n,e,t){const i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(const o in i){const a=Al[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return Et.workingColorSpace!==an&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Ei(n,e),_M(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?dM(n,e.targets,t):n})}function vM(n){const e=new Map,t=new Map,i=n.clone();return rf(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function rf(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)rf(n.children[i],e.children[i],t)}const Zo=globalThis.__FICHIERS__,Fd=n=>{if(!Zo)return n;const e=n.replace(/^\.\//,""),t=Object.keys(Zo).find(i=>e===i||e.endsWith("/"+i));return t?Zo[t]:n};class xM{constructor(e){Tn(this,"templates",new Map);Tn(this,"clips",new Map);Tn(this,"placeholders",new Map);Tn(this,"loader",new Ox(Zo?(()=>{const e=new Jh;return e.setURLModifier(Fd),e})():void 0));this.baseUrl=e}setPlaceholder(e,t){this.placeholders.set(e,t)}async load(){const e=[];let t;try{const i=await fetch(Fd(`${this.baseUrl}manifest.json`));if(!i.ok)return e;t=await i.json()}catch{return e}return await Promise.all(Object.entries(t.models??{}).map(async([i,s])=>{try{const r=await this.loader.loadAsync(`${this.baseUrl}${s.file}`),o=r.scene;o.scale.setScalar(s.scale??1),o.rotation.y=s.rotY??0,o.traverse(c=>{const l=c;if(!l.isMesh)return;const u=Array.isArray(l.material)?l.material:[l.material];for(const d of u){const h=d.map;h&&(h.magFilter=en,h.minFilter=en,h.needsUpdate=!0)}});const a=new Pt;a.add(o),this.templates.set(i,a),this.clips.set(i,r.animations??[]),e.push(i)}catch(r){console.warn(`Modèle « ${i} » introuvable ou illisible, forme simple conservée.`,r)}})),e}animations(e){return this.clips.get(e)??[]}has(e){return this.templates.has(e)}create(e){const t=this.templates.get(e);if(t)return vM(t);const i=this.placeholders.get(e);if(i)return i();const s=new Tt(new Pi(.8,.8,.8),new Jr({color:16711935}));return s.position.y=.4,s}}function MM(n,e,t,i={}){const s=new nx({canvas:n,antialias:!1,powerPreference:"low-power"});s.setPixelRatio(Math.min(window.devicePixelRatio,1.5));const r=new ix;r.background=new je(i.background??1909552);const o=new ya(-1,1,1,-1,.1,200),a=(e-1)/2,c=(t-1)/2;if(o.position.set(a+20,22,c+20),o.lookAt(a,0,c),i.lights!==!1){r.add(new ef(16777215,3359829,1.1));const d=new iu(16777215,1.2);d.position.set(6,12,4),r.add(d)}if(i.floor!==!1){const d=new Tt(new Gn(e+4,t+4),new Jr({color:2765122}));d.rotation.x=-Math.PI/2,d.position.set(a,-.01,c),r.add(d);const h=new Fx(Math.max(e,t)+4,Math.max(e,t)+4,4477034,3489106);h.position.set(a+(Math.max(e,t)%2===0?.5:0),0,c+(Math.max(e,t)%2===0?.5:0)),r.add(h)}const l=Math.max(e,t)*.75+2;function u(){const d=n.clientWidth||800,h=n.clientHeight||600;s.setSize(d,h,!1);const f=d/h;o.left=-l*f,o.right=l*f,o.top=l,o.bottom=-l,o.updateProjectionMatrix()}return u(),{scene:r,camera:o,renderer:s,render:()=>s.render(r,o),resize:u}}const yM=9,Yr=30,Zn=1/Yr,SM=22,Od=9,bM=14,of=4,EM=10,TM=5,Bo=4.5,Bd=9.5,AM=1.5,fs=5,af=5,wM=1.6,RM=.8,zd=8,fa=6,kd="reload",Ta={zombie:{vitesse:1.25,min:5,max:8,balance:.3},squelette:{vitesse:1.6,min:6,max:12,balance:.4},fantome:{vitesse:1.4,min:7,max:12,balance:.6},"chauve-souris":{vitesse:2.6,min:2,max:4,balance:.7},araignee:{vitesse:2.2,min:3,max:5,balance:.5},loup:{vitesse:3,min:4,max:6,balance:.55},chien:{vitesse:2.7,min:3,max:5,balance:.55},cochon:{vitesse:1.9,min:4,max:7,balance:.35},citrouille:{vitesse:1.8,min:4,max:7,balance:.4},ours:{vitesse:1.5,min:6,max:10,balance:.3},hyene:{vitesse:2.4,min:4,max:6,balance:.6},lutin:{vitesse:2,min:3,max:6,balance:.6},renne:{vitesse:2.6,min:5,max:8,balance:.4},"pere-noel":{vitesse:.9,min:8,max:40,balance:.2},poulpe:{vitesse:.8,min:8,max:40,balance:.15},golem:{vitesse:.7,min:8,max:40,balance:.1},emetteur:{vitesse:0,min:8,max:40,balance:0},geant:{vitesse:1,min:8,max:40,balance:.25},momie:{vitesse:.9,min:8,max:40,balance:.2},choix:{vitesse:0,min:4,max:12,balance:0},"potion-sang":{vitesse:0,min:4,max:7,balance:0},"potion-gel":{vitesse:0,min:4,max:7,balance:0}},CM=.18,PM=9,LM=5,$r=[{id:"tranquille",mpm:10,vitesse:.3,points:1,charges:1},{id:"normal",mpm:20,vitesse:.68,points:2,charges:1},{id:"rapide",mpm:30,vitesse:1,points:3,charges:2},{id:"cauchemar",mpm:45,vitesse:1.5,points:5,charges:2}],Hr=n=>n.choixDe===void 0&&!n.potion;function Wt(n){n.graine=n.graine+1831565813|0;let e=n.graine;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pa(n,e){const t=Array.from({length:e},(i,s)=>s);for(let i=e-1;i>0;i--){const s=Math.floor(Wt(n)*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}function IM(n,e=$r[1]){const t={niveau:n,rythme:e,tick:0,phase:"jeu",ennemis:[],cible:null,vies:fs,balles:fa,recharge:0,recharges:0,score:0,serie:0,meilleureSerie:0,justes:0,erreurs:0,mots:0,reponsesJustes:0,reponsesFausses:0,ticksActifs:0,vague:-1,aVenir:0,chefAVenir:!1,attente:af*Yr,entreVagues:!0,gel:0,scenette:0,distance:0,cachettes:[],cachetteSuivante:0,cachetteEnCours:null,attenteEscorte:0,renforts:0,attenteRenfort:0,potionFaite:!1,potions:0,vus:[],journal:[],evenements:[],graine:n.graine|0,paquet:[],curseur:0,paquetChef:[],curseurChef:0,curseurQuestion:0,prochainId:1};return t.paquet=pa(t,n.mots.length),t.paquetChef=pa(t,n.expressions.length),n.trajet&&(t.attente=FM*Yr,t.evenements.push({t:"trajet",quoi:n.trajet})),cf(t,0),t}const Aa=n=>n.niveau.vagues[n.vague],qi=n=>Math.max(1,Math.round(n*Yr)),Rl=n=>1+Math.min(3,Math.floor(n/3));function DM(n){const e=Bn(n.mot);return e.length>=4&&!Bn(n.def).includes(e)}function Hi(n,e,t=[],i=()=>!0){const s=Ta[e],r=n.niveau.mots,o=new Set([...n.ennemis.map(l=>l.cle[0]),...t.map(l=>l[0])]),a=new Set([...n.ennemis.map(l=>l.cle),...t]),c=[l=>l.length>=s.min&&l.length<=s.max&&!o.has(l[0]),l=>!o.has(l[0]),()=>!0];for(const l of c)for(let u=0;u<r.length;u++){const d=(n.curseur+u)%r.length,h=r[n.paquet[d]],f=Bn(h.mot);if(!(a.has(f)||!i(h)||!l(f)))return[n.paquet[d],n.paquet[n.curseur]]=[n.paquet[n.curseur],n.paquet[d]],n.curseur=(n.curseur+1)%r.length,n.curseur===0&&(n.paquet=pa(n,r.length)),h}return r[0]}function zo(n,e){var s;const t=(((s=Aa(n))==null?void 0:s.vitesse)??1)*n.rythme.vitesse,i=Ta[e.sorte].vitesse>2?.75:1;return qi((5+Wt(n)*7)*i/t)}function Vs(n,e,t,i=0,s=!1,r=0){var m;const o=Aa(n),a=i>0,c=(Wt(n)*2-1)*(a?.3:.7),l=!!(o!=null&&o.deFace)&&!a&&!s,u=a||s?c:l?(Wt(n)*2-1)*1.2:(r||(Wt(n)<.5?-1:1))*(1.7+Wt(n)*.5),d=e==="poulpe"||e==="emetteur"||e==="golem";d&&(s=!0);let h=e==="emetteur"?9:e==="golem"?zd+2:d?zd:a?7:s?3.6+Wt(n)*1.4:Bo+Wt(n)*(Bd-Bo),f=c;if(!a&&!s){const A=n.ennemis.filter(Hr);let x=-1;for(let T=0;T<4;T++){const F=T?(Wt(n)*2-1)*.7:c,P=T?Bo+Wt(n)*(Bd-Bo):h,R=A.reduce((V,ue)=>Math.min(V,Math.hypot((ue.x0-F)*3.4,ue.dPoste-P)),99);R>x&&(x=R,f=F,h=P)}}const g=n.cachetteEnCours;n.cachetteEnCours=null,g&&(f=g[0],h=Math.max(3.6,(g[1]-n.distance)*Xt));const _=s?h:a?SM:Math.max(h+of,l?11.5+Wt(n)*4:Od+Wt(n)*(bM-Od)),p={id:n.prochainId++,sorte:e,mot:t,cle:Bn(t.mot),fait:0,x:g?g[0]:u,x0:f,xSortie:g?g[0]:u,dSortie:_,d:_,dPoste:h,vitesse:Ta[e].vitesse*((o==null?void 0:o.vitesse)??1)*n.rythme.vitesse,phase:Wt(n)*Math.PI*2,mode:s?"surgit":"sortie",depuis:0,attente:0,...a?{chef:{coups:i,total:i,question:null,...(m=o==null?void 0:o.chef)!=null&&m.vicieux?{vicieux:!0}:{}}}:{},...s&&!a?{surprise:!0}:{},...g?{cache:!0}:{}};return n.ennemis.push(p),n.evenements.push(s?{t:"surgit",id:p.id}:{t:"apparition",id:p.id}),p}function cf(n,e){const t=n.niveau.vagues[e];if(n.cachettes=[],n.cachetteSuivante=0,!(t!=null&&t.surprises))return;const[i,s]=ma(n.niveau,e);let r=Math.max(i,n.distance)+3;const o=Math.round(t.nombre*t.surprises),a=Math.min(Math.max(3,lf*(t.intervalle/n.rythme.vitesse)),Math.max(4,s-r-1.5)/(o*1.3));for(let c=0;c<o;c++)r+=a*(.7+Wt(n)*.6),n.cachettes.push([(Wt(n)*2-1)*.85,r]);n.evenements.push({t:"cachettes",places:n.cachettes.map(([c,l])=>[c,l-n.distance])})}const Xt=1/.6,lf=1,UM=1.4,NM=2.5,Cl=n=>n==="poulpe"||n==="golem",FM=9,OM=22,BM=6.5;function Pl(n){return n.phase!=="jeu"?0:Ks(n)?OM:n.distance>=Ll(n)-1e-6?0:n.entreVagues?UM:n.scenette>0||n.ennemis.some(e=>e.chef)?0:au(n)?NM:n.ennemis.some(Hr)?0:lf}const Ks=n=>n.entreVagues&&n.vague<0&&!!n.niveau.trajet&&n.attente>0;function ou(n){const e=[0];for(const t of n)e.push(e[e.length-1]+t.longueur);return e}const zM=n=>ou(n.plan)[n.plan.length];function Vd(n,e){var t;for(let i=e;i>=0;i--){const s=(t=n.vagues[i])==null?void 0:t.lieu;if(s!==void 0)return s}return 0}function ma(n,e){var l;const t=ou(n.plan),i=Vd(n,e),s=n.plan[i].longueur,r=n.vagues.map((u,d)=>d).filter(u=>Vd(n,u)===i),o=r.indexOf(e),a=r.length,c=(l=n.vagues[e])==null?void 0:l.jusqua;return[t[i]+s*o/a,c!==void 0?t[c+1]:t[i]+s*(o+1)/a]}function Ll(n){if(!n.entreVagues)return ma(n.niveau,n.vague)[1];const e=n.vague+1;return e<n.niveau.vagues.length?ma(n.niveau,e)[0]:zM(n.niveau)}function uf(n,e){const t=ou(n.plan);for(let i=0;i<n.plan.length;i++)if(e<t[i+1])return i;return n.plan.length-1}const au=n=>{var e;return!n.entreVagues&&((e=n.niveau.vagues[n.vague])==null?void 0:e.allure)==="fuite"};function kM(n){const e=n.vies<fs?"sang":"gel",t=e==="sang"?"potion-sang":"potion-gel",i=Hi(n,t),s=(Wt(n)<.5?-1:1)*(.75+Wt(n)*.2),r=4.5+Wt(n)*2;n.ennemis.push({id:n.prochainId++,sorte:t,mot:i,cle:Bn(i.mot),fait:0,x:s,x0:s,xSortie:s,dSortie:r,d:r,dPoste:r,vitesse:0,phase:0,mode:"rode",depuis:0,attente:0,potion:e,reste:qi(PM/Math.max(.6,n.rythme.vitesse))}),n.evenements.push({t:"apparition",id:n.prochainId-1})}function VM(n){n.vague++;const e=Aa(n);if(!e){n.phase="gagne",n.evenements.push({t:"fin",gagne:!0});return}n.aVenir=e.nombre,n.chefAVenir=!!e.chef,n.entreVagues=!1,n.attente=0,n.potionFaite=n.vague===0,n.evenements.push({t:"vague",n:n.vague+1}),e.scenette&&(n.scenette=qi(yM),n.evenements.push({t:"scenette",scenette:e.scenette}))}function df(n,e){const t=n.niveau.message??[];return t[Math.min(e,t.length-1)]??wa(n)}function wa(n){const e=n.niveau.expressions[n.paquetChef[n.curseurChef%n.paquetChef.length]];return n.curseurChef++,e}function HM(n,e){e.cle="",e.fait=0;const t=Hi(n,"choix",[],DM),i=[t];for(;i.length<3;)i.push(Hi(n,"choix",i.map(a=>Bn(a.mot))));const s=pa(n,i.length),r=s.map(a=>i[a]),o={def:t.def,choix:r,bonne:s.indexOf(0)};e.chef.question=o,r.forEach((a,c)=>{n.ennemis.push({id:n.prochainId++,sorte:"choix",mot:a,cle:Bn(a.mot),fait:0,x:e.x,x0:e.x0,xSortie:e.x,dSortie:e.d,d:e.d,dPoste:e.dPoste,vitesse:0,phase:0,mode:"rode",depuis:0,attente:0,choixDe:e.id,juste:c===o.bonne,decalage:(c-1)*.62})}),n.evenements.push({t:"question",id:e.id,question:o})}function Hd(n,e){const t=e.chef;return t.coups--,t.question=null,n.ennemis=n.ennemis.filter(i=>i.choixDe!==e.id),n.evenements.push({t:"blesse",id:e.id,coups:t.coups}),t.coups<=0?!0:(e.mode="recul",e.depuis=0,t.ruse=!1,e.sorte==="emetteur"?(e.mode="rode",e.mot=df(n,t.total-t.coups),e.cle=Bn(e.mot.mot),e.fait=0):(t.total-t.coups)%2===1?HM(n,e):(e.mot=wa(n),e.cle=Bn(e.mot.mot),e.fait=0),!1)}function qs(n,e){n.ennemis=n.ennemis.filter(t=>t!==e&&t.choixDe!==e.id),n.cible!==null&&!n.ennemis.some(t=>t.id===n.cible)&&(n.cible=null)}function Gd(n,e){n.vies--,n.serie=0,e.mode="recul",e.depuis=0,n.evenements.push({t:"morsure",id:e.id,vies:n.vies}),n.vies<=0&&(n.phase="perdu",n.evenements.push({t:"fin",gagne:!1}))}function GM(n,e){var s;if(e.depuis++,e.sorte==="emetteur"){e.mode="rode";return}const t=e.depuis*Zn,i=Ta[e.sorte];switch(e.mode){case"surgit":e.chef?t>=1.2&&(e.mode="rode",e.depuis=0,e.attente=zo(n,e)):e.cache?t>=.5&&(e.mode="rode",e.depuis=0,e.attente=zo(n,e)):t>=.5&&(e.mode="menace",e.depuis=0,n.evenements.push({t:"menace",id:e.id}));break;case"sortie":{e.d-=(e.chef?TM:EM)*Zn;const r=Math.max(0,1-(e.dSortie-e.d)/of);e.x=e.x0+(e.xSortie-e.x0)*r*r,e.d<=e.dPoste&&(e.d=e.dPoste,e.x0=e.x,e.mode="rode",e.depuis=0,e.attente=zo(n,e));break}case"rode":{const r=.6+e.vitesse*.35;if(e.x=Math.max(-1.05,Math.min(1.05,e.x0+i.balance*Math.sin(t*r*1.7))),e.d=e.dPoste+.7*Math.sin(t*r*1.1),(s=e.chef)!=null&&s.question)break;--e.attente<=0&&n.ennemis.filter(o=>o.mode==="menace"||o.mode==="charge").length<n.rythme.charges&&(e.mode="menace",e.depuis=0,n.evenements.push({t:"menace",id:e.id}));break}case"menace":t>=wM*(e.surprise?2.2:1)/Math.max(.5,n.rythme.vitesse)&&(e.mode="charge",e.depuis=0,e.surprise=!1);break;case"charge":if(Cl(e.sorte)){t>=RM/Math.max(.5,n.rythme.vitesse)&&Gd(n,e);break}e.d-=(1.6+e.vitesse*.9)*Zn,e.x*=1-.6*Zn,e.d<=AM&&Gd(n,e);break;case"recul":e.d+=6*Zn,e.d>=e.dPoste&&(e.x0=Math.max(-.75,Math.min(.75,e.x)),e.dPoste=e.d,e.mode="rode",e.depuis=0,e.attente=zo(n,e));break}}function WM(n){var t,i,s;if(n.phase!=="jeu")return;n.tick++,n.ennemis.some(Hr)&&n.ticksActifs++,n.gel>0&&n.gel--;const e=Ks(n)?0:Math.min(Pl(n)*Zn,Math.max(0,Ll(n)-n.distance));n.distance+=e;for(const r of[...n.ennemis])r.potion&&(r.d+=e*Xt*(au(n)?1:-1),r.dPoste=r.d,r.d<-1&&qs(n,r));if(n.entreVagues)--n.attente<=0&&n.distance>=Ll(n)-1e-6&&VM(n);else{const r=Aa(n);!n.potionFaite&&n.aVenir<=r.nombre/2&&!(n.scenette>0&&((t=r.scenette)!=null&&t.calme))&&(n.potionFaite=!0,kM(n)),n.scenette>0&&--n.scenette===0&&r.scenette&&(n.renforts=r.scenette.renforts,n.attenteRenfort=0,n.evenements.push({t:"scenette-fin",scenette:r.scenette})),n.renforts>0&&r.scenette&&--n.attenteRenfort<=0&&(Vs(n,"zombie",Hi(n,"zombie"),0,!1,r.scenette.cote),n.renforts--,n.attenteRenfort=qi(1.8/n.rythme.vitesse));const o=n.scenette>0&&!!((i=r.scenette)!=null&&i.calme);for(;!o&&n.cachetteSuivante<n.cachettes.length&&(n.cachettes[n.cachetteSuivante][1]-n.distance)*Xt<=BM;){n.cachetteEnCours=n.cachettes[n.cachetteSuivante++];const c=r.sortes[Math.floor(Wt(n)*r.sortes.length)];Vs(n,c,Hi(n,"araignee"),0,!0),n.aVenir--}const a=n.cachettes.length-n.cachetteSuivante;if((s=r.chef)!=null&&s.escorte&&n.ennemis.some(c=>c.chef)&&!n.ennemis.some(c=>c.escorte)&&--n.attenteEscorte<=0&&(Vs(n,r.chef.escorte,Hi(n,r.chef.escorte)).escorte=!0,n.attenteEscorte=qi(7/n.rythme.vitesse)),!o)if(n.aVenir>0||n.chefAVenir){if(!(n.aVenir>0&&n.aVenir<=a)){if(!(n.aVenir>0&&r.maxPresents&&n.ennemis.filter(Hr).length>=r.maxPresents)){if(--n.attente<=0){if(n.aVenir>0){const c=r.sortes[Math.floor(Wt(n)*r.sortes.length)];n.vague>=1&&r.surprises===void 0&&Wt(n)<CM?Vs(n,c,Hi(n,"araignee"),0,!0):Vs(n,c,Hi(n,c)),n.aVenir--}else Vs(n,r.chef.sorte,r.chef.sorte==="emetteur"?df(n,0):wa(n),r.chef.coups),n.chefAVenir=!1,n.attenteEscorte=qi(4/n.rythme.vitesse);n.attente=qi(r.intervalle/n.rythme.vitesse)}}}}else!n.ennemis.some(Hr)&&n.scenette<=0&&n.renforts<=0&&(n.ennemis=n.ennemis.filter(c=>c.potion),n.cible=null,n.entreVagues=!0,n.evenements.push({t:"marche",vers:n.vague+2}),n.attente=n.vague+1>=n.niveau.vagues.length?1:af*Yr,cf(n,n.vague+1))}for(const r of[...n.ennemis]){if(r.potion){--r.reste<=0&&qs(n,r);continue}if(!(r.choixDe!==void 0||n.gel>0)&&(GM(n,r),n.phase!=="jeu"))return}for(const r of n.ennemis){if(r.choixDe===void 0)continue;const o=n.ennemis.find(a=>a.id===r.choixDe);o&&(r.x=o.x+(r.decalage??0),r.d=o.d)}}function qM(n,e){var r;if(n.phase!=="jeu")return!1;const t=Bn(e);if(t.length!==1)return!1;if(n.journal.push([n.tick,t]),n.balles<=0)return kd[n.recharge]!==t?bc(n,t):(n.justes++,++n.recharge>=kd.length&&(n.balles=fa,n.recharge=0,n.recharges++,n.evenements.push({t:"recharge"})),!0);let i=n.cible===null?void 0:n.ennemis.find(o=>o.id===n.cible);if(i){if(i.cle[i.fait]!==t)return bc(n,t)}else{n.cible=null;for(const o of n.ennemis)o.cle[0]===t&&(!i||o.d<i.d)&&(i=o);if(!i)return bc(n,t);n.cible=i.id}if(i.fait++,n.justes++,n.score+=10*Rl(n.serie)*n.rythme.points,n.evenements.push({t:"tir",id:i.choixDe??i.id}),(r=i.chef)!=null&&r.vicieux&&!i.chef.ruse&&i.fait===Math.ceil(i.cle.length/2))return i.chef.ruse=!0,i.mot=wa(n),i.cle=Bn(i.mot.mot),i.fait=0,n.cible=null,n.evenements.push({t:"ruse",id:i.id}),!0;if(i.fait<i.cle.length)return!0;n.cible=null,--n.balles<=0&&n.evenements.push({t:"vide"});let s=i.cle.length*10*Rl(n.serie)*n.rythme.points;if(i.choixDe!==void 0){const o=n.ennemis.find(c=>c.id===i.choixDe),a=o.chef.question;return n.evenements.push({t:"reponse",id:o.id,question:a,choisi:a.choix.indexOf(i.mot),juste:!!i.juste}),i.juste?(n.reponsesJustes++,s*=3,Wd(n,i.mot,s),Hd(n,o)&&(qs(n,o),n.evenements.push({t:"mort",id:o.id,mot:i.mot,points:s})),!0):(n.reponsesFausses++,n.serie=0,n.ennemis=n.ennemis.filter(c=>c!==i),o.mode!=="charge"&&(o.mode="charge",o.depuis=0),!0)}return Wd(n,i.mot,s),i.potion?(i.potion==="sang"?n.vies=Math.min(fs,n.vies+1):n.gel=qi(LM),n.potions++,qs(n,i),n.evenements.push({t:"potion",effet:i.potion,mot:i.mot}),!0):i.chef?(Hd(n,i)&&(qs(n,i),n.evenements.push({t:"mort",id:i.id,mot:i.mot,points:s})),!0):(qs(n,i),n.evenements.push({t:"mort",id:i.id,mot:i.mot,points:s}),!0)}function Wd(n,e,t){n.score+=t,n.mots++,n.serie++,n.meilleureSerie=Math.max(n.meilleureSerie,n.serie),n.vus.includes(e)||n.vus.push(e)}function bc(n,e){return n.erreurs++,n.serie=0,n.evenements.push({t:"erreur",c:e}),!1}function XM(n){if(n.phase!=="jeu"||n.cible===null)return;n.journal.push([n.tick,"\b"]);const e=n.ennemis.find(t=>t.id===n.cible);e&&(e.fait=0),n.cible=null}function jM(n){const e=n.evenements;return n.evenements=[],e}function Ra(n){const e=n.ticksActifs*Zn,t=n.justes+n.erreurs;return{score:n.score,mpm:e>0?Math.round(n.justes/5/e*60*10)/10:0,motsParSeconde:e>0?Math.round(n.mots/e*100)/100:0,precision:t?Math.round(n.justes/t*100):100,mots:n.mots,erreurs:n.erreurs,meilleureSerie:n.meilleureSerie,secondes:Math.round(e),distance:Math.round(n.distance),reponsesJustes:n.reponsesJustes,reponsesFausses:n.reponsesFausses}}const Jt=3.4,In=72,YM=3.2,Mi=1.7,qd=2.6,$M=1,yi=new I(0,2.7,2.4),Ec=13115434,as={zombie:{echelle:1,altitude:0,bipede:!0,couleur:8827738},squelette:{echelle:1,altitude:0,bipede:!0,couleur:15262932},ours:{echelle:1.3,altitude:0,bipede:!1,couleur:5913896},hyene:{echelle:1.15,altitude:0,bipede:!1,couleur:11047775},poulpe:{echelle:1.45,altitude:0,bipede:!1,couleur:8010378},golem:{echelle:2.7,altitude:0,bipede:!1,couleur:3353646},lutin:{echelle:.78,altitude:0,bipede:!0,couleur:3111482},renne:{echelle:1.3,altitude:0,bipede:!1,couleur:6965808},"pere-noel":{echelle:1.85,altitude:0,bipede:!0,couleur:Ec},emetteur:{echelle:3.2,altitude:0,bipede:!1,couleur:9080730},geant:{echelle:1.6,altitude:0,bipede:!0,couleur:Ec},momie:{echelle:1.75,altitude:0,bipede:!0,couleur:Ec},fantome:{echelle:1.1,altitude:.35,bipede:!1,couleur:16251391},"chauve-souris":{echelle:1.3,altitude:1.9,bipede:!1,couleur:4863584},araignee:{echelle:1.05,altitude:0,bipede:!1,couleur:1908006},loup:{echelle:1.25,altitude:0,bipede:!1,couleur:7304320},chien:{echelle:1.05,altitude:0,bipede:!1,couleur:9416290},cochon:{echelle:1.15,altitude:0,bipede:!1,couleur:12175754},citrouille:{echelle:1,altitude:0,bipede:!1,couleur:15237674},choix:{echelle:.75,altitude:0,bipede:!1,couleur:14270602},"potion-sang":{echelle:.8,altitude:.9,bipede:!1,couleur:13115434},"potion-gel":{echelle:.8,altitude:.9,bipede:!1,couleur:2781142}},Xd={village:5,marecage:14,ville:4,chateau:8,gare:6,usine:3,foret:14,maison:0,etage:0,cuisine:1,montagne:9,bibliotheque:0,passage:2,base:0,tunnel:3,lave:10},ko=["255, 60, 50","60, 220, 90","70, 130, 255","255, 210, 60","255, 120, 220"],jd=new Map;function Un(n){let e=jd.get(n);if(e)return e;const t=document.createElement("canvas");t.width=t.height=64;const i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,`rgba(${n}, 0.9)`),s.addColorStop(.25,`rgba(${n}, 0.35)`),s.addColorStop(1,`rgba(${n}, 0)`),i.fillStyle=s,i.fillRect(0,0,64,64),e=new ba(t),jd.set(n,e),e}function KM(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(50,48,8,64,64,66);t.addColorStop(0,"#fbf8e6"),t.addColorStop(.7,"#d9d6c2"),t.addColorStop(1,"#8f90a0"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=(r,o,a,c)=>{e.fillStyle=`rgba(110, 112, 130, ${c})`,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()};i(44,40,17,.28),i(74,56,22,.22),i(58,86,13,.25),i(90,88,9,.2),i(30,72,8,.22);for(const[r,o,a]of[[84,30,5],[100,62,4],[38,98,4],[66,26,3],[24,50,3],[72,104,3]])i(r,o,a,.3),e.fillStyle="rgba(255, 255, 240, 0.25)",e.beginPath(),e.arc(r-1,o-1,a*.6,0,Math.PI*2),e.fill();const s=new ba(n);return s.colorSpace=Qt,s}const Yd={lanterne:{hauteur:16,rvb:"255, 200, 90",taille:2.6},lampadaire:{hauteur:18.5,rvb:"255, 240, 170",taille:3.4},torche:{hauteur:16,rvb:"255, 140, 50",taille:2.8},coulee:{hauteur:.6,rvb:"255, 110, 30",taille:5}};function ZM(){const n=document.createElement("canvas");n.width=1024,n.height=512;const e=n.getContext("2d");let t=20261208;const i=()=>(t=t*1103515245+12345&2147483647,t/2147483647),s=(o,a)=>[o*n.width,n.height*(.78-o*.62)+a];for(let o=0;o<90;o++){const[a,c]=s(i(),(i()-.5)*70),l=30+i()*70,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,`rgba(${170+i()*60|0}, ${170+i()*50|0}, 255, 0.07)`),u.addColorStop(1,"rgba(160, 170, 255, 0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<2600;o++){const[a,c]=s(i(),(i()+i()+i()-1.5)*60);e.fillStyle=`rgba(255, ${235+i()*20|0}, ${210+i()*45|0}, ${.25+i()*.6})`,e.fillRect(a,c,1,1)}for(let o=0;o<12;o++){const[a,c]=s(i(),(i()-.5)*30),l=18+i()*30,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,"rgba(8, 10, 24, 0.55)"),u.addColorStop(1,"rgba(8, 10, 24, 0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<500;o++){const a=i()<.06?2:1;e.fillStyle=`rgba(255, 255, ${220+i()*35|0}, ${.35+i()*.65})`,e.fillRect(i()*n.width,i()*n.height,a,a)}const r=new ba(n);return r.colorSpace=Qt,r}const Vo={nom:"epave",echelle:4.4,x:[5.4,8],couleur:5925498,travers:!0},Lr={nom:"debris",echelle:2.8,x:[4.2,8],couleur:7031342,travers:!0},$d={nom:"cloture-cassee",echelle:3,x:[5,6],couleur:8017462,travers:!0},Ir={village:{ciel:1317427,sol:2375724,chemin:5917240,brume:[14,40],pas:4.6,elements:[{nom:"maison",echelle:6,x:[10.5,14],couleur:13218442},{nom:"cloture",echelle:3,x:[5.2,5.8],couleur:8017462},{nom:"lanterne",echelle:3.2,x:[4.7,5.3],couleur:16765498},{nom:"arbre-mort",echelle:4,x:[6.5,12],couleur:3878698},{nom:"maison",echelle:5.2,x:[10,14.5],couleur:13218442},$d,Lr,Vo]},marecage:{ciel:859932,sol:1520943,chemin:3820080,brume:[10,32],pas:3.2,elements:[{nom:"arbre-mort",echelle:4.4,x:[6,13],couleur:3878698},{nom:"roseaux",echelle:2.8,x:[4.6,8],couleur:5208626},{nom:"nenuphar",echelle:3,x:[5.5,12],couleur:4160058},{nom:"souche",echelle:2.8,x:[5,10],couleur:4864812},{nom:"roseaux",echelle:3.4,x:[6.5,13],couleur:5208626},{nom:"tombe",echelle:2.4,x:[5,7],couleur:9080730},Vo]},ville:{ciel:1053738,sol:2303535,chemin:3422015,brume:[16,44],pas:5.4,elements:[{nom:"immeuble",echelle:9,x:[12,15.5],couleur:3818072},{nom:"lampadaire",echelle:4.6,x:[4.8,5.3],couleur:16774064},{nom:"voiture",echelle:4.4,x:[6.2,7.8],couleur:11745850,travers:!0},{nom:"immeuble",echelle:7,x:[11.5,14.5],couleur:3818072},Vo,Vo,Lr,{nom:"lampadaire",echelle:4.6,x:[5,6.2],couleur:16774064,travers:!0}]},chateau:{ciel:1708068,sol:2762288,chemin:4867664,brume:[12,38],pas:4.6,elements:[{nom:"mur",echelle:5,x:[8.8,9.6],couleur:7106688},{nom:"tour",echelle:6,x:[12,15],couleur:7567496},{nom:"torche",echelle:3.2,x:[4.7,5.3],couleur:16747050},{nom:"tombe",echelle:2.4,x:[5.2,7],couleur:9080730},{nom:"mur",echelle:5,x:[8.8,9.6],couleur:7106688},Lr,$d,{nom:"croix",echelle:2.4,x:[5,7.5],couleur:10133416,travers:!0}]},etage:{ciel:2760728,sol:6965806,chemin:8000544,brume:[26,70],pas:4.2,lumiere:4.2,interieur:{plafond:9071174,hauteur:11.4,mur:"mur-maison",echelle:6.2,x:9.8,largeur:6.97},elements:[{nom:"lit",echelle:3.6,x:[6.4,7.6],couleur:15261904},{nom:"lit",echelle:3.6,x:[6.4,7.6],couleur:15261904,travers:!0},{nom:"cadeau",echelle:2.4,x:[4.6,8.4],couleur:2052e3},{nom:"cheval-bascule",echelle:2.8,x:[4.8,8],couleur:13208138,travers:!0},{nom:"sucre-orge",echelle:3,x:[4.6,8.6],couleur:13115434,travers:!0}]},cuisine:{ciel:789776,sol:3355706,chemin:4868946,brume:[9,30],pas:3,interieur:{plafond:1710622,hauteur:8,mur:"mur-maison",echelle:5,x:7.6,largeur:5.62},elements:[{nom:"table-cuisine",echelle:3,x:[4.8,5.8],couleur:9071174},{nom:"baril",echelle:2.3,x:[4.6,6.4],couleur:11031839},{nom:"outils",echelle:2.2,x:[4.6,6],couleur:10489880,travers:!0},{nom:"lanterne",echelle:3,x:[4.6,5.2],couleur:16765498}]},montagne:{ciel:922660,sol:2764344,chemin:4869720,brume:[16,52],pas:2.8,elements:[{nom:"rocher",echelle:4.4,x:[5,14],couleur:5659238},{nom:"rocher",echelle:7,x:[10,17],couleur:5659238},{nom:"sapin",echelle:4.4,x:[6.5,16],couleur:1323039},{nom:"neige",echelle:2.6,x:[4.4,12],couleur:14673650},{nom:"neige",echelle:3.4,x:[5,15],couleur:14673650},{nom:"arbre-mort",echelle:4,x:[6,13],couleur:3878698}]},gare:{ciel:1053727,sol:2369067,chemin:4474445,brume:[14,46],pas:4.4,elements:[{nom:"lampadaire",echelle:4.6,x:[4.8,5.3],couleur:16774064},{nom:"cloture",echelle:3,x:[5.2,5.8],couleur:8017462},{nom:"buisson",echelle:2.6,x:[12.5,16],couleur:1849890},{nom:"arbre-mort",echelle:4.2,x:[13,17],couleur:3878698},Lr,{nom:"baril",echelle:2.3,x:[5,6.2],couleur:11031839,travers:!0},{nom:"maison",echelle:6,x:[14,17],couleur:13218442}]},usine:{ciel:724240,sol:2040358,chemin:3553858,brume:[9,34],pas:3.2,interieur:{plafond:1382428,hauteur:9.4,mur:"mur-usine",echelle:5.6,x:9.6,largeur:6.3},elements:[{nom:"machine-usine",echelle:3.6,x:[6.2,8],couleur:4020842},{nom:"baril",echelle:2.3,x:[5,8.4],couleur:11031839},{nom:"baril",echelle:2.3,x:[5,8.4],couleur:11031839,travers:!0},Lr,{nom:"lanterne",echelle:3.2,x:[4.8,5.4],couleur:16765498}]},maison:{ciel:1182220,sol:16777215,chemin:16777215,brume:[12,40],pas:2.4,interieur:{plafond:2759186,hauteur:11.4,mur:"mur-maison",echelle:6.2,x:9.8,largeur:6.97,damier:!0},elements:[{nom:"cheval-bascule",echelle:2.8,x:[4.6,8.5],couleur:13208138,travers:!0},{nom:"sucre-orge",echelle:3.2,x:[4.5,8.8],couleur:13115434},{nom:"sucre-orge",echelle:2.6,x:[4.5,8.8],couleur:13115434,travers:!0},{nom:"sucette",echelle:3,x:[4.6,8.8],couleur:13115434},{nom:"train-miniature",echelle:2.6,x:[4.4,8],couleur:3111482,travers:!0},{nom:"cadeau",echelle:2.4,x:[4.6,8.6],couleur:2052e3},{nom:"outils",echelle:2.4,x:[4.6,8],couleur:10489880,travers:!0},{nom:"sapin-noel",echelle:4.6,x:[6.6,8.2],couleur:2054698}]},bibliotheque:{ciel:1708556,sol:4861984,chemin:8000544,brume:[14,40],pas:3,lumiere:1.8,interieur:{plafond:3811352,hauteur:11.4,mur:"bibliotheque",echelle:6.2,x:9.8,largeur:6.97},elements:[{nom:"table-cuisine",echelle:3,x:[4.6,6],couleur:9071174},{nom:"lanterne",echelle:3,x:[4.6,5.4],couleur:16765498}]},passage:{ciel:394760,sol:2763312,chemin:3816002,brume:[8,24],pas:2.6,lumiere:1.5,teinte:[16752720,2101256],interieur:{plafond:1710622,hauteur:6.5,mur:"mur-pierre",echelle:3.5,x:3,largeur:3.94},elements:[{nom:"torche",echelle:2.4,x:[3.8,4.1],couleur:16747050}]},base:{ciel:790548,sol:2764340,chemin:3817293,brume:[16,50],pas:3.2,lumiere:2.4,teinte:[14217471,3159098],interieur:{plafond:2106410,hauteur:9.4,mur:"mur-base",echelle:5,x:8,largeur:5.62},elements:[{nom:"bureau-pc",echelle:3.2,x:[4.4,7],couleur:9080730},{nom:"baie-serveur",echelle:2.4,x:[6,7.6],couleur:1842210},{nom:"bureau-pc",echelle:3.2,x:[4.4,7],couleur:9080730,travers:!0}]},tunnel:{ciel:656901,sol:2761248,chemin:3812906,brume:[10,34],pas:3.4,lumiere:.9,teinte:[16738864,2099206],interieur:{plafond:1709074,hauteur:7.8,mur:"mur-pierre",echelle:4.2,x:7,largeur:4.73},elements:[{nom:"roche-lave",echelle:2.6,x:[4.4,6.2],couleur:2761766,travers:!0},{nom:"torche",echelle:3,x:[5.8,6.4],couleur:16747050}]},lave:{ciel:2755078,sol:1839116,chemin:3022360,brume:[14,46],pas:3.6,lumiere:1.4,teinte:[16742970,3803652],elements:[{nom:"roche-lave",echelle:4,x:[5,12],couleur:2761766,travers:!0},{nom:"coulee",echelle:3.5,x:[10,16],couleur:16734746},{nom:"roche-lave",echelle:3,x:[5,9],couleur:2761766},{nom:"roche-lave",echelle:6.5,x:[9,16],couleur:2761766},{nom:"rocher",echelle:5,x:[8,15],couleur:3813942}]},foret:{ciel:660496,sol:1254426,chemin:3814180,brume:[9,34],pas:1.9,elements:[{nom:"sapin",echelle:5,x:[5.5,16],couleur:1323039},{nom:"sapin",echelle:3.8,x:[5,15],couleur:1323039},{nom:"sapin",echelle:6,x:[8,17],couleur:1323039},{nom:"rocher",echelle:2.8,x:[4.6,9],couleur:5659238},{nom:"buisson",echelle:2.6,x:[4.4,8],couleur:1849890},{nom:"souche",echelle:2.8,x:[4.8,9],couleur:4864812},{nom:"arbre-mort",echelle:4.4,x:[6,13],couleur:3878698}]}},Kd={loup:.34,ours:.42,hyene:.32,poulpe:.75,golem:1.1,lutin:.2,renne:.32,"pere-noel":.55},zi=["lutin","lutin-b","lutin-c"],Tc="255, 40, 30",Zd="255, 255, 255";function Ac(n,e,t){const i=n.getObjectByName("tete");if(!i)return[];n.updateMatrixWorld(!0);const s=new ti().setFromObject(i),r=s.max.x-s.min.x,o=s.max.y-s.min.y,a=s.max.z-s.min.z,c=i.getWorldScale(new I).x||1;return[-1,1].map(l=>{const u=new Dn(new An({map:Un(e),blending:sn,depthWrite:!1})),d=new I((s.min.x+s.max.x)/2+l*r*.26,s.min.y+o*.6,s.max.z-a*.3);return u.position.copy(i.worldToLocal(d)),u.scale.setScalar(t/c),i.add(u),u})}function ki(n,e){const t=new Pt,i=new Tt(new Pi(.6,e,.6),new Hs({color:n}));return i.position.y=e/2,t.add(i),t}async function JM(n){const e=MM(n,1,1,{floor:!1,lights:!1,background:1317427}),{scene:t,renderer:i}=e,s=new xn(62,1,.1,200);s.position.copy(yi),s.lookAt(0,2.1,-10);const r=s.quaternion.clone();t.add(s),t.fog=new Jl(1317427,14,40);const o=new ef(4872858,657426,.5);t.add(o);const a=new iu(9413864,.75);a.position.set(-9,11,-4),t.add(a);const c=new tf(16773328,140,34,.5,.75,1.5);c.position.set(.35,-.3,-2.1),c.target.position.set(0,-.6,-12),s.add(c,c.target);const l=new Tt(new ha(5,32),new rn({map:KM(),fog:!1}));l.position.set(-22,24,-90);const u=new Dn(new An({map:Un("200, 215, 255"),blending:sn,fog:!1,depthWrite:!1,opacity:.55}));u.scale.setScalar(34),u.position.copy(l.position),u.position.z+=1,t.add(u,l);const d=new Tt(new Gn(330,165),new rn({map:ZM(),transparent:!0,fog:!1,depthWrite:!1}));d.position.set(0,62,-125),t.add(d);const h=new Hs({color:2375724}),f=new Hs({color:5917240}),g=new Tt(new Gn(160,120),h);g.rotation.x=-Math.PI/2,g.position.set(0,0,-40);const _=new Tt(new Gn(Jt*2+1.6,120),f);_.rotation.x=-Math.PI/2,_.position.set(0,.01,-40),t.add(g,_);const p=new Tt(new Gn(60,160),new Hs({color:1382428,side:Wn}));p.rotation.x=Math.PI/2,p.position.set(0,10,-50),p.visible=!1,t.add(p);const m=2.2,A=(()=>{const y=document.createElement("canvas");y.width=y.height=2;const B=y.getContext("2d");B.fillStyle="#e8e4dc",B.fillRect(0,0,2,2),B.fillStyle="#16161c",B.fillRect(0,0,1,1),B.fillRect(1,1,1,1);const b=new ba(y);return b.magFilter=b.minFilter=en,b.wrapS=b.wrapT=ms,b.repeat.set(160/(m*2),120/(m*2)),b.colorSpace=Qt,b})(),x=new xM("./assets/models/");for(const[y,B]of Object.entries(as))x.setPlaceholder(y,()=>ki(B.couleur,B.bipede?1.6:.7));for(const y of Object.values(Ir))for(const B of y.elements)x.setPlaceholder(B.nom,()=>ki(B.couleur,.9));x.setPlaceholder("arme",()=>ki(3817293,.3)),x.setPlaceholder("pave",()=>ki(1710626,.03)),x.setPlaceholder("brume",()=>new Pt),x.setPlaceholder("eglise",()=>ki(7567496,2.5)),x.setPlaceholder("croix",()=>ki(10133416,.7)),x.setPlaceholder("tombe",()=>ki(9080730,.6));for(const[y,B,b]of[["marche-bois",8017462,.2],["marche-pierre",5921894,.2],["marche-fer",4870232,.2],["cadre-porte",4862752,2.4],["sas",3817293,2.6],["mur-pierre",4869206,1.9],["mur-base",5922920,1.9],["ecran-mural",1842210,.9],["console-radio",4870232,.7],["porte-bunker",4869720,2.5],["coulee",16734746,.03]])x.setPlaceholder(y,()=>ki(B,b));await x.load();const T=new Pt,F=x.create("arme");F.rotation.y=Math.PI/2,T.add(F),T.scale.setScalar(.85);const P=new I(.5,-.62,-1.25);T.position.copy(P),s.add(T);let R=0,V=0;x.setPlaceholder("tableau-de-bord",()=>new Pt),x.setPlaceholder("interieur-wagon",()=>new Pt);const ue=x.create("tableau-de-bord");ue.scale.multiplyScalar(1.5),ue.rotation.y=-Math.PI/2,ue.position.set(0,-1.05,-1.7),ue.visible=!1,s.add(ue);const v=new Pt;for(const y of[-1,1]){const B=x.create("interieur-wagon");B.scale.multiplyScalar(3.4),B.rotation.y=y<0?0:Math.PI,B.position.set(y*2.7,-2.6,-3.2),v.add(B)}const E=new Tl(16773320,26,14,1.3);E.position.set(0,.7,-2.5),v.add(E),v.visible=!1,s.add(v);const ee=new Map;let W=0,ie="village",ne=null,j=null,le=0;function Z(y){let B=ee.get(y);if(B)return B;const b=new Pt,L=Ir[y];let Y=y.length*7919+y.charCodeAt(0);const k=()=>(Y=Y*1103515245+12345&2147483647,Y/2147483647);for(const z of[-1,1])for(let ae=-1;ae>-In+1;ae-=L.pas*(.7+k()*.6)){const ge=L.elements[Math.floor(k()*L.elements.length)],Ge=x.create(ge.nom);Ge.scale.multiplyScalar(ge.echelle),Ge.position.set(z*(ge.x[0]+k()*(ge.x[1]-ge.x[0])),0,ae),Ge.rotation.y=(z<0?0:Math.PI)+(k()-.5)*.3,ge.travers&&(Ge.rotation.y=k()*Math.PI*2,Ge.rotation.z=(k()-.5)*.45,Ge.rotation.x=(k()-.5)*.25),b.add(Ge);const $e=Yd[ge.nom];if($e&&!(ge.travers&&k()<.6)){const se=new Dn(new An({map:Un($e.rvb),blending:sn,depthWrite:!1}));se.scale.setScalar($e.taille),se.position.set(Ge.position.x,$e.hauteur/16*ge.echelle,Ge.position.z),b.add(se)}}for(let z=-2;z>-In+2;z-=2.5+k()*3){const ae=x.create("pave");ae.scale.multiplyScalar(1.6),ae.position.set((k()*2-1)*Jt,.01,z),ae.rotation.y=k()*Math.PI,b.add(ae)}const J=L.interieur;if(J)for(const z of[-1,1])for(let ae=0;ae>-In;ae-=J.largeur){const ge=x.create(J.mur);ge.scale.multiplyScalar(J.echelle),ge.position.set(z*J.x,0,ae-J.largeur/2),ge.rotation.y=z<0?0:Math.PI,b.add(ge)}if(y==="maison"){let z=0;for(const ge of[-1,1])for(let Ge=-.5;Ge>-In;Ge-=1.15){const $e=new Dn(new An({map:Un(ko[z++%ko.length]),blending:sn,depthWrite:!1}));$e.scale.setScalar(.9),$e.position.set(ge*(J.x-.5),7.4-Math.abs(Math.sin(Ge*.45))*1.3,Ge),b.add($e)}const ae=x.create("escalier");ae.scale.multiplyScalar(5),ae.position.set(-7.4,0,-40),ae.rotation.y=Math.PI/2,b.add(ae)}if(y==="gare"){for(let z=0;z>-In;z-=3){const ae=x.create("voie");ae.scale.multiplyScalar(3),ae.position.set(-9,0,z-1.5),ae.rotation.y=Math.PI/2,b.add(ae)}for(const z of[-30,-58]){const ae=x.create("wagon");ae.scale.multiplyScalar(4.4),ae.position.set(-9,0,z),ae.rotation.y=Math.PI/2,b.add(ae)}}if(y==="etage"){for(let z=-3;z>-In;z-=6){const ae=new Dn(new An({map:Un("255, 235, 180"),blending:sn,depthWrite:!1}));ae.scale.setScalar(6),ae.position.set(0,9.6,z),b.add(ae)}for(let z=-4;z>-In+3;z-=3.5+k()*4){const ae=x.create("mare-sang");if(ae.scale.multiplyScalar(2.4+k()*2),ae.position.set((k()*2-1)*7.5,.04,z),ae.rotation.y=k()*Math.PI*2,b.add(ae),k()<.55){const ge=x.create(zi[Math.floor(k()*zi.length)]);ge.scale.multiplyScalar(as.lutin.echelle*Mi),ge.position.set(ae.position.x+(k()-.5),.25,z+(k()-.5)),ge.rotation.set(0,k()*Math.PI*2,Math.PI/2),b.add(ge)}}}if(y==="village"){const z=x.create("eglise");z.scale.multiplyScalar(7),z.position.set(-17,0,-40),z.traverse(ae=>{const ge=ae.material;ge!=null&&ge.isMeshStandardMaterial&&(ge.emissive=new je(10516544),ge.emissiveMap=ge.map,ge.emissiveIntensity=.9)}),b.add(z);for(const[ae,ge,Ge,$e]of[[5.5,5,2,7],[5.5,5,-3,7],[5.5,5,-8,7],[6.5,4,9,6],[0,20,9,9]]){const se=new Dn(new An({map:Un("255, 200, 110"),blending:sn,depthWrite:!1,opacity:.8}));se.scale.setScalar($e),se.position.set(z.position.x+ae,ge,z.position.z+Ge),b.add(se)}for(let ae=-5.6;ae>-11.5;ae-=1.9)for(let ge=-31;ge>-47;ge-=2.7){if(k()<.2)continue;const Ge=x.create(k()<.7?"croix":"tombe");Ge.scale.multiplyScalar(2.1+k()*.5),Ge.position.set(ae+(k()-.5)*.5,0,ge+(k()-.5)*.6),Ge.rotation.set((k()-.5)*.25,(k()-.5)*.4,(k()-.5)*.3),b.add(Ge)}}for(let z=0;z<Xd[y];z++){const ae=x.create("brume");ae.scale.multiplyScalar(2.2+k()*2.4),ae.position.set((k()*2-1)*11,.02,-2-k()*(In-4)),ae.rotation.y=k()*Math.PI,ae.traverse(ge=>{const Ge=ge.material;Ge&&(Ge.depthWrite=!1,Ge.transparent=!0)}),b.add(ae)}b.updateMatrixWorld(!0),b.traverse(z=>{z!==b&&(z.matrixAutoUpdate=!1)});const de=b.clone(!0),D=new Pt;return D.add(b,de),t.add(D),B={g:D,a:b,b:de},ee.set(y,B),B}function we(){const y=Z(ie),B=(W%In+In)%In+10;y.a.position.z=B,y.b.position.z=B-In,A.offset.y=W/(m*2)%1}function Se(y){var k,J;const B=Ir[y];ie=y;for(const[de,D]of ee)D.g.visible=!We&&de===y;We||(Z(y).g.visible=!0,we()),g.visible=_.visible=!We,o.intensity=.5*(B.lumiere??1),o.color.setHex(((k=B.teinte)==null?void 0:k[0])??(B.lumiere?16773328:4872858)),o.groundColor.setHex(((J=B.teinte)==null?void 0:J[1])??(B.lumiere?6965808:657426)),y!==ne&&!We&&(ye&&y!=="maison"&&(t.remove(ye.groupe),ye=null),j&&(t.remove(j),j=null),le=0,ne=y);const b=B.interieur;d.visible=l.visible=u.visible=!b,p.visible=!!b&&!We,b&&(p.position.y=b.hauteur,p.material.color.setHex(b.plafond));const L=b!=null&&b.damier?A:null;h.map!==L&&(h.map=L,h.needsUpdate=!0),_.visible=!(b!=null&&b.damier)&&!We,t.background.setHex(B.ciel);const Y=t.fog;Y.color.setHex(B.ciel),Y.near=B.brume[0],Y.far=B.brume[1],h.color.setHex(B.sol),f.color.setHex(B.chemin)}const be=new Pt;t.add(be);let Be=null,We=!1,te=0,he=0,Re=-1,$=!1;const Ce=y=>[-Math.sin(y),-Math.cos(y)],Ve=new Map,st=y=>{let B=Ve.get(y);return B||(B=new Hs({color:y,side:Wn}),Ve.set(y,B)),B},ft=new I;function K(y,B=!1){const b=Be.troncons;let L=b.findIndex(D=>B?y<D.debut+D.t.longueur:y<=D.debut+D.t.longueur+1e-9);L<0&&(L=b.length-1);const Y=b[L],k=Math.min(Math.max(0,y-Y.debut),Y.t.longueur),[J,de]=Ce(Y.depart.cap);return{i:L,x:Y.depart.x+J*k*Xt,z:Y.depart.z+de*k*Xt,y:Y.depart.y+(Y.t.monte??0)*k/Y.t.longueur*Xt,cap:Y.depart.cap}}function C(){for(const y of[...be.children])be.remove(y);Be=null,Re=-1}function Ye(y){C();let B=0,b=0,L=0,Y=0,k=0;const J=[];for(const D of y.plan){Y+=(D.tourne??0)*Math.PI/180;const z=new Pt;z.position.set(B,b,L),z.rotation.y=Y,z.updateMatrix(),be.add(z),J.push({t:D,debut:k,depart:{x:B,y:b,z:L,cap:Y},groupe:z,interieur:!!Ir[D.decor].interieur});const[ae,ge]=Ce(Y);B+=ae*D.longueur*Xt,L+=ge*D.longueur*Xt,b+=(D.monte??0)*Xt,k+=D.longueur}Be={troncons:J},J.forEach((D,z)=>Ze(D,z));const de=y.vagues.findIndex(D=>{var z;return((z=D.scenette)==null?void 0:z.quoi)==="noel"});if(de>=0){const D=ma(y,de)[0],z=K(D),ae=J[z.i];fi(0,{parent:ae.groupe,y:z.y-ae.depart.y,z:-(D-ae.debut)*Xt})}te=0,he=0}function tt(y,B,b,L,Y,k,J,de){const D=b-y,z=L-B,ae=J-Y,ge=de-k,Ge=D*ge-z*ae;if(Math.abs(Ge)<1e-9)return null;const $e=((Y-y)*ge-(k-B)*ae)/Ge,se=((Y-y)*z-(k-B)*D)/Ge;return $e>=-.02&&$e<=1.02&&se>=0&&se<=1?se:null}function at(y,B,b,L,Y,k){const J=y.groupe.matrix.clone().invert(),de=Math.hypot(L-B,Y-b),D=[];for(const z of Be.troncons){const[ae,ge]=Ce(z.depart.cap),Ge=z.t.longueur*Xt,$e=new I(z.depart.x,z.depart.y,z.depart.z).applyMatrix4(J),se=new I(z.depart.x+ae*Ge,z.depart.y+(z.t.monte??0)*Xt,z.depart.z+ge*Ge).applyMatrix4(J),X=tt($e.x,$e.z,se.x,se.z,B,b,L,Y);if(X===null)continue;const Ne=($e.y+se.y)/2;Ne>-1.5&&Ne<k-1&&D.push(X*de)}return D}function Ze(y,B){var se;const{t:b,groupe:L}=y,Y=Ir[b.decor],k=b.longueur*Xt,J=(b.monte??0)*Xt;let de=B*7919+b.decor.length*131+Math.round(b.longueur*10);const D=()=>(de=de*1103515245+12345&2147483647,de/2147483647),z=(X,Ne,it,De,ct,Ot=0)=>{const Vt=x.create(X);return Vt.scale.multiplyScalar(Ne),Vt.position.set(it,De,ct),Vt.rotation.y=Ot,L.add(Vt),Vt},ae=(X,Ne,it)=>{const De=Yd[X];if(!De)return;const ct=new Dn(new An({map:Un(De.rvb),blending:sn,depthWrite:!1}));ct.scale.setScalar(De.taille),ct.position.set(Ne.position.x,Ne.position.y+De.hauteur/16*it,Ne.position.z),L.add(ct)},ge=(X,Ne,it,De,ct,Ot=0,Vt=0)=>{const si=new Tt(new Gn(X,Math.hypot(Ne,De)),ct instanceof On?ct:st(ct));return si.rotation.x=-Math.PI/2+Math.atan2(De,Ne),si.position.set(Ot,it+De/2,Vt-Ne/2),L.add(si),si},Ge=Be.troncons.slice(0,B).reverse().find(X=>X.t.salle);if(J!==0&&(b.dans||Y.interieur)){const X=Math.max(4,Math.round(Math.abs(J)/.42)),Ne=b.decor==="maison"?"marche-bois":b.decor==="usine"?"marche-fer":"marche-pierre";for(let it=0;it<X;it++){const De=x.create(Ne);De.scale.set(k/X/(5/16),Math.abs(J)/X/(3/16),Jt*1.7),De.rotation.y=-Math.PI/2;const ct=J>0?J*(it+1)/X:J*it/X;De.position.set(0,ct-Math.abs(J)/X,-((it+.5)*k)/X),L.add(De)}}else if(b.dans&&Ge&&y.depart.y-Ge.depart.y>.3){const X=x.create("marche-fer");X.scale.set(k/(5/16),.25/(3/16),Jt*1.7),X.rotation.y=-Math.PI/2,X.position.set(0,-.25,-k/2),L.add(X)}if(b.dans)return;const $e=Y.interieur;if($e){const X=b.salle?b.salle.largeur*Xt:$e.x*2,Ne=b.salle?Math.max(b.salle.longueur*Xt,k):k;let it=st(Y.sol);if($e.damier){const _t=A.clone();_t.repeat.set(X/(m*2),Ne/(m*2)),_t.needsUpdate=!0,it=new Hs({map:_t})}(b.salle||J===0)&&(ge(X,Ne,0,0,it),$e.damier||ge(Jt*2+1.6,k,.01,0,Y.chemin)),ge(X,Ne,$e.hauteur,b.salle?0:J,$e.plafond);let De=0,ct=Ne,Ot=0,Vt=Ne;if(!b.salle){const _t=Be.troncons[B+1],bt=ri=>ri&&ri.interieur&&!ri.t.salle?Math.sign(ri.t.tourne??0):0,Gt=(se=Be.troncons[B-1])!=null&&se.interieur&&!Be.troncons[B-1].t.salle?Math.sign(b.tourne??0):0,kn=bt(_t);De=Gt*X/2,Ot=-Gt*X/2,ct=Ne-kn*X/2,Vt=Ne+kn*X/2}const si=[[-X/2,-De,-X/2,-ct,0],[X/2,-Ot,X/2,-Vt,Math.PI]];b.salle&&si.push([-X/2,0,X/2,0,Math.PI/2],[-X/2,-Ne,X/2,-Ne,-Math.PI/2]);for(const[_t,bt,Gt,kn,ri]of si){const _r=Math.hypot(Gt-_t,kn-bt),wf=b.salle?at(y,_t,bt,Gt,kn,$e.hauteur):[],Ia=Math.max(1,Math.round(_r/$e.largeur));for(let Da=0;Da<Ia;Da++){const Ua=(Da+.5)*_r/Ia;if(wf.some(Pf=>Math.abs(Pf-Ua)<$e.largeur*.62))continue;const Rf=_t+(Gt-_t)*Ua/_r,du=bt+(kn-bt)*Ua/_r,Cf=z($e.mur,$e.echelle*(_r/Ia/$e.largeur),Rf,b.salle?0:J*Math.min(1,Math.max(0,-du/k)),du,ri);Cf.scale.y=$e.echelle}}const Qi=X/2-1;if(Qi>Jt+.4)for(const _t of[-1,1])for(let bt=-1.5;bt>-Ne+1;bt-=Y.pas*(.7+D()*.6)){const Gt=Y.elements[Math.floor(D()*Y.elements.length)],kn=_t*Math.min(Qi,Math.max(Jt+.6,Gt.x[0]+D()*(Gt.x[1]-Gt.x[0]))),ri=z(Gt.nom,Gt.echelle,kn,b.salle?0:J*-bt/k,bt,(_t<0?0:Math.PI)+(D()-.5)*.3);Gt.travers&&(ri.rotation.y=D()*Math.PI*2,ri.rotation.z=(D()-.5)*.3),ae(Gt.nom,ri,Gt.echelle)}if(b.decor==="passage")for(let _t=-1,bt=-1;_t>-k;_t-=2.6,bt=-bt){const Gt=z("torche",1.6,bt*(X/2-.3),J*-_t/k+2,_t,bt<0?0:Math.PI);ae("torche",Gt,1.6)}if(b.decor==="maison"){let _t=0;for(const bt of[-1,1])for(let Gt=-.5;Gt>-Ne;Gt-=1.15){const kn=new Dn(new An({map:Un(ko[_t++%ko.length]),blending:sn,depthWrite:!1}));kn.scale.setScalar(.9),kn.position.set(bt*(X/2-.5),7.4-Math.abs(Math.sin(Gt*.45))*1.3,Gt),L.add(kn)}}if(b.decor==="etage"||b.decor==="bibliotheque")for(let _t=-3;_t>-Ne;_t-=6){const bt=new Dn(new An({map:Un("255, 235, 180"),blending:sn,depthWrite:!1}));bt.scale.setScalar(6),bt.position.set(0,$e.hauteur-1.8,_t),L.add(bt)}if(b.decor==="etage"&&b.salle&&X>12)for(let _t=-4;_t>-Ne+3;_t-=3.5+D()*4){const bt=z("mare-sang",2.4+D()*2,(D()<.5?-1:1)*(Jt+1+D()*(X/2-Jt-2)),.04,_t,D()*Math.PI*2);D()<.55&&z(zi[Math.floor(D()*zi.length)],as.lutin.echelle*Mi,bt.position.x+(D()-.5),.25,_t+(D()-.5)).rotation.set(0,D()*Math.PI*2,Math.PI/2)}if(b.decor==="base"&&b.salle){for(const _t of[-1,1])for(let bt=-3;bt>-Ne+2;bt-=7)z("ecran-mural",3.2,_t*(X/2-.4),3.6,bt,_t<0?0:Math.PI);for(let _t=0;_t<3;_t++){const bt=new Dn(new An({map:Un("200, 235, 255"),blending:sn,depthWrite:!1,opacity:.6}));bt.scale.set(8,2,1),bt.position.set(0,$e.hauteur-.6,-((_t+.5)*Ne)/3),L.add(bt)}}}else{const X=b.decor==="montagne"||b.decor==="lave",Ne=-.015*(B%3);if(ge(X?16:90,k+8,Ne,J,Y.sol,0,4),ge(Jt*2+1.6,k,.01,J,Y.chemin),X){const De=new Tt(new Gn(40,k+8),st(b.decor==="lave"?3809316:6975616));De.rotation.set(-Math.PI/2+Math.atan2(J,k),0,0),De.rotateY(-.62),De.position.set(-8-20*Math.cos(.62),J/2+20*Math.sin(.62)*.9,-k/2),L.add(De);const ct=new Tt(new Gn(40,k+8),st(b.decor==="lave"?3804166:1843240));ct.rotation.set(-Math.PI/2+Math.atan2(J,k),0,0),ct.rotateY(-.42),ct.position.set(8+20*Math.cos(.42),J/2-20*Math.sin(.42),-k/2),L.add(ct)}const it=De=>{var ct;return b.tourne&&De>-3||((ct=Be.troncons[B+1])==null?void 0:ct.t.tourne)&&De<-k+3};for(const De of[-1,1])for(let ct=-1;ct>-k;ct-=Y.pas*(.7+D()*.6)){const Ot=Y.elements[Math.floor(D()*Y.elements.length)];if(it(ct))continue;let Vt=De*(Ot.x[0]+D()*(Ot.x[1]-Ot.x[0])),si=J*-ct/k;X&&Math.abs(Vt)>8&&(si+=De<0?(Math.abs(Vt)-8)*Math.tan(.62)*.9:-(Math.abs(Vt)-8)*Math.tan(.42)),X&&De>0&&Ot.nom!=="coulee"&&Math.abs(Vt)>9&&(Vt=De*(8+D()));const Qi=z(Ot.nom,Ot.echelle,Vt,si,ct,(De<0?0:Math.PI)+(D()-.5)*.3);Ot.travers&&(Qi.rotation.y=D()*Math.PI*2,Qi.rotation.z=(D()-.5)*.45,Qi.rotation.x=(D()-.5)*.25),Ot.travers&&D()<.6||ae(Ot.nom,Qi,Ot.echelle)}for(let De=-2;De>-k+1;De-=2.5+D()*3)z("pave",1.6,(D()*2-1)*Jt,.02+J*-De/k,De,D()*Math.PI);for(let De=0;De<Math.round(Xd[b.decor]*k/In);De++){const ct=z("brume",2.2+D()*2.4,(D()*2-1)*11,.02,-D()*k,D()*Math.PI);ct.position.y+=J*-ct.position.z/k,ct.traverse(Ot=>{const Vt=Ot.material;Vt&&(Vt.depthWrite=!1,Vt.transparent=!0)})}}if(b.porte==="porte"?z("cadre-porte",2.4,0,0,0,-Math.PI/2):b.porte==="sas"?z("sas",2.4,0,0,0,-Math.PI/2):b.porte==="bibliotheque"&&z("bibliotheque",4.2,Jt*.9,0,-1.6,Math.PI),b.repere==="eglise"){const X=z("eglise",7,-17,0,-k*.6);X.traverse(Ne=>{const it=Ne.material;it!=null&&it.isMeshStandardMaterial&&(it.emissive=new je(10516544),it.emissiveMap=it.map,it.emissiveIntensity=.9)});for(const[Ne,it,De,ct]of[[5.5,5,2,7],[5.5,5,-3,7],[6.5,4,9,6],[0,20,9,9]]){const Ot=new Dn(new An({map:Un("255, 200, 110"),blending:sn,depthWrite:!1,opacity:.8}));Ot.scale.setScalar(ct),Ot.position.set(X.position.x+Ne,it,X.position.z+De),L.add(Ot)}for(let Ne=-5.6;Ne>-11.5;Ne-=1.9)for(let it=-k*.35;it>-k*.75;it-=2.7){if(D()<.2)continue;z(D()<.7?"croix":"tombe",2.1+D()*.5,Ne+(D()-.5)*.5,0,it+(D()-.5)*.6).rotation.set((D()-.5)*.25,(D()-.5)*.4,(D()-.5)*.3)}}if(b.repere==="manoir"&&z("manoir",6,0,J,-k-.4,-Math.PI/2),b.repere==="bunker"&&z("porte-bunker",3.4,0,J,-k,-Math.PI/2),b.repere==="voie"){for(let X=0;X>-k;X-=3)z("voie",3,-9,.02+J*-X/k,X-1.5,Math.PI/2);D()<.6&&z("wagon",4.4,-9,0,-k*(.3+D()*.4),Math.PI/2)}if(b.repere==="faille"){for(const X of[-1,1])for(let Ne=-2;Ne>-k;Ne-=5)z("roche-lave",8+D()*3,X*(15+D()*4),-2,Ne,D()*Math.PI);for(let X=-20;X<=20;X+=8){const Ne=z("coulee",5,X,.05,-k-4,D()*Math.PI);ae("coulee",Ne,5)}}}function Lt(y){const B=Be.troncons,b=B[y],L=b.interieur,Y=L?b.t.salle||b.t.dans?3:1:4;B.forEach((k,J)=>{k.groupe.visible=Math.abs(J-y)<=Y&&(k.interieur===L||Math.abs(J-y)===1)})}function et(y,B){if(!Be||!We)return;const b=Re<0;y&&(te=b?y.distance:te+(y.distance-te)*Math.min(1,B*10)),$=!!y&&au(y);const L=K(te,$);L.i!==Re&&(Re=L.i,Se(Be.troncons[L.i].t.decor),Lt(L.i));const Y=L.cap+($?Math.PI:0);b&&(he=Y);const k=((Y-he+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;he+=Math.sign(k)*Math.min(Math.abs(k),B*2.4),be.rotation.y=-he;const[J,de]=Ce(he);be.position.copy(ft.set(-(L.x+J*yi.z),-L.y,-(L.z+de*yi.z)).applyAxisAngle(w,-he))}const w=new I(0,1,0);function M(y){return!Be||!We?0:K(Math.max(0,te+($?-1:1)*y/Xt),$).y-K(te,$).y}x.setPlaceholder("rodeur",()=>new Pt),x.setPlaceholder("mare",()=>new Pt);const H=["255, 220, 60","120, 255, 120","255, 255, 255","255, 150, 40"],re=Array.from({length:2},(y,B)=>{const b=new Pt,L=x.create("rodeur");b.add(L),b.rotation.y=-Math.PI/2,b.scale.setScalar(1.6+B%3*.5),t.add(b);const Y=Ac(b,H[B%H.length],.3+B%2*.1);return{racine:b,yeux:Y,cote:B%2?1:-1,vitesse:2.2+B%4*.9,cligne:B*1.3,age:B*.8,vie:5,depart:9,pattes:["patte-avg","patte-avd","patte-arg","patte-ard"].map(k=>L.getObjectByName(k))}}),fe=(y,B)=>{y.cote=Math.random()<.5?-1:1,y.depart=8+Math.random()*5,y.vie=3.5+Math.random()*3.5,y.age=-(20+Math.random()*30),y.racine.position.set(y.cote*y.depart,0,-12-Math.random()*16),y.racine.visible=!1};re.forEach((y,B)=>{fe(y),y.age=-(12+B*22+Math.random()*10)});function oe(y,B,b=!1){for(const L of re){if(b){L.racine.visible=!1;continue}if(L.age+=y,L.cligne+=y,L.age<0)continue;const Y=L.age/L.vie,k=Y<.2?Y/.2:Y<.65?1:1-(Y-.65)/.35,J=Y<.2||Y>=.65;L.racine.position.x=L.cote*(L.depart-(L.depart-4.6)*k),L.racine.position.z+=B;const de=L.cote>0?Math.PI+.5:-.5;L.racine.rotation.y=Y<.65?de:de+Math.PI,(Y>=1||L.racine.position.z>5)&&fe(L);const D=Math.max(0,Math.min(1,Y*5,(1-Y)*4)),z=L.cligne%3.1<.14;for(const ge of L.yeux)ge.visible=!z&&D>.02,ge.material.opacity=D;L.racine.visible=D>.02;const ae=J?Math.sin(L.cligne*14):0;L.pattes.forEach((ge,Ge)=>{ge&&(ge.rotation.z=(Ge===0||Ge===3?ae:-ae)*.8)})}}const He=new Pi(1,1,1),ve=new Map,Ue=["corps","tete","bras-g","bras-d","jambe-g","jambe-d","aile-g","aile-d","queue","patte-avg","patte-avd","patte-arg","patte-ard",...[1,2,3,4].flatMap(y=>[`patte-g${y}`,`patte-d${y}`])];function vt(y,B){const b=as[B],L=new Pt,Y=new Pt,k=x.create(B==="lutin"?zi[y%zi.length]:B);Y.add(k),L.add(Y),L.rotation.y=-Math.PI/2,L.scale.setScalar(b.echelle*Mi);const J=new Map;for(const Ge of Ue){const $e=k.getObjectByName(Ge);$e&&J.set(Ge,$e)}const de=new ti().setFromObject(L);t.add(L);const D=Kd[B],z=D?Ac(L,B==="pere-noel"?Zd:Tc,D):[],ae=[],ge=[];if(Cl(B)){const Ge=x.create(B==="golem"?"coulee":"mare");if(Ge.scale.multiplyScalar(B==="golem"?8:5.5),ae.push(Ge),B==="golem"){const $e=new Dn(new An({map:Un("255, 110, 30"),blending:sn,depthWrite:!1}));$e.scale.setScalar(16),Ge.add($e)}for(let $e=0;$e<2;$e++){const se=new Tt(He,new rn({color:B==="golem"?16747034:16722463,transparent:!0,blending:sn,depthWrite:!1,fog:!1}));se.visible=!1,ge.push(se),ae.push(se)}t.add(...ae)}return{id:y,sorte:B,app:b,racine:L,bascule:Y,parts:J,phase:y*1.7,hauteur:de.max.y+.2,etat:"vivant",t:0,sursaut:0,alt:b.altitude,sousTerre:0,materiaux:null,yeux:z,extras:ae,lasers:ge}}function _e(y){var B;t.remove(y.racine,...y.extras);for(const b of y.yeux)b.material.dispose();for(const b of y.lasers)b.material.dispose();(B=y.materiaux)==null||B.forEach(b=>b.dispose()),ve.delete(y.id)}function Fe(y){const B=new Map;return y.racine.traverse(b=>{const L=b;if(!L.isMesh)return;const Y=k=>{let J=B.get(k);return J||(J=k.clone(),J.transparent=!0,B.set(k,J)),J};L.material=Array.isArray(L.material)?L.material.map(Y):Y(L.material)}),[...B.values()]}function Ke(y,B,b,L="rode"){const Y=y.parts,k=Math.sin(y.phase),J=Math.cos(y.phase),de=(ge,Ge,$e)=>{const se=Y.get(ge);se&&(se.rotation[Ge]=$e)},D=L==="menace",z=L==="charge";if(y.etat!=="tombe"&&y.sorte!=="choix")if(y.phase+=B*(3+b*3.2)*(z?1.8:1),y.app.bipede){const ge=D?2.6:1.4;de("bras-g","z",ge+k*.1),de("bras-d","z",ge-k*.1),de("jambe-g","z",k*.55),de("jambe-d","z",-k*.55),de("tete","x",.22+J*.08),y.bascule.rotation.z=(z?-.38:-.14)+k*.03,y.bascule.rotation.x=J*.07}else{de("bras-g","z",(D?2.2:1)+k*.25),de("bras-d","z",(D?2.2:1)-k*.25),de("aile-g","x",-Math.sin(y.phase*2.2)*.9),de("aile-d","x",Math.sin(y.phase*2.2)*.9),de("patte-avg","z",k*.75),de("patte-ard","z",k*.75),de("patte-avd","z",-k*.75),de("patte-arg","z",-k*.75);for(let ge=1;ge<=4;ge++)de(`patte-g${ge}`,"y",Math.sin(y.phase*1.6+ge*1.6)*.4),de(`patte-d${ge}`,"y",Math.sin(y.phase*1.6+ge*1.6+Math.PI)*.4);de("queue","y",Math.sin(y.phase*1.4)*.5),de("tete","z",k*.06+(D?.5:0)),y.bascule.rotation.z=D?.35:z?-.2:0}let ae=y.alt;y.etat!=="tombe"&&(y.sorte==="citrouille"&&(ae+=Math.abs(k)*.55),(y.sorte==="fantome"||y.sorte==="chauve-souris")&&(ae+=Math.sin(y.phase*.7)*.18),D&&(ae+=Math.abs(Math.sin(y.phase*6))*.12),y.sorte.startsWith("potion")&&(ae+=Math.sin(y.phase*.5)*.15,y.racine.rotation.y+=B*1.8)),y.sousTerre>0&&(y.sousTerre=Math.max(0,y.sousTerre-B*3.2),ae-=y.hauteur*y.sousTerre*y.sousTerre-Math.sin((1-y.sousTerre)*Math.PI)*.5),y.racine.position.y=ae,y.sursaut>0&&(y.sursaut=Math.max(0,y.sursaut-B*6)),y.racine.scale.setScalar(y.app.echelle*Mi*(1+y.sursaut*.12))}const Je=new kr(.1,8,6),Oe=new rn({color:16769126,fog:!1}),pt=new Pi(.14,.14,.14),Qe=[],xt=[],U=new I(.45,2.05,.9);function Ie(y,B){const b=new Tt(Je,Oe);b.scale.setScalar(B?1.8:1),t.add(b);const L=y.racine.position.clone();L.y+=(y.hauteur-y.alt)*.55,Qe.push({mesh:b,de:U.clone(),vers:L,t:0,duree:B?.14:.1}),R=B?1:.45}function Q(y,B,b,L=1){for(let Y=0;Y<b;Y++){const k=new Tt(pt,new rn({color:B}));k.scale.setScalar(L),k.position.copy(y.racine.position),k.position.y+=(y.hauteur-y.alt)*(.4+Y%4*.1),t.add(k);const J=Y/b*Math.PI*2;xt.push({mesh:k,v:new I(Math.cos(J)*2.4*L,2.5+Y%3*L,Math.sin(J)*2.2+1.5),t:0})}}const ce=360,Ee=new jh(new kr(.06,5,4),new rn({color:7997968}),ce);Ee.frustumCulled=!1;const xe=new Float32Array(ce*3),nt=new Float32Array(ce*3),wt=new Float32Array(ce);let cn=0;const mt=new ot,tn=new I,Sn=new I,io=new li,hr=new li,ni=new I(0,1,0);mt.makeScale(0,0,0);for(let y=0;y<ce;y++)Ee.setMatrixAt(y,mt);t.add(Ee);const vs=40,so=new ha(1,9),fr=Array.from({length:vs},()=>{const y=new Tt(so,new rn({color:5900044,transparent:!0,depthWrite:!1}));return y.rotation.x=-Math.PI/2,y.visible=!1,t.add(y),{m:y,age:0}});let xs=0;function ro(y,B,b){const L=fr[xs++%vs];L.m.position.set(y,.03,B),L.m.scale.set(b*(.7+Math.random()*.8),b*(.7+Math.random()*.8),1),L.m.rotation.z=Math.random()*Math.PI,L.m.visible=!0,L.age=0}const Ji=y=>!(y==="fantome"||y==="squelette"||y==="citrouille"||y==="choix"||y.startsWith("potion"));function Ms(y,B,b){pr(y.racine.position.x,y.racine.position.y+(y.hauteur-y.alt)*.6,y.racine.position.z+.3,B,b)}function pr(y,B,b,L,Y){for(let k=0;k<L;k++){const J=cn++%ce,de=Math.random()*Math.PI*2,D=Math.random()**2;xe[J*3]=y+(Math.random()-.5)*.3,xe[J*3+1]=B+(Math.random()-.5)*.4,xe[J*3+2]=b,nt[J*3]=Math.cos(de)*D*3.2*Y,nt[J*3+1]=(1+Math.random()*4.2)*Y,nt[J*3+2]=(.8+Math.random()*3.2+Math.sin(de)*D*1.5)*Y,wt[J]=.5+Math.random()**3*2.2}}function La(y,B){for(let b=0;b<ce;b++){if(!wt[b])continue;const L=b*3;if(nt[L+1]=nt[L+1]-13*y,xe[L]=xe[L]+nt[L]*y,xe[L+1]=xe[L+1]+nt[L+1]*y,xe[L+2]=xe[L+2]+nt[L+2]*y+B,xe[L+1]<=.02)(wt[b]>1.1||Math.random()<.12)&&ro(xe[L],xe[L+2],.1+wt[b]*.14),wt[b]=0,mt.makeScale(0,0,0);else{Sn.set(nt[L],nt[L+1],nt[L+2]);const Y=Sn.length();hr.setFromUnitVectors(ni,Sn.divideScalar(Y||1)),tn.set(wt[b],wt[b]*(1+Math.min(2.5,Y*.25)),wt[b]),mt.compose(Sn.set(xe[L],xe[L+1],xe[L+2]),Y?hr:io,tn)}Ee.setMatrixAt(b,mt)}Ee.instanceMatrix.needsUpdate=!0;for(const b of fr)b.m.visible&&(b.age+=y,b.m.position.z+=B,b.m.material.opacity=Math.min(.85,Math.max(0,(9-b.age)/3)),(b.age>9||b.m.position.z>8)&&(b.m.visible=!1))}let bn=0,ys=0;const S=new I,N=new I,q=new kr(1,10,8),G=[],O=new Tl(16742960,0,60,1.4);t.add(O);let me=0,Te=0;function ze(y,B,b,L){for(const[Y,k]of[[16773280,.6],[16747050,1]]){const J=new Tt(q,new rn({color:Y,transparent:!0,blending:sn,depthWrite:!1,fog:!1}));J.position.set(y,B,b),t.add(J),G.push({mesh:J,t:0,taille:L*k})}for(let Y=0;Y<14;Y++){const k=new Tt(pt,new rn({color:Y%3?1710623:16752688}));k.scale.setScalar(1.5+Y%4),k.position.set(y,B,b),t.add(k);const J=Y/14*Math.PI*2;xt.push({mesh:k,v:new I(Math.cos(J)*(3+Y%5),5+Y%6,Math.sin(J)*(3+Y%4)),t:-.6})}O.position.set(y,B+2,b),me=1,Te=1,bn=Math.max(bn,.45)}let Pe=null,Xe=0;const qe=[],ke=2.4;function Mt(y,B,b,L,Y,k){const J=new Pt,de=new Pt,D=x.create(B);return de.add(D),J.add(de),J.scale.setScalar(Mi),J.position.set(b,0,L),J.visible=!1,y.add(J),{racine:J,bascule:de,parts:["jambe-g","jambe-d","bras-g","bras-d"].map(z=>D.getObjectByName(z)),depart:Y,cible:null,etat:"attend",t:0,vitesse:k,butX:b,butZ:L}}function It(y,B){const b=new Pt;t.add(b);const L=(y==="train"?["locomotive","wagon","wagon"]:["helicoptere"]).map(D=>{const z=x.create(D);return z.scale.multiplyScalar(y==="train"?4.4:4),b.add(z),z}),Y=y==="helico"?["rotor","rotor-queue"].map(D=>L[0].getObjectByName(D)).filter(D=>!!D):[],k=[0,1,2].map(D=>{const z=Mt(b,"civil",B*(8.2-D*.5),-15+D*2.6,ke+.7+D*.45,3.1-D*.3);return z.butX=B*(5.6+D*.7),z.butZ=-3-D*1.5,z}),J=k.map((D,z)=>{const ae=Mt(b,"zombie",B*(14+z),-19-z*2.2,ke+1.5+z*.3,4.4);return ae.cible=D,ae}),de=Array.from({length:4},(D,z)=>{const ae=new Dn(new An({map:Un(z%2?"255, 120, 30":"255, 190, 60"),blending:sn,depthWrite:!1}));return ae.visible=!1,b.add(ae),ae});Pe={quoi:y,cote:B,t:0,groupe:b,vehicules:L,rotors:Y,civils:k,zombies:J,flammes:de,explosions:0,fini:!1}}function Ft(y,B,b){if(y.etat==="attend"){B.t>=y.depart&&(y.etat="court",y.racine.visible=!0);return}y.t+=b;const L=Math.sin(y.t*14),Y=!!y.cible||y.etat==="mange";if(y.etat==="court"){const k=y.cible?y.cible.racine.position.x:y.butX,J=y.cible?y.cible.racine.position.z:y.butZ,de=k-y.racine.position.x,D=J-y.racine.position.z,z=Math.hypot(de,D)||1;z>.5&&(y.racine.position.x+=de/z*y.vitesse*b,y.racine.position.z+=D/z*y.vitesse*b),y.racine.rotation.y=Math.atan2(de,D)-Math.PI/2,y.bascule.rotation.z=-.25,y.parts[0]&&(y.parts[0].rotation.z=L*.9),y.parts[1]&&(y.parts[1].rotation.z=-L*.9),y.parts[2]&&(y.parts[2].rotation.z=Y?1.4:2.9+L*.2),y.parts[3]&&(y.parts[3].rotation.z=Y?1.4:2.9-L*.2),y.cible&&z<.9&&y.cible.etat==="court"?(y.cible.etat="tombe",y.cible.t=0,y.etat="mange",y.t=0,pr(y.cible.racine.position.x,1.6,y.cible.racine.position.z+B.groupe.position.z,45,1)):!y.cible&&z<=.5&&(y.racine.rotation.y+=b*4)}else y.etat==="tombe"?y.bascule.rotation.z=Math.min(Math.PI/2,y.bascule.rotation.z+b*6):(y.bascule.rotation.z=-.9+Math.sin(y.t*9)*.12,y.parts[2]&&(y.parts[2].rotation.z=.6+L*.4),y.parts[3]&&(y.parts[3].rotation.z=.6-L*.4))}function pn(y,B){for(let D=qe.length-1;D>=0;D--)qe[D].position.z+=B,qe[D].position.z>45&&(t.remove(qe[D]),qe.splice(D,1));const b=Pe,L=b&&!b.fini?-b.cote*.62:0;if(Xe+=(L-Xe)*Math.min(1,y*2.2),!b)return;b.t+=y,b.groupe.position.z+=B;const Y=Math.min(1,b.t/ke),k=1-(1-Y)*(1-Y),J=Math.min(1,Math.max(0,(b.t-ke)/.5));if(b.quoi==="train")b.vehicules.forEach((D,z)=>{D.position.set(b.cote*(9-J*(z===0?1.8:z===1?.4:-.8)),J*(z===1?.5:0),-78+k*63-z*6.8+J*z*1.2),D.rotation.set(J*(z===1?.5:0),Math.PI/2+b.cote*J*(z===0?-.55:z===1?.75:-.35),J*(z===0?.3:z===2?-.2:0))});else{const D=b.vehicules[0];D.position.set(-b.cote*20+k*b.cote*31,16-k*k*15,-55+k*40),D.rotation.set(J*.35,Y*7+Math.PI/2,(1-J)*Math.sin(b.t*9)*.35+J*.55);for(const z of b.rotors)z.rotation[z.name==="rotor"?"y":"z"]+=y*30*(1-J)}for(;b.explosions<3&&b.t>=ke+b.explosions*.8;){const D=b.vehicules[b.explosions%b.vehicules.length];ze(D.position.x+(b.explosions-1)*.8,2+b.explosions*.5,D.position.z+b.groupe.position.z,5+b.explosions),b.explosions++}b.t>ke&&b.flammes.forEach((D,z)=>{const ae=b.vehicules[z%b.vehicules.length];D.visible=!0,D.position.set(ae.position.x+Math.sin(z*2.1)*1.5,2.6+Math.sin(b.t*11+z*2)*.35+z*.3,ae.position.z+Math.cos(z*1.7)*1.5),D.scale.setScalar(4.5+Math.sin(b.t*17+z*3)*1.2)});for(const D of b.civils)Ft(D,b,y);for(const D of b.zombies)Ft(D,b,y);const de=[...b.civils,...b.zombies].filter(D=>D.etat!=="attend");for(let D=0;D<de.length;D++)for(let z=D+1;z<de.length;z++){const ae=de[D],ge=de[z];if(ae.cible===ge||ge.cible===ae)continue;const Ge=ge.racine.position.x-ae.racine.position.x,$e=ge.racine.position.z-ae.racine.position.z,se=Math.hypot(Ge,$e),X=1.5;if(se>=X)continue;const Ne=(X-se)/2,it=se>.01?Ge/se:1,De=se>.01?$e/se:0;ae.etat==="court"&&(ae.racine.position.x-=it*Ne,ae.racine.position.z-=De*Ne),ge.etat==="court"&&(ge.racine.position.x+=it*Ne,ge.racine.position.z+=De*Ne)}}function yt(){if(Pe){for(const y of Pe.zombies)y.racine.visible=!1;Pe.fini=!0,qe.push(Pe.groupe),Pe=null}}let ye=null;const kt=Math.PI/2,St=-Math.PI/2;function mn(y,B,b,L,Y,k,J,de){const D=new Pt,z=x.create(B);D.add(z),D.scale.setScalar(b),D.position.set(L,0,Y),D.rotation.y=St,t.add(D);const ae=Ac(D,k,J);for(const ge of ae)ge.visible=!1;return t.remove(D),D.rotation.y=kt,y.add(D),{racine:D,yeux:ae,delai:de,tourne:0,parts:["bras-g","bras-d","tete"].map(ge=>z.getObjectByName(ge))}}function fi(y,B){const b=new Pt;B?(b.position.set(0,B.y,B.z),B.parent.add(b)):(b.position.z=-y,t.add(b));const L=x.create("trone");L.scale.multiplyScalar(3.2),L.position.set(0,0,-20),L.rotation.y=kt,b.add(L);const Y=mn(b,"pere-noel",as["pere-noel"].echelle*Mi,0,-20.4,Zd,.55,5.4);Y.racine.position.y=-.3;const k=[[-6,-18.5,.5],[6,-18.5,-.5],[-8,-15.5,.9],[8,-15.5,-.9]].map(([D,z,ae],ge)=>{const Ge=mn(b,"renne",as.renne.echelle*Mi,D,z,Tc,.32,6.6+ge*.2);return Ge.racine.rotation.y=kt+ae,Ge.tete=Ge.parts[2],Ge}),J=[];for(let D=0;D<3;D++)for(let z=0;z<5;z++){if(D===2&&z===2)continue;const ae=D===0&&z===2;J.push(mn(b,zi[(z+D*2)%zi.length],as.lutin.echelle*Mi,(z-2)*1.9+D%2*.7,-10.5-D*2.1-z%2*.5,Tc,.2,ae?2.3:4+(z*3+D*5)%7*.17))}J.sort((D,z)=>D.delai-z.delai);const de=x.create("figurine");de.scale.multiplyScalar(1.3),de.position.set(.5,0,-1.3),b.add(de),ye={groupe:b,lutins:J,pere:Y,rennes:k,figurine:de,t:-1,bataille:!1,craque:!1}}function gn(y,B){const b=ye;if(!b)return;b.groupe.parent===t&&(b.groupe.position.z+=B),b.t>=0&&(b.t+=y);const L=b.t<1.6,Y=performance.now()/1e3,k=de=>(b.t>=de.delai&&(de.tourne=Math.min(1,de.tourne+y*2.6)),de.tourne);b.lutins.forEach((de,D)=>{const z=k(de);de.racine.rotation.y=kt-z*Math.PI,de.racine.position.y=L?Math.abs(Math.sin(Y*9+D*1.7))*.16:0;for(const ge of de.yeux)ge.visible=z>.5;const ae=z*(D===0&&b.t<4?2.8:1.4);de.parts[0]&&(de.parts[0].rotation.z=ae),de.parts[1]&&(de.parts[1].rotation.z=ae)});const J=k(b.pere);b.pere.racine.position.y=-.3+J*1.5,b.pere.racine.rotation.y=kt-J*Math.PI;for(const de of b.pere.yeux)de.visible=J>.5;b.pere.parts[0]&&(b.pere.parts[0].rotation.z=J*2.2),b.pere.parts[1]&&(b.pere.parts[1].rotation.z=J*2.2);for(const de of b.rennes){const D=k(de);de.tete&&(de.tete.rotation.y=D*Math.PI*(de.racine.rotation.y>kt?-.85:.85));for(const z of de.yeux)z.visible=D>.5}if(b.t>=1.6&&!b.craque){b.craque=!0,b.figurine.scale.y*=.25;for(let de=0;de<8;de++){const D=new Tt(pt,new rn({color:[13115434,16765498,2052e3][de%3]}));b.figurine.getWorldPosition(D.position),D.position.y+=.3,t.add(D);const z=de/8*Math.PI*2;xt.push({mesh:D,v:new I(Math.cos(z)*2,2.5+de%3,Math.sin(z)*2),t:0})}bn=Math.max(bn,.12)}}const zn=[];function Ht(y){y.forEach(([B,b],L)=>{const Y=x.create("baril");Y.scale.multiplyScalar(2.3);const k=b*Xt,J=0;if(Y.position.set(B*Jt+(L*.37%1-.5)*.5,0,-k+1.1-J),Y.rotation.y=L*1.3%3,t.add(Y),We&&be.attach(Y),zn.push({o:Y,x:Y.position.x,depart:Y.position.x,t:1,v:null}),L%3===0){const de=x.create("baril");de.scale.multiplyScalar(2.3),de.position.set(-B*Jt*.8,0,-k-1.5-J),t.add(de),We&&be.attach(de),zn.push({o:de,x:de.position.x,depart:de.position.x,t:1,v:null})}})}function ii(y,B){const b=Y=>(Y.o.getWorldPosition(S),Math.hypot(S.x-y,S.z-B));let L=zn.filter(Y=>!Y.v).sort((Y,k)=>b(Y)-b(k))[0];if(L&&t.attach(L.o),!L||b(L)>3){const Y=x.create("baril");Y.scale.multiplyScalar(2.3),t.add(Y),L={o:Y,x:y,depart:y,t:1,v:null},zn.push(L)}L.o.position.set(y,0,B+.9),L.v=new I((Math.random()-.5)*6,7,3+Math.random()*2)}function mr(y,B){for(let b=zn.length-1;b>=0;b--){const L=zn[b];if(L.o.parent!==be){if(L.o.position.z+=B,L.v)L.v.y-=16*y,L.o.position.addScaledVector(L.v,y),L.o.rotation.x+=y*7,L.o.rotation.z+=y*5,L.o.position.y<0&&(L.o.position.y=0,L.v.set(L.v.x*.5,-L.v.y*.35,L.v.z*.5),Math.abs(L.v.y)<.6&&(L.v=null,L.o.rotation.set(Math.PI/2,0,L.o.rotation.z),L.o.position.y=.4,L.t=1,L.x=L.depart=L.o.position.x));else if(L.t<1){L.t+=y*1.1;const Y=Math.min(1,Math.max(0,L.t)),k=1-(1-Y)*(1-Y);L.o.position.x=L.depart+(L.x-L.depart)*k,Y<1?(L.o.rotation.set(Math.PI/2,0,-Math.sign(L.x-L.depart)*L.t*9),L.o.position.y=.4):(L.o.rotation.set(0,b*1.3%3,0),L.o.position.y=0)}L.o.position.z>9&&(t.remove(L.o),zn.splice(b,1))}}}function En(y){for(let B=G.length-1;B>=0;B--){const b=G[B];b.t+=y;const L=b.t/.7;b.mesh.scale.setScalar(b.taille*(.2+Math.sqrt(Math.min(1,L))*.8)),b.mesh.material.opacity=Math.max(0,1-L),L>=1&&(t.remove(b.mesh),b.mesh.material.dispose(),G.splice(B,1))}me=Math.max(0,me-y*2.5),!Pe&&!qe.length&&(Te=Math.max(0,Te-y*.5)),O.intensity=me*900+Te*(55+Math.sin(performance.now()*.02)*20)}function gr(y,B,b){var ge,Ge,$e;for(const se of B)if(se.t==="tir"){const X=ve.get(se.id);X&&(Ie(X,!1),X.sursaut=1,Ji(X.sorte)&&Ms(X,9,.7))}else if(se.t==="mort"){const X=ve.get(se.id);X&&(Ie(X,!0),X.etat="touche",X.t=0)}else if(se.t==="ruse"){const X=ve.get(se.id);X&&(X.sursaut=3)}else if(se.t==="blesse"){const X=ve.get(se.id);X&&(X.sursaut=2.5,Ms(X,110,1.5))}else if(se.t==="morsure")bn=.5;else if(se.t==="surgit"){bn=.22;const X=y==null?void 0:y.ennemis.find(Ne=>Ne.id===se.id);X&&ie==="usine"&&!X.chef&&ii(X.x*Jt,-X.d)}else if(se.t==="cachettes")Ht(se.places);else if(se.t==="scenette")se.scenette.quoi==="noel"?ye&&(ye.t=0):It(se.scenette.quoi,se.scenette.cote);else if(se.t==="scenette-fin")se.scenette.quoi==="noel"?ye&&(ye.bataille=!0):yt();else if(se.t==="apparition"&&(ye!=null&&ye.bataille)){const X=y==null?void 0:y.ennemis.find(Ne=>Ne.id===se.id);if((X==null?void 0:X.sorte)==="pere-noel")ye.pere.racine.visible=!1;else if(X){const Ne=ye.lutins.filter(it=>it.racine.visible).sort((it,De)=>Math.abs(it.racine.position.x-X.x*Jt)-Math.abs(De.racine.position.x-X.x*Jt))[0];Ne&&(Ne.racine.visible=!1)}}else se.t==="vide"?V=1:se.t==="recharge"&&(V=0,R=.8);const L=y?Pl(y)*Xt:YM*.3,Y=L>0,k=y&&!y.entreVagues?y.niveau.vagues[y.vague]:void 0,J=y!=null&&y.entreVagues?y.niveau.vagues[y.vague+1]:void 0,de=(k==null?void 0:k.allure)==="fuite"&&Y,D=L*b*(de?-1:1);We?le=0:de?le=Math.min(5.5,le+b*.7):J!=null&&J.passage&&Y&&(le+=b*(J.passage==="descend"?-.55:J.passage==="monte"?.9:.25)),et(y,b),y&&!We&&(J==null?void 0:J.passage)==="perron"&&!j&&(j=x.create("manoir"),j.scale.multiplyScalar(6),j.rotation.y=-Math.PI/2,j.position.set(0,0,-(y.attente*Zn*L)-7),t.add(j)),j&&(j.position.z+=D);const z=y&&y.entreVagues&&y.vague<0&&y.phase==="jeu"?y.niveau.trajet:void 0;if(ue.visible=z==="voiture",v.visible=z==="train",T.visible=!z,D){W+=D,ys+=b*9,We||we();for(const se of ve.values())se.etat!=="vivant"&&(se.racine.position.z+=D)}if(y)for(const se of y.ennemis){let X=ve.get(se.id);if(X||(X=vt(se.id,se.sorte),ve.set(se.id,X),se.mode==="surgit"?X.sousTerre=1:se.mode==="sortie"&&(X.sursaut=3)),X.etat==="vivant"&&(X.racine.position.x=se.x*Jt,X.racine.position.z=-se.d+(se.sorte==="choix"?1.6:0),Ke(X,y.gel>0&&!se.potion?0:b,se.vitesse,se.mode),X.racine.position.y+=M(se.d),Cl(X.sorte))){X.extras[0].position.set(X.racine.position.x,.03,X.racine.position.z);const Ne=se.mode==="menace",it=se.mode==="charge";X.lasers.forEach((De,ct)=>{if(De.visible=(Ne||it)&&!!X.yeux[ct],!De.visible)return;X.yeux[ct].getWorldPosition(S),N.set(yi.x+(ct?.18:-.18)+(Ne?Math.sin(X.phase*9+ct)*.5:0),yi.y-.5,yi.z-.6);const Ot=S.distanceTo(N),Vt=it?.16+Math.abs(Math.sin(X.phase*30))*.08:.035;De.position.copy(S).lerp(N,.5),De.lookAt(N),De.scale.set(Vt,Vt,Ot),De.material.opacity=it?.95:.55});for(const De of X.yeux)De.scale.setScalar(Kd[X.sorte]*(it?2.4:Ne?1.6:1)/(X.app.echelle*Mi))}}for(const se of[...ve.values()]){if(se.etat==="vivant"){(!y||!y.ennemis.some(De=>De.id===se.id))&&_e(se);continue}se.t+=b;for(const De of se.yeux)De.visible=!1;for(const De of se.lasers)De.visible=!1;if(se.etat==="touche"){if(Ke(se,b,0),se.t>=.14){se.etat="tombe",se.t=0;const De=se.app.echelle>1.5;Ji(se.sorte)?Ms(se,De?140:55,De?1.6:1.1):Q(se,se.app.couleur,9,1)}continue}const X=Math.min(1,se.t/.45),Ne=1-(1-X)*(1-X),it=X>=1?Math.max(0,Math.sin(Math.min(1,(se.t-.45)/.25)*Math.PI))*.08:0;if(se.app.bipede?(se.bascule.rotation.z=-.14+(Math.PI/2+.14)*Ne-it,se.bascule.rotation.x=0):(se.bascule.rotation.z=0,se.bascule.rotation.x=Math.PI/2*Ne-it),se.alt=se.app.altitude*(1-Ne),Ke(se,b,0),se.t>.45+qd){se.materiaux??(se.materiaux=Fe(se));const De=Math.max(0,1-(se.t-.45-qd)/$M);for(const ct of se.materiaux)ct.opacity=De;De<=0&&_e(se)}}for(let se=Qe.length-1;se>=0;se--){const X=Qe[se];X.t+=b,X.mesh.position.lerpVectors(X.de,X.vers,Math.min(1,X.t/X.duree)),X.t>=X.duree&&(t.remove(X.mesh),Qe.splice(se,1))}for(let se=xt.length-1;se>=0;se--){const X=xt[se];X.t+=b,X.v.y-=12*b,X.mesh.position.addScaledVector(X.v,b),X.mesh.rotation.x+=b*9,X.mesh.rotation.y+=b*7,(X.t>.9||X.mesh.position.y<0)&&(t.remove(X.mesh),X.mesh.material.dispose(),xt.splice(se,1))}La(b,D),oe(b,D,We&&!!((ge=Be==null?void 0:Be.troncons[Re])!=null&&ge.interieur)),pn(b,D),y&&!Be&&y.phase==="jeu"&&y.entreVagues&&!ye&&(($e=(Ge=y.niveau.vagues[y.vague+1])==null?void 0:Ge.scenette)==null?void 0:$e.quoi)==="noel"&&fi(y.attente*Zn*Pl(y)*Xt),gn(b,D),mr(b,D),En(b);const ae=(y==null?void 0:y.phase)==="perdu";bn=Math.max(0,bn-b),s.position.set(yi.x+Math.sin(bn*70)*bn*.5+(Y?Math.sin(ys*.5)*.05:0),yi.y+le+Math.cos(bn*55)*bn*.3+(Y?Math.abs(Math.sin(ys))*.09:0)-(ae?1.6:0),yi.z),s.quaternion.copy(r),Xe&&s.rotateOnWorldAxis(ni,Xe),ae&&s.rotateZ(.5),R=Math.max(0,R-b*7),T.position.set(P.x,P.y-(V?.28:0)+(Y?Math.sin(ys)*.02:0),P.z+R*.12),T.rotation.x=R*.22-(V?.5:0),(!y||y.phase!=="jeu"||y.balles>0)&&(V=0)}function oo(){e.resize();const y=n.clientWidth||800,B=n.clientHeight||600;s.aspect=y/B,s.fov=s.aspect<1.2?74:62,s.updateProjectionMatrix()}return oo(),Se("village"),{maj:gr,rendre:()=>i.render(t,s),ecran(y){const B=ve.get(y);return!B||B.etat!=="vivant"||(S.set(B.racine.position.x,B.racine.position.y+B.hauteur,B.racine.position.z).project(s),S.z>1||S.z<-1)?null:{x:(S.x*.5+.5)*n.clientWidth,y:(-S.y*.5+.5)*n.clientHeight}},decor:Se,plan(y){ye&&(ye.groupe.removeFromParent(),ye=null),y?Ye(y):(C(),We=!1)},activerPlan(y){We=y&&!!Be,be.visible=We,Re=-1,We||Se(ie)},vider(){for(const y of[...ve.values()])_e(y);Pe&&(t.remove(Pe.groupe),Pe=null),ye&&(ye.groupe.removeFromParent(),ye=null);for(const y of qe.splice(0))t.remove(y);for(const y of zn.splice(0))y.o.removeFromParent();for(const y of G.splice(0))t.remove(y.mesh);Xe=0,Te=0,me=0},redimensionner:oo}}const cu="nuitclavier.scores",QM=[cu,"nuitclavier.rythme","nuitclavier.son"],hf=30,wc=()=>({reussis:[],meilleurs:{},parties:[]}),Dr=n=>typeof n=="number"&&Number.isFinite(n);function ey(n){try{const e=JSON.parse(n.lire(cu)??"null");if(!e||typeof e!="object")return wc();const t=wc();if(Array.isArray(e.reussis)&&(t.reussis=e.reussis.filter(i=>typeof i=="string")),e.meilleurs&&typeof e.meilleurs=="object")for(const[i,s]of Object.entries(e.meilleurs))s&&Dr(s.score)&&Dr(s.mpm)&&Dr(s.precision)&&(t.meilleurs[i]={score:s.score,mpm:s.mpm,precision:s.precision,date:String(s.date??"")});return Array.isArray(e.parties)&&(t.parties=e.parties.filter(i=>i&&Dr(i.score)&&Dr(i.mpm)&&typeof i.niveau=="string").slice(-hf)),t}catch{return wc()}}function ty(n,e,t,i,s,r){const o=n.meilleurs[e]??null,a=s.score>((o==null?void 0:o.score)??0),c=s.mots>=5&&s.mpm>((o==null?void 0:o.mpm)??0),l={date:r,niveau:e,rythme:t,gagne:i,score:s.score,mpm:s.mpm,motsParSeconde:s.motsParSeconde,precision:s.precision,mots:s.mots};return{sauvegarde:{reussis:i&&!n.reussis.includes(e)?[...n.reussis,e]:n.reussis,meilleurs:{...n.meilleurs,[e]:{score:Math.max(s.score,(o==null?void 0:o.score)??0),mpm:c?s.mpm:(o==null?void 0:o.mpm)??0,precision:a?s.precision:(o==null?void 0:o.precision)??s.precision,date:a||c?r:(o==null?void 0:o.date)??r}},parties:[...n.parties,l].slice(-hf)},recordScore:a,recordVitesse:c,ancien:o}}function ny(n,e){n.ecrire(cu,JSON.stringify(e))}function iy(n,e,t){const i=e.indexOf(t);return i===0||i>0&&n.reussis.includes(e[i-1])}const ff="nuitclavier.son";let oi=null,ps=null,eo=!1;try{eo=localStorage.getItem(ff)==="non"}catch{}const Jo=()=>eo;function sy(n){eo=n;try{localStorage.setItem(ff,n?"non":"oui")}catch{}}function Ki(){if(eo)return null;try{if(oi??(oi=new AudioContext),oi.state==="suspended"&&oi.resume(),!ps){ps=oi.createBuffer(1,oi.sampleRate*.5,oi.sampleRate);const n=ps.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}return oi}catch{return null}}function nn(n,e,t,i=0){const s=Ki();if(!s||!ps)return;const r=s.currentTime+i,o=s.createBufferSource();o.buffer=ps;const a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(Math.max(80,e/8),r+n);const c=s.createGain();c.gain.setValueAtTime(t,r),c.gain.exponentialRampToValueAtTime(.001,r+n),o.connect(a).connect(c).connect(s.destination),o.start(r),o.stop(r+n+.02)}function Ut(n,e,t,i,s="square",r=0){const o=Ki();if(!o)return;const a=o.currentTime+r,c=o.createOscillator();c.type=s,c.frequency.setValueAtTime(n,a),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+t);const l=o.createGain();l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(l).connect(o.destination),c.start(a),c.stop(a+t+.02)}let Rc=null;function ry(n){if(Rc)return Rc;const e=n.createWaveShaper(),t=new Float32Array(1024);for(let s=0;s<t.length;s++){const r=s/(t.length-1)*2-1;t[s]=Math.tanh(r*3.5)}e.curve=t;const i=n.createDynamicsCompressor();return i.threshold.value=-18,i.ratio.value=8,i.attack.value=.001,i.release.value=.12,e.connect(i).connect(n.destination),Rc=e,e}function Jd(n){const e=Ki();if(!e||!ps)return;const t=e.currentTime,i=ry(e),s=(a,c,l,u,d,h=.7)=>{const f=e.createBufferSource();f.buffer=ps,f.playbackRate.value=.8+Math.random()*.4;const g=e.createBiquadFilter();g.type=a,g.Q.value=h,g.frequency.setValueAtTime(c,t),g.frequency.exponentialRampToValueAtTime(l,t+u);const _=e.createGain();_.gain.setValueAtTime(d,t),_.gain.exponentialRampToValueAtTime(.001,t+u),f.connect(g).connect(_).connect(i),f.start(t,Math.random()*.2),f.stop(t+u+.02)};s("highpass",2500,1200,.035,1.6),s("bandpass",1400,350,.11+n*.14,1.1,.9),s("lowpass",900,120,.25+n*.45,.35+n*.35);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(170-n*40,t),r.frequency.exponentialRampToValueAtTime(38,t+.1+n*.12);const o=e.createGain();o.gain.setValueAtTime(.9+n*.5,t),o.gain.exponentialRampToValueAtTime(.001,t+.12+n*.16),r.connect(o).connect(i),r.start(t),r.stop(t+.35)}const to=new Map;let Il=!1;function Dl(n){Il||(Il=!0,(async()=>{try{const e=await(await fetch("./assets/sons/sons.json")).json();await Promise.all(Object.entries(e).map(async([t,i])=>{const s=await(await fetch(`./assets/sons/${i}`)).arrayBuffer();to.set(t,await n.decodeAudioData(s))}))}catch{}})())}function jt(n,e,t,i=0,s=0,r=!1){const o=Ki(),a=to.get(n);if(!o||!a)return!1;const c=o.currentTime+s,l=o.createBufferSource();l.buffer=a,l.playbackRate.value=t*(.94+Math.random()*.12);const u=o.createGain();u.gain.setValueAtTime(e,c),i&&(u.gain.setValueAtTime(e,c+i*.5),u.gain.exponentialRampToValueAtTime(.001,c+i));let d=l;if(r){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=2200,l.connect(h),d=h}return d.connect(u).connect(o.destination),l.start(c),i&&l.stop(c+i+.02),!0}const oy=n=>440*2**((n-69)/12);function ay(){const n=Ki();if(!n)return;const e=n.createBiquadFilter();e.type="lowpass",e.frequency.value=850;const t=n.createGain();t.gain.value=.055;const i=n.createDelay(1);i.delayTime.value=.37;const s=n.createGain();s.gain.value=.5,e.connect(t).connect(n.destination),t.connect(i).connect(s).connect(i),s.connect(n.destination);let r=n.currentTime+.1;const o=(c,l,u)=>{for(const[d,h]of[[.5,.3],[1,.55],[2,.3],[3,.12],[4,.07]]){const f=n.createOscillator();f.frequency.value=oy(c)*d;const g=n.createGain();g.gain.setValueAtTime(1e-4,l),g.gain.exponentialRampToValueAtTime(h,l+.03),g.gain.setValueAtTime(h,l+u),g.gain.exponentialRampToValueAtTime(1e-4,l+u+.25),f.connect(g).connect(e),f.start(l),f.stop(l+u+.3)}},a=(c,l)=>{for(const[u,d]of c)o(u,r,d),r+=d;r+=l};a([[81,.13],[79,.13],[81,1.3]],.3),a([[79,.11],[77,.11],[76,.11],[74,.11],[73,.7],[74,1.3]],.6),a([[69,.13],[67,.13],[69,1.2]],.3),a([[64,.16],[65,.16],[61,.65],[62,1.3]],.6),a([[57,.13],[55,.13],[57,1.2]],.3),a([[55,.11],[53,.11],[52,.11],[50,.11],[49,.7],[50,1.3]],.5),o(38,r,6.4),[49,52,55,58,61,64].forEach((c,l)=>o(c,r+.5+l*.36,3.4-l*.36)),[50,54,57,62].forEach(c=>o(c,r+4.2,2.4))}const Qd=["chouette","loup","corbeau","orgue","hyene","chouette","ours","corbeau","loup","orgue"],cy={chien:["chien",.55,1,1.6],cochon:["cochon",.6,1,1.8],"chauve-souris":["chauve-souris",.45,1,1.1],loup:["ours",.45,1.5,1.5],ours:["ours",.7,1,2.4],hyene:["hyene",.8,.85,1.2],poulpe:["ours",.8,.5,3],golem:["ours",.55,.7,3],lutin:["rire-mauvais",.5,1.7,1.3],renne:["ours",.6,1.25,1.6],"pere-noel":["hohoho",1.2,.58,2.6],geant:["ours",.85,.8,2.8],momie:["ours",.8,.62,3]};let Ur=null,ly=0,Ho=null;function eh(n){const e=oi;if(Ho&&e){const r=Ho;Ho=null,r.gain.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>{try{r.src.stop()}catch{}},1500)}const t=to.get("grillons");if(!n||!e||eo||!t)return;const i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createGain();s.gain.setValueAtTime(0,e.currentTime),s.gain.linearRampToValueAtTime(.16,e.currentTime+2),i.connect(s).connect(e.destination),i.start(),Ho={src:i,gain:s}}function pf(n){if(Ur&&(clearTimeout(Ur),Ur=null),eh(!1),!n)return;let e=0;const t=()=>{Ur!==null&&(to.has("grillons")?eh(!0):e++<20&&setTimeout(t,500))};setTimeout(t,300);const i=s=>{Ur=setTimeout(()=>{const r=Qd[ly++%Qd.length];r==="orgue"?ay():r==="hyene"?jt("hyene",.3,.8,0,0,!0):r==="ours"?jt("ours",.22,.9,3.5,0,!0):jt(r,r==="loup"?.3:.22,1,r==="loup"?10:0,0,!0),i(11e3+Math.random()*13e3)},s)};i(5e3)}async function uy(n){try{oi??(oi=new AudioContext);const e=Object.entries(await(await fetch("./assets/sons/sons.json")).json());let t=0;await Promise.all(e.map(async([i,s])=>{try{to.set(i,await oi.decodeAudioData(await(await fetch(`./assets/sons/${s}`)).arrayBuffer()))}catch{}n(++t,e.length)})),Il=!0}catch{}}function mf(){const n=Ki();n&&Dl(n)}const dt={tir(){const n=Ki();n&&Dl(n),jt("tir",.18,1.2,.35)||Jd(.15)},coup(){const n=Ki();n&&Dl(n),!jt("coup",1,1)&&!jt("tir",1,.85)&&Jd(1)},faute(){const n=jt("clic",2.6,1,.3);n&&jt("clic",2.4,1.08,.3,.15);for(const e of n?[0,.15]:[0,.11])nn(.018,7e3,.5,e),Ut(2400,1500,.02,.12,"square",e)},vide(){dt.faute()},recharge(){nn(.05,5e3,.3),nn(.07,2500,.35,.14),Ut(300,600,.08,.12,"triangle",.14)},cri(n,e=!1){const t=cy[n];return!!t&&jt(t[0],t[1]*(e?.5:1),t[2],t[3])},menace(){Ut(110,70,.4,.18,"sawtooth")},rires(n){jt("rires",.55,1.2,n),jt("rires",.4,1.5,Math.max(.5,n-.4),.4),jt("rire-mauvais",.35,1.45,n,.2);for(let e=.3;e<n-.8;e+=2.3)jt("hohoho",1,.62,0,e)},hohoho(n=0){jt("hohoho",1.2,.58,0,n)},pereNoel(n=0){jt("hohoho",1.3,.58,0,n),jt("rire-mauvais",1,.62,5,n+2.1)},grince(n=6){jt("escalier",.9,1,n)},crac(n=0){nn(.05,6e3,.7,n),Ut(1500,400,.05,.25,"square",n),nn(.03,3e3,.4,n+.07)},hurle(n=0){jt("cri",1,1.3,0,n)},gronde(n=0){jt("rire-mauvais",.9,.55,4,n),Ut(70,38,1.6,.4,"sawtooth",n)},voiture(){Ut(55,110,2.2,.16,"sawtooth"),Ut(110,96,6.5,.12,"sawtooth",2.2),nn(8.5,500,.1)},wagon(){nn(8.8,380,.14);for(let n=.3;n<8.6;n+=.62)nn(.05,1600,.22,n),nn(.05,1300,.18,n+.13)},explosion(n=0){jt("tir",1,.38,0,n),nn(1.2,500,.6,n),Ut(70,28,.9,.5,"sine",n)},train(){for(let n=0;n<12;n++)nn(.22,300+n*40,.12+n*.03,n*.19);Ut(880,860,.9,.14,"square",.6),Ut(1108,1090,.9,.1,"square",.6),nn(.9,5e3,.35,2.1)},helico(){for(let n=0;n<26;n++)nn(.07,420,.3,n*.085+(n>16?(n-16)*.012:0));Ut(520,200,2.2,.08,"sawtooth",.2)},laser(){Ut(220,2400,1.5,.13,"sawtooth"),Ut(330,3200,1.5,.08,"square"),Ut(2600,300,.5,.25,"sawtooth",1.5),nn(.4,6e3,.3,1.5)},surgit(){Ut(180,950,.28,.3,"sawtooth"),Ut(190,1010,.3,.2,"square"),nn(.3,4e3,.3)},potion(){[520,660,880].forEach((n,e)=>Ut(n,n*1.02,.14,.15,"sine",e*.08))},morsure(){nn(.3,900,.5),Ut(240,60,.35,.3,"sawtooth")},blesse(){nn(.3,1500,.5),Ut(90,40,.45,.4,"sawtooth")},juste(){Ut(520,520,.09,.16,"triangle"),Ut(780,780,.14,.16,"triangle",.09)},faux(){Ut(200,90,.4,.25,"sawtooth")},vague(){Ut(196,196,.18,.14,"triangle"),Ut(147,147,.3,.14,"triangle",.18)},gagne(){[392,494,587,784].forEach((n,e)=>Ut(n,n,.2,.16,"triangle",e*.14))},perdu(){[294,247,196,131].forEach((n,e)=>Ut(n,n*.97,.3,.18,"sawtooth",e*.22))}},dy=400;class hy{constructor(e,t){Tn(this,"debut");Tn(this,"clics",0);Tn(this,"touches",0);Tn(this,"defils",0);Tn(this,"dernierDefil",-1/0);Tn(this,"distance",0);Tn(this,"devant");Tn(this,"devantDepuis");Tn(this,"tempsDevant",0);this.debut=e,this.devant=t,this.devantDepuis=e}clic(){this.clics++}touche(){this.touches++}defil(e){e-this.dernierDefil>dy&&this.defils++,this.dernierDefil=e}souris(e,t,i){i>0&&(this.distance+=Math.hypot(e,t)/i)}premierPlan(e,t){e!==this.devant&&(this.devant&&(this.tempsDevant+=t-this.devantDepuis),this.devant=e,this.devantDepuis=t)}relever(e){const t=this.tempsDevant+(this.devant?e-Math.max(this.devantDepuis,this.debut):0),i={clics:this.clics,touches:this.touches,defil:this.defils,souris:Math.round(this.distance*100)/100,premier:Math.min(60,Math.round(t/100)/10)};return this.debut=e,this.devantDepuis=e,this.clics=this.touches=this.defils=0,this.distance=0,this.tempsDevant=0,i}}const fy=(n,e)=>e?Math.round(100*n/e):0,Gs=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function py(n,e="#1f5fbf"){const t=Math.min(...n.map(h=>h[0])),i=Math.max(...n.map(h=>h[1])),s=560,r=90,o=20,a=70,c=10,l=h=>c+(h-t)/(i-t||1)*(s-2*c);let u="",d="";for(const[h,f,g]of n){const _=g?o:a;u+=`${u?"L":"M"}${l(h).toFixed(1)},${_} L${l(f).toFixed(1)},${_} `,d+=`<line x1="${l(h).toFixed(1)}" y1="8" x2="${l(h).toFixed(1)}" y2="${r-8}" stroke="#bbb" stroke-dasharray="3 3"/><text x="${((l(h)+l(f))/2).toFixed(1)}" y="${r-2}" text-anchor="middle" font-size="13" fill="#555">${g}</text>`}return`<svg viewBox="0 0 ${s} ${r+6}" width="100%" style="max-width:${s}px;display:block;margin:8px auto" role="img" aria-label="${Gs("Chronogramme : "+n.map(h=>h[2]).join(" "))}">`+d+`<path d="${u}" fill="none" stroke="${e}" stroke-width="4" stroke-linejoin="round"/></svg>`}const my="ABCDEFGH",th="#1e7a3c",Cc="#2d5d8a";function gy(n,e){var o;const t=((o=n.votes)==null?void 0:o.reduce((a,c)=>a+c,0))??0,i=n.question.choix.map((a,c)=>{var x,T;const l=n.montre&&c===n.bonne,u=n.montre&&c!==n.bonne,d=n.moi===c,h=((x=n.votes)==null?void 0:x[c])??0,f=fy(h,t),g=l?th:d?Cc:"#c9c2b4",_=n.montre?`linear-gradient(90deg,${l?"rgba(30,122,60,.22)":"rgba(178,58,46,.14)"} ${f}%,#fff ${f}%)`:d?"#e3edf7":"#fff",p=[d?`<span style="background:${Cc};color:#fff;border-radius:6px;padding:1px 7px;font-size:13px">${n.montre?"ta réponse":"ton choix"}</span>`:"",l?`<span style="color:${th};font-weight:700">✓ bonne réponse</span>`:"",n.montre?`<span style="margin-left:auto;font-weight:700;white-space:nowrap">${h} élève${h>1?"s":""} · ${f} %</span>`:""].join(" "),m=n.montre&&((T=n.pourquoi)!=null&&T[c])?`<div style="margin-top:6px;font-size:15px;color:${u?"#5a3a36":"#1d4a2c"}">${Gs(n.pourquoi[c])}</div>`:"",A=n.montre?"div":"button";return`<${A} ${A==="button"?`type="button" data-choix="${c}"`:""} style="display:block;width:100%;text-align:left;margin:8px 0;padding:10px 14px;border:3px solid ${g};border-radius:10px;background:${_};color:#222;font:inherit;${A==="button"?"cursor:pointer;":""}"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><strong style="font-size:18px">${my[c]}</strong><span style="flex:1 1 60%">${Gs(a)}</span>${p}</div>${m}</${A}>`}).join(""),s=`${n.repondu} élève${n.repondu>1?"s ont":" a"} répondu sur ${n.presents} connecté${n.presents>1?"s":""}`,r=n.montre?`${t} réponse${t>1?"s":""}. On en parle ensemble ; le professeur passera ensuite à la suite.`:(n.moi!==void 0&&n.moi>=0?"Réponse envoyée. Tu peux encore changer d'avis jusqu'à ce que le professeur montre les réponses.":"Choisis ta réponse : personne ne verra ton nom, seulement combien d'élèves ont pris chaque choix.")+` <span style="color:#666">(${s})</span>`;return`<div style="font-size:14px;color:#666;letter-spacing:.02em">CORRECTION COLLECTIVE · ${Gs(n.titre)} · question ${n.rang+1} sur ${n.total}</div>`+(n.question.notion?`<div style="font-size:14px;color:${Cc};margin-top:2px">Notion : ${Gs(n.question.notion)}</div>`:"")+`<h2 style="font-size:22px;line-height:1.3;margin:10px 0">${Gs(n.question.enonce)}</h2>`+(n.question.signal?py(n.question.signal):"")+i+`<p style="margin:12px 0 0;font-size:15px">${r}</p>`}const Si=1,Ul={pseudo:20,journal:50,reponse:500},_y=1e4,Nl={attendVisa:"attend-visa",lu:"lu",document:"document"},vy=25e3,xy=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),My=4e4;function yy(n,e=My){if(n.length>e)return null;try{const t=JSON.parse(n);return xy(t)?t:null}catch{return null}}function Sy(n){const e=yy(n,1/0);return!e||typeof e.t!="string"||typeof e.v!="number"?null:e}const gf={texte:1e3,image:6e5},by=1600;async function _f(n){let e,t,i;if(n instanceof Blob){const r=await createImageBitmap(n);e=r,t=r.width,i=r.height}else e=n,t=n.videoWidth,i=n.videoHeight;if(!t||!i)throw new Error("Image vide.");let s=Math.min(by,Math.max(t,i));for(let r=0;r<8;r++){const o=s/Math.max(t,i),a=document.createElement("canvas");a.width=Math.max(1,Math.round(t*o)),a.height=Math.max(1,Math.round(i*o));const c=a.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,a.width,a.height),c.drawImage(e,0,0,a.width,a.height);const l=a.toDataURL("image/jpeg",r<2?.82:.7);if(l.length<=gf.image)return l;s=Math.round(s*.75)}throw new Error("Image trop grande.")}function Ey(n){var e;for(const t of((e=n.clipboardData)==null?void 0:e.items)??[])if(t.kind==="file"&&t.type.startsWith("image/"))return t.getAsFile();return null}const Ty=()=>{var n;return typeof navigator<"u"&&!!((n=navigator.mediaDevices)!=null&&n.getDisplayMedia)};async function Ay(){const n={video:{displaySurface:"browser"},audio:!1,preferCurrentTab:!0,selfBrowserSurface:"include"},e=await navigator.mediaDevices.getDisplayMedia(n);try{const t=document.createElement("video");return t.muted=!0,t.srcObject=e,await t.play(),await new Promise(i=>setTimeout(i,300)),await _f(t)}finally{for(const t of e.getTracks())t.stop()}}const cs="#2d5d8a",wy='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-4 4v-4H4z"/><path d="M8 9h8M8 12h5" stroke-linecap="round"/></svg>',Ry=12e3;function Cy(){if(document.getElementById("dlm-chat-style"))return;const n=document.createElement("style");n.id="dlm-chat-style",n.textContent=`@keyframes dlm-chat-secoue{0%,100%{transform:rotate(0)}15%{transform:rotate(-16deg) scale(1.12)}30%{transform:rotate(14deg) scale(1.12)}45%{transform:rotate(-10deg)}60%{transform:rotate(8deg)}75%{transform:rotate(-4deg)}}
.dlm-chat-secoue{animation:dlm-chat-secoue .7s ease-in-out 2}
@media (prefers-reduced-motion:reduce){.dlm-chat-secoue{animation:none;outline:4px solid #e0a030}}
#dlm-chat-bouton:focus-visible,#dlm-chat button:focus-visible,#dlm-chat textarea:focus-visible{outline:3px solid #e0a030;outline-offset:2px}`,document.head.appendChild(n)}const Py=n=>new Date(n).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});function Nt(n,e,t){const i=document.createElement(n);return i.style.cssText=e,t!==void 0&&(i.textContent=t),i}function dn(n,e){n.style.display=e?n.dataset.affichage??"":"none"}function Ly(n){const e=Nt("div","position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:16px;box-sizing:border-box"),t=Nt("img","max-width:100%;max-height:100%;object-fit:contain;background:#fff;border-radius:4px");t.src=n,t.alt="Image du chat en grand",e.appendChild(t);const i=()=>{e.remove(),removeEventListener("keydown",s,!0)},s=r=>{r.key==="Escape"&&(r.stopPropagation(),i())};e.onclick=i,addEventListener("keydown",s,!0),document.body.appendChild(e)}function Iy(n,e,t){Cy();const i="dlm.suivi.chatvu."+e;let s=Number(t.lire(i))||0,r=[],o=!1,a=null,c=0,l=!1;const u=Nt("button",`position:fixed;right:16px;bottom:64px;z-index:99990;width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:${cs};color:#fff;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:0`);u.id="dlm-chat-bouton",u.type="button",u.dataset.affichage="flex",dn(u,!1),u.innerHTML=wy,u.title="Discussion de la classe",u.setAttribute("aria-label","Discussion de la classe");const d=Nt("span","position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;border-radius:11px;background:#c0392b;color:#fff;font:700 13px/22px system-ui,sans-serif;text-align:center;padding:0 5px;box-sizing:border-box;border:2px solid #fff");dn(d,!1),u.appendChild(d);const h=Nt("section","position:fixed;right:16px;bottom:132px;z-index:99991;width:min(380px,calc(100vw - 32px));height:min(520px,calc(100vh - 150px));display:flex;flex-direction:column;background:#fbf8f1;color:#222;border:3px solid "+cs+";border-radius:14px;box-shadow:0 10px 36px rgba(0,0,0,.4);font:15px/1.4 system-ui,sans-serif;overflow:hidden");h.id="dlm-chat",h.dataset.affichage="flex",dn(h,!1),h.setAttribute("aria-label","Discussion de la classe");const f=Nt("div",`display:flex;align-items:center;gap:8px;padding:10px 12px;background:${cs};color:#fff`),g=Nt("strong","flex:1","Discussion de la classe"),_=Nt("button","border:0;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 4px","×");_.type="button",_.setAttribute("aria-label","Fermer la discussion"),f.append(g,_);const p=Nt("div","flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px");p.setAttribute("role","log");const m=Nt("p","margin:auto 0;color:#6c675d;text-align:center;font-size:14px","Écris ici, ou envoie une capture de ton écran. Toute la classe et le professeur voient tes messages."),A=Nt("form","display:grid;gap:6px;padding:10px 12px;border-top:1px solid #d6cfbf;background:#f4efe4"),x=Nt("div","display:flex;align-items:center;gap:8px;font-size:13px");x.dataset.affichage="flex",dn(x,!1);const T=Nt("img","max-height:60px;max-width:120px;border:1px solid #aaa;border-radius:4px");T.alt="Image prête à partir";const F=Nt("button","border:1px solid #999;background:#fff;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:13px","Retirer l'image");F.type="button",x.append(T,F);const P=Nt("textarea","box-sizing:border-box;width:100%;resize:none;font:15px system-ui,sans-serif;padding:6px 8px;border:2px solid #888;border-radius:8px;background:#fff;color:#222");P.rows=2,P.maxLength=1e3,P.placeholder="Écris à la classe (Ctrl+V colle une capture)",P.setAttribute("aria-label","Message à la classe");const R=Nt("div","display:flex;flex-wrap:wrap;gap:6px"),V=`font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:6px;border:2px solid ${cs};background:#fff;color:${cs};cursor:pointer`,ue=Nt("button",V,"Capturer mon écran");ue.type="button",Ty()||dn(ue,!1);const v=Nt("button",V,"Joindre une image");v.type="button";const E=Nt("input","display:none");E.type="file",E.accept="image/*";const ee=Nt("button",`margin-left:auto;font:700 14px system-ui,sans-serif;padding:6px 14px;border:0;border-radius:6px;background:${cs};color:#fff;cursor:pointer`,"Envoyer");R.append(ue,v,E,ee);const W=Nt("p","margin:0;font-size:13px;color:#b8442b;min-height:0");W.setAttribute("role","status"),A.append(x,P,R,W),h.append(f,p,A);for(const $ of["keydown","keyup","keypress","pointerdown","mousedown","click","wheel","touchstart"])h.addEventListener($,Ce=>Ce.stopPropagation());u.addEventListener("pointerdown",$=>$.stopPropagation());const ie=$=>$.de!==n.moi();function ne(){return r.filter($=>ie($)&&$.ts>s)}const j=()=>ne().some($=>$.de==="prof");function le(){const $=r.filter(ie).pop();$&&$.ts>s&&(s=$.ts,t.ecrire(i,String(s))),dn(d,!1)}function Z(){u.classList.remove("dlm-chat-secoue"),u.offsetWidth,u.classList.add("dlm-chat-secoue")}function we(){const $=ne().length;d.textContent=$>9?"9+":String($),dn(d,$>0&&!o),u.title=$?`${$} nouveau${$>1?"x":""} message${$>1?"s":""}`:"Discussion de la classe"}function Se($){const Ce=$.de==="prof",Ve=$.de===n.moi(),K=Nt("div",`max-width:85%;align-self:${Ve?"flex-end":"flex-start"};background:${Ce?"#fff8dc":Ve?"#dbe8f5":"#f1eee6"};border:2px solid ${Ce?cs:Ve?"#9fb9d3":"#cfc9bb"};border-radius:12px;padding:6px 10px;display:grid;gap:4px`),C=Nt("div","font-size:12px;color:#6c675d",`${Ce?"Professeur"+($.a==="tous"?"":", à toi"):Ve?"Toi":$.pseudo} · ${Py($.ts)}`);if(K.appendChild(C),$.texte){const Ye=Nt("div","white-space:pre-wrap;overflow-wrap:anywhere");Ye.textContent=$.texte,K.appendChild(Ye)}if($.image){const Ye=Nt("img","max-width:100%;max-height:180px;border-radius:6px;cursor:zoom-in;justify-self:start");Ye.src=$.image,Ye.alt=Ce?"Image du professeur":Ve?"Ta capture":"Capture de "+$.pseudo,Ye.onclick=()=>Ly($.image),Ye.onload=()=>{p.scrollTop=p.scrollHeight},K.appendChild(Ye)}else $.imageRetiree&&K.appendChild(Nt("div","font-size:12px;font-style:italic;color:#6c675d","(image plus disponible)"));return K}function be(){p.replaceChildren(...r.length?r.map(Se):[m]),p.scrollTop=p.scrollHeight}function Be(){var Ce;const $=n.etat()==="connecte";$&&(dn(u,!0),l=!0),ee.disabled=ue.disabled=v.disabled=!$,!$&&l?W.textContent="Pas connecté au suivi : ton message ne peut pas partir pour l'instant.":(Ce=W.textContent)!=null&&Ce.startsWith("Pas connecté")&&(W.textContent="")}function We($){o=$,dn(h,$),u.setAttribute("aria-expanded",String($)),$&&(le(),be(),P.focus()),we()}function te($){a=$,T.src=$,dn(x,!0),W.textContent=""}async function he($){W.textContent="";try{te(await _f($))}catch{W.textContent="Cette image ne peut pas être lue."}}u.onclick=()=>We(!o),_.onclick=()=>We(!1),F.onclick=()=>{a=null,dn(x,!1)},v.onclick=()=>E.click(),E.onchange=()=>{var Ce;const $=(Ce=E.files)==null?void 0:Ce[0];E.value="",$&&he($)},P.addEventListener("paste",$=>{const Ce=Ey($);Ce&&($.preventDefault(),he(Ce))}),P.addEventListener("keydown",$=>{$.key==="Enter"&&!$.shiftKey&&($.preventDefault(),A.requestSubmit()),$.key==="Escape"&&We(!1)}),ue.onclick=async()=>{W.textContent="",dn(h,!1),dn(u,!1);try{te(await Ay())}catch{W.textContent="Capture annulée."}finally{dn(u,!0),dn(h,o),P.focus()}},A.addEventListener("submit",$=>{$.preventDefault();const Ce=P.value.trim();if(!Ce&&!a){P.focus();return}if(Date.now()<c){W.textContent="Attends quelques secondes avant d'envoyer encore.";return}if(!n.chat({...Ce?{texte:Ce}:{},...a?{image:a}:{}})){Be();return}c=Date.now()+(a?3e3:1e3),P.value="",a=null,dn(x,!1),W.textContent=""}),n.surEtat(Be),n.surChat(($,Ce)=>{r=$,o&&(le(),be()),we(),(Ce?Ce.de==="prof"&&!o:j())&&Z()}),setInterval(()=>{!o&&l&&j()&&Z()},Ry);const Re=()=>document.body.append(u,h);document.body?Re():addEventListener("DOMContentLoaded",Re),Be()}const Dy=500,Uy=1e3,nh=[1e3,2e3,4e3,8e3,15e3],Ny=Ul.journal,Fy=3e4,Oy=3e4,By={maintenant:()=>Date.now(),plusTard:(n,e)=>setTimeout(n,e),annuler:n=>clearTimeout(n)},zy=()=>{const n=new Map;return{lire:e=>n.get(e)??null,ecrire:(e,t)=>void n.set(e,t)}};function ih(){const n=()=>{};return{actif:!1,demarrer:n,position:n,vue:n,evenement:n,activite:n,surEtat:n,fermer:n,surAide:n,surMessage:n,surDeblocage:n,surReglages:n,lu:n,demanderVisa:n,repondre:n,surVerdict:n,surChat:n,surCorrection:n,voter:()=>!1,chat:()=>!1,moi:()=>null,etat:()=>"inactif",visaRequis:()=>!1}}const ky=(n,e)=>!!n&&!!e&&n.niveau===e.niveau&&n.etape===e.etape&&n.detail===e.detail;function Vy(n){const e=n.horloge??By,t=n.stockage??zy(),i="dlm.suivi.vu."+n.salle;let s=Math.max(0,parseInt(t.lire(i)??"0",10)||0),r="attente",o="",a=null,c=!1,l=!1,u=!1,d=!1,h=null,f=!1,g=0,_=null,p=null,m=null,A=null,x=-1/0,T=null,F=null,P=null,R=0,V=!1,ue=!1,v=null,E=null,ee=-1/0;const W=[];let ie=[];const ne={etat:[],aide:[],message:[],deblocage:[],reglages:[],verdict:[],chat:[],correction:[]};let j=null;function le(K){if(!(K===null&&j===null)){j=K;for(const C of ne.correction)C(K)}}function Z(K){if(K!==r){r=K;for(const C of ne.etat)C(K)}}function we(){const K=ft.visaRequis();if(K!==ue){ue=K;for(const C of ne.reglages)C(K)}}function Se(K){f=K,we()}function be(K){if(c){Be(K);return}W.push(K),W.length>Ny&&W.shift()}function Be(K){a==null||a.envoyer(JSON.stringify(K))}function We(){!c||!v||ky(v,E)||(E=v,ee=e.maintenant(),Be({v:Si,t:"position",position:v}))}function te(){if(p!==null)return;const K=ee+Dy-e.maintenant();if(K<=0){We();return}p=e.plusTard(()=>{p=null,We()},K)}function he(){!c||m===null||m===A||(A=m,x=e.maintenant(),a==null||a.envoyer(`{"v":${Si},"t":"vue","vue":${m}}`))}function Re(){if(T!==null)return;const K=x+Uy-e.maintenant();if(K<=0){he();return}T=e.plusTard(()=>{T=null,he()},K)}function $(K){var Ye,tt;if(K.n<=s)return;if(s=K.n,t.ecrire(i,String(s)),K.genre==="debloquer"){for(const at of ne.deblocage)at(K.niveau);return}if(K.genre==="verdict"){if(!ne.verdict.length){(Ye=n.affichageParDefaut)==null||Ye.call(n,K,ft);return}for(const at of ne.verdict)at(K.question,K.juste,K.indice,K.n);return}if(!(K.genre==="aide"?ne.aide:ne.message).length){(tt=n.affichageParDefaut)==null||tt.call(n,K,ft);return}if(K.genre==="aide")for(const at of ne.aide)at(K.aide,K.n);else for(const at of ne.message)at(K.texte,K.n)}function Ce(){P!==null&&e.annuler(P),P=e.plusTard(()=>{P=null;const K=a;R++,K==null||K.fermer(),Ve()},vy)}function Ve(){if(c=!1,le(null),a=null,P!==null&&(e.annuler(P),P=null),l)return;if(u){Z("fermee"),_=e.plusTard(()=>{_=null,st()},Oy);return}Z("connexion"),F===null&&!V&&(F=e.plusTard(()=>{F=null,V=!0,we()},Fy));const K=nh[Math.min(g,nh.length-1)];g++,_=e.plusTard(()=>{_=null,st()},K)}function st(){if(l)return;Z("connexion"),c=!1;const K=++R;a=n.transport({ouvert:()=>{var C;if(K===R){c=!0,Be({v:Si,t:"bonjour",salle:n.salle,pseudo:o,appareil:n.appareil,...n.page?{page:n.page}:{},jeu:n.jeu,version:n.version,niveaux:n.niveaux,aides:n.aides??[],vu:s}),(C=n.qcm)!=null&&C.length&&Be({v:Si,t:"qcm",questions:n.qcm}),E=null,We(),A=null,he();for(const Ye of W.splice(0))Be(Ye)}},message:C=>{if(K!==R)return;const Ye=Sy(C);if(Ye)switch((Ye.t==="battement"||P!==null)&&Ce(),Ye.t){case"bienvenue":g=0,u=!1,d=!0,h=Ye.eleve,V=!1,F!==null&&(e.annuler(F),F=null),Z("connecte"),Se(Ye.visa);break;case"reglages":Se(Ye.visa);break;case"ordre":$(Ye.ordre);break;case"correction":le(Ye.correction);break;case"chat-histoire":ie=Ye.bulles;for(const tt of ne.chat)tt(ie,null);break;case"chat":if(ie.some(tt=>tt.n===Ye.bulle.n))break;ie=[...ie,Ye.bulle];for(const tt of ne.chat)tt(ie,Ye.bulle);break;case"erreur":if(Ye.code==="salle-fermee"){u=!0,Se(!1);break}(Ye.code==="salle-inconnue"||Ye.code==="salle-pleine"||Ye.code==="version")&&(Se(!1),l=!0,Z("refuse"));break}},ferme:()=>{K===R&&Ve()}})}const ft={actif:!0,demarrer(K){o||l||(o=K.trim().slice(0,Ul.pseudo)||"?",st())},position(K){v={...K},c&&te()},vue(K){m=JSON.stringify(K),c&&Re()},evenement(K,C){be({v:Si,t:"evenement",nom:K,...C?{donnees:C}:{}})},repondre(K,C){const Ye=C.trim().slice(0,Ul.reponse);Ye&&be({v:Si,t:"reponse",question:K,texte:Ye})},surVerdict(K){ne.verdict.push(K)},activite(K,C){c&&Be({v:Si,t:"activite",tranche:K,ecran:C})},etat:()=>r,surEtat(K){ne.etat.push(K)},surAide(K){ne.aide.push(K)},surMessage(K){ne.message.push(K)},surDeblocage(K){ne.deblocage.push(K)},surReglages(K){ne.reglages.push(K)},lu(K){ft.evenement(Nl.lu,{n:K})},chat(K){var Ye;if(!c||r!=="connecte")return!1;const C=(Ye=K.texte)==null?void 0:Ye.trim().slice(0,gf.texte);return!C&&!K.image?!1:(Be({v:Si,t:"chat",...C?{texte:C}:{},...K.image?{image:K.image}:{}}),!0)},surChat(K){ne.chat.push(K)},voter(K,C){return!c||r!=="connecte"?!1:(Be({v:Si,t:"vote",question:K,choix:C}),!0)},surCorrection(K){ne.correction.push(K),j&&K(j)},moi:()=>h,visaRequis:()=>n.visa!==!1&&d&&f&&!l&&!V,demanderVisa(K){ft.evenement(Nl.attendVisa,{niveau:K})},fermer(){l=!0,_!==null&&e.annuler(_),p!==null&&e.annuler(p),T!==null&&e.annuler(T),F!==null&&e.annuler(F),P!==null&&e.annuler(P),a==null||a.fermer()}};return ft}function Hy(n){let e=null,t=null,i=null;const s=a=>{var l;if(!e)return;const c=a.target;(l=c==null?void 0:c.closest)!=null&&l.call(c,"#dlm-chat")||a.stopPropagation()};addEventListener("keydown",s,!0),addEventListener("keyup",s,!0);function r(){e=document.createElement("div"),e.id="dlm-correction",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Correction collective"),e.style.cssText="position:fixed;inset:0;z-index:99980;background:rgba(10,12,16,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px;box-sizing:border-box;font:17px/1.4 system-ui,sans-serif",t=document.createElement("div"),t.style.cssText="width:min(760px,100%);background:#fbf8f1;color:#222;border-radius:14px;padding:18px 22px;box-shadow:0 10px 40px rgba(0,0,0,.5);box-sizing:border-box",e.appendChild(t),t.addEventListener("click",a=>{const c=a.target.closest("[data-choix]");if(!c||!i||i.montre)return;const l=Number(c.dataset.choix);n.voter(i.question.id,l)&&(i={...i,moi:l},o())}),document.body.appendChild(e)}function o(){if(!i){e==null||e.remove(),e=null,t=null;return}e||r(),t.innerHTML=gy(i)}n.surCorrection(a=>{const c=a&&(i==null?void 0:i.question.id)!==a.question.id;i=a,o(),c&&(e==null||e.scrollTo(0,0))})}const Gy=new TextEncoder;async function Wy(n){return new Uint8Array(await crypto.subtle.digest("SHA-256",Gy.encode(n)))}async function qy(n){return crypto.subtle.importKey("raw",await Wy("dlm-suivi:"+n),"AES-GCM",!1,["encrypt","decrypt"])}function Xy(n){if(!/^[A-Za-z0-9_-]+$/.test(n))return null;try{const e=atob(n.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-n.length%4)%4));return Uint8Array.from(e,t=>t.charCodeAt(0))}catch{return null}}const jy=/^wss?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/;async function Yy(n){const e=n.indexOf(".");if(e<=0)return null;const t=n.slice(0,e).toUpperCase(),i=Xy(n.slice(e+1));if(!i||i.length<29)return null;try{const s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},await qy(t),i.slice(12)),r=new TextDecoder().decode(s);return jy.test(r)?{salle:t,serveur:r}:null}catch{return null}}function $y(n){return e=>{let t;try{t=new WebSocket(n)}catch{return setTimeout(()=>e.ferme(),0),{envoyer(){},fermer(){}}}return t.onopen=()=>e.ouvert(),t.onmessage=i=>{typeof i.data=="string"&&e.message(i.data)},t.onclose=()=>e.ferme(),{envoyer:i=>{t.readyState===WebSocket.OPEN&&t.send(i)},fermer:()=>t.close()}}}function Ky(n){const e=new URLSearchParams(n.search).get("serveur");return e||(n.protocol==="https:"?"wss://":"ws://")+n.host+"/ws"}function Zy(n){return new Promise(e=>{const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(10,12,16,.75);font:16px system-ui,sans-serif";const i=document.createElement("form");i.style.cssText="background:#f4efe4;color:#222;padding:24px 28px;border-radius:10px;max-width:340px;box-shadow:0 8px 30px rgba(0,0,0,.4)",i.innerHTML='<p style="margin:0 0 12px">Ton professeur suit la séance.<br>Écris ton prénom (ou un pseudo).</p><input maxlength="20" autocomplete="off" style="width:100%;box-sizing:border-box;font-size:18px;padding:8px;border:2px solid #555;border-radius:6px"><button style="margin-top:12px;font-size:16px;padding:8px 16px;border:0;border-radius:6px;background:#2d5d8a;color:#fff;cursor:pointer">Entrer</button>';const s=i.querySelector("input");s.value=n,i.addEventListener("submit",r=>{r.preventDefault();const o=s.value.trim();if(!o){s.focus();return}t.remove(),e(o)}),t.appendChild(i),document.body.appendChild(t),s.focus()})}const sh="dlm-suivi-bulles";function Pc(n,e,t){let i=document.getElementById(sh);i||(i=document.createElement("div"),i.id=sh,i.style.cssText="position:fixed;top:14px;right:14px;z-index:99998;display:flex;flex-direction:column;gap:10px;max-width:min(360px,calc(100vw - 28px));font:16px/1.4 system-ui,sans-serif",document.body.appendChild(i));const s=document.createElement("div");s.setAttribute("role","status"),s.style.cssText="background:#fff8dc;color:#222;border:3px solid #2d5d8a;border-radius:12px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.35)";const r=document.createElement("div");r.textContent=n,r.style.cssText="font-weight:700;color:#2d5d8a;margin-bottom:4px";const o=document.createElement("p");o.textContent=e,o.style.margin="0 0 10px";const a=document.createElement("button");a.textContent="J'ai lu",a.style.cssText="font-size:15px;padding:6px 14px;border:0;border-radius:6px;background:#2d5d8a;color:#fff;cursor:pointer",a.onclick=()=>{s.remove(),t()},s.append(r,o,a),i.appendChild(s)}const Jy={1:"Un rappel du professeur",2:"Une piste du professeur",3:"Un gros coup de pouce du professeur"};function Qy(n,e){return n?{titre:"Réponse validée par le professeur",texte:e||"Bravo, ta réponse est juste."}:{titre:"Réponse à revoir",texte:e||"Relis la question, puis envoie une nouvelle réponse."}}const rh="dlm.suivi.appareil",oh="dlm.suivi.pseudo";function Qo(n){try{return localStorage.getItem(n)}catch{return null}}function ea(n,e){try{localStorage.setItem(n,e)}catch{}}function eS(){let n=Qo(rh);return n||(n=Math.random().toString(36).slice(2,10)+Date.now().toString(36),ea(rh,n)),n}const tS=Math.random().toString(36).slice(2,10)+Date.now().toString(36),ah=()=>document.visibilityState==="visible"&&document.hasFocus();function nS(){return{fenetre:[innerWidth,innerHeight],ecran:[screen.width,screen.height],zoom:Math.round(devicePixelRatio*100)/100,pleinEcran:!!document.fullscreenElement}}function iS(n){const e=new hy(Date.now(),ah()),t={capture:!0,passive:!0};let i=null,s=null;addEventListener("pointerdown",()=>e.clic(),t),addEventListener("keydown",()=>e.touche(),t),addEventListener("wheel",()=>e.defil(Date.now()),t),addEventListener("touchmove",()=>e.defil(Date.now()),t),addEventListener("pointermove",a=>{a.pointerType==="mouse"&&i!==null&&s!==null&&e.souris(a.clientX-i,a.clientY-s,innerWidth),i=a.clientX,s=a.clientY},t);const r=()=>e.premierPlan(ah(),Date.now()),o=()=>n.activite(e.relever(Date.now()),nS());addEventListener("focus",r,t),addEventListener("blur",r,t),document.addEventListener("visibilitychange",()=>{r(),document.visibilityState==="hidden"&&o()}),setInterval(o,_y)}const sS=/\.(pdf|docx?|odt|pptx?|odp|xlsx?|ods|zip)$/i;function rS(n){const e=n.dataset.suiviDocument;if(e==="non")return null;let t;try{t=new URL(n.href,location.href).pathname}catch{return null}if(!(e!==void 0||n.hasAttribute("download")||sS.test(t)))return null;let i=t.split("/").pop()||t;try{i=decodeURIComponent(i)}catch{}const s=(e||n.textContent||"").replace(/\s+/g," ").trim().slice(0,80);return{fichier:i,titre:s||i}}function oS(n){const e=t=>{var r,o;if(t.type==="auxclick"&&t.button!==1)return;const i=(o=(r=t.target)==null?void 0:r.closest)==null?void 0:o.call(r,"a[href]");if(!(i instanceof HTMLAnchorElement))return;const s=rS(i);s&&n.evenement(Nl.document,{...s,resume:`A ouvert « ${s.titre} »`})};addEventListener("click",e,{capture:!0,passive:!0}),addEventListener("auxclick",e,{capture:!0,passive:!0})}const aS={connecter(n){var a,c,l;if(typeof location>"u")return ih();const e=new URLSearchParams(location.search),t=(a=e.get("t"))==null?void 0:a.trim(),i=(c=t?t.split(".")[0]:e.get("salle"))==null?void 0:c.trim().toUpperCase();if(!i)return ih();let s="";const r=t?Yy(t).then(u=>(u&&(s=u.serveur),!!u),()=>!1):Promise.resolve((s=Ky(location),!0)),o=Vy({salle:i,appareil:eS(),page:tS,jeu:n.jeu,version:n.version,niveaux:n.niveaux,aides:n.aides??[],...(l=n.qcm)!=null&&l.length?{qcm:n.qcm}:{},...n.visa===!1?{visa:!1}:{},transport:u=>$y(s)(u),stockage:{lire:Qo,ecrire:ea},affichageParDefaut:(u,d)=>{if(u.genre==="aide")Pc(Jy[u.aide.palier],u.aide.texte,()=>d.lu(u.n));else if(u.genre==="message")Pc("Message du professeur",u.texte,()=>d.lu(u.n));else if(u.genre==="verdict"){const h=Qy(u.juste,u.indice);Pc(h.titre,h.texte,()=>d.lu(u.n))}}});return iS(o),oS(o),n.chat!==!1&&Iy(o,i,{lire:Qo,ecrire:ea}),Hy(o),r.then(u=>{if(!u){console.warn("Suivi : lien abîmé, le jeu continue sans suivi.");return}const d=e.get("pseudo");d?o.demarrer(d):Zy(Qo(oh)??"").then(h=>{ea(oh,h),o.demarrer(h)})}),o}},vf={titre:"Contractuel Evil",accroche:"Tu avances dans la rue. Ils sortent de partout. Chacun porte un mot de la leçon : tape-le, le coup part.","regles.1":"Tape la première lettre d'un mot pour viser celui qui le porte, puis finis le mot.","regles.2":"Pas besoin des accents ni des majuscules : pour « é », tape « e ».","regles.3":"Un mot fini, une cartouche. Chargeur vide : tape « reload ».","regles.4":"Retour arrière lâche le mot commencé, pour viser celui qui te fonce dessus.","regles.5":"Un boss pose une question : tape la bonne réponse. Une mauvaise réponse, et il te charge.","regles.6":"Une fiole au bord du chemin ? Tape son mot pour la boire.","potion.sang":"Potion de sang : une goutte de plus !","potion.gel":"Potion de gel : ils sont figés !","salle.code":"En classe ? Tape le code de la salle écrit au tableau :","salle.exemple":"par exemple NOEL-K7QMX2","salle.rejoindre":"Rejoindre la classe","rythme.titre":"Difficulté","rythme.tranquille":"Facile","rythme.normal":"Normal","rythme.rapide":"Difficile","rythme.cauchemar":"Cauchemar","rythme.detail":"{mpm} mots par minute","rythme.points":"points × {points}","niveau.numero":"Niveau {n}","niveau.inconnu":"? ? ?","niveau.jouer":"Jouer","niveau.ferme":"Gagne le niveau {n} pour ouvrir celui-ci.","niveau.record":"Ton record : {score} points, {mpm} mots par minute","niveau.jamais":"Pas encore joué","mission.titre":"Dossier n° {n}","mission.partir":"En route","mission.retour":"Retour","mission.difficulte":"Difficulté : {nom}, {mpm} mots par minute.","carnet.bouton":"Le carnet","carnet.titre":"Le carnet de Camille Ferrand, journaliste","carnet.vide":"Tu n'as encore trouvé aucune page. Il y en a une à la fin de chaque niveau gagné.","carnet.manque":"Page pas encore trouvée (niveau {n}).","carnet.trouvee":"Par terre, une page tachée de sang :","annonce.decor.maison":"Le grand hall","annonce.decor.etage":"L'étage","annonce.decor.cuisine":"La cuisine","annonce.decor.montagne":"La montagne","annonce.decor.bibliotheque":"La bibliothèque","annonce.decor.passage":"Un passage secret...","annonce.decor.base":"La base","annonce.decor.tunnel":"Le tunnel","annonce.decor.lave":"La montagne s'ouvre !","annonce.chef.golem":"Quelque chose sort de la lave !","annonce.passage.perron":"Les marches grincent...","annonce.passage.monte":"Vite, l'escalier !","annonce.passage.descend":"Un passage secret...","annonce.trajet.voiture":"En voiture...","annonce.trajet.train":"Le train de nuit...","annonce.ruse":"Il change de mot !","annonce.chef.emetteur":"L'émetteur ! Envoie le message.","annonce.crac":"Crac !","scores.bouton":"Mes parties","scores.titre":"Mes dernières parties","scores.vide":"Aucune partie pour l'instant.","scores.ligne":"{date} : niveau {niveau}, {score} points, {mpm} mots par minute, {precision} % de frappes justes ({rythme}, {issue})","scores.gagne":"gagné","scores.perdu":"perdu","scores.fermer":"Fermer","son.oui":"Son : oui","son.non":"Son : coupé","hud.sang":"Sang","hud.balles":"Cartouches","hud.score":"Points","hud.serie":"Série","hud.vitesse":"mots/min","hud.distance":"mètres","fin.distance":"Distance","fin.distance.valeur":"{metres} m","fin.distance.detail":"parcourus dans ce niveau.","niveau.scores":"Scores","scores.niveau.titre":"Scores du niveau {n} : {titre}","scores.niveau.record":"Ton record : {score} points, {mpm} mots par minute, {precision} % de frappes justes.","scores.classe.absent":"Le classement de la classe s'affichera ici quand le jeu sera relié au serveur de suivi.","scores.classe.titre":"La classe","hud.vague":"Vague {n} sur {total}","hud.pause":"Pause (Échap)","recharge.mot":"RELOAD","recharge.consigne":"Chargeur vide ! Tape « reload »","annonce.vague":"Vague {n}","annonce.marche":"La voie est libre...","annonce.chef.geant":"Le géant arrive !","annonce.chef.momie":"La momie arrive !","annonce.chef.poulpe":"Le poulpe sort de l'eau !","annonce.chef.pere-noel":"Il se lève...","annonce.scenette.noel":"Des rires, au fond...","annonce.decor.village":"Le village","annonce.decor.marecage":"Le marécage","annonce.decor.ville":"La ville","annonce.decor.chateau":"Le château","annonce.decor.gare":"La voie ferrée","annonce.decor.usine":"L'usine","annonce.decor.foret":"La forêt","annonce.scenette.train":"Le train déraille !","annonce.scenette.helico":"L'hélicoptère tombe !","annonce.scenette.fin":"Ils se retournent contre toi !","question.enonce":"Quel mot veut dire : « {def} » ?","question.consigne":"Tape la bonne réponse.","question.juste":"Oui ! {mot} : {def}","question.faux":"Non. « {mot} », c'est : {def}","pause.titre":"Pause","pause.reprendre":"Reprendre","pause.quitter":"Quitter la partie","fin.gagne":"NIVEAU {n} RÉUSSI","fin.perdu":"Ils t'ont eu !","fin.perdu.detail":"Tu as tenu jusqu'à la vague {n} sur {total}. Recommence : les mêmes mots reviennent.","fin.score":"Points","fin.vitesse":"Vitesse","fin.vitesse.valeur":"{mpm} mots par minute","fin.vitesse.detail":"{mps} mot de la leçon par seconde. Pour les dactylos, 5 caractères font un mot.","fin.precision":"Frappes justes","fin.precision.valeur":"{precision} %","fin.precision.detail":"{erreurs} fautes de frappe, meilleure série : {serie} mots sans faute.","fin.questions":"Questions des boss","fin.questions.valeur":"{justes} sur {total}","fin.questions.detail":"bonnes réponses du premier coup ou non : chaque erreur compte.","fin.record.score":"Nouveau record de points ! Avant : {avant}.","fin.record.vitesse":"Nouveau record de vitesse ! Avant : {avant} mots par minute.","fin.premiere":"C'est ta première partie sur ce niveau : ce score est celui à battre.","fin.conseil.precision":"Tu vas plus vite quand tu ne te trompes pas : ralentis un peu, et vise 95 % de frappes justes.","fin.conseil.vitesse":"Presque aucune faute : tu peux essayer la difficulté au-dessus.","fin.mots":"Les mots que tu as tapés","fin.rejouer":"Rejouer","fin.suivant":"Niveau suivant","fin.accueil":"Retour au début","prof.effacer":"Effacer l'enregistrement","prof.effacer.confirmer":"Effacer les scores, les niveaux ouverts et le carnet de Contractuel Evil sur cet ordinateur ? Les autres jeux et le prénom du suivi ne sont pas touchés.",chargement:"La nuit tombe...","chargement.modeles":"Les monstres se préparent : {fait} sur {total}","chargement.sons":"On accorde les cris : {fait} sur {total}","suivi.vue":"Vague {vague} sur {total}, {score} points, {mpm} mots/min, {precision} % de frappes justes, sang : {vies} sur {max}","suivi.fin.gagne":"Niveau {n} réussi ({rythme}) : {score} points, {mpm} mots/min ({mps} mot/s), {precision} % de frappes justes, {mots} mots, questions : {justes} sur {questions}","suivi.fin.perdu":"Niveau {n} perdu à la vague {vague} sur {total} ({rythme}) : {score} points, {mpm} mots/min ({mps} mot/s), {precision} % de frappes justes, {mots} mots, questions : {justes} sur {questions}","suivi.record":" Record battu.","suivi.question":"Question du boss : {enonce} Réponse tapée : « {mot} » ({issue}).","suivi.question.juste":"juste","suivi.question.faux":"faux"};function pe(n,e={}){return vf[n].replace(/\{(\w+)\}/g,(t,i)=>String(e[i]??""))}const Dt=n=>n.toLocaleString("fr-FR"),cS="2026-12-08";function lS(){return aS.connecter({jeu:"nuit-du-clavier",version:cS,niveaux:ci.map(n=>({id:n.id,titre:n.titre})),visa:!1})}function xf(n,e,t){if(!n.actif)return;const i=e.niveau.vagues.length,s=Math.max(1,Math.min(i,e.vague+1));n.position({niveau:e.niveau.id,etape:`vague ${s}/${i}`,detail:`${Dt(t.score)} pts, ${Dt(t.mpm)} mots/min`}),n.vue({titre:`Niveau ${e.niveau.id} : ${e.niveau.titre}`.slice(0,80),resume:pe("suivi.vue",{vague:s,total:i,score:Dt(t.score),mpm:Dt(t.mpm),precision:t.precision,vies:e.vies,max:fs})})}function uS(n,e,t,i,s){var o;if(!n.actif)return;const r=pe("question.enonce",{def:t.def});n.evenement("question",{niveau:e.niveau.id,juste:s,qcm:{enonce:r.slice(0,300),choix:t.choix.map(a=>a.mot),choisi:i,bonne:t.bonne},resume:pe("suivi.question",{enonce:r,mot:((o=t.choix[i])==null?void 0:o.mot)??"?",issue:pe(s?"suivi.question.juste":"suivi.question.faux")}).slice(0,300)})}function dS(n,e,t,i){if(!n.actif)return;const s=e.phase==="gagne",r=e.niveau.vagues.length,o={n:e.niveau.id,rythme:`${e.rythme.id}, ${e.rythme.mpm} mots/min visés`,score:Dt(t.score),mpm:Dt(t.mpm),mps:Dt(t.motsParSeconde),precision:t.precision,mots:t.mots,vague:Math.max(1,Math.min(r,e.vague+1)),total:r,justes:t.reponsesJustes,questions:t.reponsesJustes+t.reponsesFausses};n.evenement(s?"reussite":"echec",{niveau:e.niveau.id,rythme:e.rythme.id,score:t.score,mpm:t.mpm,motsParSeconde:t.motsParSeconde,precision:t.precision,mots:t.mots,erreurs:t.erreurs,serie:t.meilleureSerie,secondes:t.secondes,distance:t.distance,reponsesJustes:t.reponsesJustes,reponsesFausses:t.reponsesFausses,record:i,resume:(pe(s?"suivi.fin.gagne":"suivi.fin.perdu",o)+(i?pe("suivi.record"):"")).slice(0,300)}),n.position({niveau:e.niveau.id,etape:s?"réussi":"perdu",detail:`${Dt(t.score)} pts, ${Dt(t.mpm)} mots/min, ${t.precision} %`})}const ga=new URLSearchParams(location.search);ga.has("prof");const Mf="nuitclavier.rythme",Ca={lire:n=>{try{return localStorage.getItem(n)}catch{return null}},ecrire:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}};function hS(){for(const n of QM)try{localStorage.removeItem(n)}catch{}}ga.has("raz")&&hS();const ht=n=>document.getElementById(n);function Me(n,e="",t=""){const i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i}for(const n of document.querySelectorAll("[data-tx]"))n.textContent=vf[n.dataset.tx]??"";let Fn=ey(Ca),wi=$r.find(n=>n.id===Ca.lire(Mf))??$r[0],Le=null,Yi=!1,Mn;const Kr=lS(),lu=ci.map(n=>n.id),fS=()=>{const n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},no=n=>pe(`rythme.${n}`),pS=["accueil","mission","fin","pause","scores"];function mS(){const n=Me("h1","titre-sang",pe("titre"));for(let e=0;e<9;e++){const t=Me("i","coulure-titre");t.style.left=`${7+e*10.5+e%3*1.5}%`,t.style.setProperty("--longueur",`${14+e*37%34}px`),t.style.animationDelay=`${e*.37%2.2}s`,n.append(t)}return n}function yf(n){const e=Me("div","page-carnet"),t=lh[n];return t&&e.append(Me("div","jour",t.jour),Me("p","",t.texte)),e}function gS(n){const e=ht("mission");e.replaceChildren(Me("div","numero",pe("mission.titre",{n:n.id})),Me("h2","",n.titre)),n.id===ci[0].id&&e.append(Me("p","recit",Df)),e.append(Me("p","recit",Uf[n.id]??""),Me("p","lib",pe("mission.difficulte",{nom:no(wi.id),mpm:wi.mpm})));const t=Me("div","bas");t.append(fn(pe("mission.partir"),()=>Ol(n),"principal"),fn(pe("mission.retour"),Zi)),e.append(t),Li("mission")}function _S(){const n=ht("scores");n.replaceChildren(Me("h2","",pe("carnet.titre"))),Fn.reussis.length||n.append(Me("p","",pe("carnet.vide")));for(const e of ci)Fn.reussis.includes(e.id)?n.append(yf(e.id)):Fn.reussis.length&&n.append(Me("p","cadenas",pe("carnet.manque",{n:e.id})));ci.every(e=>Fn.reussis.includes(e.id))&&n.append(Me("p","recit",uh)),n.append(fn(pe("scores.fermer"),Zi,"principal")),Li("scores")}function Li(n){for(const t of pS)ht(t).hidden=t!==n;pf(n===null&&!!Le);const e=!!Le&&n!=="accueil"&&n!=="scores";ht("hud").hidden=!e,ht("chargeur").hidden=!e||n==="fin",(!e||n==="fin")&&(ht("recharge").hidden=!0)}function fn(n,e,t=""){const i=Me("button",t,n);return i.addEventListener("click",e),i}let Fl=null;async function vS(){if(!(ga.has("t")||ga.has("salle")))try{const n=await fetch("./salle.json",{cache:"no-store"});if(!n.ok)return;const e=(await n.json()).a;typeof e=="string"&&/^[A-Za-z0-9_-]{20,400}$/.test(e)&&(Fl=e)}catch{}}function xS(n){const e=Me("form","salle-courte"),t=Me("input","");return t.setAttribute("autocomplete","off"),t.setAttribute("spellcheck","false"),t.setAttribute("aria-label",pe("salle.code")),t.placeholder=pe("salle.exemple"),e.append(Me("label","",pe("salle.code")),t,fn(pe("salle.rejoindre"),()=>{},"principal")),e.addEventListener("submit",i=>{i.preventDefault();const s=t.value.trim().toUpperCase().replace(/\s+/g,"");if(!/^[A-Z0-9-]{4,24}$/.test(s)){t.focus();return}location.search=`?t=${s}.${n}`}),e}function Zi(){Le=null,Mn.vider(),Mn.plan(null),Mn.decor("village"),uu();const n=ht("accueil");n.replaceChildren(),n.append(mS(),Me("p","accroche",pe("accroche"))),Fl&&n.append(xS(Fl));const e=Me("ul","regles");for(const r of["regles.1","regles.2","regles.3","regles.4","regles.5","regles.6"])e.append(Me("li","",pe(r)));n.append(e);const t=Me("div","rythmes");t.append(Me("span","lib",pe("rythme.titre")));for(const r of $r){const o=fn(no(r.id),()=>{wi=r,Ca.ecrire(Mf,r.id),Zi()},r===wi?"rythme choisi":"rythme");o.setAttribute("aria-pressed",String(r===wi)),o.append(Me("small","",pe("rythme.detail",{mpm:r.mpm})),Me("small","",pe("rythme.points",{points:r.points}))),t.append(o)}n.append(t);const i=Me("div","niveaux");ci.forEach((r,o)=>{const a=iy(Fn,lu,r.id),c=Me("div",a?"niveau":"niveau ferme");if(c.append(Me("div","numero",pe("niveau.numero",{n:r.id})),Me("h2","",a?r.titre:pe("niveau.inconnu"))),a){c.append(Me("p","",r.sousTitre));const l=Fn.meilleurs[r.id];c.append(Me("p","record",l?pe("niveau.record",{score:Dt(l.score),mpm:Dt(l.mpm)}):pe("niveau.jamais")))}if(a){const l=Me("div","bas");l.append(fn(pe("niveau.jouer"),()=>gS(r),"principal"),fn(pe("niveau.scores"),()=>MS(r))),c.append(l)}else c.append(Me("p","cadenas",pe("niveau.ferme",{n:ci[o-1].id})));i.append(c)}),n.append(i);const s=Me("div","bas");s.append(fn(pe("carnet.bouton"),_S),fn(pe("scores.bouton"),yS)),n.append(s),Li("accueil")}function MS(n){const e=ht("scores");e.replaceChildren(Me("h2","",pe("scores.niveau.titre",{n:n.id,titre:n.titre})));const t=Fn.meilleurs[n.id];e.append(Me("p","record",t?pe("scores.niveau.record",{score:Dt(t.score),mpm:Dt(t.mpm),precision:t.precision}):pe("niveau.jamais")));const i=Me("ol","parties");for(const s of Fn.parties.filter(r=>r.niveau===n.id).reverse())i.append(Me("li","",pe("scores.ligne",{date:s.date.split("-").reverse().join("/"),niveau:s.niveau,score:Dt(s.score),mpm:Dt(s.mpm),precision:s.precision,rythme:no(s.rythme).toLowerCase(),issue:pe(s.gagne?"scores.gagne":"scores.perdu")})));e.append(i,Me("h3","",pe("scores.classe.titre")),Me("p","cadenas",pe("scores.classe.absent")),fn(pe("scores.fermer"),Zi,"principal")),Li("scores")}function yS(){const n=ht("scores");n.replaceChildren(Me("h2","",pe("scores.titre"))),Fn.parties.length||n.append(Me("p","",pe("scores.vide")));const e=Me("ol","parties");for(const t of[...Fn.parties].reverse())e.append(Me("li","",pe("scores.ligne",{date:t.date.split("-").reverse().join("/"),niveau:t.niveau,score:Dt(t.score),mpm:Dt(t.mpm),precision:t.precision,rythme:no(t.rythme).toLowerCase(),issue:pe(t.gagne?"scores.gagne":"scores.perdu")})));n.append(e,fn(pe("scores.fermer"),Zi,"principal")),Li("scores")}function Ol(n){mf(),Le=IM(n,wi),Yi=!1,sa=0,Mn.vider();const e=ci[lu.indexOf(n.id)-1];_a=Ks(Le)&&e?e.plan.at(-1).decor:n.plan[uf(n,Le.distance)].decor,Mn.plan(n),Mn.decor(_a),Mn.activerPlan(!Ks(Le)),ta=Ks(Le),uu(),Li(null),bf(),wn(pe("annonce.marche")),Kr.evenement("debut",{niveau:n.id,rythme:wi.id,resume:`Commence le niveau ${n.id} (${no(wi.id)}, ${wi.mpm} mots/min visés)`}),xf(Kr,Le,Ra(Le))}function Pa(n){!Le||Le.phase!=="jeu"||(Yi=n,n?(ht("pause").replaceChildren(Me("h2","",pe("pause.titre")),fn(pe("pause.reprendre"),()=>Pa(!1),"principal"),fn(pe("pause.quitter"),Zi)),Li("pause")):Li(null))}let _a="village",ta=!1;function SS(){if(!Le)return;if(ta&&!Ks(Le)){ta=!1;const e=ht("fondu");e.classList.remove("passe"),e.offsetWidth,e.classList.add("passe"),setTimeout(()=>Mn.activerPlan(!0),260)}if(ta)return;const n=Le.niveau.plan[uf(Le.niveau,Le.distance)].decor;n!==_a&&(_a=n,wn(pe(`annonce.decor.${n}`)))}let Sf=0;function bS(){var d;if(!Le)return;const n=Le,e=Ra(n),t=n.phase==="gagne",i=ty(Fn,n.niveau.id,n.rythme.id,t,e,fS());Fn=i.sauvegarde,ny(Ca,Fn),dS(Kr,n,e,i.recordScore||i.recordVitesse),Sf=performance.now(),t?dt.gagne():dt.perdu();const s=n.niveau.vagues.length,r=ht("fin");r.replaceChildren(),r.append(Me("h1",t?"gagne":"perdu",t?pe("fin.gagne",{n:n.niveau.id}):pe("fin.perdu"))),t?(r.append(Me("p","recit",((d=lh[n.niveau.id])==null?void 0:d.lieu)??pe("carnet.trouvee")),yf(n.niveau.id)),n.niveau.id===ci.at(-1).id&&r.append(Me("p","recit",uh))):r.append(Me("p","",pe("fin.perdu.detail",{n:Math.max(1,Math.min(s,n.vague+1)),total:s})));const o=Me("div","stats"),a=(h,f,g="")=>{const _=Me("div","stat");_.append(Me("span","lib",h),Me("b","",f)),g&&_.append(Me("small","",g)),o.append(_)};a(pe("fin.score"),Dt(e.score)),a(pe("fin.vitesse"),pe("fin.vitesse.valeur",{mpm:Dt(e.mpm)}),pe("fin.vitesse.detail",{mps:Dt(e.motsParSeconde)})),a(pe("fin.precision"),pe("fin.precision.valeur",{precision:e.precision}),pe("fin.precision.detail",{erreurs:e.erreurs,serie:e.meilleureSerie})),a(pe("fin.distance"),pe("fin.distance.valeur",{metres:Dt(e.distance)}),pe("fin.distance.detail"));const c=e.reponsesJustes+e.reponsesFausses;if(c&&a(pe("fin.questions"),pe("fin.questions.valeur",{justes:e.reponsesJustes,total:c}),pe("fin.questions.detail")),r.append(o),i.ancien?(i.recordScore&&r.append(Me("p","record",pe("fin.record.score",{avant:Dt(i.ancien.score)}))),i.recordVitesse&&r.append(Me("p","record",pe("fin.record.vitesse",{avant:Dt(i.ancien.mpm)})))):r.append(Me("p","record",pe("fin.premiere"))),e.precision<90?r.append(Me("p","conseil",pe("fin.conseil.precision"))):t&&e.precision>=97&&n.rythme!==$r.at(-1)&&r.append(Me("p","conseil",pe("fin.conseil.vitesse"))),n.vus.length){r.append(Me("h3","",pe("fin.mots")));const h=Me("dl","lexique");for(const f of n.vus)h.append(Me("dt","",f.mot),Me("dd","",f.def));r.append(h)}const l=Me("div","bas"),u=ci[lu.indexOf(n.niveau.id)+1];t&&u&&l.append(fn(pe("fin.suivant"),()=>Ol(u),"principal")),l.append(fn(pe("fin.rejouer"),()=>Ol(n.niveau),t&&u?"":"principal"),fn(pe("fin.accueil"),Zi)),r.append(l),uu(),Li("fin")}function bf(){if(!Le)return;const n=Ra(Le),e=ht("gouttes");e.childElementCount!==fs&&e.replaceChildren(...Array.from({length:fs},()=>Me("i","goutte"))),[...e.children].forEach((i,s)=>i.classList.toggle("vide",s>=Le.vies)),ht("vies-texte").textContent=`${Le.vies}/${fs}`;const t=ht("cartouches");t.childElementCount!==fa&&t.replaceChildren(...Array.from({length:fa},()=>Me("i","cartouche"))),[...t.children].forEach((i,s)=>i.classList.toggle("vide",s>=Le.balles)),ht("hud-score").textContent=Dt(Le.score),ht("hud-serie").textContent=String(Le.serie),ht("hud-multi").textContent=` × ${Rl(Le.serie)}`,ht("hud-vitesse").textContent=Dt(Math.round(n.mpm)),ht("hud-distance").textContent=Dt(n.distance),ht("hud-vague").textContent=pe("hud.vague",{n:Math.max(1,Math.min(Le.niveau.vagues.length,Le.vague+1)),total:Le.niveau.vagues.length}),Ef()}function Ef(){const n=!!Le&&Le.phase==="jeu"&&Le.balles<=0;if(ht("recharge").hidden=!n,!n||!Le)return;const e=pe("recharge.mot");ht("recharge-mot").replaceChildren(Me("span","fait",e.slice(0,Le.recharge)),Me("span","suivant",e.slice(Le.recharge,Le.recharge+1)),Me("span","",e.slice(Le.recharge+1)))}let na=0;function wn(n,e=""){const t=ht("annonce");t.textContent=n,t.className=`visible ${e}`,na=performance.now()+2200}let ia=0;function Lc(n,e,t=""){const i=ht("definition");i.replaceChildren(Me("b","",n),document.createTextNode(e?` : ${e}`:"")),i.className=`visible ${t}`,ia=performance.now()+4500}function ES(n){const e=Me("div","question");return e.append(Me("div","enonce",pe("question.enonce",{def:n.def})),Me("div","consigne",pe("question.consigne"))),e}function TS(){const n=ht("sang-ecran");n.classList.remove("coule"),n.offsetWidth,n.classList.add("coule"),n.replaceChildren(...Array.from({length:7},(e,t)=>{const i=Me("i","coulure");return i.style.left=`${6+t*14+t%2*5}%`,i.style.height=`${18+t*37%30}%`,i.style.animationDelay=`${t%3*.08}s`,i}))}function AS(n){var i;if(!Le)return;let e=!1,t=0;for(const s of n)switch(s.t){case"vague":{wn(pe("annonce.vague",{n:s.n})),dt.vague(),e=!0;break}case"apparition":{const r=Le.ennemis.find(o=>o.id===s.id);(r==null?void 0:r.sorte)==="pere-noel"?(wn(pe("annonce.chef.pere-noel"),"chef"),dt.pereNoel()):r!=null&&r.chef?(wn(pe(`annonce.chef.${r.sorte}`),"chef"),dt.cri(r.sorte)||dt.menace()):r&&Math.random()<.45&&dt.cri(r.sorte,!0);break}case"marche":{const r=Le.niveau.vagues[s.vers-1];((i=r==null?void 0:r.scenette)==null?void 0:i.quoi)==="noel"&&(wn(pe("annonce.scenette.noel")),dt.rires(5)),r!=null&&r.passage&&(wn(pe(`annonce.passage.${r.passage}`)),dt.grince(5));break}case"trajet":wn(pe(`annonce.trajet.${s.quoi}`)),s.quoi==="voiture"?dt.voiture():dt.wagon();break;case"ruse":wn(pe("annonce.ruse"),"chef"),dt.pereNoel();break;case"scenette":if(s.scenette.quoi==="noel"){dt.rires(1.6),dt.crac(1.6),setTimeout(()=>{(Le==null?void 0:Le.phase)==="jeu"&&wn(pe("annonce.crac"),"chef")},1600),dt.hurle(3.3),dt.gronde(5.4),dt.hohoho(6.6);break}wn(pe(`annonce.scenette.${s.scenette.quoi}`),"chef"),s.scenette.quoi==="train"?dt.train():dt.helico();for(const r of[2.4,3.2,4])dt.explosion(r);break;case"scenette-fin":s.scenette.quoi!=="noel"&&(wn(pe("annonce.scenette.fin"),"chef"),dt.menace());break;case"tir":t++;break;case"mort":Lc(s.mot.mot,s.mot.def),dt.coup(),e=!0;break;case"blesse":dt.blesse();break;case"menace":{const r=Le.ennemis.find(o=>o.id===s.id);(r==null?void 0:r.sorte)==="poulpe"||(r==null?void 0:r.sorte)==="golem"?dt.laser():(r==null?void 0:r.sorte)==="pere-noel"?dt.pereNoel():(!r||!dt.cri(r.sorte))&&dt.menace();break}case"morsure":TS(),dt.morsure(),e=!0;break;case"vide":dt.vide();break;case"recharge":dt.recharge();break;case"question":dt.menace();break;case"surgit":{const r=Le.ennemis.find(o=>o.id===s.id);dt.surgit(),dt.cri((r==null?void 0:r.sorte)??""),r!=null&&r.chef&&wn(pe(`annonce.chef.${r.sorte}`),"chef");break}case"potion":wn(pe(s.effet==="sang"?"potion.sang":"potion.gel"),"potion"),Lc(s.mot.mot,s.mot.def),dt.potion(),e=!0;break;case"reponse":{const r=s.question.choix[s.choisi];Lc(pe(s.juste?"question.juste":"question.faux",{mot:r.mot,def:r.def}),"",s.juste?"juste":"faux"),s.juste?dt.juste():dt.faux(),uS(Kr,Le,s.question,s.choisi,s.juste);break}case"erreur":{dt.faute();const r=ht("etiquettes");r.classList.remove("faute"),r.offsetWidth,r.classList.add("faute");break}case"fin":bS();break}t&&dt.tir(),n.length&&bf(),e&&Le.phase==="jeu"&&xf(Kr,Le,Ra(Le))}const Or=new Map;function uu(){ht("etiquettes").replaceChildren(),Or.clear()}function wS(){var t,i;const n=ht("etiquettes");if(!Le||Le.phase!=="jeu")return;const e=new Set;for(const s of Le.ennemis){e.add(s.id);let r=Or.get(s.id);const o=Le.cible===s.id;r||(r={racine:Me("div","mot"),cle:""},Or.set(s.id,r),n.append(r.racine));const a=s.mode==="menace"||s.mode==="charge",c=((t=s.chef)==null?void 0:t.question)??null,l=`${s.mot.mot}|${s.cle}|${s.fait}|${o}|${a}|${((i=s.chef)==null?void 0:i.coups)??""}|${(c==null?void 0:c.def)??""}`;if(r.cle!==l){r.cle=l;const d=s.mot.mot;if(r.racine.replaceChildren(),s.chef){const h=Me("div","coups");for(let f=0;f<s.chef.total;f++)h.append(Me("i",f<s.chef.coups?"coup":"coup pris"));r.racine.append(h)}c&&r.racine.append(ES(c)),s.cle&&r.racine.append(Me("span","fait",d.slice(0,s.fait)),Me("span","suivant",d.slice(s.fait,s.fait+1)),Me("span","reste",d.slice(s.fait+1))),r.racine.className=`mot${o?" cible":""}${s.chef?" chef":""}${s.sorte==="choix"?" choix":""}${s.potion?" potion":""}${a?" danger":""}${c?" pose":""}`}const u=Mn.ecran(s.id);r.racine.style.display=u?"":"none",u&&(r.racine.style.transform=`translate(-50%, -100%) translate(${Math.round(u.x)}px, ${Math.round(Math.max(c?250:104,u.y))}px)`,r.racine.style.zIndex=String(o?999:a?500:100-Math.round(s.d)))}for(const[s,r]of Or)e.has(s)||(r.racine.remove(),Or.delete(s))}addEventListener("keydown",n=>{const e=n.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))&&Le){if(n.key==="Escape"){Le.phase==="jeu"&&Pa(!Yi);return}if(Le.phase!=="jeu"){performance.now()-Sf<1500&&(n.key===" "||n.key==="Enter")&&n.preventDefault();return}if(!(Yi||n.ctrlKey||n.metaKey||n.altKey)){if(n.key==="Backspace"){n.preventDefault(),XM(Le);return}n.key.length===1&&(n.preventDefault(),qM(Le,n.key),Ef())}}});ht("bouton-pause").addEventListener("click",n=>{n.currentTarget.blur(),Pa(!0)});function Tf(){ht("bouton-son").textContent=pe(Jo()?"son.non":"son.oui")}ht("bouton-son").addEventListener("click",n=>{n.currentTarget.blur(),sy(!Jo()),Tf(),Jo()||mf(),pf(!Jo()&&!!Le&&Le.phase==="jeu"&&!Yi)});Tf();document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Pa(!0)});addEventListener("resize",()=>Mn==null?void 0:Mn.redimensionner());let ch=performance.now(),sa=0;function Af(n){requestAnimationFrame(Af);const e=n-ch;e<31||(ch=n,RS(Math.min(.1,e/1e3),n))}function RS(n,e){let t=[];if(Le&&Le.phase==="jeu"&&!Yi){for(sa+=n;sa>=Zn&&Le.phase==="jeu";)WM(Le),sa-=Zn;t=jM(Le)}Yi||Mn.maj(Le,t,n),Mn.rendre(),AS(t),SS(),wS(),Le&&Le.phase==="jeu"&&!Yi&&Le.tick%6===0&&(ht("hud-distance").textContent=Dt(Math.round(Le.distance))),na&&e>na&&(ht("annonce").className="",na=0),ia&&e>ia&&(ht("definition").className="",ia=0)}async function CS(){const n=(s,r,o,a)=>{ht("barre-pleine").style.width=`${Math.round(s*100)}%`,ht("barre-texte").textContent=pe(r,{fait:o,total:a})};let e=1,t=0;try{e=Object.keys((await(await fetch("./assets/models/manifest.json")).json()).models).length}catch{}const i=new PerformanceObserver(s=>{t+=s.getEntries().filter(r=>r.name.split("?")[0].endsWith(".glb")).length,n(Math.min(.6,t/e*.6),"chargement.modeles",Math.min(t,e),e)});i.observe({type:"resource"}),n(0,"chargement.modeles",0,e),Mn=await JM(ht("scene")),i.disconnect(),await uy((s,r)=>n(.6+s/r*.4,"chargement.sons",s,r)),await vS(),ht("chargement").remove(),Zi(),requestAnimationFrame(Af)}CS();
