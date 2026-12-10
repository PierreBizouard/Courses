var Kf=Object.defineProperty;var Jf=(n,e,t)=>e in n?Kf(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Dn=(n,e,t)=>Jf(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Zf="Val-Brume ne répond plus depuis cinq jours. Ni téléphone, ni radio, ni personne sur la route. Tu es l'agent envoyé voir. Ta mission : comprendre ce qui s'est passé, et trouver un remède s'il en existe un.",Qf={1:"Tu entres dans Val-Brume à pied, à la nuit tombée. Les rues sont vides, les volets fermés. Commence par la place du village, puis suis le chemin du marais : le dernier appel est parti de là.",2:"La voiture de la journaliste démarre encore. Ses photos sont aux archives du château, de l'autre côté de la ville : prends la route, et va les chercher.",3:"Les archives du château parlent d'un homme : le premier à avoir respiré le brouillard, sur la place, le soir du marché de Noël. Il vit au village, là où tout a commencé. Le train de nuit y passe encore : monte dedans. Au bout de la grand-rue, une maison est restée allumée.",4:"Tu as son sang dans une fiole : le premier ingrédient du remède. La porte de la cuisine donne sur le chemin de la gare. Des caisses ont quitté Val-Brume par le rail, la troisième nuit. Suis la voie.",5:"Les rails mènent à une usine fermée depuis des années. Quelqu'un y a pourtant travaillé il y a peu. Entre, et regarde ce qu'on y fabriquait.",6:"Derrière l'usine, la forêt. On entend un rotor, quelque part au-dessus des sapins : le ministère cherche quelque chose. Ou quelqu'un.",7:"La mallette de l'hélicoptère avait une carte : une base militaire, creusée sous la montagne, au bout de la route du col. Le laboratoire est là. Une voiture t'attend en lisière de forêt.",8:"La porte du bunker est ouverte. Dedans, il y a les ordinateurs du laboratoire, la formule du remède, et un émetteur assez puissant pour être entendu de partout. Envoie le message.",9:"Ton message est parti. Une alarme hurle dans toute la base : quelqu'un a lancé l'effacement. Sors par le tunnel du fond, avant que la montagne ne t'efface aussi."},_h={1:{lieu:"Au bord du marais, une voiture, phares allumés, portière ouverte. La radio grésille. Sur le siège, une page tachée de sang :",jour:"Jour 1",texte:"Je suis le préfet depuis un mois, pour mon article. Ce soir la place de Val-Brume est pleine : on manifeste contre la fermeture de l'usine. Dans la voiture, je l'ai entendu au téléphone : « Demain, ils seront calmes. » J'ai cru à une façon de parler. J'ai tout photographié. Si je ne reviens pas, les photos sont aux archives du château, de l'autre côté de la ville."},2:{lieu:"Devant le château, une voiture en flammes, la portière ouverte. Sur le siège, une page tachée de sang :",jour:"Jour 2",texte:"Des camions sans plaque sont arrivés derrière la mairie. Sur un dossier oublié, un mot : ACCALMIE. Dessous : « aérosol apaisant, essais non terminés ». Je l'ai photographié. Personne ne lâcherait un produit pas fini sur des gens. Je n'y crois pas. Demain soir, c'est le marché de Noël sur la place, et le préfet y sera : je reprends le train de nuit pour Val-Brume."},3:{lieu:"Dans la poche du grand manteau rouge, pliée en quatre, une page tachée de sang :",jour:"Jour 3",texte:"Ils l'ont fait. À 18 heures, un brouillard est tombé sur la place, en plein marché de Noël. Les cris se sont arrêtés d'un coup. Sur l'estrade, l'homme en manteau rouge qui donnait des sucres d'orge aux enfants l'a respiré le premier. Le préfet a souri : « Vous voyez. » Les camions sont repartis vers la gare. Je les suis."},4:{lieu:"Sous un siège du wagon renversé, une page tachée de sang :",jour:"Jour 3, la nuit",texte:"Les gens sont restés debout sur la place, sans bouger, les yeux ouverts. Toute la nuit. Le train de nuit a emporté les caisses qui restaient, vers l'usine. Le train ne va pas plus loin : je suis les rails, à pied."},5:{lieu:"Glissée sous l'étiquette d'un baril, une page tachée de sang :",jour:"Jour 4",texte:"Le calme n'a pas duré. Ils se sont remis à marcher, tous ensemble, vers ceux qui n'avaient pas respiré le brouillard. J'ai retrouvé l'usine où l'on remplissait les barils. Sur chacun, une étiquette : « Ne pas utiliser sur des personnes ». Ils le savaient. Les camions vides sont repartis par la forêt, derrière l'usine. Je prends le même chemin."},6:{lieu:"Dans les débris de l'hélicoptère, une mallette ouverte. Dedans, une page tachée de sang :",jour:"Jour 5",texte:"Une chercheuse m'a écrit en secret. Le produit a été fabriqué dans une ancienne base militaire, sous la montagne. La formule du remède y est restée, dans les ordinateurs : il lui manque le sang du premier malade. Un hélicoptère du ministère doit venir « nettoyer ». Ils ne viennent pas nous sauver. Ils viennent effacer. La base est au bout de la route du col ; j'ai laissé une voiture en lisière de la forêt."},7:{lieu:"Sur la porte du bunker, coincée dans la poignée, une page tachée de sang :",jour:"Jour 5, le soir",texte:"La route du col est barrée. Je suis montée à pied. La porte de la base était ouverte, la chercheuse m'attendait. Elle a dit : « Ici, tout est écrit. Il suffit que quelqu'un le dise au monde. » La préfecture a coupé les relais de la vallée. Il ne reste que l'émetteur de la base, tout au fond, derrière la salle des ordinateurs."},8:{lieu:"Sous le micro de l'émetteur, une page tachée de sang :",jour:"Jour 6",texte:"La chercheuse n'est plus là. Les écrans sont restés allumés : la formule est complète, il ne manque que le sang. J'ai essayé l'émetteur ; il faut le code du préfet, je ne l'ai pas. Si quelqu'un réussit, qu'il dise tout : ACCALMIE, la place, les barils, et que le remède existe. Puis qu'il sorte par le tunnel du fond : il traverse la montagne."},9:{lieu:"Dehors, au pied de la montagne ouverte, sur une pierre encore chaude, la dernière page :",jour:"Dernière page",texte:"Ce qui vivait sous la base, c'était le premier essai d'ACCALMIE : le gardien de la montagne, laissé là quand les essais ont mal tourné. Si quelqu'un lit ceci, c'est qu'il est sorti vivant. Publiez tout."}},xh="Tu as le sang du premier malade et la formule : le remède peut être fabriqué. Ton message a fait le tour du pays. Et tu as neuf pages que tout le monde doit lire.",Vc=[{mot:"bit",def:"un 0 ou un 1 : la plus petite information"},{mot:"un",def:"le niveau haut du signal : le fil est sous tension"},{mot:"zéro",def:"le repos du signal : le fil n'est pas sous tension"},{mot:"fil",def:"il porte le signal électrique d'une machine à l'autre"},{mot:"pile",def:"elle met le fil sous tension : 4,5 V entre ses bornes"},{mot:"volt",def:"l'unité de la tension électrique (V)"},{mot:"code",def:"la suite de bits qui représente une lettre"},{mot:"port",def:"la prise par où l'on parle à la machine"},{mot:"lire",def:"la machine mesure le fil pour savoir si c'est un 0 ou un 1"},{mot:"stop",def:"le bit qui termine la trame"},{mot:"start",def:"le bit à 1 qui annonce le début de la trame"},{mot:"trame",def:"le message complet : start, bits de données, stop"},{mot:"repos",def:"quand personne ne parle, le fil reste à 0"},{mot:"câble",def:"plusieurs fils réunis entre deux machines"},{mot:"signal",def:"la tension du fil qui change au cours du temps"},{mot:"debug",def:"chercher les pannes d'une machine en l'observant"},{mot:"hacker",def:"il explore une machine pour la comprendre, avec l'accord de son propriétaire"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"tension",def:"elle se mesure en volts ; niveau haut : 1, repos : 0"},{mot:"vitesse",def:"le nombre de bits envoyés par seconde"},{mot:"message",def:"ce que l'émetteur veut dire au récepteur"},{mot:"envoyer",def:"mettre les bits sur le fil, l'un après l'autre"},{mot:"recevoir",def:"lire les bits sur le fil, au bon moment"},{mot:"décoder",def:"retrouver la lettre à partir de ses bits"},{mot:"silence",def:"le fil au repos, avant le bit de start"},{mot:"commande",def:"un caractère qui fait agir la machine"},{mot:"émetteur",def:"la machine qui envoie le message"},{mot:"récepteur",def:"la machine qui lit le message"},{mot:"protocole",def:"les règles que les deux machines suivent pour se comprendre"},{mot:"paramètre",def:"la valeur envoyée après une commande"},{mot:"synchroniser",def:"régler les deux machines à la même vitesse"},{mot:"chronogramme",def:"le dessin du signal au cours du temps"}],Ga=[{mot:"bit de start",def:"un 1 avant les données : sans lui, la machine ne sait pas où le message commence"},{mot:"bit de stop",def:"un 0 après les données : la trame est finie"},{mot:"liaison série",def:"les bits passent sur un seul fil, l'un après l'autre"},{mot:"bits par seconde",def:"l'unité de la vitesse d'une liaison"},{mot:"niveau haut",def:"le fil sous tension, lu comme un 1"}],Hc=[{mot:"ff",def:"un octet en hexadécimal : 255, la plus grande valeur"},{mot:"0a",def:"un octet en hexadécimal : 10"},{mot:"41",def:"un octet en hexadécimal : 65, le code ASCII de la lettre A"},{mot:"20",def:"un octet en hexadécimal : 32, le code ASCII de l'espace"},{mot:"7f",def:"un octet en hexadécimal : 127"},{mot:"c4",def:"un octet en hexadécimal : 196"},{mot:"bit",def:"un 0 ou un 1 ; il en faut 8 pour un octet"},{mot:"hexa",def:"le petit nom de l'hexadécimal"},{mot:"clé",def:"la clé USB garde les fichiers sans courant"},{mot:"copie",def:"un deuxième fichier avec les mêmes octets"},{mot:"octet",def:"8 bits : une valeur de 0 à 255, deux chiffres en hexadécimal"},{mot:"ASCII",def:"la table qui donne un code à chaque caractère"},{mot:"texte",def:"un fichier dont chaque octet est le code d'un caractère"},{mot:"taille",def:"le nombre d'octets d'un fichier"},{mot:"ligne",def:"dans l'éditeur, 16 octets côte à côte"},{mot:"disque",def:"il stocke les fichiers quand l'ordinateur est éteint"},{mot:"format",def:"la façon de ranger les octets dans un fichier"},{mot:"valeur",def:"le nombre écrit dans un octet"},{mot:"seize",def:"le nombre de chiffres de l'hexadécimal : de 0 à 9, puis de A à F"},{mot:"adresse",def:"le numéro d'un octet dans le fichier, compté à partir de 0"},{mot:"fichier",def:"une suite d'octets rangée sous un nom"},{mot:"dossier",def:"il range des fichiers et d'autres dossiers"},{mot:"mémoire",def:"là où la machine garde ses octets"},{mot:"données",def:"les octets qu'un programme lit ou écrit"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"comparer",def:"chercher les octets qui changent entre deux fichiers"},{mot:"stockage",def:"garder des données pour plus tard"},{mot:"corrompu",def:"un fichier dont des octets ont changé par erreur"},{mot:"extension",def:"la fin du nom d'un fichier, qui annonce son format"},{mot:"caractère",def:"une lettre, un chiffre ou un signe d'un texte"},{mot:"différence",def:"un octet qui n'a pas la même valeur dans les deux fichiers"},{mot:"sauvegarde",def:"un fichier qui garde l'état d'une partie ou d'un travail"},{mot:"kilooctet",def:"mille octets"},{mot:"hexadécimal",def:"la base seize : deux chiffres suffisent pour un octet"}],Wa=[{mot:"somme de contrôle",def:"un nombre calculé avec tous les octets : s'il change, le fichier a changé"},{mot:"éditeur hexadécimal",def:"le programme qui montre les octets d'un fichier, un par un"},{mot:"comparer deux fichiers",def:"changer une seule chose, sauvegarder, puis chercher l'octet qui a changé"},{mot:"code ASCII",def:"le nombre qui représente un caractère dans un fichier texte"},{mot:"clé USB",def:"un stockage qu'on emporte dans sa poche"}],Mh=[{mot:"si",def:"en français, le mot de la condition : en Python on écrit if"},{mot:"if",def:"le mot-clé qui commence une condition"},{mot:"def",def:"le mot-clé qui commence une fonction"},{mot:"for",def:"le mot-clé d'une boucle qui répète un nombre de fois connu"},{mot:"int",def:"le type des nombres entiers"},{mot:"str",def:"le type des textes"},{mot:"bug",def:"une erreur dans un programme"},{mot:"else",def:"le mot-clé du « sinon » d'une condition"},{mot:"vrai",def:"une condition respectée : True"},{mot:"faux",def:"une condition qui n'est pas respectée : False"},{mot:"test",def:"on lance le programme pour voir s'il fait ce qu'on attend"},{mot:"print",def:"la fonction qui affiche à l'écran"},{mot:"input",def:"la fonction qui attend ce que tape l'utilisateur"},{mot:"while",def:"le mot-clé d'une boucle qui répète tant qu'une condition est vraie"},{mot:"range",def:"la suite des nombres parcourus par une boucle for"},{mot:"liste",def:"plusieurs valeurs rangées dans l'ordre, entre crochets"},{mot:"ligne",def:"une instruction par ligne, exécutées de haut en bas"},{mot:"sinon",def:"ce que le programme fait quand la condition est fausse"},{mot:"boucle",def:"elle répète les mêmes instructions"},{mot:"python",def:"le langage de programmation du lycée"},{mot:"entier",def:"un nombre sans virgule"},{mot:"valeur",def:"ce qui est rangé dans une variable"},{mot:"script",def:"un fichier de programme"},{mot:"erreur",def:"le programme s'arrête et dit à quelle ligne"},{mot:"virgule",def:"elle sépare deux valeurs"},{mot:"variable",def:"un nom qui désigne une valeur gardée en mémoire"},{mot:"fonction",def:"des instructions regroupées sous un nom, qu'on appelle"},{mot:"afficher",def:"écrire à l'écran : c'est le rôle de print"},{mot:"résultat",def:"ce qu'une fonction renvoie"},{mot:"condition",def:"un test qui est vrai ou faux"},{mot:"programme",def:"une suite d'instructions pour la machine"},{mot:"guillemets",def:"ils entourent un texte"},{mot:"instruction",def:"un ordre donné à la machine"},{mot:"indentation",def:"le décalage en début de ligne, qui dit ce qui est dans la boucle"}],Mu=[{mot:"boucle for",def:"elle répète un nombre de fois connu d'avance"},{mot:"boucle while",def:"elle répète tant que la condition est vraie"},{mot:"message d'erreur",def:"il dit quelle ligne pose problème, et pourquoi"},{mot:"ligne de code",def:"une instruction du programme"},{mot:"nom de variable",def:"sans espace ni accent, il dit ce que la variable contient"}],Gc=[{mot:"un",def:"le courant passe"},{mot:"bus",def:"les fils qui relient les parties de l'ordinateur"},{mot:"bit",def:"un 0 ou un 1"},{mot:"puce",def:"un circuit gravé dans du silicium"},{mot:"zéro",def:"le courant ne passe pas"},{mot:"code",def:"le nombre qui désigne une instruction"},{mot:"porte",def:"un petit circuit qui combine des bits"},{mot:"octet",def:"8 bits"},{mot:"cache",def:"une petite mémoire très rapide, près du processeur"},{mot:"écran",def:"une sortie : il montre le résultat"},{mot:"calcul",def:"ce que fait le processeur avec des nombres"},{mot:"entrée",def:"ce qui arrive dans la machine : clavier, souris"},{mot:"sortie",def:"ce qui sort de la machine : écran, son"},{mot:"disque",def:"il garde les données quand la machine est éteinte"},{mot:"donnée",def:"une valeur rangée en mémoire"},{mot:"signal",def:"une tension qui change au cours du temps"},{mot:"mémoire",def:"des cases numérotées où sont rangés les octets"},{mot:"adresse",def:"le numéro d'une case de la mémoire"},{mot:"horloge",def:"elle donne le rythme : un pas à chaque battement"},{mot:"circuit",def:"des composants reliés par des fils"},{mot:"binaire",def:"écrit seulement avec des 0 et des 1"},{mot:"clavier",def:"une entrée : chaque touche envoie un code"},{mot:"courant",def:"l'électricité qui circule dans les fils"},{mot:"registre",def:"une case de mémoire dans le processeur"},{mot:"compteur",def:"il dit quelle instruction vient ensuite"},{mot:"addition",def:"l'opération que le processeur fait le plus souvent"},{mot:"programme",def:"une suite d'instructions rangée en mémoire"},{mot:"processeur",def:"il exécute les instructions, une par une"},{mot:"transistor",def:"un interrupteur minuscule, commandé par un courant"},{mot:"instruction",def:"un ordre très simple pour le processeur"}],qa=[{mot:"carte mère",def:"la grande carte qui relie tous les composants"},{mot:"porte logique",def:"un circuit qui combine deux bits pour en faire un"},{mot:"mémoire vive",def:"la mémoire de travail, effacée quand on éteint"},{mot:"unité de calcul",def:"la partie du processeur qui fait les opérations"},{mot:"compteur de programme",def:"le registre qui contient l'adresse de la prochaine instruction"}],yh=[{mot:"ia",def:"un programme qui a appris à partir de beaucoup d'exemples"},{mot:"mot",def:"le modèle écrit sa réponse un mot après l'autre"},{mot:"test",def:"on essaie, puis on vérifie la réponse"},{mot:"biais",def:"une erreur qui penche toujours du même côté"},{mot:"doute",def:"ce qu'on garde tant que la réponse n'est pas vérifiée"},{mot:"outil",def:"ce qu'est une IA : elle aide, elle ne décide pas"},{mot:"robot",def:"une machine qui agit ; une IA n'en est pas forcément un"},{mot:"texte",def:"ce que produit un modèle de langage"},{mot:"image",def:"une IA peut en fabriquer une qui n'a jamais existé"},{mot:"citer",def:"dire d'où vient une information"},{mot:"preuve",def:"ce qui montre qu'une réponse est juste"},{mot:"source",def:"l'endroit d'où vient une information"},{mot:"modèle",def:"le programme entraîné qui produit les réponses"},{mot:"prompt",def:"la demande qu'on écrit à une IA"},{mot:"erreur",def:"une IA peut en faire en ayant l'air sûre d'elle"},{mot:"hasard",def:"la même demande ne donne pas toujours la même réponse"},{mot:"résumé",def:"un texte plus court qui garde l'essentiel"},{mot:"relire",def:"ce qu'on fait toujours avant d'utiliser une réponse"},{mot:"réseau",def:"des neurones artificiels reliés entre eux"},{mot:"données",def:"les exemples qui ont servi à entraîner le modèle"},{mot:"réponse",def:"ce que rend l'IA : à vérifier"},{mot:"neurone",def:"une petite unité de calcul d'un réseau"},{mot:"prédire",def:"choisir le mot le plus probable pour la suite"},{mot:"exemple",def:"un modèle apprend à partir de millions d'exemples"},{mot:"vérifier",def:"comparer la réponse à une source sûre"},{mot:"déléguer",def:"confier une tâche à quelqu'un d'autre, ou à une IA"},{mot:"apprendre",def:"s'améliorer avec des exemples"},{mot:"entraîner",def:"régler un modèle avec beaucoup de données"},{mot:"assistant",def:"une IA à qui l'on parle par écrit"},{mot:"brouillon",def:"un premier texte à corriger : ce que donne souvent une IA"},{mot:"réfléchir",def:"ce qu'on fait d'abord, avant de demander à l'IA"},{mot:"confiance",def:"elle se mérite : on vérifie avant de l'accorder"}],yu=[{mot:"intelligence artificielle",def:"des programmes qui font des tâches qu'on croyait réservées aux humains"},{mot:"vérifier la source",def:"le réflexe devant une réponse d'IA"},{mot:"réseau de neurones",def:"le type de programme qui apprend à partir d'exemples"},{mot:"esprit critique",def:"ne pas croire une réponse sans la vérifier"},{mot:"réfléchir d'abord",def:"ce qu'on fait avant de déléguer, pour ne pas rouiller"}],Wc=[{mot:"ip",def:"le début de « adresse IP » : le numéro d'une machine sur le réseau"},{mot:"web",def:"les pages reliées par des liens, qu'on lit avec un navigateur"},{mot:"lien",def:"un clic dessus mène à une autre page"},{mot:"site",def:"des pages web rangées sous une même adresse"},{mot:"wifi",def:"un réseau sans fil, par ondes radio"},{mot:"onde",def:"elle porte le signal dans l'air, sans fil"},{mot:"route",def:"le chemin que suit un paquet, de routeur en routeur"},{mot:"débit",def:"la quantité de données transmises par seconde"},{mot:"fibre",def:"un fil de verre qui porte le signal sous forme de lumière"},{mot:"câble",def:"il relie deux machines du réseau"},{mot:"paquet",def:"un petit morceau de message, qui voyage seul sur le réseau"},{mot:"réseau",def:"des machines reliées entre elles pour échanger des données"},{mot:"client",def:"la machine qui demande une page ou un fichier"},{mot:"serveur",def:"la machine qui répond aux demandes des autres"},{mot:"routeur",def:"il lit l'adresse d'un paquet et l'envoie dans la bonne direction"},{mot:"adresse",def:"elle dit à quelle machine un paquet doit arriver"},{mot:"antenne",def:"elle envoie et reçoit les ondes radio"},{mot:"message",def:"il est découpé en paquets avant de partir"},{mot:"requête",def:"la demande qu'un client envoie à un serveur"},{mot:"réponse",def:"ce que le serveur renvoie au client"},{mot:"internet",def:"le réseau qui relie les réseaux du monde entier"},{mot:"émetteur",def:"il envoie le signal"},{mot:"récepteur",def:"il reçoit le signal"},{mot:"protocole",def:"les règles que suivent deux machines pour se comprendre"},{mot:"navigateur",def:"le programme qui affiche les pages web"},{mot:"fréquence",def:"le nombre de vibrations d'une onde par seconde"},{mot:"transmettre",def:"faire passer un message d'une machine à une autre"},{mot:"satellite",def:"il relaie les signaux depuis l'espace"}],Xa=[{mot:"adresse ip",def:"le numéro d'une machine sur le réseau"},{mot:"nom de domaine",def:"l'adresse d'un site, écrite avec des mots"},{mot:"réseau local",def:"les machines d'une maison ou d'un lycée, reliées entre elles"},{mot:"onde radio",def:"elle porte le signal de l'antenne jusqu'au récepteur"},{mot:"perte de paquets",def:"des morceaux du message ne sont pas arrivés"}],ep=[{mot:"ici val-brume",def:"message envoyé : le quartier général sait où tu es"},{mot:"le gaz accalmie",def:"message envoyé : ils savent ce qui a été lâché sur la place"},{mot:"ils le savaient",def:"message envoyé : les étiquettes des barils sont la preuve"},{mot:"le remède existe",def:"message envoyé. Une voix répond : « Restez où vous êtes, on vient. »"}],qc=(...n)=>n.flat().filter((e,t,i)=>i.findIndex(s=>Gn(s.mot)===Gn(e.mot))===t),tp=qc(Vc,Hc,Mh,Gc,Wc,yh),pi=[{id:"1",titre:"La nuit des bits",sousTitre:"Le vocabulaire de la communication binaire",graine:1977,mots:Vc,expressions:Ga,plan:[{decor:"village",longueur:22,repere:"eglise"},{decor:"village",longueur:22,tourne:15},{decor:"marecage",longueur:22,tourne:-25},{decor:"marecage",longueur:20,tourne:10},{decor:"marecage",longueur:26,tourne:-10}],vagues:[{nombre:6,intervalle:4.5,vitesse:.75,sortes:["zombie","zombie","squelette"],lieu:0,regard:-1,tombes:!0},{nombre:8,intervalle:4,vitesse:.85,sortes:["zombie","homme-citrouille","epouvantail","chien"],lieu:1,chef:{sorte:"geant",coups:3}},{nombre:9,intervalle:3.6,vitesse:.95,sortes:["zombie","chauve-souris","fantome","sorciere"],lieu:2},{nombre:10,intervalle:3.3,vitesse:1,sortes:["squelette","fantome","araignee","loup","ours"],lieu:3},{nombre:12,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","chauve-souris","araignee","loup","hyene","ours"],lieu:4,chef:{sorte:"poulpe",coups:4}}]},{id:"2",titre:"Le cimetière des fichiers",sousTitre:"Fichiers, stockage et comparaison en hexadécimal",graine:4096,mots:Hc,expressions:Wa,trajet:"voiture",plan:[{decor:"ville",longueur:22},{decor:"ville",longueur:22,tourne:90},{decor:"chateau",longueur:22,tourne:-20,monte:3},{decor:"chateau",longueur:20},{decor:"chateau",longueur:24,tourne:15}],vagues:[{nombre:7,intervalle:4.2,vitesse:.85,sortes:["zombie","chien","chauve-souris"],lieu:0},{nombre:9,intervalle:3.7,vitesse:.95,sortes:["zombie","cochon","araignee","chien"],lieu:1,regard:1,chef:{sorte:"geant",coups:3}},{nombre:10,intervalle:3.4,vitesse:1,sortes:["squelette","fantome","sorciere","citrouille"],lieu:2},{nombre:11,intervalle:3.1,vitesse:1.1,sortes:["squelette","araignee","loup","fantome","ours","hyene"],lieu:3},{nombre:13,intervalle:2.8,vitesse:1.2,sortes:["zombie","squelette","fantome","chauve-souris","araignee","loup","chien","cochon"],lieu:4,chef:{sorte:"momie",coups:5}}]},{id:"3",titre:"Une nuit d'hiver",sousTitre:"Révision : communication binaire, fichiers et stockage",graine:2512,mots:qc(Vc,Hc),expressions:[...Ga,...Wa],trajet:"train",plan:[{decor:"village",longueur:24},{decor:"village",longueur:22,tourne:-15},{decor:"village",longueur:4,tourne:15,monte:1.2,repere:"manoir"},{decor:"maison",longueur:24,porte:"porte",salle:{largeur:14,longueur:38}},{decor:"maison",longueur:7,tourne:180,dans:!0},{decor:"maison",longueur:8.5,tourne:-45,dans:!0},{decor:"maison",longueur:9,tourne:45,monte:5,dans:!0},{decor:"maison",longueur:1,tourne:-90,dans:!0},{decor:"etage",longueur:14,porte:"porte",salle:{largeur:5,longueur:14}},{decor:"etage",longueur:22,porte:"porte",salle:{largeur:16,longueur:22}},{decor:"bibliotheque",longueur:11,porte:"porte",salle:{largeur:8,longueur:11}},{decor:"passage",longueur:5,porte:"bibliotheque",monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"passage",longueur:5,tourne:90,monte:-1.55},{decor:"cuisine",longueur:18,porte:"porte",salle:{largeur:10,longueur:18}},{decor:"village",longueur:5,porte:"porte"}],vagues:[{nombre:7,intervalle:3.8,vitesse:.95,sortes:["zombie","chien","epouvantail"],lieu:0,regard:1},{nombre:7,intervalle:3.5,vitesse:1,sortes:["zombie","loup","homme-citrouille","chauve-souris","citrouille"],lieu:1},{nombre:5,intervalle:4,vitesse:.9,sortes:["chauve-souris","araignee","fantome"],lieu:3,passage:"perron"},{nombre:8,intervalle:2.6,vitesse:1,sortes:["lutin","lutin","lutin","renne"],lieu:4,jusqua:7,deFace:!0,maxPresents:3,allure:"fuite",scenette:{quoi:"noel",cote:0,renforts:0,calme:!0}},{nombre:7,intervalle:3.2,vitesse:1,sortes:["lutin"],lieu:8,passage:"monte",surprises:.6},{nombre:7,intervalle:3,vitesse:1.05,sortes:["lutin","lutin","renne"],lieu:9,surprises:.4},{nombre:4,intervalle:3.4,vitesse:1,sortes:["lutin"],lieu:15,passage:"descend",chef:{sorte:"pere-noel",coups:5,escorte:"renne",vicieux:!0}}]},{id:"4",titre:"Le quai désert",sousTitre:"Le vocabulaire de Python",graine:2026,mots:Mh,expressions:Mu,plan:[{decor:"village",longueur:8},{decor:"gare",longueur:22,tourne:-20,repere:"voie"},{decor:"gare",longueur:22,repere:"voie"},{decor:"gare",longueur:24,tourne:10,repere:"voie"},{decor:"gare",longueur:22,tourne:-10,repere:"voie"}],vagues:[{nombre:8,intervalle:4,vitesse:.9,sortes:["zombie","chien","chauve-souris"],lieu:1},{nombre:10,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","chien","araignee"],lieu:2,chef:{sorte:"geant",coups:4}},{nombre:10,intervalle:3.3,vitesse:1.05,sortes:["zombie","fantome","loup","hyene","chauve-souris"],lieu:3,scenette:{quoi:"train",cote:-1,renforts:3}},{nombre:11,intervalle:3.1,vitesse:1.05,sortes:["zombie","squelette","fantome","ours","loup","chien","araignee"],lieu:4,chef:{sorte:"momie",coups:4}}]},{id:"5",titre:"L'usine abandonnée",sousTitre:"Dans la machine : processeur et mémoire",graine:6502,mots:Gc,expressions:qa,plan:[{decor:"gare",longueur:22,repere:"voie"},{decor:"usine",longueur:20,porte:"porte",salle:{largeur:18,longueur:52}},{decor:"usine",longueur:8,monte:4,dans:!0},{decor:"usine",longueur:20,dans:!0},{decor:"usine",longueur:4,monte:-4,dans:!0},{decor:"usine",longueur:20,porte:"porte",salle:{largeur:12,longueur:20}},{decor:"foret",longueur:6,porte:"porte"}],vagues:[{nombre:8,intervalle:3.8,vitesse:.95,sortes:["zombie","araignee","chien"],lieu:0},{nombre:10,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","cochon","chauve-souris"],lieu:1,surprises:.7,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.4,vitesse:1,sortes:["squelette","fantome","hyene","araignee","loup"],lieu:3,surprises:.6},{nombre:8,intervalle:3.5,vitesse:1,sortes:["zombie","squelette","ours","hyene","chien","araignee","chauve-souris"],lieu:5,surprises:.5,chef:{sorte:"momie",coups:4}}]},{id:"6",titre:"Les grands sapins",sousTitre:"Le bon usage de l'intelligence artificielle",graine:1956,mots:yh,expressions:yu,plan:[{decor:"foret",longueur:22},{decor:"foret",longueur:22,tourne:20},{decor:"foret",longueur:24,tourne:-30},{decor:"foret",longueur:22,tourne:15}],vagues:[{nombre:9,intervalle:3.8,vitesse:.95,sortes:["loup","hyene","chauve-souris","zombie"],lieu:0},{nombre:10,intervalle:3.2,vitesse:1.05,sortes:["epouvantail","sorciere","fantome","hyene","ours","chauve-souris"],lieu:1,regard:-1,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.6,vitesse:1,sortes:["zombie","ours","loup","araignee"],lieu:2,scenette:{quoi:"helico",cote:1,renforts:2}},{nombre:11,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","ours","loup","hyene","araignee","chauve-souris"],lieu:3,chef:{sorte:"momie",coups:5}}]},{id:"7",titre:"La route du col",sousTitre:"Réseaux et Internet",graine:1969,mots:Wc,expressions:Xa,trajet:"voiture",plan:[{decor:"montagne",longueur:22,monte:3},{decor:"montagne",longueur:22,tourne:20,monte:4.5},{decor:"montagne",longueur:22,tourne:-30,monte:-3},{decor:"montagne",longueur:22,tourne:15,monte:4,repere:"bunker"}],vagues:[{nombre:8,intervalle:3.8,vitesse:.95,sortes:["loup","chauve-souris","zombie"],lieu:0},{nombre:9,intervalle:3.4,vitesse:1,sortes:["loup","ours","hyene","araignee"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:9,intervalle:3.3,vitesse:1.05,sortes:["zombie","squelette","loup","chauve-souris"],lieu:2},{nombre:8,intervalle:3.3,vitesse:1.05,sortes:["loup","ours","hyene","zombie"],lieu:3,chef:{sorte:"momie",coups:4}}]},{id:"8",titre:"Sous la roche",sousTitre:"Révision : la machine et le réseau",graine:1984,mots:qc(Gc,Wc),expressions:[...qa,...Xa],message:ep,plan:[{decor:"montagne",longueur:6,repere:"bunker"},{decor:"base",longueur:14,porte:"sas",salle:{largeur:5,longueur:14}},{decor:"base",longueur:22,porte:"porte",salle:{largeur:16,longueur:22}},{decor:"base",longueur:16,porte:"porte",salle:{largeur:12,longueur:16}}],vagues:[{nombre:7,intervalle:3.6,vitesse:.95,sortes:["zombie","squelette","araignee"],lieu:1},{nombre:8,intervalle:3.4,vitesse:1,sortes:["zombie","squelette","chien","chauve-souris"],lieu:2,surprises:.5},{nombre:8,intervalle:3.2,vitesse:1.05,sortes:["zombie","fantome","araignee","cochon"],lieu:2,chef:{sorte:"geant",coups:4}},{nombre:4,intervalle:3.4,vitesse:1,sortes:["loup","hyene"],lieu:3,chef:{sorte:"emetteur",coups:4,escorte:"loup"}}]},{id:"9",titre:"La sortie",sousTitre:"Révision : les mots de tous les niveaux",graine:1815,mots:tp,expressions:[...Ga,...Wa,...Mu,...qa,...Xa,...yu],plan:[{decor:"tunnel",longueur:20},{decor:"tunnel",longueur:20,tourne:30,monte:-2},{decor:"lave",longueur:22,tourne:-20,repere:"faille"},{decor:"lave",longueur:26,tourne:10}],vagues:[{nombre:8,intervalle:3.5,vitesse:1,sortes:["zombie","squelette","araignee","chauve-souris"],lieu:0},{nombre:9,intervalle:3.2,vitesse:1.05,sortes:["zombie","fantome","ours","loup","chauve-souris"],lieu:1,chef:{sorte:"geant",coups:4}},{nombre:10,intervalle:3,vitesse:1.1,sortes:["zombie","squelette","fantome","loup","hyene","ours"],lieu:2},{nombre:8,intervalle:3,vitesse:1.1,sortes:["fantome","chauve-souris","squelette","loup"],lieu:3,chef:{sorte:"golem",coups:6}}]}];function Gn(n){return n.toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[’‘]/g,"'").normalize("NFD").replace(/[̀-ͯ]/g,"")}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yl="169",np=0,Su=1,ip=2,Sh=1,sp=2,Pi=3,Fi=0,Un=1,kn=2,is=0,Js=1,sn=2,bu=3,Eu=4,rp=5,_s=100,op=101,ap=102,cp=103,lp=104,up=200,dp=201,hp=202,fp=203,Xc=204,jc=205,pp=206,mp=207,gp=208,vp=209,_p=210,xp=211,Mp=212,yp=213,Sp=214,Yc=0,$c=1,Kc=2,ir=3,Jc=4,Zc=5,Qc=6,el=7,Ea=0,bp=1,Ep=2,ss=0,Tp=1,Ap=2,wp=3,Rp=4,Cp=5,Pp=6,Lp=7,Tu="attached",Ip="detached",bh=300,sr=301,rr=302,tl=303,nl=304,Ta=306,Ss=1e3,es=1001,da=1002,hn=1003,Eh=1004,Hr=1005,Vn=1006,$o=1007,Ii=1008,Oi=1009,Th=1010,Ah=1011,Kr=1012,$l=1013,bs=1014,ri=1015,so=1016,Kl=1017,Jl=1018,or=1020,wh=35902,Rh=1021,Ch=1022,$n=1023,Ph=1024,Lh=1025,Zs=1026,ar=1027,Zl=1028,Ql=1029,Ih=1030,eu=1031,tu=1033,Ko=33776,Jo=33777,Zo=33778,Qo=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,cl=37492,ll=37496,ul=37808,dl=37809,hl=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,_l=37816,xl=37817,Ml=37818,yl=37819,Sl=37820,bl=37821,ea=36492,El=36494,Tl=36495,Dh=36283,Al=36284,wl=36285,Rl=36286,Jr=2300,Zr=2301,ja=2302,Au=2400,wu=2401,Ru=2402,Dp=2500,Up=0,Uh=1,Cl=2,Np=3200,Fp=3201,Aa=0,Op=1,Zi="",on="srgb",mn="srgb-linear",nu="display-p3",wa="display-p3-linear",ha="linear",Vt="srgb",fa="rec709",pa="p3",As=7680,Cu=519,Bp=512,zp=513,kp=514,Nh=515,Vp=516,Hp=517,Gp=518,Wp=519,Pl=35044,Pu="300 es",Di=2e3,ma=2001;class fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lu=1234567;const qr=Math.PI/180,cr=180/Math.PI;function ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function yn(n,e,t){return Math.max(e,Math.min(t,n))}function iu(n,e){return(n%e+e)%e}function qp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Xp(n,e,t){return n!==e?(t-n)/(e-n):0}function Xr(n,e,t){return(1-t)*n+t*e}function jp(n,e,t,i){return Xr(n,e,1-Math.exp(-t*i))}function Yp(n,e=1){return e-Math.abs(iu(n,e*2)-e)}function $p(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zp(n,e){return n+Math.random()*(e-n)}function Qp(n){return n*(.5-Math.random())}function em(n){n!==void 0&&(Lu=n);let e=Lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tm(n){return n*qr}function nm(n){return n*cr}function im(n){return(n&n-1)===0&&n!==0}function sm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function om(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const am={DEG2RAD:qr,RAD2DEG:cr,generateUUID:ai,clamp:yn,euclideanModulo:iu,mapLinear:qp,inverseLerp:Xp,lerp:Xr,damp:jp,pingpong:Yp,smoothstep:$p,smootherstep:Kp,randInt:Jp,randFloat:Zp,randFloatSpread:Qp,seededRandom:em,degToRad:tm,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:Lt,denormalize:ii};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,i,s,r,o,a,c,l){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],A=s[1],E=s[4],S=s[7],O=s[2],L=s[5],C=s[8];return r[0]=o*v+a*A+c*O,r[3]=o*p+a*E+c*L,r[6]=o*m+a*S+c*C,r[1]=l*v+u*A+d*O,r[4]=l*p+u*E+d*L,r[7]=l*m+u*S+d*C,r[2]=h*v+f*A+g*O,r[5]=h*p+f*E+g*L,r[8]=h*m+f*S+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ya=new ut;function Fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){const n=Qr("canvas");return n.style.display="block",n}const Iu={};function ta(n){n in Iu||(Iu[n]=!0,console.warn(n))}function lm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function um(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dm(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Du=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uu=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Tr={[mn]:{transfer:ha,primaries:fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[on]:{transfer:Vt,primaries:fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[wa]:{transfer:ha,primaries:pa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Uu),fromReference:n=>n.applyMatrix3(Du)},[nu]:{transfer:Vt,primaries:pa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Uu),fromReference:n=>n.applyMatrix3(Du).convertLinearToSRGB()}},hm=new Set([mn,wa]),wt={enabled:!0,_workingColorSpace:mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!hm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Tr[e].toReference,s=Tr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Tr[n].primaries},getTransfer:function(n){return n===Zi?ha:Tr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Tr[e].luminanceCoefficients)}};function Qs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ws;class fm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=Qr("canvas")),ws.width=e.width,ws.height=e.height;const i=ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qs(t[i]/255)*255):t[i]=Qs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pm=0;class Oh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mm=0;class an extends fr{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,i=es,s=es,r=Vn,o=Ii,a=$n,c=Oi,l=an.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ai(),this.name="",this.source=new Oh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=bh;an.DEFAULT_ANISOTROPY=1;class Ct{constructor(e=0,t=0,i=0,s=1){Ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,S=(f+1)/2,O=(m+1)/2,L=(u+h)/4,C=(d+v)/4,H=(g+p)/4;return E>S&&E>O?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=L/i,r=C/i):S>O?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=L/s,r=H/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=C/r,s=H/r),this.set(i,s,r,t),this}let A=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(d-v)/A,this.z=(h-u)/A,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gm extends fr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Oh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends gm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Bh extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vm extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==h||l!==f||u!==g){let p=1-a;const m=c*h+l*f+u*g+d*v,A=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const O=Math.sqrt(E),L=Math.atan2(O,m*A);p=Math.sin(p*L)/O,a=Math.sin(a*L)/O}const S=a*A;if(c=c*p+h*S,l=l*p+f*S,u=u*p+g*S,d=d*p+v*S,p===1-a){const O=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=O,l*=O,u*=O,d*=O}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new U,Nu=new mi;class ci{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),mo.subVectors(this.max,Ar),Rs.subVectors(e.a,Ar),Cs.subVectors(e.b,Ar),Ps.subVectors(e.c,Ar),Hi.subVectors(Cs,Rs),Gi.subVectors(Ps,Cs),as.subVectors(Rs,Ps);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-as.z,as.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,as.z,0,-as.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-as.y,as.x,0];return!Za(t,Rs,Cs,Ps,mo)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,Rs,Cs,Ps,mo))?!1:(go.crossVectors(Hi,Gi),t=[go.x,go.y,go.z],Za(t,Rs,Cs,Ps,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Si=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,po=new ci,Rs=new U,Cs=new U,Ps=new U,Hi=new U,Gi=new U,as=new U,Ar=new U,mo=new U,go=new U,cs=new U;function Za(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);const a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),u=i.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const _m=new ci,wr=new U,Qa=new U;class vi{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);const t=wr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Qa)),this.expandByPoint(wr.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new U,ec=new U,vo=new U,Wi=new U,tc=new U,_o=new U,nc=new U;class Ra{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ec.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(ec);const r=e.distanceTo(t)*.5,o=-this.direction.dot(vo),a=Wi.dot(this.direction),c=-Wi.dot(vo),l=Wi.lengthSq(),u=Math.abs(1-o*o);let d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ec).addScaledVector(vo,h),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,s,r){tc.subVectors(t,e),_o.subVectors(i,e),nc.crossVectors(tc,_o);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);const c=a*this.direction.dot(_o.crossVectors(Wi,_o));if(c<0)return null;const l=a*this.direction.dot(tc.cross(Wi));if(l<0||c+l>o)return null;const u=-a*Wi.dot(nc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,i,s,r,o,a,c,l,u,d,h,f,g,v,p){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,v,p)}set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,v=l*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,v=l*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){const h=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,Mm)}lookAt(e,t,i){const s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),qi.crossVectors(i,On),qi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),qi.crossVectors(i,On)),qi.normalize(),xo.crossVectors(On,qi),s[0]=qi.x,s[4]=xo.x,s[8]=On.x,s[1]=qi.y,s[5]=xo.y,s[9]=On.y,s[2]=qi.z,s[6]=xo.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],A=i[3],E=i[7],S=i[11],O=i[15],L=s[0],C=s[4],H=s[8],de=s[12],_=s[1],T=s[5],ne=s[9],q=s[13],re=s[2],te=s[6],Z=s[10],ce=s[14],J=s[3],Te=s[7],ye=s[11],Pe=s[15];return r[0]=o*L+a*_+c*re+l*J,r[4]=o*C+a*T+c*te+l*Te,r[8]=o*H+a*ne+c*Z+l*ye,r[12]=o*de+a*q+c*ce+l*Pe,r[1]=u*L+d*_+h*re+f*J,r[5]=u*C+d*T+h*te+f*Te,r[9]=u*H+d*ne+h*Z+f*ye,r[13]=u*de+d*q+h*ce+f*Pe,r[2]=g*L+v*_+p*re+m*J,r[6]=g*C+v*T+p*te+m*Te,r[10]=g*H+v*ne+p*Z+m*ye,r[14]=g*de+v*q+p*ce+m*Pe,r[3]=A*L+E*_+S*re+O*J,r[7]=A*C+E*T+S*te+O*Te,r[11]=A*H+E*ne+S*Z+O*ye,r[15]=A*de+E*q+S*ce+O*Pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*c*d-s*l*d-r*a*h+i*l*h+s*a*f-i*c*f)+v*(+t*c*f-t*l*h+r*o*h-s*o*f+s*l*u-r*c*u)+p*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+m*(-s*a*u-t*c*d+t*a*h+s*o*d-i*o*h+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],A=d*p*l-v*h*l+v*c*f-a*p*f-d*c*m+a*h*m,E=g*h*l-u*p*l-g*c*f+o*p*f+u*c*m-o*h*m,S=u*v*l-g*d*l+g*a*f-o*v*f-u*a*m+o*d*m,O=g*d*c-u*v*c-g*a*h+o*v*h+u*a*p-o*d*p,L=t*A+i*E+s*S+r*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/L;return e[0]=A*C,e[1]=(v*h*r-d*p*r-v*s*f+i*p*f+d*s*m-i*h*m)*C,e[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*m+i*c*m)*C,e[3]=(d*c*r-a*h*r-d*s*l+i*h*l+a*s*f-i*c*f)*C,e[4]=E*C,e[5]=(u*p*r-g*h*r+g*s*f-t*p*f-u*s*m+t*h*m)*C,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*C,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*f+t*c*f)*C,e[8]=S*C,e[9]=(g*d*r-u*v*r-g*i*f+t*v*f+u*i*m-t*d*m)*C,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*m+t*a*m)*C,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*C,e[12]=O*C,e[13]=(u*v*s-g*d*s+g*i*h-t*v*h-u*i*p+t*d*p)*C,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*p-t*a*p)*C,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*h+t*a*h)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,v=o*u,p=o*d,m=a*d,A=c*l,E=c*u,S=c*d,O=i.x,L=i.y,C=i.z;return s[0]=(1-(v+m))*O,s[1]=(f+S)*O,s[2]=(g-E)*O,s[3]=0,s[4]=(f-S)*L,s[5]=(1-(h+m))*L,s[6]=(p+A)*L,s[7]=0,s[8]=(g+E)*C,s[9]=(p-A)*C,s[10]=(1-(h+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);const l=1/r,u=1/o,d=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Di){const c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let f,g;if(a===Di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ma)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Di){const c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),h=(t+e)*l,f=(i+s)*u;let g,v;if(a===Di)g=(o+r)*d,v=-2*d;else if(a===ma)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ls=new U,ei=new rt,xm=new U(0,0,0),Mm=new U(1,1,1),qi=new U,xo=new U,On=new U,Fu=new rt,Ou=new mi;class Kn{constructor(e=0,t=0,i=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ym=0;const Bu=new U,Is=new mi,Ei=new rt,Mo=new U,Rr=new U,Sm=new U,bm=new mi,zu=new U(1,0,0),ku=new U(0,1,0),Vu=new U(0,0,1),Hu={type:"added"},Em={type:"removed"},Ds={type:"childadded",child:null},ic={type:"childremoved",child:null};class Ht extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new U,t=new Kn,i=new mi,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ut}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mo.copy(e):Mo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Rr,Mo,this.up):Ei.lookAt(Mo,Rr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Ei),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ht.DEFAULT_UP=new U(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new U,Ti=new U,sc=new U,Ai=new U,Us=new U,Ns=new U,Gu=new U,rc=new U,oc=new U,ac=new U,cc=new Ct,lc=new Ct,uc=new Ct;class Yn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ti.subVectors(e,t),s.cross(ti);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ti.subVectors(s,t),Ti.subVectors(i,t),sc.subVectors(e,t);const o=ti.dot(ti),a=ti.dot(Ti),c=ti.dot(sc),l=Ti.dot(Ti),u=Ti.dot(sc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return cc.setScalar(0),lc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,i),uc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(e,t,i,s){return ti.subVectors(i,t),Ti.subVectors(e,t),ti.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ti.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Yn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,i),Ns.subVectors(r,i),rc.subVectors(e,i);const c=Us.dot(rc),l=Ns.dot(rc);if(c<=0&&l<=0)return t.copy(i);oc.subVectors(e,s);const u=Us.dot(oc),d=Ns.dot(oc);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Us,o);ac.subVectors(e,r);const f=Us.dot(ac),g=Ns.dot(ac);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ns,a);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Gu.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Gu,a);const m=1/(p+v+h);return o=v*m,a=h*m,t.copy(i).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=iu(e,1),t=yn(t,0,1),i=yn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=dc(o,r,e+1/3),this.g=dc(o,r,e),this.b=dc(o,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=kh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return wt.fromWorkingColorSpace(vn.copy(this),e),Math.round(yn(vn.r*255,0,255))*65536+Math.round(yn(vn.g*255,0,255))*256+Math.round(yn(vn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(vn.copy(this),t);const i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=on){wt.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,i=vn.g,s=vn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(yo);const i=Xr(Xi.h,yo.h,t),s=Xr(Xi.s,yo.s,t),r=Xr(Xi.l,yo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Ve;Ve.NAMES=kh;let Tm=0;class Nn extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Js,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=jc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rn extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new U,So=new it;class In{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}}class Vh extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hh extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pn extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Am=0;const qn=new rt,hc=new Ht,Fs=new U,Bn=new ci,Cr=new ci,dn=new U;class Fn extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Hh:Vh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new pn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Bn.min,Cr.min),Bn.expandByPoint(dn),dn.addVectors(Bn.max,Cr.max),Bn.expandByPoint(dn)):(Bn.expandByPoint(Cr.min),Bn.expandByPoint(Cr.max))}Bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(e,l),dn.add(Fs)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let H=0;H<i.count;H++)a[H]=new U,c[H]=new U;const l=new U,u=new U,d=new U,h=new it,f=new it,g=new it,v=new U,p=new U;function m(H,de,_){l.fromBufferAttribute(i,H),u.fromBufferAttribute(i,de),d.fromBufferAttribute(i,_),h.fromBufferAttribute(r,H),f.fromBufferAttribute(r,de),g.fromBufferAttribute(r,_),u.sub(l),d.sub(l),f.sub(h),g.sub(h);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(T),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[H].add(v),a[de].add(v),a[_].add(v),c[H].add(p),c[de].add(p),c[_].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let H=0,de=A.length;H<de;++H){const _=A[H],T=_.start,ne=_.count;for(let q=T,re=T+ne;q<re;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const E=new U,S=new U,O=new U,L=new U;function C(H){O.fromBufferAttribute(s,H),L.copy(O);const de=a[H];E.copy(de),E.sub(O.multiplyScalar(O.dot(de))).normalize(),S.crossVectors(L,de);const T=S.dot(c[H])<0?-1:1;o.setXYZW(H,E.x,E.y,E.z,T)}for(let H=0,de=A.length;H<de;++H){const _=A[H],T=_.start,ne=_.count;for(let q=T,re=T+ne;q<re;q+=3)C(e.getX(q+0)),C(e.getX(q+1)),C(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,d=new U;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new In(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Fn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wu=new rt,ls=new Ra,bo=new vi,qu=new U,Eo=new U,To=new U,Ao=new U,fc=new U,wo=new U,Xu=new U,Ro=new U;class Mt extends Ht{constructor(e=new Fn,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(fc.fromBufferAttribute(d,e),o?wo.addScaledVector(fc,u):wo.addScaledVector(fc.sub(t),u))}t.add(wo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(bo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(bo,qu)===null||ls.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=o[p.materialIndex],A=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=A,O=E;S<O;S+=3){const L=a.getX(S),C=a.getX(S+1),H=a.getX(S+2);s=Co(this,m,e,i,l,u,d,L,C,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const A=a.getX(p),E=a.getX(p+1),S=a.getX(p+2);s=Co(this,o,e,i,l,u,d,A,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=o[p.materialIndex],A=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=A,O=E;S<O;S+=3){const L=S,C=S+1,H=S+2;s=Co(this,m,e,i,l,u,d,L,C,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const A=p,E=p+1,S=p+2;s=Co(this,o,e,i,l,u,d,A,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function wm(n,e,t,i,s,r,o,a){let c;if(e.side===Un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Fi,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ro);return l<t.near||l>t.far?null:{distance:l,point:Ro.clone(),object:n}}function Co(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Eo),n.getVertexPosition(c,To),n.getVertexPosition(l,Ao);const u=wm(n,e,t,i,Eo,To,Ao,Xu);if(u){const d=new U;Yn.getBarycoord(Xu,Eo,To,Ao,d),s&&(u.uv=Yn.getInterpolatedAttribute(s,a,c,l,d,new it)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,a,c,l,d,new it)),o&&(u.normal=Yn.getInterpolatedAttribute(o,a,c,l,d,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new U,materialIndex:0};Yn.getNormal(Eo,To,Ao,h.normal),u.face=h,u.barycoord=d}return u}class oi extends Fn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pn(l,3)),this.setAttribute("normal",new pn(u,3)),this.setAttribute("uv",new pn(d,2));function g(v,p,m,A,E,S,O,L,C,H,de){const _=S/C,T=O/H,ne=S/2,q=O/2,re=L/2,te=C+1,Z=H+1;let ce=0,J=0;const Te=new U;for(let ye=0;ye<Z;ye++){const Pe=ye*T-q;for(let Ye=0;Ye<te;Ye++){const He=Ye*_-ne;Te[v]=He*A,Te[p]=Pe*E,Te[m]=re,l.push(Te.x,Te.y,Te.z),Te[v]=0,Te[p]=0,Te[m]=L>0?1:-1,u.push(Te.x,Te.y,Te.z),d.push(Ye/C),d.push(1-ye/H),ce+=1}}for(let ye=0;ye<H;ye++)for(let Pe=0;Pe<C;Pe++){const Ye=h+Pe+te*ye,He=h+Pe+te*(ye+1),Y=h+(Pe+1)+te*(ye+1),he=h+(Pe+1)+te*ye;c.push(Ye,He,he),c.push(He,Y,he),J+=6}a.addGroup(f,J,de),f+=J,h+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Rn(n){const e={};for(let t=0;t<n.length;t++){const i=lr(n[t]);for(const s in i)e[s]=i[s]}return e}function Rm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const Cm={clone:lr,merge:Rn};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rs extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Wh extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new U,ju=new it,Yu=new it;class Pn extends Wh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Yu),t.subVectors(Yu,ju)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,Bs=1;class Im extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(Os,Bs,e,t);s.layers=this.layers,this.add(s);const r=new Pn(Os,Bs,e,t);r.layers=this.layers,this.add(r);const o=new Pn(Os,Bs,e,t);o.layers=this.layers,this.add(o);const a=new Pn(Os,Bs,e,t);a.layers=this.layers,this.add(a);const c=new Pn(Os,Bs,e,t);c.layers=this.layers,this.add(c);const l=new Pn(Os,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qh extends an{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:sr,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dm extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new rs({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:is});r.uniforms.tEquirect.value=t;const o=new Mt(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Vn),new Im(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const pc=new U,Um=new U,Nm=new ut;class gs{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=pc.subVectors(i,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Nm.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new vi,Po=new U;class su{constructor(e=new gs,t=new gs,i=new gs,s=new gs,r=new gs,o=new gs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],A=s[13],E=s[14],S=s[15];if(i[0].setComponents(c-r,h-l,p-f,S-m).normalize(),i[1].setComponents(c+r,h+l,p+f,S+m).normalize(),i[2].setComponents(c+o,h+u,p+g,S+A).normalize(),i[3].setComponents(c-o,h-u,p-g,S-A).normalize(),i[4].setComponents(c-a,h-d,p-v,S-E).normalize(),t===Di)i[5].setComponents(c+a,h+d,p+v,S+E).normalize();else if(t===ma)i[5].setComponents(a,d,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fm(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Cn extends Fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const A=m*h-o;for(let E=0;E<l;E++){const S=E*d-r;g.push(S,-A,0),v.push(0,0,1),p.push(E/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<a;A++){const E=A+l*m,S=A+l*(m+1),O=A+1+l*(m+1),L=A+1+l*m;f.push(E,S,L),f.push(S,O,L)}this.setIndex(f),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`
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
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Ng=`struct PhysicalMaterial {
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,av=`#define STANDARD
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
}`,cv=`#define TOON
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
}`,lv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Om,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Wm,batching_pars_vertex:qm,batching_vertex:Xm,begin_vertex:jm,beginnormal_vertex:Ym,bsdfs:$m,iridescence_fragment:Km,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:eg,clipping_planes_vertex:tg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:og,cube_uv_reflection_fragment:ag,defaultnormal_vertex:cg,displacementmap_pars_vertex:lg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:hg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:vg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Cg,envmap_vertex:xg,fog_vertex:Mg,fog_pars_vertex:yg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:wg,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Ng,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Hg,map_fragment:Gg,map_pars_fragment:Wg,map_particle_fragment:qg,map_particle_pars_fragment:Xg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:$g,morphcolor_vertex:Kg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Qg,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:l0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:h0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:x0,shadowmap_vertex:M0,shadowmask_pars_fragment:y0,skinbase_vertex:S0,skinning_pars_vertex:b0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:w0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:P0,transmission_pars_fragment:L0,uv_pars_fragment:I0,uv_pars_vertex:D0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:k0,cube_frag:V0,depth_vert:H0,depth_frag:G0,distanceRGBA_vert:W0,distanceRGBA_frag:q0,equirect_vert:X0,equirect_frag:j0,linedashed_vert:Y0,linedashed_frag:$0,meshbasic_vert:K0,meshbasic_frag:J0,meshlambert_vert:Z0,meshlambert_frag:Q0,meshmatcap_vert:ev,meshmatcap_frag:tv,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:ov,meshphysical_frag:av,meshtoon_vert:cv,meshtoon_frag:lv,points_vert:uv,points_frag:dv,shadow_vert:hv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},Se={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},fi={basic:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([Se.points,Se.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([Se.common,Se.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([Se.sprite,Se.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Rn([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Rn([Se.lights,Se.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};fi.physical={uniforms:Rn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Lo={r:0,b:0,g:0},ds=new Kn,gv=new rt;function vv(n,e,t,i,s,r,o){const a=new Ve(0);let c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function v(A){let E=!1;const S=g(A);S===null?m(a,c):S&&S.isColor&&(m(S,1),E=!0);const O=n.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(A,E){const S=g(E);S&&(S.isCubeTexture||S.mapping===Ta)?(u===void 0&&(u=new Mt(new oi(1,1,1),new rs({name:"BackgroundCubeMaterial",uniforms:lr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ds.copy(E.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler(ds)),u.material.toneMapped=wt.getTransfer(S.colorSpace)!==Vt,(d!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Mt(new Cn(2,2),new rs({name:"BackgroundMaterial",uniforms:lr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=wt.getTransfer(S.colorSpace)!==Vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,E){A.getRGB(Lo,Gh(n)),i.buffers.color.setClear(Lo.r,Lo.g,Lo.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),c=E,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(a,c)},render:v,addToRenderList:p}}function _v(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(_,T,ne,q,re){let te=!1;const Z=d(q,ne,T);r!==Z&&(r=Z,l(r.object)),te=f(_,q,ne,re),te&&g(_,q,ne,re),re!==null&&e.update(re,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,S(_,T,ne,q),re!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,T,ne){const q=ne.wireframe===!0;let re=i[_.id];re===void 0&&(re={},i[_.id]=re);let te=re[T.id];te===void 0&&(te={},re[T.id]=te);let Z=te[q];return Z===void 0&&(Z=h(c()),te[q]=Z),Z}function h(_){const T=[],ne=[],q=[];for(let re=0;re<t;re++)T[re]=0,ne[re]=0,q[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:ne,attributeDivisors:q,object:_,attributes:{},index:null}}function f(_,T,ne,q){const re=r.attributes,te=T.attributes;let Z=0;const ce=ne.getAttributes();for(const J in ce)if(ce[J].location>=0){const ye=re[J];let Pe=te[J];if(Pe===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(Pe=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(Pe=_.instanceColor)),ye===void 0||ye.attribute!==Pe||Pe&&ye.data!==Pe.data)return!0;Z++}return r.attributesNum!==Z||r.index!==q}function g(_,T,ne,q){const re={},te=T.attributes;let Z=0;const ce=ne.getAttributes();for(const J in ce)if(ce[J].location>=0){let ye=te[J];ye===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor));const Pe={};Pe.attribute=ye,ye&&ye.data&&(Pe.data=ye.data),re[J]=Pe,Z++}r.attributes=re,r.attributesNum=Z,r.index=q}function v(){const _=r.newAttributes;for(let T=0,ne=_.length;T<ne;T++)_[T]=0}function p(_){m(_,0)}function m(_,T){const ne=r.newAttributes,q=r.enabledAttributes,re=r.attributeDivisors;ne[_]=1,q[_]===0&&(n.enableVertexAttribArray(_),q[_]=1),re[_]!==T&&(n.vertexAttribDivisor(_,T),re[_]=T)}function A(){const _=r.newAttributes,T=r.enabledAttributes;for(let ne=0,q=T.length;ne<q;ne++)T[ne]!==_[ne]&&(n.disableVertexAttribArray(ne),T[ne]=0)}function E(_,T,ne,q,re,te,Z){Z===!0?n.vertexAttribIPointer(_,T,ne,re,te):n.vertexAttribPointer(_,T,ne,q,re,te)}function S(_,T,ne,q){v();const re=q.attributes,te=ne.getAttributes(),Z=T.defaultAttributeValues;for(const ce in te){const J=te[ce];if(J.location>=0){let Te=re[ce];if(Te===void 0&&(ce==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),ce==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),Te!==void 0){const ye=Te.normalized,Pe=Te.itemSize,Ye=e.get(Te);if(Ye===void 0)continue;const He=Ye.buffer,Y=Ye.type,he=Ye.bytesPerElement,Ae=Y===n.INT||Y===n.UNSIGNED_INT||Te.gpuType===$l;if(Te.isInterleavedBufferAttribute){const $=Te.data,be=$.stride,ze=Te.offset;if($.isInstancedInterleavedBuffer){for(let ht=0;ht<J.locationSize;ht++)m(J.location+ht,$.meshPerAttribute);_.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ht=0;ht<J.locationSize;ht++)p(J.location+ht);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ht=0;ht<J.locationSize;ht++)E(J.location+ht,Pe/J.locationSize,Y,ye,be*he,(ze+Pe/J.locationSize*ht)*he,Ae)}else{if(Te.isInstancedBufferAttribute){for(let $=0;$<J.locationSize;$++)m(J.location+$,Te.meshPerAttribute);_.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $=0;$<J.locationSize;$++)p(J.location+$);n.bindBuffer(n.ARRAY_BUFFER,He);for(let $=0;$<J.locationSize;$++)E(J.location+$,Pe/J.locationSize,Y,ye,Pe*he,Pe/J.locationSize*$*he,Ae)}}else if(Z!==void 0){const ye=Z[ce];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(J.location,ye);break;case 3:n.vertexAttrib3fv(J.location,ye);break;case 4:n.vertexAttrib4fv(J.location,ye);break;default:n.vertexAttrib1fv(J.location,ye)}}}}A()}function O(){H();for(const _ in i){const T=i[_];for(const ne in T){const q=T[ne];for(const re in q)u(q[re].object),delete q[re];delete T[ne]}delete i[_]}}function L(_){if(i[_.id]===void 0)return;const T=i[_.id];for(const ne in T){const q=T[ne];for(const re in q)u(q[re].object),delete q[re];delete T[ne]}delete i[_.id]}function C(_){for(const T in i){const ne=i[T];if(ne[_.id]===void 0)continue;const q=ne[_.id];for(const re in q)u(q[re].object),delete q[re];delete ne[_.id]}}function H(){de(),o=!0,r!==s&&(r=s,l(r.object))}function de(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:de,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:A}}function xv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<h.length;v++)t.update(g,i,h[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==$n&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const H=C===so&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Oi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ri&&!H)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){const C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:O,maxSamples:L}}function yv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new gs,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const A=r?0:i,E=A*4;let S=m.clippingState||null;c.value=S,S=u(g,h,E,f);for(let O=0;O!==E;++O)S[O]=t[O];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,S=f;E!==v;++E,S+=4)o.copy(d[E]).applyMatrix4(A,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Sv(n){let e=new WeakMap;function t(o,a){return a===tl?o.mapping=sr:a===nl&&(o.mapping=rr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===tl||a===nl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Dm(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Ca extends Wh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const $s=4,$u=[.125,.215,.35,.446,.526,.582],xs=20,mc=new Ca,Ku=new Ve;let gc=null,vc=0,_c=0,xc=!1;const vs=(1+Math.sqrt(5))/2,zs=1/vs,Ju=[new U(-vs,zs,0),new U(vs,zs,0),new U(-zs,0,vs),new U(zs,0,vs),new U(0,vs,-zs),new U(0,vs,zs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Zu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gc,vc,_c),this._renderer.xr.enabled=xc,e.scissorTest=!1,Io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:so,format:$n,colorSpace:mn,depthBuffer:!1},s=Qu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=Ev(r,e,t)}return s}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,mc)}_sceneToCubeUV(e,t,i,s){const a=new Pn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Ku),u.toneMapping=ss,u.autoClear=!1;const f=new rn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),g=new Mt(new oi,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(Ku),v=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):A===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const E=this._cubeSize;Io(s,A*E,m>2?E:0,E,E),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Io(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,mc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ju[(s-r-1)%Ju.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Mt(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):xs;p>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xs}`);const m=[];let A=0;for(let C=0;C<xs;++C){const H=C/v,de=Math.exp(-H*H/2);m.push(de),C===0?A+=de:C<p&&(A+=2*de)}for(let C=0;C<m.length;C++)m[C]=m[C]/A;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-i;const S=this._sizeLods[s],O=3*S*(s>E-$s?s-E+$s:0),L=4*(this._cubeSize-S);Io(t,O,L,3*S,2*S),c.setRenderTarget(t),c.render(d,mc)}}function bv(n){const e=[],t=[],i=[];let s=n;const r=n-$s+1+$u.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-$s?c=$u[o-n+$s-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,p=2,m=1,A=new Float32Array(v*g*f),E=new Float32Array(p*g*f),S=new Float32Array(m*g*f);for(let L=0;L<f;L++){const C=L%3*2/3-1,H=L>2?0:-1,de=[C,H,0,C+2/3,H,0,C+2/3,H+1,0,C,H,0,C+2/3,H+1,0,C,H+1,0];A.set(de,v*g*L),E.set(h,p*g*L);const _=[L,L,L,L,L,L];S.set(_,m*g*L)}const O=new Fn;O.setAttribute("position",new In(A,v)),O.setAttribute("uv",new In(E,p)),O.setAttribute("faceIndex",new In(S,m)),e.push(O),s>$s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qu(n,e,t){const i=new Es(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ev(n,e,t){const i=new Float32Array(xs),s=new U(0,1,0);return new rs({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function ed(){return new rs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function td(){return new rs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function Tv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===tl||c===nl,u=c===sr||c===rr;if(l||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Zu(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Zu(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Av(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ta("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(n,e,t,i){const s={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const g in h)e.update(h[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],n.ARRAY_BUFFER)}}function l(d){const h=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const A=f.array;v=f.version;for(let E=0,S=A.length;E<S;E+=3){const O=A[E+0],L=A[E+1],C=A[E+2];h.push(O,L,L,C,C,O)}}else if(g!==void 0){const A=g.array;v=g.version;for(let E=0,S=A.length/3-1;E<S;E+=3){const O=E+0,L=E+1,C=E+2;h.push(O,L,L,C,C,O)}}else return;const p=new(Fh(h)?Hh:Vh)(h,1);p.version=v;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Rv(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function l(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function d(h,f,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,v,0,g);let m=0;for(let A=0;A<g;A++)m+=f[A];for(let A=0;A<v.length;A++)t.update(m,i,v[A])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Cv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Pv(n,e,t){const i=new WeakMap,s=new Ct;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let _=function(){H.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var f=_;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),p===!0&&(S=3);let O=a.attributes.position.count*S,L=1;O>e.maxTextureSize&&(L=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const C=new Float32Array(O*L*4*d),H=new Bh(C,O,L,d);H.type=ri,H.needsUpdate=!0;const de=S*4;for(let T=0;T<d;T++){const ne=m[T],q=A[T],re=E[T],te=O*L*4*T;for(let Z=0;Z<ne.count;Z++){const ce=Z*de;g===!0&&(s.fromBufferAttribute(ne,Z),C[te+ce+0]=s.x,C[te+ce+1]=s.y,C[te+ce+2]=s.z,C[te+ce+3]=0),v===!0&&(s.fromBufferAttribute(q,Z),C[te+ce+4]=s.x,C[te+ce+5]=s.y,C[te+ce+6]=s.z,C[te+ce+7]=0),p===!0&&(s.fromBufferAttribute(re,Z),C[te+ce+8]=s.x,C[te+ce+9]=s.y,C[te+ce+10]=s.z,C[te+ce+11]=re.itemSize===4?s.w:1)}}h={count:d,texture:H,size:new it(O,L)},i.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Lv(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class jh extends an{constructor(e,t,i,s,r,o,a,c,l,u=Zs){if(u!==Zs&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Zs&&(i=bs),i===void 0&&u===ar&&(i=or),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yh=new an,nd=new jh(1,1),$h=new Bh,Kh=new vm,Jh=new qh,id=[],sd=[],rd=new Float32Array(16),od=new Float32Array(9),ad=new Float32Array(4);function pr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pa(n,e){let t=sd[e];t===void 0&&(t=new Int32Array(e),sd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function Fv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),ln(t,i)}}function Ov(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),ln(t,i)}}function Bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;rd.set(i),n.uniformMatrix4fv(this.addr,!1,rd),ln(t,i)}}function zv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function Hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function Gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function jv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(nd.compareFunction=Nh,r=nd):r=Yh,t.setTexture2D(e||r,s)}function Yv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Kh,s)}function $v(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Jh,s)}function Kv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$h,s)}function Jv(n){switch(n){case 5126:return Iv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Wv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}function Zv(n,e){n.uniform1fv(this.addr,e)}function Qv(n,e){const t=pr(e,this.size,2);n.uniform2fv(this.addr,t)}function e_(n,e){const t=pr(e,this.size,3);n.uniform3fv(this.addr,t)}function t_(n,e){const t=pr(e,this.size,4);n.uniform4fv(this.addr,t)}function n_(n,e){const t=pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i_(n,e){const t=pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s_(n,e){const t=pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r_(n,e){n.uniform1iv(this.addr,e)}function o_(n,e){n.uniform2iv(this.addr,e)}function a_(n,e){n.uniform3iv(this.addr,e)}function c_(n,e){n.uniform4iv(this.addr,e)}function l_(n,e){n.uniform1uiv(this.addr,e)}function u_(n,e){n.uniform2uiv(this.addr,e)}function d_(n,e){n.uniform3uiv(this.addr,e)}function h_(n,e){n.uniform4uiv(this.addr,e)}function f_(n,e,t){const i=this.cache,s=e.length,r=Pa(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yh,r[o])}function p_(n,e,t){const i=this.cache,s=e.length,r=Pa(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kh,r[o])}function m_(n,e,t){const i=this.cache,s=e.length,r=Pa(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jh,r[o])}function g_(n,e,t){const i=this.cache,s=e.length,r=Pa(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$h,r[o])}function v_(n){switch(n){case 5126:return Zv;case 35664:return Qv;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return u_;case 36295:return d_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}class __{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}}class x_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}}class M_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function cd(n,e){n.seq.push(e),n.map[e.id]=e}function y_(n,e,t){const i=n.name,s=i.length;for(Mc.lastIndex=0;;){const r=Mc.exec(i),o=Mc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cd(t,l===void 0?new __(a,n,e):new x_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new M_(a),cd(t,d)),t=d}}}class na{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);y_(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function ld(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const S_=37297;let b_=0;function E_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function T_(n){const e=wt.getPrimaries(wt.workingColorSpace),t=wt.getPrimaries(n);let i;switch(e===t?i="":e===pa&&t===fa?i="LinearDisplayP3ToLinearSRGB":e===fa&&t===pa&&(i="LinearSRGBToLinearDisplayP3"),n){case mn:case wa:return[i,"LinearTransferOETF"];case on:case nu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ud(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+E_(n.getShaderSource(e),o)}else return s}function A_(n,e){const t=T_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function w_(n,e){let t;switch(e){case Tp:t="Linear";break;case Ap:t="Reinhard";break;case wp:t="Cineon";break;case Rp:t="ACESFilmic";break;case Pp:t="AgX";break;case Lp:t="Neutral";break;case Cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Do=new U;function R_(){wt.getLuminanceCoefficients(Do);const n=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function P_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function L_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Gr(n){return n!==""}function dd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(I_,U_)}const D_=new Map;function U_(n,e){let t=lt[e];if(t===void 0){const i=D_.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}const N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(n){return n.replace(N_,F_)}function F_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function O_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===sp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function B_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rr:e="ENVMAP_MODE_REFRACTION";break}return e}function k_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ea:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case Ep:e="ENVMAP_BLENDING_ADD";break}return e}function V_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function H_(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=O_(t),l=B_(t),u=z_(t),d=k_(t),h=V_(t),f=C_(t),g=P_(r),v=s.createProgram();let p,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(p=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?lt.tonemapping_pars_fragment:"",t.toneMapping!==ss?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),o=Ll(o),o=dd(o,t),o=hd(o,t),a=Ll(a),a=dd(a,t),a=hd(a,t),o=fd(o),a=fd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=A+p+o,S=A+m+a,O=ld(s,s.VERTEX_SHADER,E),L=ld(s,s.FRAGMENT_SHADER,S);s.attachShader(v,O),s.attachShader(v,L),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(T){if(n.debug.checkShaderErrors){const ne=s.getProgramInfoLog(v).trim(),q=s.getShaderInfoLog(O).trim(),re=s.getShaderInfoLog(L).trim();let te=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,O,L);else{const ce=ud(s,O,"vertex"),J=ud(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+ne+`
`+ce+`
`+J)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(q===""||re==="")&&(Z=!1);Z&&(T.diagnostics={runnable:te,programLog:ne,vertexShader:{log:q,prefix:p},fragmentShader:{log:re,prefix:m}})}s.deleteShader(O),s.deleteShader(L),H=new na(s,v),de=L_(s,v)}let H;this.getUniforms=function(){return H===void 0&&C(this),H};let de;this.getAttributes=function(){return de===void 0&&C(this),de};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,S_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=L,this}let G_=0;class W_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new q_(e),t.set(e,i)),i}}class q_{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}}function X_(n,e,t,i,s,r,o){const a=new zh,c=new W_,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,ne,q,re){const te=q.fog,Z=re.geometry,ce=_.isMeshStandardMaterial?q.environment:null,J=(_.isMeshStandardMaterial?t:e).get(_.envMap||ce),Te=J&&J.mapping===Ta?J.image.height:null,ye=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ye=Pe!==void 0?Pe.length:0;let He=0;Z.morphAttributes.position!==void 0&&(He=1),Z.morphAttributes.normal!==void 0&&(He=2),Z.morphAttributes.color!==void 0&&(He=3);let Y,he,Ae,$;if(ye){const fn=fi[ye];Y=fn.vertexShader,he=fn.fragmentShader}else Y=_.vertexShader,he=_.fragmentShader,c.update(_),Ae=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);const be=n.getRenderTarget(),ze=re.isInstancedMesh===!0,ht=re.isBatchedMesh===!0,mt=!!_.map,nt=!!_.matcap,I=!!J,ie=!!_.aoMap,Be=!!_.lightMap,Oe=!!_.bumpMap,Xe=!!_.normalMap,yt=!!_.displacementMap,tt=!!_.emissiveMap,w=!!_.metalnessMap,M=!!_.roughnessMap,W=_.anisotropy>0,oe=_.clearcoat>0,pe=_.dispersion>0,le=_.iridescence>0,Ge=_.sheen>0,Ee=_.transmission>0,De=W&&!!_.anisotropyMap,st=oe&&!!_.clearcoatMap,ge=oe&&!!_.clearcoatNormalMap,Ue=oe&&!!_.clearcoatRoughnessMap,Ze=le&&!!_.iridescenceMap,Qe=le&&!!_.iridescenceThicknessMap,Ne=Ge&&!!_.sheenColorMap,xt=Ge&&!!_.sheenRoughnessMap,je=!!_.specularMap,Dt=!!_.specularColorMap,F=!!_.specularIntensityMap,we=Ee&&!!_.transmissionMap,ee=Ee&&!!_.thicknessMap,ue=!!_.gradientMap,Re=!!_.alphaMap,Le=_.alphaTest>0,gt=!!_.alphaHash,zt=!!_.extensions;let $t=ss;_.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($t=n.toneMapping);const Tt={shaderID:ye,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:he,defines:_.defines,customVertexShaderID:Ae,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:ht,batchingColor:ht&&re._colorsTexture!==null,instancing:ze,instancingColor:ze&&re.instanceColor!==null,instancingMorph:ze&&re.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:mn,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:nt,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:Te,aoMap:ie,lightMap:Be,bumpMap:Oe,normalMap:Xe,displacementMap:f&&yt,emissiveMap:tt,normalMapObjectSpace:Xe&&_.normalMapType===Op,normalMapTangentSpace:Xe&&_.normalMapType===Aa,metalnessMap:w,roughnessMap:M,anisotropy:W,anisotropyMap:De,clearcoat:oe,clearcoatMap:st,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ue,dispersion:pe,iridescence:le,iridescenceMap:Ze,iridescenceThicknessMap:Qe,sheen:Ge,sheenColorMap:Ne,sheenRoughnessMap:xt,specularMap:je,specularColorMap:Dt,specularIntensityMap:F,transmission:Ee,transmissionMap:we,thicknessMap:ee,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Js&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:Le,alphaHash:gt,combine:_.combine,mapUv:mt&&p(_.map.channel),aoMapUv:ie&&p(_.aoMap.channel),lightMapUv:Be&&p(_.lightMap.channel),bumpMapUv:Oe&&p(_.bumpMap.channel),normalMapUv:Xe&&p(_.normalMap.channel),displacementMapUv:yt&&p(_.displacementMap.channel),emissiveMapUv:tt&&p(_.emissiveMap.channel),metalnessMapUv:w&&p(_.metalnessMap.channel),roughnessMapUv:M&&p(_.roughnessMap.channel),anisotropyMapUv:De&&p(_.anisotropyMap.channel),clearcoatMapUv:st&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:xt&&p(_.sheenRoughnessMap.channel),specularMapUv:je&&p(_.specularMap.channel),specularColorMapUv:Dt&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:we&&p(_.transmissionMap.channel),thicknessMapUv:ee&&p(_.thicknessMap.channel),alphaMapUv:Re&&p(_.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Xe||W),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!Z.attributes.uv&&(mt||Re),fog:!!te,useFog:_.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:re.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ye,morphTextureStride:He,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&ne.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&wt.getTransfer(_.map.colorSpace)===Vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kn,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:zt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&_.extensions.multiDraw===!0||ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function A(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const ne in _.defines)T.push(ne),T.push(_.defines[ne]);return _.isRawShaderMaterial===!1&&(E(T,_),S(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function E(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function S(_,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),_.push(a.mask)}function O(_){const T=v[_.type];let ne;if(T){const q=fi[T];ne=Cm.clone(q.uniforms)}else ne=_.uniforms;return ne}function L(_,T){let ne;for(let q=0,re=u.length;q<re;q++){const te=u[q];if(te.cacheKey===T){ne=te,++ne.usedTimes;break}}return ne===void 0&&(ne=new H_(n,T,_,r),u.push(ne)),ne}function C(_){if(--_.usedTimes===0){const T=u.indexOf(_);u[T]=u[u.length-1],u.pop(),_.destroy()}}function H(_){c.remove(_)}function de(){c.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:O,acquireProgram:L,releaseProgram:C,releaseShaderCache:H,programs:u,dispose:de}}function j_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function md(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,f,g,v,p){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=p),e++,m}function a(d,h,f,g,v,p){const m=o(d,h,f,g,v,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(d,h,f,g,v,p){const m=o(d,h,f,g,v,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(d,h){t.length>1&&t.sort(d||Y_),i.length>1&&i.sort(h||md),s.length>1&&s.sort(h||md)}function u(){for(let d=e,h=n.length;d<h;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function $_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new gd,n.set(i,[o])):s>=r.length?(o=new gd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function K_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function J_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Z_=0;function Q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ex(n){const e=new K_,t=J_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const s=new U,r=new rt,o=new rt;function a(l){let u=0,d=0,h=0;for(let de=0;de<9;de++)i.probe[de].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,A=0,E=0,S=0,O=0,L=0,C=0;l.sort(Q_);for(let de=0,_=l.length;de<_;de++){const T=l[de],ne=T.color,q=T.intensity,re=T.distance,te=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=ne.r*q,d+=ne.g*q,h+=ne.b*q;else if(T.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(T.sh.coefficients[Z],q);C++}else if(T.isDirectionalLight){const Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const ce=T.shadow,J=t.get(T);J.shadowIntensity=ce.intensity,J.shadowBias=ce.bias,J.shadowNormalBias=ce.normalBias,J.shadowRadius=ce.radius,J.shadowMapSize=ce.mapSize,i.directionalShadow[f]=J,i.directionalShadowMap[f]=te,i.directionalShadowMatrix[f]=T.shadow.matrix,A++}i.directional[f]=Z,f++}else if(T.isSpotLight){const Z=e.get(T);Z.position.setFromMatrixPosition(T.matrixWorld),Z.color.copy(ne).multiplyScalar(q),Z.distance=re,Z.coneCos=Math.cos(T.angle),Z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Z.decay=T.decay,i.spot[v]=Z;const ce=T.shadow;if(T.map&&(i.spotLightMap[O]=T.map,O++,ce.updateMatrices(T),T.castShadow&&L++),i.spotLightMatrix[v]=ce.matrix,T.castShadow){const J=t.get(T);J.shadowIntensity=ce.intensity,J.shadowBias=ce.bias,J.shadowNormalBias=ce.normalBias,J.shadowRadius=ce.radius,J.shadowMapSize=ce.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=te,S++}v++}else if(T.isRectAreaLight){const Z=e.get(T);Z.color.copy(ne).multiplyScalar(q),Z.halfWidth.set(T.width*.5,0,0),Z.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=Z,p++}else if(T.isPointLight){const Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),Z.distance=T.distance,Z.decay=T.decay,T.castShadow){const ce=T.shadow,J=t.get(T);J.shadowIntensity=ce.intensity,J.shadowBias=ce.bias,J.shadowNormalBias=ce.normalBias,J.shadowRadius=ce.radius,J.shadowMapSize=ce.mapSize,J.shadowCameraNear=ce.camera.near,J.shadowCameraFar=ce.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=T.shadow.matrix,E++}i.point[g]=Z,g++}else if(T.isHemisphereLight){const Z=e.get(T);Z.skyColor.copy(T.color).multiplyScalar(q),Z.groundColor.copy(T.groundColor).multiplyScalar(q),i.hemi[m]=Z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const H=i.hash;(H.directionalLength!==f||H.pointLength!==g||H.spotLength!==v||H.rectAreaLength!==p||H.hemiLength!==m||H.numDirectionalShadows!==A||H.numPointShadows!==E||H.numSpotShadows!==S||H.numSpotMaps!==O||H.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+O-L,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,H.directionalLength=f,H.pointLength=g,H.spotLength=v,H.rectAreaLength=p,H.hemiLength=m,H.numDirectionalShadows=A,H.numPointShadows=E,H.numSpotShadows=S,H.numSpotMaps=O,H.numLightProbes=C,i.version=Z_++)}function c(l,u){let d=0,h=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,A=l.length;m<A;m++){const E=l[m];if(E.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(E.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(E.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function vd(n){const e=new ex(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function tx(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new vd(n),e.set(s,[a])):r>=o.length?(a=new vd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class nx extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ix extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`;function ox(n,e,t){let i=new su;const s=new it,r=new it,o=new Ct,a=new nx({depthPacking:Fp}),c=new ix,l={},u=t.maxTextureSize,d={[Fi]:Un,[Un]:Fi,[kn]:kn},h=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fn;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Mt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let m=this.type;this.render=function(L,C,H){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const de=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),ne=n.state;ne.setBlending(is),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const q=m!==Pi&&this.type===Pi,re=m===Pi&&this.type!==Pi;for(let te=0,Z=L.length;te<Z;te++){const ce=L[te],J=ce.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const Te=J.getFrameExtents();if(s.multiply(Te),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Te.x),s.x=r.x*Te.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Te.y),s.y=r.y*Te.y,J.mapSize.y=r.y)),J.map===null||q===!0||re===!0){const Pe=this.type!==Pi?{minFilter:hn,magFilter:hn}:{};J.map!==null&&J.map.dispose(),J.map=new Es(s.x,s.y,Pe),J.map.texture.name=ce.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const ye=J.getViewportCount();for(let Pe=0;Pe<ye;Pe++){const Ye=J.getViewport(Pe);o.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),ne.viewport(o),J.updateMatrices(ce,Pe),i=J.getFrustum(),S(C,H,J.camera,ce,this.type)}J.isPointLightShadow!==!0&&this.type===Pi&&A(J,H),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(de,_,T)};function A(L,C){const H=e.update(v);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Es(s.x,s.y)),h.uniforms.shadow_pass.value=L.map.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(C,null,H,h,v,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(C,null,H,f,v,null)}function E(L,C,H,de){let _=null;const T=H.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(T!==void 0)_=T;else if(_=H.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const ne=_.uuid,q=C.uuid;let re=l[ne];re===void 0&&(re={},l[ne]=re);let te=re[q];te===void 0&&(te=_.clone(),re[q]=te,C.addEventListener("dispose",O)),_=te}if(_.visible=C.visible,_.wireframe=C.wireframe,de===Pi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:d[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,H.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const ne=n.properties.get(_);ne.light=H}return _}function S(L,C,H,de,_){if(L.visible===!1)return;if(L.layers.test(C.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===Pi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld);const q=e.update(L),re=L.material;if(Array.isArray(re)){const te=q.groups;for(let Z=0,ce=te.length;Z<ce;Z++){const J=te[Z],Te=re[J.materialIndex];if(Te&&Te.visible){const ye=E(L,Te,de,_);L.onBeforeShadow(n,L,C,H,q,ye,J),n.renderBufferDirect(H,null,q,ye,L,J),L.onAfterShadow(n,L,C,H,q,ye,J)}}}else if(re.visible){const te=E(L,re,de,_);L.onBeforeShadow(n,L,C,H,q,te,null),n.renderBufferDirect(H,null,q,te,L,null),L.onAfterShadow(n,L,C,H,q,te,null)}}const ne=L.children;for(let q=0,re=ne.length;q<re;q++)S(ne[q],C,H,de,_)}function O(L){L.target.removeEventListener("dispose",O);for(const H in l){const de=l[H],_=L.target.uuid;_ in de&&(de[_].dispose(),delete de[_])}}}const ax={[Yc]:$c,[Kc]:Qc,[Jc]:el,[ir]:Zc,[$c]:Yc,[Qc]:Kc,[el]:Jc,[Zc]:ir};function cx(n){function e(){let F=!1;const we=new Ct;let ee=null;const ue=new Ct(0,0,0,0);return{setMask:function(Re){ee!==Re&&!F&&(n.colorMask(Re,Re,Re,Re),ee=Re)},setLocked:function(Re){F=Re},setClear:function(Re,Le,gt,zt,$t){$t===!0&&(Re*=zt,Le*=zt,gt*=zt),we.set(Re,Le,gt,zt),ue.equals(we)===!1&&(n.clearColor(Re,Le,gt,zt),ue.copy(we))},reset:function(){F=!1,ee=null,ue.set(-1,0,0,0)}}}function t(){let F=!1,we=!1,ee=null,ue=null,Re=null;return{setReversed:function(Le){we=Le},setTest:function(Le){Le?Ae(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(Le){ee!==Le&&!F&&(n.depthMask(Le),ee=Le)},setFunc:function(Le){if(we&&(Le=ax[Le]),ue!==Le){switch(Le){case Yc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case Kc:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Zc:n.depthFunc(n.GEQUAL);break;case Qc:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Le}},setLocked:function(Le){F=Le},setClear:function(Le){Re!==Le&&(n.clearDepth(Le),Re=Le)},reset:function(){F=!1,ee=null,ue=null,Re=null}}}function i(){let F=!1,we=null,ee=null,ue=null,Re=null,Le=null,gt=null,zt=null,$t=null;return{setTest:function(Tt){F||(Tt?Ae(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Tt){we!==Tt&&!F&&(n.stencilMask(Tt),we=Tt)},setFunc:function(Tt,fn,Jn){(ee!==Tt||ue!==fn||Re!==Jn)&&(n.stencilFunc(Tt,fn,Jn),ee=Tt,ue=fn,Re=Jn)},setOp:function(Tt,fn,Jn){(Le!==Tt||gt!==fn||zt!==Jn)&&(n.stencilOp(Tt,fn,Jn),Le=Tt,gt=fn,zt=Jn)},setLocked:function(Tt){F=Tt},setClear:function(Tt){$t!==Tt&&(n.clearStencil(Tt),$t=Tt)},reset:function(){F=!1,we=null,ee=null,ue=null,Re=null,Le=null,gt=null,zt=null,$t=null}}}const s=new e,r=new t,o=new i,a=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,A=null,E=null,S=null,O=null,L=new Ve(0,0,0),C=0,H=!1,de=null,_=null,T=null,ne=null,q=null;const re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,Z=0;const ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(ce)[1]),te=Z>=1):ce.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),te=Z>=2);let J=null,Te={};const ye=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Ye=new Ct().fromArray(ye),He=new Ct().fromArray(Pe);function Y(F,we,ee,ue){const Re=new Uint8Array(4),Le=n.createTexture();n.bindTexture(F,Le),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<ee;gt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(we+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Le}const he={};he[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),r.setFunc(ir),Be(!1),Oe(Su),Ae(n.CULL_FACE),I(is);function Ae(F){l[F]!==!0&&(n.enable(F),l[F]=!0)}function $(F){l[F]!==!1&&(n.disable(F),l[F]=!1)}function be(F,we){return u[F]!==we?(n.bindFramebuffer(F,we),u[F]=we,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=we),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=we),!0):!1}function ze(F,we){let ee=h,ue=!1;if(F){ee=d.get(we),ee===void 0&&(ee=[],d.set(we,ee));const Re=F.textures;if(ee.length!==Re.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,gt=Re.length;Le<gt;Le++)ee[Le]=n.COLOR_ATTACHMENT0+Le;ee.length=Re.length,ue=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ee)}function ht(F){return f!==F?(n.useProgram(F),f=F,!0):!1}const mt={[_s]:n.FUNC_ADD,[op]:n.FUNC_SUBTRACT,[ap]:n.FUNC_REVERSE_SUBTRACT};mt[cp]=n.MIN,mt[lp]=n.MAX;const nt={[up]:n.ZERO,[dp]:n.ONE,[hp]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[gp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[fp]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[xp]:n.CONSTANT_COLOR,[Mp]:n.ONE_MINUS_CONSTANT_COLOR,[yp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function I(F,we,ee,ue,Re,Le,gt,zt,$t,Tt){if(F===is){g===!0&&($(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),F!==rp){if(F!==v||Tt!==H){if((p!==_s||E!==_s)&&(n.blendEquation(n.FUNC_ADD),p=_s,E=_s),Tt)switch(F){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sn:n.blendFunc(n.ONE,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,A=null,S=null,O=null,L.set(0,0,0),C=0,v=F,H=Tt}return}Re=Re||we,Le=Le||ee,gt=gt||ue,(we!==p||Re!==E)&&(n.blendEquationSeparate(mt[we],mt[Re]),p=we,E=Re),(ee!==m||ue!==A||Le!==S||gt!==O)&&(n.blendFuncSeparate(nt[ee],nt[ue],nt[Le],nt[gt]),m=ee,A=ue,S=Le,O=gt),(zt.equals(L)===!1||$t!==C)&&(n.blendColor(zt.r,zt.g,zt.b,$t),L.copy(zt),C=$t),v=F,H=!1}function ie(F,we){F.side===kn?$(n.CULL_FACE):Ae(n.CULL_FACE);let ee=F.side===Un;we&&(ee=!ee),Be(ee),F.blending===Js&&F.transparent===!1?I(is):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const ue=F.stencilWrite;o.setTest(ue),ue&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(F){de!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),de=F)}function Oe(F){F!==np?(Ae(n.CULL_FACE),F!==_&&(F===Su?n.cullFace(n.BACK):F===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),_=F}function Xe(F){F!==T&&(te&&n.lineWidth(F),T=F)}function yt(F,we,ee){F?(Ae(n.POLYGON_OFFSET_FILL),(ne!==we||q!==ee)&&(n.polygonOffset(we,ee),ne=we,q=ee)):$(n.POLYGON_OFFSET_FILL)}function tt(F){F?Ae(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function w(F){F===void 0&&(F=n.TEXTURE0+re-1),J!==F&&(n.activeTexture(F),J=F)}function M(F,we,ee){ee===void 0&&(J===null?ee=n.TEXTURE0+re-1:ee=J);let ue=Te[ee];ue===void 0&&(ue={type:void 0,texture:void 0},Te[ee]=ue),(ue.type!==F||ue.texture!==we)&&(J!==ee&&(n.activeTexture(ee),J=ee),n.bindTexture(F,we||he[F]),ue.type=F,ue.texture=we)}function W(){const F=Te[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(F){Ye.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ye.copy(F))}function Ne(F){He.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),He.copy(F))}function xt(F,we){let ee=c.get(we);ee===void 0&&(ee=new WeakMap,c.set(we,ee));let ue=ee.get(F);ue===void 0&&(ue=n.getUniformBlockIndex(we,F.name),ee.set(F,ue))}function je(F,we){const ue=c.get(we).get(F);a.get(we)!==ue&&(n.uniformBlockBinding(we,ue,F.__bindingPointIndex),a.set(we,ue))}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},J=null,Te={},u={},d=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,A=null,E=null,S=null,O=null,L=new Ve(0,0,0),C=0,H=!1,de=null,_=null,T=null,ne=null,q=null,Ye.set(0,0,n.canvas.width,n.canvas.height),He.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ae,disable:$,bindFramebuffer:be,drawBuffers:ze,useProgram:ht,setBlending:I,setMaterial:ie,setFlipSided:Be,setCullFace:Oe,setLineWidth:Xe,setPolygonOffset:yt,setScissorTest:tt,activeTexture:w,bindTexture:M,unbindTexture:W,compressedTexImage2D:oe,compressedTexImage3D:pe,texImage2D:Ue,texImage3D:Ze,updateUBOMapping:xt,uniformBlockBinding:je,texStorage2D:st,texStorage3D:ge,texSubImage2D:le,texSubImage3D:Ge,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Qe,viewport:Ne,reset:Dt}}function _d(n,e,t,i){const s=lx(i);switch(t){case Rh:return n*e;case Ph:return n*e;case Lh:return n*e*2;case Zl:return n*e/s.components*s.byteLength;case Ql:return n*e/s.components*s.byteLength;case Ih:return n*e*2/s.components*s.byteLength;case eu:return n*e*2/s.components*s.byteLength;case Ch:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case tu:return n*e*4/s.components*s.byteLength;case Ko:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:case ol:return Math.max(n,16)*Math.max(e,8)/4;case il:case rl:return Math.max(n,8)*Math.max(e,8)/2;case al:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ea:case El:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dh:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case Oi:case Th:return{byteLength:1,components:1};case Kr:case Ah:case so:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case bs:case $l:case ri:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ux(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return f?new OffscreenCanvas(w,M):Qr("canvas")}function v(w,M,W){let oe=1;const pe=tt(w);if((pe.width>W||pe.height>W)&&(oe=W/Math.max(pe.width,pe.height)),oe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const le=Math.floor(oe*pe.width),Ge=Math.floor(oe*pe.height);d===void 0&&(d=g(le,Ge));const Ee=M?g(le,Ge):d;return Ee.width=le,Ee.height=Ge,Ee.getContext("2d").drawImage(w,0,0,le,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+le+"x"+Ge+")."),Ee}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),w;return w}function p(w){return w.generateMipmaps&&w.minFilter!==hn&&w.minFilter!==Vn}function m(w){n.generateMipmap(w)}function A(w,M,W,oe,pe=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let le=M;if(M===n.RED&&(W===n.FLOAT&&(le=n.R32F),W===n.HALF_FLOAT&&(le=n.R16F),W===n.UNSIGNED_BYTE&&(le=n.R8)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.R8UI),W===n.UNSIGNED_SHORT&&(le=n.R16UI),W===n.UNSIGNED_INT&&(le=n.R32UI),W===n.BYTE&&(le=n.R8I),W===n.SHORT&&(le=n.R16I),W===n.INT&&(le=n.R32I)),M===n.RG&&(W===n.FLOAT&&(le=n.RG32F),W===n.HALF_FLOAT&&(le=n.RG16F),W===n.UNSIGNED_BYTE&&(le=n.RG8)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.RG8UI),W===n.UNSIGNED_SHORT&&(le=n.RG16UI),W===n.UNSIGNED_INT&&(le=n.RG32UI),W===n.BYTE&&(le=n.RG8I),W===n.SHORT&&(le=n.RG16I),W===n.INT&&(le=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.RGB8UI),W===n.UNSIGNED_SHORT&&(le=n.RGB16UI),W===n.UNSIGNED_INT&&(le=n.RGB32UI),W===n.BYTE&&(le=n.RGB8I),W===n.SHORT&&(le=n.RGB16I),W===n.INT&&(le=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),W===n.UNSIGNED_INT&&(le=n.RGBA32UI),W===n.BYTE&&(le=n.RGBA8I),W===n.SHORT&&(le=n.RGBA16I),W===n.INT&&(le=n.RGBA32I)),M===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),M===n.RGBA){const Ge=pe?ha:wt.getTransfer(oe);W===n.FLOAT&&(le=n.RGBA32F),W===n.HALF_FLOAT&&(le=n.RGBA16F),W===n.UNSIGNED_BYTE&&(le=Ge===Vt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function E(w,M){let W;return w?M===null||M===bs||M===or?W=n.DEPTH24_STENCIL8:M===ri?W=n.DEPTH32F_STENCIL8:M===Kr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bs||M===or?W=n.DEPTH_COMPONENT24:M===ri?W=n.DEPTH_COMPONENT32F:M===Kr&&(W=n.DEPTH_COMPONENT16),W}function S(w,M){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==hn&&w.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function O(w){const M=w.target;M.removeEventListener("dispose",O),C(M),M.isVideoTexture&&u.delete(M)}function L(w){const M=w.target;M.removeEventListener("dispose",L),de(M)}function C(w){const M=i.get(w);if(M.__webglInit===void 0)return;const W=w.source,oe=h.get(W);if(oe){const pe=oe[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&H(w),Object.keys(oe).length===0&&h.delete(W)}i.remove(w)}function H(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const W=w.source,oe=h.get(W);delete oe[M.__cacheKey],o.memory.textures--}function de(w){const M=i.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(M.__webglFramebuffer[oe]))for(let pe=0;pe<M.__webglFramebuffer[oe].length;pe++)n.deleteFramebuffer(M.__webglFramebuffer[oe][pe]);else n.deleteFramebuffer(M.__webglFramebuffer[oe]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[oe])}else{if(Array.isArray(M.__webglFramebuffer))for(let oe=0;oe<M.__webglFramebuffer.length;oe++)n.deleteFramebuffer(M.__webglFramebuffer[oe]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let oe=0;oe<M.__webglColorRenderbuffer.length;oe++)M.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[oe]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=w.textures;for(let oe=0,pe=W.length;oe<pe;oe++){const le=i.get(W[oe]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(W[oe])}i.remove(w)}let _=0;function T(){_=0}function ne(){const w=_;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),_+=1,w}function q(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function re(w,M){const W=i.get(w);if(w.isVideoTexture&&Xe(w),w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){const oe=w.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{He(W,w,M);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function te(w,M){const W=i.get(w);if(w.version>0&&W.__version!==w.version){He(W,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function Z(w,M){const W=i.get(w);if(w.version>0&&W.__version!==w.version){He(W,w,M);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function ce(w,M){const W=i.get(w);if(w.version>0&&W.__version!==w.version){Y(W,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}const J={[Ss]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},Te={[hn]:n.NEAREST,[Eh]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[$o]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},ye={[Bp]:n.NEVER,[Wp]:n.ALWAYS,[zp]:n.LESS,[Nh]:n.LEQUAL,[kp]:n.EQUAL,[Gp]:n.GEQUAL,[Vp]:n.GREATER,[Hp]:n.NOTEQUAL};function Pe(w,M){if(M.type===ri&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===$o||M.magFilter===Hr||M.magFilter===Ii||M.minFilter===Vn||M.minFilter===$o||M.minFilter===Hr||M.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,J[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,J[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,J[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Te[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Te[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ye[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==Hr&&M.minFilter!==Ii||M.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ye(w,M){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",O));const oe=M.source;let pe=h.get(oe);pe===void 0&&(pe={},h.set(oe,pe));const le=q(M);if(le!==w.__cacheKey){pe[le]===void 0&&(pe[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),pe[le].usedTimes++;const Ge=pe[w.__cacheKey];Ge!==void 0&&(pe[w.__cacheKey].usedTimes--,Ge.usedTimes===0&&H(M)),w.__cacheKey=le,w.__webglTexture=pe[le].texture}return W}function He(w,M,W){let oe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=n.TEXTURE_3D);const pe=Ye(w,M),le=M.source;t.bindTexture(oe,w.__webglTexture,n.TEXTURE0+W);const Ge=i.get(le);if(le.version!==Ge.__version||pe===!0){t.activeTexture(n.TEXTURE0+W);const Ee=wt.getPrimaries(wt.workingColorSpace),De=M.colorSpace===Zi?null:wt.getPrimaries(M.colorSpace),st=M.colorSpace===Zi||Ee===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ge=v(M.image,!1,s.maxTextureSize);ge=yt(M,ge);const Ue=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type);let Qe=A(M.internalFormat,Ue,Ze,M.colorSpace,M.isVideoTexture);Pe(oe,M);let Ne;const xt=M.mipmaps,je=M.isVideoTexture!==!0,Dt=Ge.__version===void 0||pe===!0,F=le.dataReady,we=S(M,ge);if(M.isDepthTexture)Qe=E(M.format===ar,M.type),Dt&&(je?t.texStorage2D(n.TEXTURE_2D,1,Qe,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,Qe,ge.width,ge.height,0,Ue,Ze,null));else if(M.isDataTexture)if(xt.length>0){je&&Dt&&t.texStorage2D(n.TEXTURE_2D,we,Qe,xt[0].width,xt[0].height);for(let ee=0,ue=xt.length;ee<ue;ee++)Ne=xt[ee],je?F&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Ue,Ze,Ne.data):t.texImage2D(n.TEXTURE_2D,ee,Qe,Ne.width,Ne.height,0,Ue,Ze,Ne.data);M.generateMipmaps=!1}else je?(Dt&&t.texStorage2D(n.TEXTURE_2D,we,Qe,ge.width,ge.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,Ue,Ze,ge.data)):t.texImage2D(n.TEXTURE_2D,0,Qe,ge.width,ge.height,0,Ue,Ze,ge.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){je&&Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Qe,xt[0].width,xt[0].height,ge.depth);for(let ee=0,ue=xt.length;ee<ue;ee++)if(Ne=xt[ee],M.format!==$n)if(Ue!==null)if(je){if(F)if(M.layerUpdates.size>0){const Re=_d(Ne.width,Ne.height,M.format,M.type);for(const Le of M.layerUpdates){const gt=Ne.data.subarray(Le*Re/Ne.data.BYTES_PER_ELEMENT,(Le+1)*Re/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Le,Ne.width,Ne.height,1,Ue,gt,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Ne.width,Ne.height,ge.depth,Ue,Ne.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Qe,Ne.width,Ne.height,ge.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Ne.width,Ne.height,ge.depth,Ue,Ze,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Qe,Ne.width,Ne.height,ge.depth,0,Ue,Ze,Ne.data)}else{je&&Dt&&t.texStorage2D(n.TEXTURE_2D,we,Qe,xt[0].width,xt[0].height);for(let ee=0,ue=xt.length;ee<ue;ee++)Ne=xt[ee],M.format!==$n?Ue!==null?je?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Ue,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Qe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?F&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Ue,Ze,Ne.data):t.texImage2D(n.TEXTURE_2D,ee,Qe,Ne.width,Ne.height,0,Ue,Ze,Ne.data)}else if(M.isDataArrayTexture)if(je){if(Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Qe,ge.width,ge.height,ge.depth),F)if(M.layerUpdates.size>0){const ee=_d(ge.width,ge.height,M.format,M.type);for(const ue of M.layerUpdates){const Re=ge.data.subarray(ue*ee/ge.data.BYTES_PER_ELEMENT,(ue+1)*ee/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,ge.width,ge.height,1,Ue,Ze,Re)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ue,Ze,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Qe,ge.width,ge.height,ge.depth,0,Ue,Ze,ge.data);else if(M.isData3DTexture)je?(Dt&&t.texStorage3D(n.TEXTURE_3D,we,Qe,ge.width,ge.height,ge.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ue,Ze,ge.data)):t.texImage3D(n.TEXTURE_3D,0,Qe,ge.width,ge.height,ge.depth,0,Ue,Ze,ge.data);else if(M.isFramebufferTexture){if(Dt)if(je)t.texStorage2D(n.TEXTURE_2D,we,Qe,ge.width,ge.height);else{let ee=ge.width,ue=ge.height;for(let Re=0;Re<we;Re++)t.texImage2D(n.TEXTURE_2D,Re,Qe,ee,ue,0,Ue,Ze,null),ee>>=1,ue>>=1}}else if(xt.length>0){if(je&&Dt){const ee=tt(xt[0]);t.texStorage2D(n.TEXTURE_2D,we,Qe,ee.width,ee.height)}for(let ee=0,ue=xt.length;ee<ue;ee++)Ne=xt[ee],je?F&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ue,Ze,Ne):t.texImage2D(n.TEXTURE_2D,ee,Qe,Ue,Ze,Ne);M.generateMipmaps=!1}else if(je){if(Dt){const ee=tt(ge);t.texStorage2D(n.TEXTURE_2D,we,Qe,ee.width,ee.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,Ze,ge)}else t.texImage2D(n.TEXTURE_2D,0,Qe,Ue,Ze,ge);p(M)&&m(oe),Ge.__version=le.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Y(w,M,W){if(M.image.length!==6)return;const oe=Ye(w,M),pe=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+W);const le=i.get(pe);if(pe.version!==le.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);const Ge=wt.getPrimaries(wt.workingColorSpace),Ee=M.colorSpace===Zi?null:wt.getPrimaries(M.colorSpace),De=M.colorSpace===Zi||Ge===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const st=M.isCompressedTexture||M.image[0].isCompressedTexture,ge=M.image[0]&&M.image[0].isDataTexture,Ue=[];for(let ue=0;ue<6;ue++)!st&&!ge?Ue[ue]=v(M.image[ue],!0,s.maxCubemapSize):Ue[ue]=ge?M.image[ue].image:M.image[ue],Ue[ue]=yt(M,Ue[ue]);const Ze=Ue[0],Qe=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),xt=A(M.internalFormat,Qe,Ne,M.colorSpace),je=M.isVideoTexture!==!0,Dt=le.__version===void 0||oe===!0,F=pe.dataReady;let we=S(M,Ze);Pe(n.TEXTURE_CUBE_MAP,M);let ee;if(st){je&&Dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,xt,Ze.width,Ze.height);for(let ue=0;ue<6;ue++){ee=Ue[ue].mipmaps;for(let Re=0;Re<ee.length;Re++){const Le=ee[Re];M.format!==$n?Qe!==null?je?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Le.width,Le.height,Qe,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,xt,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Le.width,Le.height,Qe,Ne,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,xt,Le.width,Le.height,0,Qe,Ne,Le.data)}}}else{if(ee=M.mipmaps,je&&Dt){ee.length>0&&we++;const ue=tt(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,xt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ge){je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ue[ue].width,Ue[ue].height,Qe,Ne,Ue[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,xt,Ue[ue].width,Ue[ue].height,0,Qe,Ne,Ue[ue].data);for(let Re=0;Re<ee.length;Re++){const gt=ee[Re].image[ue].image;je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,gt.width,gt.height,Qe,Ne,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,xt,gt.width,gt.height,0,Qe,Ne,gt.data)}}else{je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Qe,Ne,Ue[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,xt,Qe,Ne,Ue[ue]);for(let Re=0;Re<ee.length;Re++){const Le=ee[Re];je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,Qe,Ne,Le.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,xt,Qe,Ne,Le.image[ue])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),le.__version=pe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function he(w,M,W,oe,pe,le){const Ge=r.convert(W.format,W.colorSpace),Ee=r.convert(W.type),De=A(W.internalFormat,Ge,Ee,W.colorSpace);if(!i.get(M).__hasExternalTextures){const ge=Math.max(1,M.width>>le),Ue=Math.max(1,M.height>>le);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,le,De,ge,Ue,M.depth,0,Ge,Ee,null):t.texImage2D(pe,le,De,ge,Ue,0,Ge,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,pe,i.get(W).__webglTexture,0,Be(M)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,pe,i.get(W).__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(w,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const oe=M.depthTexture,pe=oe&&oe.isDepthTexture?oe.type:null,le=E(M.stencilBuffer,pe),Ge=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=Be(M);Oe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,le,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,le,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,le,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,w)}else{const oe=M.textures;for(let pe=0;pe<oe.length;pe++){const le=oe[pe],Ge=r.convert(le.format,le.colorSpace),Ee=r.convert(le.type),De=A(le.internalFormat,Ge,Ee,le.colorSpace),st=Be(M);W&&Oe(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,De,M.width,M.height):Oe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,De,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,De,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),re(M.depthTexture,0);const oe=i.get(M.depthTexture).__webglTexture,pe=Be(M);if(M.depthTexture.format===Zs)Oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(M.depthTexture.format===ar)Oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function be(w){const M=i.get(w),W=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const oe=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){const pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",pe)};oe.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=oe}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");$(M.__webglFramebuffer,w)}else if(W){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ae(M.__webglDepthbuffer[oe],w,!1);else{const pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,le)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ae(M.__webglDepthbuffer,w,!1);else{const oe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(w,M,W){const oe=i.get(w);M!==void 0&&he(oe.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&be(w)}function ht(w){const M=w.texture,W=i.get(w),oe=i.get(M);w.addEventListener("dispose",L);const pe=w.textures,le=w.isWebGLCubeRenderTarget===!0,Ge=pe.length>1;if(Ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=M.version,o.memory.textures++),le){W.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[Ee]=[];for(let De=0;De<M.mipmaps.length;De++)W.__webglFramebuffer[Ee][De]=n.createFramebuffer()}else W.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)W.__webglFramebuffer[Ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let Ee=0,De=pe.length;Ee<De;Ee++){const st=i.get(pe[Ee]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Oe(w)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Ee=0;Ee<pe.length;Ee++){const De=pe[Ee];W.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Ee]);const st=r.convert(De.format,De.colorSpace),ge=r.convert(De.type),Ue=A(De.internalFormat,st,ge,De.colorSpace,w.isXRRenderTarget===!0),Ze=Be(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Ue,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(W.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,M);for(let Ee=0;Ee<6;Ee++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)he(W.__webglFramebuffer[Ee][De],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,De);else he(W.__webglFramebuffer[Ee],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);p(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Ee=0,De=pe.length;Ee<De;Ee++){const st=pe[Ee],ge=i.get(st);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),Pe(n.TEXTURE_2D,st),he(W.__webglFramebuffer,w,st,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),p(st)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ee=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,oe.__webglTexture),Pe(Ee,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)he(W.__webglFramebuffer[De],w,M,n.COLOR_ATTACHMENT0,Ee,De);else he(W.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,Ee,0);p(M)&&m(Ee),t.unbindTexture()}w.depthBuffer&&be(w)}function mt(w){const M=w.textures;for(let W=0,oe=M.length;W<oe;W++){const pe=M[W];if(p(pe)){const le=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ge=i.get(pe).__webglTexture;t.bindTexture(le,Ge),m(le),t.unbindTexture()}}}const nt=[],I=[];function ie(w){if(w.samples>0){if(Oe(w)===!1){const M=w.textures,W=w.width,oe=w.height;let pe=n.COLOR_BUFFER_BIT;const le=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(w),Ee=M.length>1;if(Ee)for(let De=0;De<M.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let De=0;De<M.length;De++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[De]);const st=i.get(M[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,pe,n.NEAREST),c===!0&&(nt.length=0,I.length=0,nt.push(n.COLOR_ATTACHMENT0+De),w.depthBuffer&&w.resolveDepthBuffer===!1&&(nt.push(le),I.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let De=0;De<M.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[De]);const st=i.get(M[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Be(w){return Math.min(s.maxSamples,w.samples)}function Oe(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xe(w){const M=o.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function yt(w,M){const W=w.colorSpace,oe=w.format,pe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==mn&&W!==Zi&&(wt.getTransfer(W)===Vt?(oe!==$n||pe!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=T,this.setTexture2D=re,this.setTexture2DArray=te,this.setTexture3D=Z,this.setTextureCube=ce,this.rebindTextures=ze,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Oe}function dx(n,e){function t(i,s=Zi){let r;const o=wt.getTransfer(s);if(i===Oi)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Th)return n.BYTE;if(i===Ah)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===so)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Ch)return n.RGB;if(i===$n)return n.RGBA;if(i===Ph)return n.LUMINANCE;if(i===Lh)return n.LUMINANCE_ALPHA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===Ih)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===tu)return n.RGBA_INTEGER;if(i===Ko||i===Jo||i===Zo||i===Qo)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===rl||i===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===cl||i===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===cl)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ul||i===dl||i===hl||i===fl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===Ml||i===yl||i===Sl||i===bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ea||i===El||i===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ea)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Al||i===wl||i===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class hx extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Rt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fx={type:"move"};class yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`;class gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new rs({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vx extends fr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const v=new gx,p=t.getContextAttributes();let m=null,A=null;const E=[],S=[],O=new it;let L=null;const C=new Pn;C.layers.enable(1),C.viewport=new Ct;const H=new Pn;H.layers.enable(2),H.viewport=new Ct;const de=[C,H],_=new hx;_.layers.enable(1),_.layers.enable(2);let T=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let he=E[Y];return he===void 0&&(he=new yc,E[Y]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Y){let he=E[Y];return he===void 0&&(he=new yc,E[Y]=he),he.getGripSpace()},this.getHand=function(Y){let he=E[Y];return he===void 0&&(he=new yc,E[Y]=he),he.getHandSpace()};function q(Y){const he=S.indexOf(Y.inputSource);if(he===-1)return;const Ae=E[he];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,l||o),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function re(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",te);for(let Y=0;Y<E.length;Y++){const he=S[Y];he!==null&&(S[Y]=null,E[Y].disconnect(he))}T=null,ne=null,v.reset(),e.setRenderTarget(m),f=null,h=null,d=null,s=null,A=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",re),s.addEventListener("inputsourceschange",te),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){const he={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Es(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let he=null,Ae=null,$=null;p.depth&&($=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=p.stencil?ar:Zs,Ae=p.stencil?or:bs);const be={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(be),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new Es(h.textureWidth,h.textureHeight,{format:$n,type:Oi,depthTexture:new jh(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(Y){for(let he=0;he<Y.removed.length;he++){const Ae=Y.removed[he],$=S.indexOf(Ae);$>=0&&(S[$]=null,E[$].disconnect(Ae))}for(let he=0;he<Y.added.length;he++){const Ae=Y.added[he];let $=S.indexOf(Ae);if($===-1){for(let ze=0;ze<E.length;ze++)if(ze>=S.length){S.push(Ae),$=ze;break}else if(S[ze]===null){S[ze]=Ae,$=ze;break}if($===-1)break}const be=E[$];be&&be.connect(Ae)}}const Z=new U,ce=new U;function J(Y,he,Ae){Z.setFromMatrixPosition(he.matrixWorld),ce.setFromMatrixPosition(Ae.matrixWorld);const $=Z.distanceTo(ce),be=he.projectionMatrix.elements,ze=Ae.projectionMatrix.elements,ht=be[14]/(be[10]-1),mt=be[14]/(be[10]+1),nt=(be[9]+1)/be[5],I=(be[9]-1)/be[5],ie=(be[8]-1)/be[0],Be=(ze[8]+1)/ze[0],Oe=ht*ie,Xe=ht*Be,yt=$/(-ie+Be),tt=yt*-ie;if(he.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(tt),Y.translateZ(yt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const w=ht+yt,M=mt+yt,W=Oe-tt,oe=Xe+($-tt),pe=nt*mt/M*w,le=I*mt/M*w;Y.projectionMatrix.makePerspective(W,oe,pe,le,w,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Te(Y,he){he===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(he.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let he=Y.near,Ae=Y.far;v.texture!==null&&(v.depthNear>0&&(he=v.depthNear),v.depthFar>0&&(Ae=v.depthFar)),_.near=H.near=C.near=he,_.far=H.far=C.far=Ae,(T!==_.near||ne!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,ne=_.far);const $=Y.parent,be=_.cameras;Te(_,$);for(let ze=0;ze<be.length;ze++)Te(be[ze],$);be.length===2?J(_,C,H):_.projectionMatrix.copy(C.projectionMatrix),ye(Y,_,$)};function ye(Y,he,Ae){Ae===null?Y.matrix.copy(he.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(he.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=cr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Pe=null;function Ye(Y,he){if(u=he.getViewerPose(l||o),g=he,u!==null){const Ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let $=!1;Ae.length!==_.cameras.length&&(_.cameras.length=0,$=!0);for(let ze=0;ze<Ae.length;ze++){const ht=Ae[ze];let mt=null;if(f!==null)mt=f.getViewport(ht);else{const I=d.getViewSubImage(h,ht);mt=I.viewport,ze===0&&(e.setRenderTargetTextures(A,I.colorTexture,h.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(A))}let nt=de[ze];nt===void 0&&(nt=new Pn,nt.layers.enable(ze),nt.viewport=new Ct,de[ze]=nt),nt.matrix.fromArray(ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(mt.x,mt.y,mt.width,mt.height),ze===0&&(_.matrix.copy(nt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),$===!0&&_.cameras.push(nt)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){const ze=d.getDepthInformation(Ae[0]);ze&&ze.isValid&&ze.texture&&v.init(e,ze,s.renderState)}}for(let Ae=0;Ae<E.length;Ae++){const $=S[Ae],be=E[Ae];$!==null&&be!==void 0&&be.update($,he,l||o)}Pe&&Pe(Y,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}const He=new Xh;He.setAnimationLoop(Ye),this.setAnimationLoop=function(Y){Pe=Y},this.dispose=function(){}}}const hs=new Kn,_x=new rt;function xx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Gh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,A,E,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,A,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const A=e.get(m),E=A.envMap,S=A.envMapRotation;E&&(p.envMap.value=E,hs.copy(S),hs.x*=-1,hs.y*=-1,hs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),p.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(hs)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,A,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*A,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,A){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const A=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,E){const S=E.program;i.uniformBlockBinding(A,S)}function l(A,E){let S=s[A.id];S===void 0&&(g(A),S=u(A),s[A.id]=S,A.addEventListener("dispose",p));const O=E.program;i.updateUBOMapping(A,O);const L=e.render.frame;r[A.id]!==L&&(h(A),r[A.id]=L)}function u(A){const E=d();A.__bindingPointIndex=E;const S=n.createBuffer(),O=A.__size,L=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,O,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const E=s[A.id],S=A.uniforms,O=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let L=0,C=S.length;L<C;L++){const H=Array.isArray(S[L])?S[L]:[S[L]];for(let de=0,_=H.length;de<_;de++){const T=H[de];if(f(T,L,de,O)===!0){const ne=T.__offset,q=Array.isArray(T.value)?T.value:[T.value];let re=0;for(let te=0;te<q.length;te++){const Z=q[te],ce=v(Z);typeof Z=="number"||typeof Z=="boolean"?(T.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,ne+re,T.__data)):Z.isMatrix3?(T.__data[0]=Z.elements[0],T.__data[1]=Z.elements[1],T.__data[2]=Z.elements[2],T.__data[3]=0,T.__data[4]=Z.elements[3],T.__data[5]=Z.elements[4],T.__data[6]=Z.elements[5],T.__data[7]=0,T.__data[8]=Z.elements[6],T.__data[9]=Z.elements[7],T.__data[10]=Z.elements[8],T.__data[11]=0):(Z.toArray(T.__data,re),re+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ne,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,E,S,O){const L=A.value,C=E+"_"+S;if(O[C]===void 0)return typeof L=="number"||typeof L=="boolean"?O[C]=L:O[C]=L.clone(),!0;{const H=O[C];if(typeof L=="number"||typeof L=="boolean"){if(H!==L)return O[C]=L,!0}else if(H.equals(L)===!1)return H.copy(L),!0}return!1}function g(A){const E=A.uniforms;let S=0;const O=16;for(let C=0,H=E.length;C<H;C++){const de=Array.isArray(E[C])?E[C]:[E[C]];for(let _=0,T=de.length;_<T;_++){const ne=de[_],q=Array.isArray(ne.value)?ne.value:[ne.value];for(let re=0,te=q.length;re<te;re++){const Z=q[re],ce=v(Z),J=S%O,Te=J%ce.boundary,ye=J+Te;S+=Te,ye!==0&&O-ye<ce.storage&&(S+=O-ye),ne.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=S,S+=ce.storage}}}const L=S%O;return L>0&&(S+=O-L),A.__size=S,A.__cache={},this}function v(A){const E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function p(A){const E=A.target;E.removeEventListener("dispose",p);const S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class yx{constructor(e={}){const{canvas:t=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=ss,this.toneMappingExposure=1;const E=this;let S=!1,O=0,L=0,C=null,H=-1,de=null;const _=new Ct,T=new Ct;let ne=null;const q=new Ve(0);let re=0,te=t.width,Z=t.height,ce=1,J=null,Te=null;const ye=new Ct(0,0,te,Z),Pe=new Ct(0,0,te,Z);let Ye=!1;const He=new su;let Y=!1,he=!1;const Ae=new rt,$=new rt,be=new U,ze=new Ct,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function nt(){return C===null?ce:1}let I=i;function ie(b,z){return t.getContext(b,z)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yl}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Le,!1),I===null){const z="webgl2";if(I=ie(z,b),I===null)throw ie(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Be,Oe,Xe,yt,tt,w,M,W,oe,pe,le,Ge,Ee,De,st,ge,Ue,Ze,Qe,Ne,xt,je,Dt,F;function we(){Be=new Av(I),Be.init(),je=new dx(I,Be),Oe=new Mv(I,Be,e,je),Xe=new cx(I),Oe.reverseDepthBuffer&&Xe.buffers.depth.setReversed(!0),yt=new Cv(I),tt=new j_,w=new ux(I,Be,Xe,tt,Oe,je,yt),M=new Sv(E),W=new Tv(E),oe=new Fm(I),Dt=new _v(I,oe),pe=new wv(I,oe,yt,Dt),le=new Lv(I,pe,oe,yt),Qe=new Pv(I,Oe,w),ge=new yv(tt),Ge=new X_(E,M,W,Be,Oe,Dt,ge),Ee=new xx(E,tt),De=new $_,st=new tx(Be),Ze=new vv(E,M,W,Xe,le,h,c),Ue=new ox(E,le,Oe),F=new Mx(I,yt,Oe,Xe),Ne=new xv(I,Be,yt),xt=new Rv(I,Be,yt),yt.programs=Ge.programs,E.capabilities=Oe,E.extensions=Be,E.properties=tt,E.renderLists=De,E.shadowMap=Ue,E.state=Xe,E.info=yt}we();const ee=new vx(E,I);this.xr=ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b!==void 0&&(ce=b,this.setSize(te,Z,!1))},this.getSize=function(b){return b.set(te,Z)},this.setSize=function(b,z,X=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=b,Z=z,t.width=Math.floor(b*ce),t.height=Math.floor(z*ce),X===!0&&(t.style.width=b+"px",t.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(te*ce,Z*ce).floor()},this.setDrawingBufferSize=function(b,z,X){te=b,Z=z,ce=X,t.width=Math.floor(b*X),t.height=Math.floor(z*X),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(_)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,z,X,j){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,z,X,j),Xe.viewport(_.copy(ye).multiplyScalar(ce).round())},this.getScissor=function(b){return b.copy(Pe)},this.setScissor=function(b,z,X,j){b.isVector4?Pe.set(b.x,b.y,b.z,b.w):Pe.set(b,z,X,j),Xe.scissor(T.copy(Pe).multiplyScalar(ce).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(b){Xe.setScissorTest(Ye=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){Te=b},this.getClearColor=function(b){return b.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(b=!0,z=!0,X=!0){let j=0;if(b){let k=!1;if(C!==null){const ve=C.texture.format;k=ve===tu||ve===eu||ve===Ql}if(k){const ve=C.texture.type,Ce=ve===Oi||ve===bs||ve===Kr||ve===or||ve===Kl||ve===Jl,xe=Ze.getClearColor(),Fe=Ze.getClearAlpha(),ke=xe.r,$e=xe.g,We=xe.b;Ce?(f[0]=ke,f[1]=$e,f[2]=We,f[3]=Fe,I.clearBufferuiv(I.COLOR,0,f)):(g[0]=ke,g[1]=$e,g[2]=We,g[3]=Fe,I.clearBufferiv(I.COLOR,0,g))}else j|=I.COLOR_BUFFER_BIT}z&&(j|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),De.dispose(),st.dispose(),tt.dispose(),M.dispose(),W.dispose(),le.dispose(),Dt.dispose(),F.dispose(),Ge.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",li),ee.removeEventListener("sessionend",ki),Wt.stop()};function ue(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const b=yt.autoReset,z=Ue.enabled,X=Ue.autoUpdate,j=Ue.needsUpdate,k=Ue.type;we(),yt.autoReset=b,Ue.enabled=z,Ue.autoUpdate=X,Ue.needsUpdate=j,Ue.type=k}function Le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function gt(b){const z=b.target;z.removeEventListener("dispose",gt),zt(z)}function zt(b){$t(b),tt.remove(b)}function $t(b){const z=tt.get(b).programs;z!==void 0&&(z.forEach(function(X){Ge.releaseProgram(X)}),b.isShaderMaterial&&Ge.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,X,j,k,ve){z===null&&(z=ht);const Ce=k.isMesh&&k.matrixWorld.determinant()<0,xe=ho(b,z,X,j,k);Xe.setMaterial(j,Ce);let Fe=X.index,ke=1;if(j.wireframe===!0){if(Fe=pe.getWireframeAttribute(X),Fe===void 0)return;ke=2}const $e=X.drawRange,We=X.attributes.position;let St=$e.start*ke,Pt=($e.start+$e.count)*ke;ve!==null&&(St=Math.max(St,ve.start*ke),Pt=Math.min(Pt,(ve.start+ve.count)*ke)),Fe!==null?(St=Math.max(St,0),Pt=Math.min(Pt,Fe.count)):We!=null&&(St=Math.max(St,0),Pt=Math.min(Pt,We.count));const Ut=Pt-St;if(Ut<0||Ut===1/0)return;Dt.setup(k,j,xe,X,Fe);let en,At=Ne;if(Fe!==null&&(en=oe.get(Fe),At=xt,At.setIndex(en)),k.isMesh)j.wireframe===!0?(Xe.setLineWidth(j.wireframeLinewidth*nt()),At.setMode(I.LINES)):At.setMode(I.TRIANGLES);else if(k.isLine){let Ie=j.linewidth;Ie===void 0&&(Ie=1),Xe.setLineWidth(Ie*nt()),k.isLineSegments?At.setMode(I.LINES):k.isLineLoop?At.setMode(I.LINE_LOOP):At.setMode(I.LINE_STRIP)}else k.isPoints?At.setMode(I.POINTS):k.isSprite&&At.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)At.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))At.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ie=k._multiDrawStarts,Gt=k._multiDrawCounts,ct=k._multiDrawCount,un=Fe?oe.get(Fe).bytesPerElement:1,yi=tt.get(j).currentProgram.getUniforms();for(let En=0;En<ct;En++)yi.setValue(I,"_gl_DrawID",En),At.render(Ie[En]/un,Gt[En])}else if(k.isInstancedMesh)At.renderInstances(St,Ut,k.count);else if(X.isInstancedBufferGeometry){const Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gt=Math.min(X.instanceCount,Ie);At.renderInstances(St,Ut,Gt)}else At.render(St,Ut)};function Tt(b,z,X){b.transparent===!0&&b.side===kn&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,Mi(b,z,X),b.side=Fi,b.needsUpdate=!0,Mi(b,z,X),b.side=kn):Mi(b,z,X)}this.compile=function(b,z,X=null){X===null&&(X=b),p=st.get(X),p.init(z),A.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==X&&b.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const j=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ve=k.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){const xe=ve[Ce];Tt(xe,X,k),j.add(xe)}else Tt(ve,X,k),j.add(ve)}),A.pop(),p=null,j},this.compileAsync=function(b,z,X=null){const j=this.compile(b,z,X);return new Promise(k=>{function ve(){if(j.forEach(function(Ce){tt.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){k(b);return}setTimeout(ve,10)}Be.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let fn=null;function Jn(b){fn&&fn(b)}function li(){Wt.stop()}function ki(){Wt.start()}const Wt=new Xh;Wt.setAnimationLoop(Jn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(b){fn=b,ee.setAnimationLoop(b),b===null?Wt.stop():Wt.start()},ee.addEventListener("sessionstart",li),ee.addEventListener("sessionend",ki),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(z),z=ee.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,z,C),p=st.get(b,A.length),p.init(z),A.push(p),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),He.setFromProjectionMatrix($),he=this.localClippingEnabled,Y=ge.init(this.clippingPlanes,he),v=De.get(b,m.length),v.init(),m.push(v),ee.enabled===!0&&ee.isPresenting===!0){const ve=E.xr.getDepthSensingMesh();ve!==null&&bn(ve,z,-1/0,E.sortObjects)}bn(b,z,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(J,Te),mt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,mt&&Ze.addToRenderList(v,b),this.info.render.frame++,Y===!0&&ge.beginShadows();const X=p.state.shadowsArray;Ue.render(X,b,z),Y===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,k=v.transmissive;if(p.setupLights(),z.isArrayCamera){const ve=z.cameras;if(k.length>0)for(let Ce=0,xe=ve.length;Ce<xe;Ce++){const Fe=ve[Ce];lo(j,k,b,Fe)}mt&&Ze.render(b);for(let Ce=0,xe=ve.length;Ce<xe;Ce++){const Fe=ve[Ce];Zn(v,b,Fe,Fe.viewport)}}else k.length>0&&lo(j,k,b,z),mt&&Ze.render(b),Zn(v,b,z);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(E,b,z),Dt.resetDefaultState(),H=-1,de=null,A.pop(),A.length>0?(p=A[A.length-1],Y===!0&&ge.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function bn(b,z,X,j){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||He.intersectsSprite(b)){j&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);const Ce=le.update(b),xe=b.material;xe.visible&&v.push(b,Ce,xe,X,ze.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||He.intersectsObject(b))){const Ce=le.update(b),xe=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ze.copy(Ce.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(xe)){const Fe=Ce.groups;for(let ke=0,$e=Fe.length;ke<$e;ke++){const We=Fe[ke],St=xe[We.materialIndex];St&&St.visible&&v.push(b,Ce,St,X,ze.z,We)}}else xe.visible&&v.push(b,Ce,xe,X,ze.z,null)}}const ve=b.children;for(let Ce=0,xe=ve.length;Ce<xe;Ce++)bn(ve[Ce],z,X,j)}function Zn(b,z,X,j){const k=b.opaque,ve=b.transmissive,Ce=b.transparent;p.setupLightsView(X),Y===!0&&ge.setGlobalState(E.clippingPlanes,X),j&&Xe.viewport(_.copy(j)),k.length>0&&ui(k,z,X),ve.length>0&&ui(ve,z,X),Ce.length>0&&ui(Ce,z,X),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function lo(b,z,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Es(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?so:Oi,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const ve=p.state.transmissionRenderTarget[j.id],Ce=j.viewport||_;ve.setSize(Ce.z,Ce.w);const xe=E.getRenderTarget();E.setRenderTarget(ve),E.getClearColor(q),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),mt&&Ze.render(X);const Fe=E.toneMapping;E.toneMapping=ss;const ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Y===!0&&ge.setGlobalState(E.clippingPlanes,j),ui(b,X,j),w.updateMultisampleRenderTarget(ve),w.updateRenderTargetMipmap(ve),Be.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let We=0,St=z.length;We<St;We++){const Pt=z[We],Ut=Pt.object,en=Pt.geometry,At=Pt.material,Ie=Pt.group;if(At.side===kn&&Ut.layers.test(j.layers)){const Gt=At.side;At.side=Un,At.needsUpdate=!0,xr(Ut,X,j,en,At,Ie),At.side=Gt,At.needsUpdate=!0,$e=!0}}$e===!0&&(w.updateMultisampleRenderTarget(ve),w.updateRenderTargetMipmap(ve))}E.setRenderTarget(xe),E.setClearColor(q,re),ke!==void 0&&(j.viewport=ke),E.toneMapping=Fe}function ui(b,z,X){const j=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ve=b.length;k<ve;k++){const Ce=b[k],xe=Ce.object,Fe=Ce.geometry,ke=j===null?Ce.material:j,$e=Ce.group;xe.layers.test(X.layers)&&xr(xe,z,X,Fe,ke,$e)}}function xr(b,z,X,j,k,ve){b.onBeforeRender(E,z,X,j,k,ve),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(E,z,X,j,b,ve),k.transparent===!0&&k.side===kn&&k.forceSinglePass===!1?(k.side=Un,k.needsUpdate=!0,E.renderBufferDirect(X,z,j,k,b,ve),k.side=Fi,k.needsUpdate=!0,E.renderBufferDirect(X,z,j,k,b,ve),k.side=kn):E.renderBufferDirect(X,z,j,k,b,ve),b.onAfterRender(E,z,X,j,k,ve)}function Mi(b,z,X){z.isScene!==!0&&(z=ht);const j=tt.get(b),k=p.state.lights,ve=p.state.shadowsArray,Ce=k.state.version,xe=Ge.getParameters(b,k.state,ve,z,X),Fe=Ge.getProgramCacheKey(xe);let ke=j.programs;j.environment=b.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(b.isMeshStandardMaterial?W:M).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",gt),ke=new Map,j.programs=ke);let $e=ke.get(Fe);if($e!==void 0){if(j.currentProgram===$e&&j.lightsStateVersion===Ce)return Mr(b,xe),$e}else xe.uniforms=Ge.getUniforms(b),b.onBeforeCompile(xe,E),$e=Ge.acquireProgram(xe,Fe),ke.set(Fe,$e),j.uniforms=xe.uniforms;const We=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=ge.uniform),Mr(b,xe),j.needsLights=za(b),j.lightsStateVersion=Ce,j.needsLights&&(We.ambientLightColor.value=k.state.ambient,We.lightProbe.value=k.state.probe,We.directionalLights.value=k.state.directional,We.directionalLightShadows.value=k.state.directionalShadow,We.spotLights.value=k.state.spot,We.spotLightShadows.value=k.state.spotShadow,We.rectAreaLights.value=k.state.rectArea,We.ltc_1.value=k.state.rectAreaLTC1,We.ltc_2.value=k.state.rectAreaLTC2,We.pointLights.value=k.state.point,We.pointLightShadows.value=k.state.pointShadow,We.hemisphereLights.value=k.state.hemi,We.directionalShadowMap.value=k.state.directionalShadowMap,We.directionalShadowMatrix.value=k.state.directionalShadowMatrix,We.spotShadowMap.value=k.state.spotShadowMap,We.spotLightMatrix.value=k.state.spotLightMatrix,We.spotLightMap.value=k.state.spotLightMap,We.pointShadowMap.value=k.state.pointShadowMap,We.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=$e,j.uniformsList=null,$e}function uo(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=na.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Mr(b,z){const X=tt.get(b);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ho(b,z,X,j,k){z.isScene!==!0&&(z=ht),w.resetTextureUnits();const ve=z.fog,Ce=j.isMeshStandardMaterial?z.environment:null,xe=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mn,Fe=(j.isMeshStandardMaterial?W:M).get(j.envMap||Ce),ke=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!X.morphAttributes.position,St=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color;let Ut=ss;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=E.toneMapping);const en=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,At=en!==void 0?en.length:0,Ie=tt.get(j),Gt=p.state.lights;if(Y===!0&&(he===!0||b!==de)){const tn=b===de&&j.id===H;ge.setState(j,b,tn)}let ct=!1;j.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Gt.state.version||Ie.outputColorSpace!==xe||k.isBatchedMesh&&Ie.batching===!1||!k.isBatchedMesh&&Ie.batching===!0||k.isBatchedMesh&&Ie.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ie.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ie.instancing===!1||!k.isInstancedMesh&&Ie.instancing===!0||k.isSkinnedMesh&&Ie.skinning===!1||!k.isSkinnedMesh&&Ie.skinning===!0||k.isInstancedMesh&&Ie.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ie.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ie.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ie.instancingMorph===!1&&k.morphTexture!==null||Ie.envMap!==Fe||j.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ge.numPlanes||Ie.numIntersection!==ge.numIntersection)||Ie.vertexAlphas!==ke||Ie.vertexTangents!==$e||Ie.morphTargets!==We||Ie.morphNormals!==St||Ie.morphColors!==Pt||Ie.toneMapping!==Ut||Ie.morphTargetsCount!==At)&&(ct=!0):(ct=!0,Ie.__version=j.version);let un=Ie.currentProgram;ct===!0&&(un=Mi(j,z,k));let yi=!1,En=!1,Ts=!1;const qt=un.getUniforms(),di=Ie.uniforms;if(Xe.useProgram(un.program)&&(yi=!0,En=!0,Ts=!0),j.id!==H&&(H=j.id,En=!0),yi||de!==b){Oe.reverseDepthBuffer?(Ae.copy(b.projectionMatrix),um(Ae),dm(Ae),qt.setValue(I,"projectionMatrix",Ae)):qt.setValue(I,"projectionMatrix",b.projectionMatrix),qt.setValue(I,"viewMatrix",b.matrixWorldInverse);const tn=qt.map.cameraPosition;tn!==void 0&&tn.setValue(I,be.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&qt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&qt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),de!==b&&(de=b,En=!0,Ts=!0)}if(k.isSkinnedMesh){qt.setOptional(I,k,"bindMatrix"),qt.setOptional(I,k,"bindMatrixInverse");const tn=k.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),qt.setValue(I,"boneTexture",tn.boneTexture,w))}k.isBatchedMesh&&(qt.setOptional(I,k,"batchingTexture"),qt.setValue(I,"batchingTexture",k._matricesTexture,w),qt.setOptional(I,k,"batchingIdTexture"),qt.setValue(I,"batchingIdTexture",k._indirectTexture,w),qt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&qt.setValue(I,"batchingColorTexture",k._colorsTexture,w));const kt=X.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&Qe.update(k,X,un),(En||Ie.receiveShadow!==k.receiveShadow)&&(Ie.receiveShadow=k.receiveShadow,qt.setValue(I,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(di.envMap.value=Fe,di.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(di.envMapIntensity.value=z.environmentIntensity),En&&(qt.setValue(I,"toneMappingExposure",E.toneMappingExposure),Ie.needsLights&&fo(di,Ts),ve&&j.fog===!0&&Ee.refreshFogUniforms(di,ve),Ee.refreshMaterialUniforms(di,j,ce,Z,p.state.transmissionRenderTarget[b.id]),na.upload(I,uo(Ie),di,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(na.upload(I,uo(Ie),di,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&qt.setValue(I,"center",k.center),qt.setValue(I,"modelViewMatrix",k.modelViewMatrix),qt.setValue(I,"normalMatrix",k.normalMatrix),qt.setValue(I,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const tn=j.uniformsGroups;for(let yr=0,Sr=tn.length;yr<Sr;yr++){const br=tn[yr];F.update(br,un),F.bind(br,un)}}return un}function fo(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function za(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,z,X){tt.get(b.texture).__webglTexture=z,tt.get(b.depthTexture).__webglTexture=X;const j=tt.get(b);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=X===void 0,j.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,z){const X=tt.get(b);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,X=0){C=b,O=z,L=X;let j=!0,k=null,ve=!1,Ce=!1;if(b){const Fe=tt.get(b);if(Fe.__useDefaultFramebuffer!==void 0)Xe.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Fe.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Fe.__hasExternalTextures)w.rebindTextures(b,tt.get(b.texture).__webglTexture,tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const We=b.depthTexture;if(Fe.__boundDepthTexture!==We){if(We!==null&&tt.has(We)&&(b.width!==We.image.width||b.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ce=!0);const $e=tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[z])?k=$e[z][X]:k=$e[z],ve=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?k=tt.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?k=$e[X]:k=$e,_.copy(b.viewport),T.copy(b.scissor),ne=b.scissorTest}else _.copy(ye).multiplyScalar(ce).floor(),T.copy(Pe).multiplyScalar(ce).floor(),ne=Ye;if(Xe.bindFramebuffer(I.FRAMEBUFFER,k)&&j&&Xe.drawBuffers(b,k),Xe.viewport(_),Xe.scissor(T),Xe.setScissorTest(ne),ve){const Fe=tt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Fe.__webglTexture,X)}else if(Ce){const Fe=tt.get(b.texture),ke=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,X||0,ke)}H=-1},this.readRenderTargetPixels=function(b,z,X,j,k,ve,Ce){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(xe=xe[Ce]),xe){Xe.bindFramebuffer(I.FRAMEBUFFER,xe);try{const Fe=b.texture,ke=Fe.format,$e=Fe.type;if(!Oe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-j&&X>=0&&X<=b.height-k&&I.readPixels(z,X,j,k,je.convert(ke),je.convert($e),ve)}finally{const Fe=C!==null?tt.get(C).__webglFramebuffer:null;Xe.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,z,X,j,k,ve,Ce){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(xe=xe[Ce]),xe){const Fe=b.texture,ke=Fe.format,$e=Fe.type;if(!Oe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=b.width-j&&X>=0&&X<=b.height-k){Xe.bindFramebuffer(I.FRAMEBUFFER,xe);const We=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,We),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),I.readPixels(z,X,j,k,je.convert(ke),je.convert($e),0);const St=C!==null?tt.get(C).__webglFramebuffer:null;Xe.bindFramebuffer(I.FRAMEBUFFER,St);const Pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lm(I,Pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,We),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.deleteBuffer(We),I.deleteSync(Pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,z=null,X=0){b.isTexture!==!0&&(ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1]);const j=Math.pow(2,-X),k=Math.floor(b.image.width*j),ve=Math.floor(b.image.height*j),Ce=z!==null?z.x:0,xe=z!==null?z.y:0;w.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Ce,xe,k,ve),Xe.unbindTexture()},this.copyTextureToTexture=function(b,z,X=null,j=null,k=0){b.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1],z=arguments[2],k=arguments[3]||0,X=null);let ve,Ce,xe,Fe,ke,$e;X!==null?(ve=X.max.x-X.min.x,Ce=X.max.y-X.min.y,xe=X.min.x,Fe=X.min.y):(ve=b.image.width,Ce=b.image.height,xe=0,Fe=0),j!==null?(ke=j.x,$e=j.y):(ke=0,$e=0);const We=je.convert(z.format),St=je.convert(z.type);w.setTexture2D(z,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const Pt=I.getParameter(I.UNPACK_ROW_LENGTH),Ut=I.getParameter(I.UNPACK_IMAGE_HEIGHT),en=I.getParameter(I.UNPACK_SKIP_PIXELS),At=I.getParameter(I.UNPACK_SKIP_ROWS),Ie=I.getParameter(I.UNPACK_SKIP_IMAGES),Gt=b.isCompressedTexture?b.mipmaps[k]:b.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Gt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Gt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,ke,$e,ve,Ce,We,St,Gt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,ke,$e,Gt.width,Gt.height,We,Gt.data):I.texSubImage2D(I.TEXTURE_2D,k,ke,$e,ve,Ce,We,St,Gt),I.pixelStorei(I.UNPACK_ROW_LENGTH,Pt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ut),I.pixelStorei(I.UNPACK_SKIP_PIXELS,en),I.pixelStorei(I.UNPACK_SKIP_ROWS,At),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie),k===0&&z.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Xe.unbindTexture()},this.copyTextureToTexture3D=function(b,z,X=null,j=null,k=0){b.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,j=arguments[1]||null,b=arguments[2],z=arguments[3],k=arguments[4]||0);let ve,Ce,xe,Fe,ke,$e,We,St,Pt;const Ut=b.isCompressedTexture?b.mipmaps[k]:b.image;X!==null?(ve=X.max.x-X.min.x,Ce=X.max.y-X.min.y,xe=X.max.z-X.min.z,Fe=X.min.x,ke=X.min.y,$e=X.min.z):(ve=Ut.width,Ce=Ut.height,xe=Ut.depth,Fe=0,ke=0,$e=0),j!==null?(We=j.x,St=j.y,Pt=j.z):(We=0,St=0,Pt=0);const en=je.convert(z.format),At=je.convert(z.type);let Ie;if(z.isData3DTexture)w.setTexture3D(z,0),Ie=I.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)w.setTexture2DArray(z,0),Ie=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const Gt=I.getParameter(I.UNPACK_ROW_LENGTH),ct=I.getParameter(I.UNPACK_IMAGE_HEIGHT),un=I.getParameter(I.UNPACK_SKIP_PIXELS),yi=I.getParameter(I.UNPACK_SKIP_ROWS),En=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ut.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ut.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e),b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Ie,k,We,St,Pt,ve,Ce,xe,en,At,Ut.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Ie,k,We,St,Pt,ve,Ce,xe,en,Ut.data):I.texSubImage3D(Ie,k,We,St,Pt,ve,Ce,xe,en,At,Ut),I.pixelStorei(I.UNPACK_ROW_LENGTH,Gt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct),I.pixelStorei(I.UNPACK_SKIP_PIXELS,un),I.pixelStorei(I.UNPACK_SKIP_ROWS,yi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,En),k===0&&z.generateMipmaps&&I.generateMipmap(Ie),Xe.unbindTexture()},this.initRenderTarget=function(b){tt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Xe.unbindTexture()},this.resetState=function(){O=0,L=0,C=null,Xe.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===nu?"display-p3":"srgb",t.unpackColorSpace=wt.workingColorSpace===wa?"display-p3":"srgb"}}class ou{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new ou(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sx extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new U;class eo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new In(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new eo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xn extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const Pr=new U,Vs=new U,Hs=new U,Gs=new it,Lr=new it,Qh=new rt,Uo=new U,Ir=new U,No=new U,xd=new it,Sc=new it,Md=new it;class An extends Ht{constructor(e=new xn){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zh(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new eo(i,3,0,!1)),ks.setAttribute("uv",new eo(i,2,3,!1))}this.geometry=ks,this.material=e,this.center=new it(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Qh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Fo(Uo.set(-.5,-.5,0),Hs,o,Vs,s,r),Fo(Ir.set(.5,-.5,0),Hs,o,Vs,s,r),Fo(No.set(.5,.5,0),Hs,o,Vs,s,r),xd.set(0,0),Sc.set(1,0),Md.set(1,1);let a=e.ray.intersectTriangle(Uo,Ir,No,!1,Pr);if(a===null&&(Fo(Ir.set(-.5,.5,0),Hs,o,Vs,s,r),Sc.set(0,1),a=e.ray.intersectTriangle(Uo,No,Ir,!1,Pr),a===null))return;const c=e.ray.origin.distanceTo(Pr);c<e.near||c>e.far||t.push({distance:c,point:Pr.clone(),uv:Yn.getInterpolation(Pr,Uo,Ir,No,xd,Sc,Md,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Fo(n,e,t,i,s,r){Gs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Lr.x=r*Gs.x-s*Gs.y,Lr.y=s*Gs.x+r*Gs.y):Lr.copy(Gs),n.copy(e),n.x+=Lr.x,n.y+=Lr.y,n.applyMatrix4(Qh)}const yd=new U,Sd=new Ct,bd=new Ct,bx=new U,Ed=new rt,Oo=new U,bc=new vi,Td=new rt,Ec=new Ra;class Ex extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Oo),this.boundingSphere.expandByPoint(Oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(s),e.ray.intersectsSphere(bc)!==!1&&(Td.copy(s).invert(),Ec.copy(e.ray).applyMatrix4(Td),!(this.boundingBox!==null&&Ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),bd.fromBufferAttribute(s.attributes.skinWeight,e),yd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=bd.getComponent(r);if(o!==0){const a=Sd.getComponent(r);Ed.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(bx.copy(yd).applyMatrix4(Ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class ef extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tf extends an{constructor(e=null,t=1,i=1,s,r,o,a,c,l=hn,u=hn,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ad=new rt,Tx=new rt;class au{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new rt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Tx;Ad.multiplyMatrices(a,t[r]),Ad.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new au(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new tf(t,e,e,$n,ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ef),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=i[s];e.boneInverses.push(a.toArray())}return e}}class Il extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new rt,wd=new rt,Bo=[],Rd=new ci,Ax=new rt,Dr=new Mt,Ur=new vi;class nf extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ax)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),Rd.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Rd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),Ur.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),wd.multiplyMatrices(i,Ws),Dr.matrixWorld=wd,Dr.raycast(e,Bo);for(let o=0,a=Bo.length;o<a;o++){const c=Bo[o];c.instanceId=r,c.object=this,t.push(c)}Bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tf(new Float32Array(s*this.count),s,this.count,Zl,ri));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class cu extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ga=new U,va=new U,Cd=new rt,Nr=new Ra,zo=new vi,Tc=new U,Pd=new U;class lu extends Ht{constructor(e=new Fn,t=new cu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ga.fromBufferAttribute(t,s-1),va.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ga.distanceTo(va);e.setAttribute("lineDistance",new pn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Cd.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(Cd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){const m=u.getX(v),A=u.getX(v+1),E=ko(this,e,Nr,c,m,A);E&&t.push(E)}if(this.isLineLoop){const v=u.getX(g-1),p=u.getX(f),m=ko(this,e,Nr,c,v,p);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){const m=ko(this,e,Nr,c,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=ko(this,e,Nr,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ko(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(ga.fromBufferAttribute(o,s),va.fromBufferAttribute(o,r),t.distanceSqToSegment(ga,va,Tc,Pd)>i)return;Tc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Tc);if(!(c<e.near||c>e.far))return{distance:c,point:Pd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Ld=new U,Id=new U;class sf extends lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ld.fromBufferAttribute(t,s),Id.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ld.distanceTo(Id);e.setAttribute("lineDistance",new pn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wx extends lu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class rf extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dd=new rt,Dl=new Ra,Vo=new vi,Ho=new U;class Rx extends Ht{constructor(e=new Fn,t=new rf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;Dd.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(Dd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,v=f;g<v;g++){const p=l.getX(g);Ho.fromBufferAttribute(d,p),Ud(Ho,p,c,s,e,t,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,v=f;g<v;g++)Ho.fromBufferAttribute(d,g),Ud(Ho,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ud(n,e,t,i,s,r,o){const a=Dl.distanceSqToPoint(n);if(a<t){const c=new U;Dl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class to extends an{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _a extends Fn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new U,u=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pn(o,3)),this.setAttribute("normal",new pn(a,3)),this.setAttribute("uv",new pn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jr extends Fn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new U,h=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const A=[],E=m/i;let S=0;m===0&&o===0?S=.5/t:m===i&&c===Math.PI&&(S=-.5/t);for(let O=0;O<=t;O++){const L=O/t;d.x=-e*Math.cos(s+L*r)*Math.sin(o+E*a),d.y=e*Math.cos(o+E*a),d.z=e*Math.sin(s+L*r)*Math.sin(o+E*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(L+S,1-E),A.push(l++)}u.push(A)}for(let m=0;m<i;m++)for(let A=0;A<t;A++){const E=u[m][A+1],S=u[m][A],O=u[m+1][A],L=u[m+1][A+1];(m!==0||o>0)&&f.push(E,S,L),(m!==i-1||c<Math.PI)&&f.push(S,O,L)}this.setIndex(f),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ro extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _i extends ro{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cx extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ji extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Go(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lx(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Nd(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function of(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}class oo{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){const a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ix extends oo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=e,a=2*t-i;break;case Ru:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wu:o=e,c=2*i-t;break;case Ru:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,A=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,E=(-1-f)*p+(1.5+f)*v+.5*g,S=f*p-f*v;for(let O=0;O!==a;++O)r[O]=m*o[u+O]+A*o[l+O]+E*o[c+O]+S*o[d+O];return r}}class Dx extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}}class Ux extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class xi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Go(t,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Go(e.times,Array),values:Go(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ux(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ix(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Px(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){const v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Zr;class mr extends xi{constructor(e,t,i){super(e,t,i)}}mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Jr;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class af extends xi{}af.prototype.ValueTypeName="color";class ur extends xi{}ur.prototype.ValueTypeName="number";class Nx extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)mi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class dr extends xi{InterpolantFactoryMethodLinear(e){return new Nx(this.times,this.values,this.getValueSize(),e)}}dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;class gr extends xi{constructor(e,t,i){super(e,t,i)}}gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Jr;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class hr extends xi{}hr.prototype.ValueTypeName="vector";class Fx{constructor(e="",t=-1,i=[],s=Dp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Bx(i[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(xi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Lx(c);c=Nd(c,1,u),l=Nd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ur(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const d=u[1];let h=s[d];h||(s[d]=h=[]),h.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,h,f,g,v){if(f.length!==0){const p=[],m=[];of(f,p,m,g),p.length!==0&&v.push(new d(h,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let A=0;A!==h[g].morphTargets.length;++A){const E=h[g];p.push(E.time),m.push(E.morphTarget===v?1:0)}s.push(new ur(".morphTargetInfluence["+v+"]",p,m))}c=f.length*o}else{const f=".bones["+t[d].name+"]";i(hr,f+".position",h,"pos",s),i(dr,f+".quaternion",h,"rot",s),i(hr,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ox(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ur;case"vector":case"vector2":case"vector3":case"vector4":return hr;case"color":return af;case"quaternion":return dr;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Bx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ox(n.type);if(n.times===void 0){const t=[],i=[];of(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const ts={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class cf{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const zx=new cf;class vr{constructor(e){this.manager=e!==void 0?e:zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}vr.DEFAULT_MATERIAL_NAME="__DEFAULT";const wi={};class kx extends Error{constructor(e,t){super(e),this.response=t}}class lf extends vr{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ts.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:i,onError:s});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:i,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=wi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let v=0;const p=new ReadableStream({start(m){A();function A(){d.read().then(({done:E,value:S})=>{if(E)m.close();else{v+=S.byteLength;const O=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let L=0,C=u.length;L<C;L++){const H=u[L];H.onProgress&&H.onProgress(O)}m.enqueue(S),A()}},E=>{m.error(E)})}}});return new Response(p)}else throw new kx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ts.add(e,l);const u=wi[e];delete wi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=wi[e];if(u===void 0)throw this.manager.itemError(e),l;delete wi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Vx extends vr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ts.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Qr("img");function c(){u(),ts.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Hx extends vr{constructor(e){super(e)}load(e,t,i,s){const r=new an,o=new Vx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class La extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uf extends La{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ac=new rt,Fd=new U,Od=new U;class uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new su,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gx extends uu{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class df extends La{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Bd=new rt,Fr=new U,wc=new U;class Wx extends uu{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Fr),wc.copy(i.position),wc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wc),i.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Bd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd)}}class Ul extends La{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qx extends uu{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class du extends La{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new qx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Xx extends vr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ts.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ts.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ts.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(e,c),r.manager.itemStart(e)}}const hu="\\[\\]\\.:\\/",jx=new RegExp("["+hu+"]","g"),fu="[^"+hu+"]",Yx="[^"+hu.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",fu),Kx=/(WCOD+)?/.source.replace("WCOD",Yx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),Qx=new RegExp("^"+$x+Kx+Jx+Zx+"$"),eM=["material","materials","bones","map"];class tM{constructor(e,t,i){const s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class It{constructor(e,t,i){this.path=t,this.parsedPath=i||It.parseTrackName(t),this.node=It.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new It.Composite(e,t,i):new It(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(e){const t=Qx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);eM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=It.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}It.Composite=tM;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class nM extends sf{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ve(i),s=new Ve(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,f=0,g=-a;h<=t;h++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const v=h===r?i:s;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}const u=new Fn;u.setAttribute("position",new pn(c,3)),u.setAttribute("color",new pn(l,3));const d=new cu({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);function zd(n,e){if(e===Up)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Cl||e===Uh){let t=n.getIndex();if(t===null){const o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Cl)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class iM extends vr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new SM(t)})}load(e,t,i,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Yr.extractUrlBase(e);o=Yr.resolveURL(l,this.path)}else o=Yr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new lf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hf){try{o[_t.KHR_BINARY_GLTF]=new bM(e)}catch(d){s&&s(d);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new FM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case _t.KHR_MATERIALS_UNLIT:o[d]=new oM;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[d]=new EM(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[d]=new TM;break;case _t.KHR_MESH_QUANTIZATION:o[d]=new AM;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function sM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rM{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ve(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],mn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new du(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ul(u),l.distance=d;break;case"spot":l=new df(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}}class oM{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,i){const s=[];e.color=new Ve(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,on))}return Promise.all(s)}}class aM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class cM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(a,a)}return Promise.all(r)}}class lM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class uM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class dM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,on)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class hM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class fM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],mn),Promise.all(r)}}class pM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class mM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],mn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,on)),Promise.all(r)}}class gM{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class vM{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class _M{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class xM{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=i.textureLoader;if(a.uri){const l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class MM{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=i.textureLoader;if(a.uri){const l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class yM{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}}class SM{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(const g of d){const v=new rt,p=new U,m=new mi,A=new U(1,1,1),E=new nf(g.geometry,g.material,h);for(let S=0;S<h;S++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&A.fromBufferAttribute(c.SCALE,S),E.setMatrixAt(S,v.compose(p,m,A));for(const S in c)if(S==="_COLOR_0"){const O=c[S];E.instanceColor=new Il(O.array,O.itemSize,O.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&g.geometry.setAttribute(S,c[S]);Ht.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const hf="glTF",Or=12,kd={JSON:1313821514,BIN:5130562};class bM{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Or),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Or,r=new DataView(e,Or);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===kd.JSON){const l=new Uint8Array(e,Or+o,a);this.content=i.decode(l)}else if(c===kd.BIN){const l=Or+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class EM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const d=Nl[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=Nl[u]||u.toLowerCase();if(o[u]!==void 0){const h=i.accessors[e.attributes[u]],f=er[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const v=f.attributes[g],p=c[g];p!==void 0&&(v.normalized=p)}d(f)},a,l,mn,h)})})}}class TM{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class AM{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}}class ff extends oo{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,v=g-l,p=-2*f+3*h,m=f-h,A=1-p,E=m-h+d;for(let S=0;S!==a;S++){const O=o[v+S+a],L=o[v+S+c]*u,C=o[g+S+a],H=o[g+S]*u;r[S]=A*O+E*L+p*C+m*H}return r}}const wM=new mi;class RM extends ff{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return wM.fromArray(r).normalize().toArray(r),r}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vd={9728:hn,9729:Vn,9984:Eh,9985:$o,9986:Hr,9987:Ii},Hd={33071:es,33648:da,10497:Ss},Rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CM={CUBICSPLINE:void 0,LINEAR:Zr,STEP:Jr},Cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function PM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ro({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),n.DefaultMaterial}function fs(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Li(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function LM(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function IM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function DM(n){let e;const t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pc(t.attributes):e=n.indices+":"+Pc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Pc(n.targets[i]);return e}function Pc(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Fl(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const NM=new rt;class FM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Hx(this.options.manager):this.textureLoader=new Xx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return fs(r,a,s),Li(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){i.load(Yr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Rc[s.type],a=er[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new In(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Rc[s.type],l=er[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,p;if(f&&f!==d){const m=Math.floor(h/f),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let E=t.cache.get(A);E||(v=new l(a,m*f,s.count*f/u),E=new Zh(v,f/u),t.cache.add(A,E)),p=new eo(E,c,h%f/u,g)}else a===null?v=new l(s.count*c):v=new l(a,h,s.count*c),p=new In(v,c,g);if(s.sparse!==void 0){const m=Rc.SCALAR,A=er[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,O=new A(o[1],E,s.sparse.count*m),L=new l(o[2],S,s.sparse.count*c);a!==null&&(p=new In(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let C=0,H=O.length;C<H;C++){const de=O[C];if(p.setX(de,L[C*c]),c>=2&&p.setY(de,L[C*c+1]),c>=3&&p.setZ(de,L[C*c+2]),c>=4&&p.setW(de,L[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Vd[h.magFilter]||Vn,u.minFilter=Vd[h.minFilter]||Ii,u.wrapS=Hd[h.wrapS]||Ss,u.wrapT=Hd[h.wrapT]||Ss,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(v){const p=new an(v);p.needsUpdate=!0,h(p)}),t.load(Yr.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Li(d,o),d.userData.mimeType=o.mimeType||UM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let c=this.cache.get(a);c||(c=new rf,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let c=this.cache.get(a);c||(c=new cu,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ro}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){const d=s[_t.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],mn),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,on)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kn);const u=r.alphaMode||Cc.OPAQUE;if(u===Cc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Cc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==rn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rn){const d=r.emissiveFactor;a.emissive=new Ve().setRGB(d[0],d[1],d[2],mn)}return r.emissiveTexture!==void 0&&o!==rn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,on)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Li(d,r),t.associations.set(d,{materials:e}),r.extensions&&fs(s,d,r),d})}createUniqueName(e){const t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Gd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=DM(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Gd(new Fn,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?PM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){const v=u[f],p=o[f];let m;const A=l[f];if(p.mode===Xn.TRIANGLES||p.mode===Xn.TRIANGLE_STRIP||p.mode===Xn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Ex(v,A):new Mt(v,A),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Xn.TRIANGLE_STRIP?m.geometry=zd(m.geometry,Uh):p.mode===Xn.TRIANGLE_FAN&&(m.geometry=zd(m.geometry,Cl));else if(p.mode===Xn.LINES)m=new sf(v,A);else if(p.mode===Xn.LINE_STRIP)m=new lu(v,A);else if(p.mode===Xn.LINE_LOOP)m=new wx(v,A);else if(p.mode===Xn.POINTS)m=new Rx(v,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&IM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Li(m,r),p.extensions&&fs(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&fs(s,d[0],r),d[0];const h=new Rt;r.extensions&&fs(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(am.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ca(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Li(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const d=o[l];if(d){a.push(d);const h=new rt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new au(a,c)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){const f=s.channels[d],g=s.samplers[f.sampler],v=f.target,p=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,A=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",A)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],g=d[2],v=d[3],p=d[4],m=[];for(let A=0,E=h.length;A<E;A++){const S=h[A],O=f[A],L=g[A],C=v[A],H=p[A];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const de=i._createAnimationTracks(S,O,L,C,H);if(de)for(let _=0;_<de.length;_++)m.push(de[_])}return new Fx(r,void 0,m)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,NM)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ef:l.length>1?u=new Rt:l.length===1?u=l[0]:u=new Ht,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Li(u,r),r.extensions&&fs(i,u,r),r.matrix!==void 0){const d=new rt;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new Rt;i.name&&(r.name=s.createUniqueName(i.name)),Li(r,i),i.extensions&&fs(t,r,i);const o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);const l=u=>{const d=new Map;for(const[h,f]of s.associations)(h instanceof Nn||h instanceof an)&&d.set(h,f);return u.traverse(h=>{const f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Yi[r.path]===Yi.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Yi[r.path]){case Yi.weights:l=ur;break;case Yi.rotation:l=dr;break;case Yi.position:case Yi.scale:l=hr;break;default:switch(i.itemSize){case 1:l=ur;break;case 2:case 3:default:l=hr;break}break}const u=s.interpolation!==void 0?CM[s.interpolation]:Zr,d=this._getArrayFromAccessor(i);for(let h=0,f=c.length;h<f;h++){const g=new l(c[h]+"."+Yi[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Fl(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof dr?RM:ff;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function OM(n,e,t){const i=e.attributes,s=new ci;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const u=Fl(er[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){const d=r[l];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const v=Fl(er[h.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;const o=new vi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Gd(n,e,t){const i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(const o in i){const a=Nl[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return wt.workingColorSpace!==mn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Li(n,e),OM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?LM(n,e.targets,t):n})}function BM(n){const e=new Map,t=new Map,i=n.clone();return pf(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function pf(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)pf(n.children[i],e.children[i],t)}const ia=globalThis.__FICHIERS__,Wd=n=>{if(!ia)return n;const e=n.replace(/^\.\//,""),t=Object.keys(ia).find(i=>e===i||e.endsWith("/"+i));return t?ia[t]:n};class zM{constructor(e){Dn(this,"templates",new Map);Dn(this,"clips",new Map);Dn(this,"placeholders",new Map);Dn(this,"loader",new iM(ia?(()=>{const e=new cf;return e.setURLModifier(Wd),e})():void 0));this.baseUrl=e}setPlaceholder(e,t){this.placeholders.set(e,t)}async load(){const e=[];let t;try{const i=await fetch(Wd(`${this.baseUrl}manifest.json`));if(!i.ok)return e;t=await i.json()}catch{return e}return await Promise.all(Object.entries(t.models??{}).map(async([i,s])=>{try{const r=await this.loader.loadAsync(`${this.baseUrl}${s.file}`),o=r.scene;o.scale.setScalar(s.scale??1),o.rotation.y=s.rotY??0,o.traverse(c=>{const l=c;if(!l.isMesh)return;const u=Array.isArray(l.material)?l.material:[l.material];for(const d of u){const h=d.map;h&&(h.magFilter=hn,h.minFilter=hn,h.needsUpdate=!0)}});const a=new Rt;a.add(o),this.templates.set(i,a),this.clips.set(i,r.animations??[]),e.push(i)}catch(r){console.warn(`Modèle « ${i} » introuvable ou illisible, forme simple conservée.`,r)}})),e}animations(e){return this.clips.get(e)??[]}has(e){return this.templates.has(e)}create(e){const t=this.templates.get(e);if(t)return BM(t);const i=this.placeholders.get(e);if(i)return i();const s=new Mt(new oi(.8,.8,.8),new ro({color:16711935}));return s.position.y=.4,s}}function kM(n,e,t,i={}){const s=new yx({canvas:n,antialias:!1,powerPreference:"low-power"});s.setPixelRatio(Math.min(window.devicePixelRatio,1.5));const r=new Sx;r.background=new Ve(i.background??1909552);const o=new Ca(-1,1,1,-1,.1,200),a=(e-1)/2,c=(t-1)/2;if(o.position.set(a+20,22,c+20),o.lookAt(a,0,c),i.lights!==!1){r.add(new uf(16777215,3359829,1.1));const d=new du(16777215,1.2);d.position.set(6,12,4),r.add(d)}if(i.floor!==!1){const d=new Mt(new Cn(e+4,t+4),new ro({color:2765122}));d.rotation.x=-Math.PI/2,d.position.set(a,-.01,c),r.add(d);const h=new nM(Math.max(e,t)+4,Math.max(e,t)+4,4477034,3489106);h.position.set(a+(Math.max(e,t)%2===0?.5:0),0,c+(Math.max(e,t)%2===0?.5:0)),r.add(h)}const l=Math.max(e,t)*.75+2;function u(){const d=n.clientWidth||800,h=n.clientHeight||600;s.setSize(d,h,!1);const f=d/h;o.left=-l*f,o.right=l*f,o.top=l,o.bottom=-l,o.updateProjectionMatrix()}return u(),{scene:r,camera:o,renderer:s,render:()=>s.render(r,o),resize:u}}const VM=9,Bi=30,si=1/Bi,HM=22,qd=9,GM=14,mf=4,WM=10,qM=5,qs=4.5,Lc=9.5,XM=1.5,Ms=5,gf=5,jM=1.6,YM=.8,Xd=8,xa=6,jd="reload",Ia={zombie:{vitesse:1.25,min:5,max:8,balance:.3},squelette:{vitesse:1.6,min:6,max:12,balance:.4},fantome:{vitesse:1.4,min:7,max:12,balance:.6},"chauve-souris":{vitesse:2.6,min:2,max:4,balance:.7},araignee:{vitesse:2.2,min:3,max:5,balance:.5},loup:{vitesse:3,min:4,max:6,balance:.55},chien:{vitesse:2.7,min:3,max:5,balance:.55},cochon:{vitesse:1.9,min:4,max:7,balance:.35},citrouille:{vitesse:1.8,min:4,max:7,balance:.4},ours:{vitesse:1.5,min:6,max:10,balance:.3},hyene:{vitesse:2.4,min:4,max:6,balance:.6},lutin:{vitesse:2,min:3,max:6,balance:.6},epouvantail:{vitesse:1.1,min:6,max:10,balance:.25},sorciere:{vitesse:2.3,min:4,max:8,balance:.8},"homme-citrouille":{vitesse:1.4,min:5,max:8,balance:.35},renne:{vitesse:2.6,min:5,max:8,balance:.4},"pere-noel":{vitesse:.9,min:8,max:40,balance:.2},poulpe:{vitesse:.8,min:8,max:40,balance:.15},golem:{vitesse:.7,min:8,max:40,balance:.1},emetteur:{vitesse:0,min:8,max:40,balance:0},geant:{vitesse:1,min:8,max:40,balance:.25},momie:{vitesse:.9,min:8,max:40,balance:.2},choix:{vitesse:0,min:4,max:12,balance:0},"potion-sang":{vitesse:0,min:4,max:7,balance:0},"potion-gel":{vitesse:0,min:4,max:7,balance:0}},$M=.18,KM=9,JM=5,no=[{id:"tranquille",mpm:10,vitesse:.3,points:1,charges:1},{id:"normal",mpm:20,vitesse:.68,points:2,charges:1},{id:"rapide",mpm:30,vitesse:1,points:3,charges:2},{id:"cauchemar",mpm:45,vitesse:1.5,points:5,charges:2}],$r=n=>n.choixDe===void 0&&!n.potion;function Yt(n){n.graine=n.graine+1831565813|0;let e=n.graine;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ma(n,e){const t=Array.from({length:e},(i,s)=>s);for(let i=e-1;i>0;i--){const s=Math.floor(Yt(n)*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}function ZM(n,e=no[1]){const t={niveau:n,rythme:e,tick:0,phase:"jeu",ennemis:[],cible:null,vies:Ms,balles:xa,recharge:0,recharges:0,score:0,serie:0,meilleureSerie:0,justes:0,erreurs:0,mots:0,reponsesJustes:0,reponsesFausses:0,ticksActifs:0,vague:-1,aVenir:0,chefAVenir:!1,attente:gf*Bi,entreVagues:!0,gel:0,scenette:0,distance:0,cachettes:[],cachetteSuivante:0,cachetteEnCours:null,attenteEscorte:0,renforts:0,attenteRenfort:0,potionFaite:!1,potions:0,vus:[],journal:[],evenements:[],graine:n.graine|0,paquet:[],curseur:0,paquetChef:[],curseurChef:0,curseurQuestion:0,prochainId:1};return t.paquet=Ma(t,n.mots.length),t.paquetChef=Ma(t,n.expressions.length),n.trajet&&(t.attente=ny*Bi,t.evenements.push({t:"trajet",quoi:n.trajet})),vf(t,0),t}const Da=n=>n.niveau.vagues[n.vague],ns=n=>Math.max(1,Math.round(n*Bi)),Ol=n=>1+Math.min(3,Math.floor(n/3));function QM(n){const e=Gn(n.mot);return e.length>=4&&!Gn(n.def).includes(e)}function Qi(n,e,t=[],i=()=>!0){const s=Ia[e],r=n.niveau.mots,o=new Set([...n.ennemis.map(l=>l.cle[0]),...t.map(l=>l[0])]),a=new Set([...n.ennemis.map(l=>l.cle),...t]),c=[l=>l.length>=s.min&&l.length<=s.max&&!o.has(l[0]),l=>!o.has(l[0]),()=>!0];for(const l of c)for(let u=0;u<r.length;u++){const d=(n.curseur+u)%r.length,h=r[n.paquet[d]],f=Gn(h.mot);if(!(a.has(f)||!i(h)||!l(f)))return[n.paquet[d],n.paquet[n.curseur]]=[n.paquet[n.curseur],n.paquet[d]],n.curseur=(n.curseur+1)%r.length,n.curseur===0&&(n.paquet=Ma(n,r.length)),h}return r[0]}function Wo(n,e){var s;const t=(((s=Da(n))==null?void 0:s.vitesse)??1)*n.rythme.vitesse,i=Ia[e.sorte].vitesse>2?.75:1;return ns((5+Yt(n)*7)*i/t)}function Xs(n,e,t,i=0,s=!1,r=0){var A;const o=Da(n),a=i>0,c=(Yt(n)*2-1)*(a?.3:.7),l=(!!(o!=null&&o.deFace)||!!(o!=null&&o.regard))&&!a&&!s,u=!!(o!=null&&o.tombes)&&!a&&!s&&r===0;u&&(s=!0);const d=a||s?c:l?(Yt(n)*2-1)*1.2:(r||(Yt(n)<.5?-1:1))*(1.7+Yt(n)*.5),h=e==="poulpe"||e==="emetteur"||e==="golem";h&&(s=!0);let f=e==="emetteur"?9:e==="golem"?Xd+2:h?Xd:a?7:u?qs+Yt(n)*(Lc-qs):s?3.6+Yt(n)*1.4:qs+Yt(n)*(Lc-qs),g=c;if(!a&&(!s||u)){const E=n.ennemis.filter($r);let S=-1;for(let O=0;O<4;O++){const L=O?(Yt(n)*2-1)*.7:c,C=O?qs+Yt(n)*(Lc-qs):f,H=E.reduce((de,_)=>Math.min(de,Math.hypot((_.x0-L)*3.4,_.dPoste-C)),99);H>S&&(S=H,g=L,f=C)}}const v=n.cachetteEnCours;n.cachetteEnCours=null,v&&(g=v[0],f=Math.max(3.6,(v[1]-n.distance)*Qt));const p=s?f:a?HM:Math.max(f+mf,l?11.5+Yt(n)*4:qd+Yt(n)*(GM-qd)),m={id:n.prochainId++,sorte:e,mot:t,cle:Gn(t.mot),fait:0,x:v?v[0]:u?g:d,x0:g,xSortie:v?v[0]:u?g:d,dSortie:p,d:p,dPoste:f,vitesse:Ia[e].vitesse*((o==null?void 0:o.vitesse)??1)*n.rythme.vitesse,phase:Yt(n)*Math.PI*2,mode:s?"surgit":"sortie",depuis:0,attente:0,...a?{chef:{coups:i,total:i,question:null,...(A=o==null?void 0:o.chef)!=null&&A.vicieux?{vicieux:!0}:{}}}:{},...s&&!a?{surprise:!0}:{},...v||u?{cache:!0}:{}};return n.ennemis.push(m),n.evenements.push(s?{t:"surgit",id:m.id}:{t:"apparition",id:m.id}),m}function vf(n,e){const t=n.niveau.vagues[e];if(n.cachettes=[],n.cachetteSuivante=0,!(t!=null&&t.surprises))return;const[i,s]=Sa(n.niveau,e);let r=Math.max(i,n.distance)+3;const o=Math.round(t.nombre*t.surprises),a=Math.min(Math.max(3,_f*(t.intervalle/n.rythme.vitesse)),Math.max(4,s-r-1.5)/(o*1.3));for(let c=0;c<o;c++)r+=a*(.7+Yt(n)*.6),n.cachettes.push([(Yt(n)*2-1)*.85,r]);n.evenements.push({t:"cachettes",places:n.cachettes.map(([c,l])=>[c,l-n.distance])})}const Qt=1/.6,_f=1,ey=1.4,ty=2.5,Bl=n=>n==="poulpe"||n==="golem",ny=9,Yd=22,ya=2.5,iy=6.5;function zl(n){var e;return n.phase!=="jeu"?0:tr(n)?n.niveau.trajet==="voiture"&&n.attente<=ya*Bi?Yd*(n.attente/(ya*Bi))**1.5:Yd:n.distance>=kl(n)-1e-6?0:n.entreVagues?ey:n.scenette>0||n.ennemis.some(t=>t.chef)||(e=n.niveau.vagues[n.vague])!=null&&e.regard?0:mu(n)?ty:n.ennemis.some($r)?0:_f}const tr=n=>n.entreVagues&&n.vague<0&&!!n.niveau.trajet&&n.attente>0;function pu(n){const e=[0];for(const t of n)e.push(e[e.length-1]+t.longueur);return e}const sy=n=>pu(n.plan)[n.plan.length];function $d(n,e){var t;for(let i=e;i>=0;i--){const s=(t=n.vagues[i])==null?void 0:t.lieu;if(s!==void 0)return s}return 0}function Sa(n,e){var l;const t=pu(n.plan),i=$d(n,e),s=n.plan[i].longueur,r=n.vagues.map((u,d)=>d).filter(u=>$d(n,u)===i),o=r.indexOf(e),a=r.length,c=(l=n.vagues[e])==null?void 0:l.jusqua;return[t[i]+s*o/a,c!==void 0?t[c+1]:t[i]+s*(o+1)/a]}function kl(n){if(!n.entreVagues)return Sa(n.niveau,n.vague)[1];const e=n.vague+1;return e<n.niveau.vagues.length?Sa(n.niveau,e)[0]:sy(n.niveau)}function xf(n,e){const t=pu(n.plan);for(let i=0;i<n.plan.length;i++)if(e<t[i+1])return i;return n.plan.length-1}const mu=n=>{var e;return!n.entreVagues&&((e=n.niveau.vagues[n.vague])==null?void 0:e.allure)==="fuite"};function ry(n){const e=n.vies<Ms?"sang":"gel",t=e==="sang"?"potion-sang":"potion-gel",i=Qi(n,t),s=(Yt(n)<.5?-1:1)*(.75+Yt(n)*.2),r=4.5+Yt(n)*2;n.ennemis.push({id:n.prochainId++,sorte:t,mot:i,cle:Gn(i.mot),fait:0,x:s,x0:s,xSortie:s,dSortie:r,d:r,dPoste:r,vitesse:0,phase:0,mode:"rode",depuis:0,attente:0,potion:e,reste:ns(KM/Math.max(.6,n.rythme.vitesse))}),n.evenements.push({t:"apparition",id:n.prochainId-1})}function oy(n){n.vague++;const e=Da(n);if(!e){n.phase="gagne",n.evenements.push({t:"fin",gagne:!0});return}n.aVenir=e.nombre,n.chefAVenir=!!e.chef,n.entreVagues=!1,n.attente=0,n.potionFaite=n.vague===0,n.evenements.push({t:"vague",n:n.vague+1}),e.scenette&&(n.scenette=ns(VM),n.evenements.push({t:"scenette",scenette:e.scenette}))}function Mf(n,e){const t=n.niveau.message??[];return t[Math.min(e,t.length-1)]??Ua(n)}function Ua(n){const e=n.niveau.expressions[n.paquetChef[n.curseurChef%n.paquetChef.length]];return n.curseurChef++,e}function ay(n,e){e.cle="",e.fait=0;const t=Qi(n,"choix",[],QM),i=[t];for(;i.length<3;)i.push(Qi(n,"choix",i.map(a=>Gn(a.mot))));const s=Ma(n,i.length),r=s.map(a=>i[a]),o={def:t.def,choix:r,bonne:s.indexOf(0)};e.chef.question=o,r.forEach((a,c)=>{n.ennemis.push({id:n.prochainId++,sorte:"choix",mot:a,cle:Gn(a.mot),fait:0,x:e.x,x0:e.x0,xSortie:e.x,dSortie:e.d,d:e.d,dPoste:e.dPoste,vitesse:0,phase:0,mode:"rode",depuis:0,attente:0,choixDe:e.id,juste:c===o.bonne,decalage:(c-1)*.62})}),n.evenements.push({t:"question",id:e.id,question:o})}function Kd(n,e){const t=e.chef;return t.coups--,t.question=null,n.ennemis=n.ennemis.filter(i=>i.choixDe!==e.id),n.evenements.push({t:"blesse",id:e.id,coups:t.coups}),t.coups<=0?!0:(e.mode="recul",e.depuis=0,t.ruse=!1,e.sorte==="emetteur"?(e.mode="rode",e.mot=Mf(n,t.total-t.coups),e.cle=Gn(e.mot.mot),e.fait=0):(t.total-t.coups)%2===1?ay(n,e):(e.mot=Ua(n),e.cle=Gn(e.mot.mot),e.fait=0),!1)}function Ks(n,e){n.ennemis=n.ennemis.filter(t=>t!==e&&t.choixDe!==e.id),n.cible!==null&&!n.ennemis.some(t=>t.id===n.cible)&&(n.cible=null)}function Jd(n,e){n.vies--,n.serie=0,e.mode="recul",e.depuis=0,n.evenements.push({t:"morsure",id:e.id,vies:n.vies}),n.vies<=0&&(n.phase="perdu",n.evenements.push({t:"fin",gagne:!1}))}function cy(n,e){var s;if(e.depuis++,e.sorte==="emetteur"){e.mode="rode";return}const t=e.depuis*si,i=Ia[e.sorte];switch(e.mode){case"surgit":e.chef?t>=1.2&&(e.mode="rode",e.depuis=0,e.attente=Wo(n,e)):e.cache?t>=.5&&(e.mode="rode",e.depuis=0,e.attente=Wo(n,e)):t>=.5&&(e.mode="menace",e.depuis=0,n.evenements.push({t:"menace",id:e.id}));break;case"sortie":{e.d-=(e.chef?qM:WM)*si;const r=Math.max(0,1-(e.dSortie-e.d)/mf);e.x=e.x0+(e.xSortie-e.x0)*r*r,e.d<=e.dPoste&&(e.d=e.dPoste,e.x0=e.x,e.mode="rode",e.depuis=0,e.attente=Wo(n,e));break}case"rode":{const r=.6+e.vitesse*.35;if(e.x=Math.max(-1.05,Math.min(1.05,e.x0+i.balance*Math.sin(t*r*1.7))),e.d=e.dPoste+.7*Math.sin(t*r*1.1),(s=e.chef)!=null&&s.question)break;--e.attente<=0&&n.ennemis.filter(o=>o.mode==="menace"||o.mode==="charge").length<n.rythme.charges&&(e.mode="menace",e.depuis=0,n.evenements.push({t:"menace",id:e.id}));break}case"menace":t>=jM*(e.surprise?2.2:1)/Math.max(.5,n.rythme.vitesse)&&(e.mode="charge",e.depuis=0,e.surprise=!1);break;case"charge":if(Bl(e.sorte)){t>=YM/Math.max(.5,n.rythme.vitesse)&&Jd(n,e);break}e.d-=(1.6+e.vitesse*.9)*si,e.x*=1-.6*si,e.d<=XM&&Jd(n,e);break;case"recul":e.d+=6*si,e.d>=e.dPoste&&(e.x0=Math.max(-.75,Math.min(.75,e.x)),e.dPoste=e.d,e.mode="rode",e.depuis=0,e.attente=Wo(n,e));break}}function ly(n){var t,i,s;if(n.phase!=="jeu")return;n.tick++,n.ennemis.some($r)&&n.ticksActifs++,n.gel>0&&n.gel--;const e=tr(n)?0:Math.min(zl(n)*si,Math.max(0,kl(n)-n.distance));n.distance+=e;for(const r of[...n.ennemis])r.potion&&(r.d+=e*Qt*(mu(n)?1:-1),r.dPoste=r.d,r.d<-1&&Ks(n,r));if(n.entreVagues)n.vague<0&&n.niveau.trajet==="voiture"&&n.attente===Math.round(ya*Bi)+1&&n.evenements.push({t:"freine"}),--n.attente<=0&&n.distance>=kl(n)-1e-6&&oy(n);else{const r=Da(n);!n.potionFaite&&n.aVenir<=r.nombre/2&&!(n.scenette>0&&((t=r.scenette)!=null&&t.calme))&&(n.potionFaite=!0,ry(n)),n.scenette>0&&--n.scenette===0&&r.scenette&&(n.renforts=r.scenette.renforts,n.attenteRenfort=0,n.evenements.push({t:"scenette-fin",scenette:r.scenette})),n.renforts>0&&r.scenette&&--n.attenteRenfort<=0&&(Xs(n,"zombie",Qi(n,"zombie"),0,!1,r.scenette.cote),n.renforts--,n.attenteRenfort=ns(1.8/n.rythme.vitesse));const o=n.scenette>0&&!!((i=r.scenette)!=null&&i.calme);for(;!o&&n.cachetteSuivante<n.cachettes.length&&(n.cachettes[n.cachetteSuivante][1]-n.distance)*Qt<=iy;){n.cachetteEnCours=n.cachettes[n.cachetteSuivante++];const c=r.sortes[Math.floor(Yt(n)*r.sortes.length)];Xs(n,c,Qi(n,"araignee"),0,!0),n.aVenir--}const a=n.cachettes.length-n.cachetteSuivante;if((s=r.chef)!=null&&s.escorte&&n.ennemis.some(c=>c.chef)&&!n.ennemis.some(c=>c.escorte)&&--n.attenteEscorte<=0&&(Xs(n,r.chef.escorte,Qi(n,r.chef.escorte)).escorte=!0,n.attenteEscorte=ns(7/n.rythme.vitesse)),!o)if(n.aVenir>0||n.chefAVenir){if(!(n.aVenir>0&&n.aVenir<=a)){if(!(n.aVenir>0&&r.maxPresents&&n.ennemis.filter($r).length>=r.maxPresents)){if(--n.attente<=0){if(n.aVenir>0){const c=r.sortes[Math.floor(Yt(n)*r.sortes.length)];n.vague>=1&&r.surprises===void 0&&!r.tombes&&Yt(n)<$M?Xs(n,c,Qi(n,"araignee"),0,!0):Xs(n,c,Qi(n,c)),n.aVenir--}else Xs(n,r.chef.sorte,r.chef.sorte==="emetteur"?Mf(n,0):Ua(n),r.chef.coups),n.chefAVenir=!1,n.attenteEscorte=ns(4/n.rythme.vitesse);n.attente=ns(r.intervalle/n.rythme.vitesse)}}}}else!n.ennemis.some($r)&&n.scenette<=0&&n.renforts<=0&&(n.ennemis=n.ennemis.filter(c=>c.potion),n.cible=null,n.entreVagues=!0,n.evenements.push({t:"marche",vers:n.vague+2}),n.attente=n.vague+1>=n.niveau.vagues.length?1:gf*Bi,vf(n,n.vague+1))}for(const r of[...n.ennemis]){if(r.potion){--r.reste<=0&&Ks(n,r);continue}if(!(r.choixDe!==void 0||n.gel>0)&&(cy(n,r),n.phase!=="jeu"))return}for(const r of n.ennemis){if(r.choixDe===void 0)continue;const o=n.ennemis.find(a=>a.id===r.choixDe);o&&(r.x=o.x+(r.decalage??0),r.d=o.d)}}function uy(n,e){var r;if(n.phase!=="jeu")return!1;const t=Gn(e);if(t.length!==1)return!1;if(n.journal.push([n.tick,t]),n.balles<=0)return jd[n.recharge]!==t?Ic(n,t):(n.justes++,++n.recharge>=jd.length&&(n.balles=xa,n.recharge=0,n.recharges++,n.evenements.push({t:"recharge"})),!0);let i=n.cible===null?void 0:n.ennemis.find(o=>o.id===n.cible);if(i){if(i.cle[i.fait]!==t)return Ic(n,t)}else{n.cible=null;for(const o of n.ennemis)o.cle[0]===t&&(!i||o.d<i.d)&&(i=o);if(!i)return Ic(n,t);n.cible=i.id}if(i.fait++,n.justes++,n.score+=10*Ol(n.serie)*n.rythme.points,n.evenements.push({t:"tir",id:i.choixDe??i.id}),(r=i.chef)!=null&&r.vicieux&&!i.chef.ruse&&i.fait===Math.ceil(i.cle.length/2))return i.chef.ruse=!0,i.mot=Ua(n),i.cle=Gn(i.mot.mot),i.fait=0,n.cible=null,n.evenements.push({t:"ruse",id:i.id}),!0;if(i.fait<i.cle.length)return!0;n.cible=null,--n.balles<=0&&n.evenements.push({t:"vide"});let s=i.cle.length*10*Ol(n.serie)*n.rythme.points;if(i.choixDe!==void 0){const o=n.ennemis.find(c=>c.id===i.choixDe),a=o.chef.question;return n.evenements.push({t:"reponse",id:o.id,question:a,choisi:a.choix.indexOf(i.mot),juste:!!i.juste}),i.juste?(n.reponsesJustes++,s*=3,Zd(n,i.mot,s),Kd(n,o)&&(Ks(n,o),n.evenements.push({t:"mort",id:o.id,mot:i.mot,points:s})),!0):(n.reponsesFausses++,n.serie=0,n.ennemis=n.ennemis.filter(c=>c!==i),o.mode!=="charge"&&(o.mode="charge",o.depuis=0),!0)}return Zd(n,i.mot,s),i.potion?(i.potion==="sang"?n.vies=Math.min(Ms,n.vies+1):n.gel=ns(JM),n.potions++,Ks(n,i),n.evenements.push({t:"potion",effet:i.potion,mot:i.mot}),!0):i.chef?(Kd(n,i)&&(Ks(n,i),n.evenements.push({t:"mort",id:i.id,mot:i.mot,points:s})),!0):(Ks(n,i),n.evenements.push({t:"mort",id:i.id,mot:i.mot,points:s}),!0)}function Zd(n,e,t){n.score+=t,n.mots++,n.serie++,n.meilleureSerie=Math.max(n.meilleureSerie,n.serie),n.vus.includes(e)||n.vus.push(e)}function Ic(n,e){return n.erreurs++,n.serie=0,n.evenements.push({t:"erreur",c:e}),!1}function dy(n){if(n.phase!=="jeu"||n.cible===null)return;n.journal.push([n.tick,"\b"]);const e=n.ennemis.find(t=>t.id===n.cible);e&&(e.fait=0),n.cible=null}function hy(n){const e=n.evenements;return n.evenements=[],e}function Na(n){const e=n.ticksActifs*si,t=n.justes+n.erreurs;return{score:n.score,mpm:e>0?Math.round(n.justes/5/e*60*10)/10:0,motsParSeconde:e>0?Math.round(n.mots/e*100)/100:0,precision:t?Math.round(n.justes/t*100):100,mots:n.mots,erreurs:n.erreurs,meilleureSerie:n.meilleureSerie,secondes:Math.round(e),distance:Math.round(n.distance),reponsesJustes:n.reponsesJustes,reponsesFausses:n.reponsesFausses}}const jt=3.4,zn=72,fy=3.2,Ri=1.7,Qd=2.6,py=1,ni=new U(0,2.7,2.4),Dc=13115434,ps={zombie:{echelle:1,altitude:0,bipede:!0,couleur:8827738},squelette:{echelle:1,altitude:0,bipede:!0,couleur:15262932},ours:{echelle:1.3,altitude:0,bipede:!1,couleur:5913896},hyene:{echelle:1.15,altitude:0,bipede:!1,couleur:11047775},poulpe:{echelle:1.45,altitude:0,bipede:!1,couleur:8010378},golem:{echelle:2.7,altitude:0,bipede:!1,couleur:3353646},epouvantail:{echelle:1.05,altitude:0,bipede:!0,couleur:13216882},"homme-citrouille":{echelle:1.05,altitude:0,bipede:!0,couleur:15237674},sorciere:{echelle:1,altitude:1.5,bipede:!0,couleur:1840164},lutin:{echelle:.78,altitude:0,bipede:!0,couleur:3111482},renne:{echelle:1.3,altitude:0,bipede:!1,couleur:6965808},"pere-noel":{echelle:1.85,altitude:0,bipede:!0,couleur:Dc},emetteur:{echelle:3.2,altitude:0,bipede:!1,couleur:9080730},geant:{echelle:1.6,altitude:0,bipede:!0,couleur:Dc},momie:{echelle:1.75,altitude:0,bipede:!0,couleur:Dc},fantome:{echelle:1.1,altitude:.35,bipede:!1,couleur:16251391},"chauve-souris":{echelle:1.3,altitude:1.9,bipede:!1,couleur:4863584},araignee:{echelle:1.05,altitude:0,bipede:!1,couleur:1908006},loup:{echelle:1.25,altitude:0,bipede:!1,couleur:7304320},chien:{echelle:1.05,altitude:0,bipede:!1,couleur:9416290},cochon:{echelle:1.15,altitude:0,bipede:!1,couleur:12175754},citrouille:{echelle:1,altitude:0,bipede:!1,couleur:15237674},choix:{echelle:.75,altitude:0,bipede:!1,couleur:14270602},"potion-sang":{echelle:.8,altitude:.9,bipede:!1,couleur:13115434},"potion-gel":{echelle:.8,altitude:.9,bipede:!1,couleur:2781142}},eh={village:5,marecage:14,ville:4,chateau:8,gare:6,usine:3,foret:14,maison:0,etage:0,cuisine:1,montagne:9,bibliotheque:0,passage:2,base:0,tunnel:3,lave:10},qo=["255, 60, 50","60, 220, 90","70, 130, 255","255, 210, 60","255, 120, 220"],th=new Map;function wn(n){let e=th.get(n);if(e)return e;const t=document.createElement("canvas");t.width=t.height=64;const i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,`rgba(${n}, 0.9)`),s.addColorStop(.25,`rgba(${n}, 0.35)`),s.addColorStop(1,`rgba(${n}, 0)`),i.fillStyle=s,i.fillRect(0,0,64,64),e=new to(t),th.set(n,e),e}function my(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(50,48,8,64,64,66);t.addColorStop(0,"#fbf8e6"),t.addColorStop(.7,"#d9d6c2"),t.addColorStop(1,"#8f90a0"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=(r,o,a,c)=>{e.fillStyle=`rgba(110, 112, 130, ${c})`,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()};i(44,40,17,.28),i(74,56,22,.22),i(58,86,13,.25),i(90,88,9,.2),i(30,72,8,.22);for(const[r,o,a]of[[84,30,5],[100,62,4],[38,98,4],[66,26,3],[24,50,3],[72,104,3]])i(r,o,a,.3),e.fillStyle="rgba(255, 255, 240, 0.25)",e.beginPath(),e.arc(r-1,o-1,a*.6,0,Math.PI*2),e.fill();const s=new to(n);return s.colorSpace=on,s}const nh={lanterne:{hauteur:16,rvb:"255, 200, 90",taille:2.6},lampadaire:{hauteur:18.5,rvb:"255, 240, 170",taille:3.4},torche:{hauteur:16,rvb:"255, 140, 50",taille:2.8},coulee:{hauteur:.6,rvb:"255, 110, 30",taille:5}};function gy(){const n=document.createElement("canvas");n.width=1024,n.height=512;const e=n.getContext("2d");let t=20261208;const i=()=>(t=t*1103515245+12345&2147483647,t/2147483647),s=(o,a)=>[o*n.width,n.height*(.78-o*.62)+a];for(let o=0;o<90;o++){const[a,c]=s(i(),(i()-.5)*70),l=30+i()*70,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,`rgba(${170+i()*60|0}, ${170+i()*50|0}, 255, 0.07)`),u.addColorStop(1,"rgba(160, 170, 255, 0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<2600;o++){const[a,c]=s(i(),(i()+i()+i()-1.5)*60);e.fillStyle=`rgba(255, ${235+i()*20|0}, ${210+i()*45|0}, ${.25+i()*.6})`,e.fillRect(a,c,1,1)}for(let o=0;o<12;o++){const[a,c]=s(i(),(i()-.5)*30),l=18+i()*30,u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,"rgba(8, 10, 24, 0.55)"),u.addColorStop(1,"rgba(8, 10, 24, 0)"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<500;o++){const a=i()<.06?2:1;e.fillStyle=`rgba(255, 255, ${220+i()*35|0}, ${.35+i()*.65})`,e.fillRect(i()*n.width,i()*n.height,a,a)}const r=new to(n);return r.colorSpace=on,r}const Xo={nom:"epave",echelle:4.4,x:[5.4,8],couleur:5925498,travers:!0},Br={nom:"debris",echelle:2.8,x:[4.2,8],couleur:7031342,travers:!0},ih={nom:"cloture-cassee",echelle:3,x:[5,6],couleur:8017462,travers:!0},zr={village:{ciel:1317427,sol:2375724,chemin:5917240,brume:[14,40],pas:4.6,elements:[{nom:"maison",echelle:6,x:[10.5,14],couleur:13218442},{nom:"cloture",echelle:3,x:[5.2,5.8],couleur:8017462},{nom:"lanterne",echelle:3.2,x:[4.7,5.3],couleur:16765498},{nom:"arbre-mort",echelle:4,x:[6.5,12],couleur:3878698},{nom:"maison",echelle:5.2,x:[10,14.5],couleur:13218442},ih,Br,Xo]},marecage:{ciel:859932,sol:1520943,chemin:3820080,brume:[10,32],pas:3.2,elements:[{nom:"arbre-mort",echelle:4.4,x:[6,13],couleur:3878698},{nom:"roseaux",echelle:2.8,x:[4.6,8],couleur:5208626},{nom:"nenuphar",echelle:3,x:[5.5,12],couleur:4160058},{nom:"souche",echelle:2.8,x:[5,10],couleur:4864812},{nom:"roseaux",echelle:3.4,x:[6.5,13],couleur:5208626},{nom:"tombe",echelle:2.4,x:[5,7],couleur:9080730},Xo]},ville:{ciel:1053738,sol:2303535,chemin:3422015,brume:[16,44],pas:5.4,elements:[{nom:"immeuble",echelle:9,x:[12,15.5],couleur:3818072},{nom:"lampadaire",echelle:4.6,x:[4.8,5.3],couleur:16774064},{nom:"voiture",echelle:4.4,x:[6.2,7.8],couleur:11745850,travers:!0},{nom:"immeuble",echelle:7,x:[11.5,14.5],couleur:3818072},Xo,Xo,Br,{nom:"lampadaire",echelle:4.6,x:[5,6.2],couleur:16774064,travers:!0}]},chateau:{ciel:1708068,sol:2762288,chemin:4867664,brume:[12,38],pas:4.6,elements:[{nom:"mur",echelle:5,x:[8.8,9.6],couleur:7106688},{nom:"tour",echelle:6,x:[12,15],couleur:7567496},{nom:"torche",echelle:3.2,x:[4.7,5.3],couleur:16747050},{nom:"tombe",echelle:2.4,x:[5.2,7],couleur:9080730},{nom:"mur",echelle:5,x:[8.8,9.6],couleur:7106688},Br,ih,{nom:"croix",echelle:2.4,x:[5,7.5],couleur:10133416,travers:!0}]},etage:{ciel:2760728,sol:6965806,chemin:8000544,brume:[26,70],pas:4.2,lumiere:4.2,interieur:{plafond:9071174,hauteur:11.4,mur:"mur-maison",echelle:6.2,x:9.8,largeur:6.97},elements:[{nom:"lit",echelle:3.6,x:[6.4,7.6],couleur:15261904},{nom:"lit",echelle:3.6,x:[6.4,7.6],couleur:15261904,travers:!0},{nom:"cadeau",echelle:2.4,x:[4.6,8.4],couleur:2052e3},{nom:"cheval-bascule",echelle:2.8,x:[4.8,8],couleur:13208138,travers:!0},{nom:"sucre-orge",echelle:3,x:[4.6,8.6],couleur:13115434,travers:!0}]},cuisine:{ciel:789776,sol:3355706,chemin:4868946,brume:[9,30],pas:3,interieur:{plafond:1710622,hauteur:8,mur:"mur-maison",echelle:5,x:7.6,largeur:5.62},elements:[{nom:"table-cuisine",echelle:3,x:[4.8,5.8],couleur:9071174},{nom:"baril",echelle:2.3,x:[4.6,6.4],couleur:11031839},{nom:"outils",echelle:2.2,x:[4.6,6],couleur:10489880,travers:!0},{nom:"lanterne",echelle:3,x:[4.6,5.2],couleur:16765498}]},montagne:{ciel:922660,sol:2764344,chemin:4869720,brume:[16,52],pas:2.8,elements:[{nom:"rocher",echelle:4.4,x:[5,14],couleur:5659238},{nom:"rocher",echelle:7,x:[10,17],couleur:5659238},{nom:"sapin",echelle:4.4,x:[6.5,16],couleur:1323039},{nom:"neige",echelle:2.6,x:[4.4,12],couleur:14673650},{nom:"neige",echelle:3.4,x:[5,15],couleur:14673650},{nom:"arbre-mort",echelle:4,x:[6,13],couleur:3878698}]},gare:{ciel:1053727,sol:2369067,chemin:4474445,brume:[14,46],pas:4.4,elements:[{nom:"lampadaire",echelle:4.6,x:[4.8,5.3],couleur:16774064},{nom:"cloture",echelle:3,x:[5.2,5.8],couleur:8017462},{nom:"buisson",echelle:2.6,x:[12.5,16],couleur:1849890},{nom:"arbre-mort",echelle:4.2,x:[13,17],couleur:3878698},Br,{nom:"baril",echelle:2.3,x:[5,6.2],couleur:11031839,travers:!0},{nom:"maison",echelle:6,x:[14,17],couleur:13218442}]},usine:{ciel:724240,sol:2040358,chemin:3553858,brume:[9,34],pas:3.2,interieur:{plafond:1382428,hauteur:9.4,mur:"mur-usine",echelle:5.6,x:9.6,largeur:6.3},elements:[{nom:"machine-usine",echelle:3.6,x:[6.2,8],couleur:4020842},{nom:"baril",echelle:2.3,x:[5,8.4],couleur:11031839},{nom:"baril",echelle:2.3,x:[5,8.4],couleur:11031839,travers:!0},Br,{nom:"lanterne",echelle:3.2,x:[4.8,5.4],couleur:16765498}]},maison:{ciel:1182220,sol:16777215,chemin:16777215,brume:[12,40],pas:2.4,interieur:{plafond:2759186,hauteur:11.4,mur:"mur-maison",echelle:6.2,x:9.8,largeur:6.97,damier:!0},elements:[{nom:"cheval-bascule",echelle:2.8,x:[4.6,8.5],couleur:13208138,travers:!0},{nom:"sucre-orge",echelle:3.2,x:[4.5,8.8],couleur:13115434},{nom:"sucre-orge",echelle:2.6,x:[4.5,8.8],couleur:13115434,travers:!0},{nom:"sucette",echelle:3,x:[4.6,8.8],couleur:13115434},{nom:"train-miniature",echelle:2.6,x:[4.4,8],couleur:3111482,travers:!0},{nom:"cadeau",echelle:2.4,x:[4.6,8.6],couleur:2052e3},{nom:"outils",echelle:2.4,x:[4.6,8],couleur:10489880,travers:!0},{nom:"sapin-noel",echelle:4.6,x:[6.6,8.2],couleur:2054698}]},bibliotheque:{ciel:1708556,sol:4861984,chemin:8000544,brume:[14,40],pas:3,lumiere:1.8,interieur:{plafond:3811352,hauteur:11.4,mur:"bibliotheque",echelle:6.2,x:9.8,largeur:6.97},elements:[{nom:"table-cuisine",echelle:3,x:[4.6,6],couleur:9071174},{nom:"lanterne",echelle:3,x:[4.6,5.4],couleur:16765498}]},passage:{ciel:394760,sol:2763312,chemin:3816002,brume:[8,24],pas:2.6,lumiere:1.5,teinte:[16752720,2101256],interieur:{plafond:1710622,hauteur:6.5,mur:"mur-pierre",echelle:3.5,x:3,largeur:3.94},elements:[{nom:"torche",echelle:2.4,x:[3.8,4.1],couleur:16747050}]},base:{ciel:790548,sol:2764340,chemin:3817293,brume:[16,50],pas:3.2,lumiere:2.4,teinte:[14217471,3159098],interieur:{plafond:2106410,hauteur:9.4,mur:"mur-base",echelle:5,x:8,largeur:5.62},elements:[{nom:"bureau-pc",echelle:3.2,x:[4.4,7],couleur:9080730},{nom:"baie-serveur",echelle:2.4,x:[6,7.6],couleur:1842210},{nom:"bureau-pc",echelle:3.2,x:[4.4,7],couleur:9080730,travers:!0}]},tunnel:{ciel:656901,sol:2761248,chemin:3812906,brume:[10,34],pas:3.4,lumiere:.9,teinte:[16738864,2099206],interieur:{plafond:1709074,hauteur:7.8,mur:"mur-pierre",echelle:4.2,x:7,largeur:4.73},elements:[{nom:"roche-lave",echelle:2.6,x:[4.4,6.2],couleur:2761766,travers:!0},{nom:"torche",echelle:3,x:[5.8,6.4],couleur:16747050}]},lave:{ciel:2755078,sol:1839116,chemin:3022360,brume:[14,46],pas:3.6,lumiere:1.4,teinte:[16742970,3803652],elements:[{nom:"roche-lave",echelle:4,x:[5,12],couleur:2761766,travers:!0},{nom:"coulee",echelle:3.5,x:[10,16],couleur:16734746},{nom:"roche-lave",echelle:3,x:[5,9],couleur:2761766},{nom:"roche-lave",echelle:6.5,x:[9,16],couleur:2761766},{nom:"rocher",echelle:5,x:[8,15],couleur:3813942}]},foret:{ciel:660496,sol:1254426,chemin:3814180,brume:[9,34],pas:1.9,elements:[{nom:"sapin",echelle:5,x:[5.5,16],couleur:1323039},{nom:"sapin",echelle:3.8,x:[5,15],couleur:1323039},{nom:"sapin",echelle:6,x:[8,17],couleur:1323039},{nom:"rocher",echelle:2.8,x:[4.6,9],couleur:5659238},{nom:"buisson",echelle:2.6,x:[4.4,8],couleur:1849890},{nom:"souche",echelle:2.8,x:[4.8,9],couleur:4864812},{nom:"arbre-mort",echelle:4.4,x:[6,13],couleur:3878698}]}},sh={loup:.34,ours:.42,hyene:.32,poulpe:.75,golem:1.1,lutin:.2,renne:.32,"pere-noel":.55},$i=["lutin","lutin-b","lutin-c"],Uc="255, 40, 30",rh="255, 255, 255";function Nc(n,e,t){const i=n.getObjectByName("tete");if(!i)return[];n.updateMatrixWorld(!0);const s=new ci().setFromObject(i),r=s.max.x-s.min.x,o=s.max.y-s.min.y,a=s.max.z-s.min.z,c=i.getWorldScale(new U).x||1;return[-1,1].map(l=>{const u=new An(new xn({map:wn(e),blending:sn,depthWrite:!1})),d=new U((s.min.x+s.max.x)/2+l*r*.26,s.min.y+o*.6,s.max.z-a*.3);return u.position.copy(i.worldToLocal(d)),u.scale.setScalar(t/c),i.add(u),u})}function Ki(n,e){const t=new Rt,i=new Mt(new oi(.6,e,.6),new Ji({color:n}));return i.position.y=e/2,t.add(i),t}async function vy(n){const e=kM(n,1,1,{floor:!1,lights:!1,background:1317427}),{scene:t,renderer:i}=e,s=new Pn(62,1,.1,200);s.position.copy(ni),s.lookAt(0,2.1,-10);const r=s.quaternion.clone();t.add(s),t.fog=new ou(1317427,14,40);const o=new uf(4872858,657426,.5);t.add(o);const a=new du(9413864,.75);a.position.set(-9,11,-4),t.add(a);const c=new df(16773328,140,34,.5,.75,1.5);c.position.set(.35,-.3,-2.1),c.target.position.set(0,-.6,-12),s.add(c,c.target);const l=new Mt(new _a(5,32),new rn({map:my(),fog:!1}));l.position.set(-22,24,-90);const u=new An(new xn({map:wn("200, 215, 255"),blending:sn,fog:!1,depthWrite:!1,opacity:.55}));u.scale.setScalar(34),u.position.copy(l.position),u.position.z+=1,t.add(u,l);const d=new Mt(new Cn(330,165),new rn({map:gy(),transparent:!0,fog:!1,depthWrite:!1}));d.position.set(0,ni.y+82.5,-125);const h=new Mt(new Cn(330,165),new rn({color:1317427,fog:!1,depthWrite:!1}));h.position.set(0,ni.y+82.5,-126),h.renderOrder=-2,d.renderOrder=-1,t.add(h),t.add(d);const f=new Ji({color:2375724}),g=new Ji({color:5917240}),v=new Mt(new Cn(160,120),f);v.rotation.x=-Math.PI/2,v.position.set(0,0,-40);const p=new Mt(new Cn(jt*2+1.6,120),g);p.rotation.x=-Math.PI/2,p.position.set(0,.01,-40),t.add(v,p);const m=new Mt(new Cn(60,160),new Ji({color:1382428,side:kn}));m.rotation.x=Math.PI/2,m.position.set(0,10,-50),m.visible=!1,t.add(m);const A=2.2,E=(()=>{const x=document.createElement("canvas");x.width=x.height=2;const P=x.getContext("2d");P.fillStyle="#e8e4dc",P.fillRect(0,0,2,2),P.fillStyle="#16161c",P.fillRect(0,0,1,1),P.fillRect(1,1,1,1);const y=new to(x);return y.magFilter=y.minFilter=hn,y.wrapS=y.wrapT=Ss,y.repeat.set(160/(A*2),120/(A*2)),y.colorSpace=on,y})(),S=new zM("./assets/models/");for(const[x,P]of Object.entries(ps))S.setPlaceholder(x,()=>Ki(P.couleur,P.bipede?1.6:.7));for(const x of Object.values(zr))for(const P of x.elements)S.setPlaceholder(P.nom,()=>Ki(P.couleur,.9));S.setPlaceholder("arme",()=>Ki(3817293,.3)),S.setPlaceholder("pave",()=>Ki(1710626,.03)),S.setPlaceholder("brume",()=>new Rt),S.setPlaceholder("eglise",()=>Ki(7567496,2.5)),S.setPlaceholder("croix",()=>Ki(10133416,.7)),S.setPlaceholder("tombe",()=>Ki(9080730,.6));for(const[x,P,y]of[["marche-bois",8017462,.2],["marche-pierre",5921894,.2],["marche-fer",4870232,.2],["cadre-porte",4862752,2.4],["sas",3817293,2.6],["mur-pierre",4869206,1.9],["mur-base",5922920,1.9],["ecran-mural",1842210,.9],["console-radio",4870232,.7],["porte-bunker",4869720,2.5],["coulee",16734746,.03]])S.setPlaceholder(x,()=>Ki(P,y));await S.load();const O=new Rt,L=S.create("arme");L.rotation.y=Math.PI/2,O.add(L),O.scale.setScalar(.85);const C=new U(.5,-.62,-1.25);O.position.copy(C),s.add(O);let H=0,de=0;S.setPlaceholder("tableau-de-bord",()=>new Rt),S.setPlaceholder("interieur-wagon",()=>new Rt);const _=S.create("tableau-de-bord");_.scale.multiplyScalar(1.5),_.rotation.y=-Math.PI/2,_.position.set(0,-1.05,-1.7),_.visible=!1,s.add(_);const T=new Rt;for(const x of[-1,1]){const P=S.create("interieur-wagon");P.scale.multiplyScalar(3.4),P.rotation.y=x<0?0:Math.PI,P.position.set(x*2.7,-2.6,-3.2),T.add(P)}const ne=new Ul(16773320,26,14,1.3);ne.position.set(0,.7,-2.5),T.add(ne),T.visible=!1,s.add(T);const q=new Map;let re=0,te="village",Z=null,ce=null,J=0;function Te(x){let P=q.get(x);if(P)return P;const y=new Rt,R=zr[x];let V=x.length*7919+x.charCodeAt(0);const N=()=>(V=V*1103515245+12345&2147483647,V/2147483647);for(const B of[-1,1])for(let se=-1;se>-zn+1;se-=R.pas*(.7+N()*.6)){const fe=R.elements[Math.floor(N()*R.elements.length)],qe=S.create(fe.nom);qe.scale.multiplyScalar(fe.echelle),qe.position.set(B*(fe.x[0]+N()*(fe.x[1]-fe.x[0])),0,se),qe.rotation.y=(B<0?0:Math.PI)+(N()-.5)*.3,fe.travers&&(qe.rotation.y=N()*Math.PI*2,qe.rotation.z=(N()-.5)*.45,qe.rotation.x=(N()-.5)*.25),y.add(qe);const Ke=nh[fe.nom];if(Ke&&!(fe.travers&&N()<.6)){const bt=new An(new xn({map:wn(Ke.rvb),blending:sn,depthWrite:!1}));bt.scale.setScalar(Ke.taille),bt.position.set(qe.position.x,Ke.hauteur/16*fe.echelle,qe.position.z),y.add(bt)}}for(let B=-2;B>-zn+2;B-=2.5+N()*3){const se=S.create("pave");se.scale.multiplyScalar(1.6),se.position.set((N()*2-1)*jt,.01,B),se.rotation.y=N()*Math.PI,y.add(se)}const K=R.interieur;if(K)for(const B of[-1,1])for(let se=0;se>-zn;se-=K.largeur){const fe=S.create(K.mur);fe.scale.multiplyScalar(K.echelle),fe.position.set(B*K.x,0,se-K.largeur/2),fe.rotation.y=B<0?0:Math.PI,y.add(fe)}if(x==="maison"){let B=0;for(const fe of[-1,1])for(let qe=-.5;qe>-zn;qe-=1.15){const Ke=new An(new xn({map:wn(qo[B++%qo.length]),blending:sn,depthWrite:!1}));Ke.scale.setScalar(.9),Ke.position.set(fe*(K.x-.5),7.4-Math.abs(Math.sin(qe*.45))*1.3,qe),y.add(Ke)}const se=S.create("escalier");se.scale.multiplyScalar(5),se.position.set(-7.4,0,-40),se.rotation.y=Math.PI/2,y.add(se)}if(x==="gare"){for(let B=0;B>-zn;B-=3){const se=S.create("voie");se.scale.multiplyScalar(3),se.position.set(-9,0,B-1.5),se.rotation.y=Math.PI/2,y.add(se)}for(const B of[-30,-58]){const se=S.create("wagon");se.scale.multiplyScalar(4.4),se.position.set(-9,0,B),se.rotation.y=Math.PI/2,y.add(se)}}if(x==="etage"){for(let B=-3;B>-zn;B-=6){const se=new An(new xn({map:wn("255, 235, 180"),blending:sn,depthWrite:!1}));se.scale.setScalar(6),se.position.set(0,9.6,B),y.add(se)}for(let B=-4;B>-zn+3;B-=3.5+N()*4){const se=S.create("mare-sang");if(se.scale.multiplyScalar(2.4+N()*2),se.position.set((N()*2-1)*7.5,.04,B),se.rotation.y=N()*Math.PI*2,y.add(se),N()<.55){const fe=S.create($i[Math.floor(N()*$i.length)]);fe.scale.multiplyScalar(ps.lutin.echelle*Ri),fe.position.set(se.position.x+(N()-.5),.25,B+(N()-.5)),fe.rotation.set(0,N()*Math.PI*2,Math.PI/2),y.add(fe)}}}if(x==="village"){const B=S.create("eglise");B.scale.multiplyScalar(7),B.position.set(-17,0,-40),B.traverse(se=>{const fe=se.material;fe!=null&&fe.isMeshStandardMaterial&&(fe.emissive=new Ve(10516544),fe.emissiveMap=fe.map,fe.emissiveIntensity=.9)}),y.add(B);for(const[se,fe,qe,Ke]of[[5.5,5,2,7],[5.5,5,-3,7],[5.5,5,-8,7],[6.5,4,9,6],[0,20,9,9]]){const bt=new An(new xn({map:wn("255, 200, 110"),blending:sn,depthWrite:!1,opacity:.8}));bt.scale.setScalar(Ke),bt.position.set(B.position.x+se,fe,B.position.z+qe),y.add(bt)}for(let se=-5.6;se>-11.5;se-=1.9)for(let fe=-31;fe>-47;fe-=2.7){if(N()<.2)continue;const qe=S.create(N()<.7?"croix":"tombe");qe.scale.multiplyScalar(2.1+N()*.5),qe.position.set(se+(N()-.5)*.5,0,fe+(N()-.5)*.6),qe.rotation.set((N()-.5)*.25,(N()-.5)*.4,(N()-.5)*.3),y.add(qe)}}for(let B=0;B<eh[x];B++){const se=S.create("brume");se.scale.multiplyScalar(2.2+N()*2.4),se.position.set((N()*2-1)*11,.02,-2-N()*(zn-4)),se.rotation.y=N()*Math.PI,se.traverse(fe=>{const qe=fe.material;qe&&(qe.depthWrite=!1,qe.transparent=!0)}),y.add(se)}y.updateMatrixWorld(!0),y.traverse(B=>{B!==y&&(B.matrixAutoUpdate=!1)});const ae=y.clone(!0),D=new Rt;return D.add(y,ae),t.add(D),P={g:D,a:y,b:ae},q.set(x,P),P}function ye(){const x=Te(te),P=(re%zn+zn)%zn+10;x.a.position.z=P,x.b.position.z=P-zn,E.offset.y=re/(A*2)%1}function Pe(x){var K,ae;const P=zr[x];te=x;for(const[D,B]of q)B.g.visible=!Y&&D===x;Y||(Te(x).g.visible=!0,ye()),v.visible=p.visible=!Y,o.intensity=.5*(P.lumiere??1),o.color.setHex(((K=P.teinte)==null?void 0:K[0])??(P.lumiere?16773328:4872858)),o.groundColor.setHex(((ae=P.teinte)==null?void 0:ae[1])??(P.lumiere?6965808:657426)),x!==Z&&!Y&&(kt&&x!=="maison"&&(t.remove(kt.groupe),kt=null),ce&&(t.remove(ce),ce=null),J=0,Z=x);const y=P.interieur;d.visible=l.visible=u.visible=h.visible=!y,h.material.color.setHex(P.ciel),m.visible=!!y&&!Y,y&&(m.position.y=y.hauteur,m.material.color.setHex(y.plafond));const R=y!=null&&y.damier?E:null;f.map!==R&&(f.map=R,f.needsUpdate=!0),p.visible=!(y!=null&&y.damier)&&!Y;const V=y?new Ve(P.ciel):new Ve(P.sol).lerp(new Ve(P.ciel),.45).multiplyScalar(.75);t.background.copy(V);const N=t.fog;N.color.copy(V),N.near=P.brume[0],N.far=P.brume[1],f.color.setHex(P.sol),g.color.setHex(P.chemin)}const Ye=new Rt;t.add(Ye);let He=null,Y=!1,he=0,Ae=0,$=-1,be=!1;const ze=x=>[-Math.sin(x),-Math.cos(x)],ht=new Map,mt=x=>{let P=ht.get(x);return P||(P=new Ji({color:x,side:kn}),ht.set(x,P)),P},nt=new U;function I(x,P=!1){const y=He.troncons;let R=y.findIndex(D=>P?x<D.debut+D.t.longueur:x<=D.debut+D.t.longueur+1e-9);R<0&&(R=y.length-1);const V=y[R],N=Math.min(Math.max(0,x-V.debut),V.t.longueur),[K,ae]=ze(V.depart.cap);return{i:R,x:V.depart.x+K*N*Qt,z:V.depart.z+ae*N*Qt,y:V.depart.y+(V.t.monte??0)*N/V.t.longueur*Qt,cap:V.depart.cap}}function ie(){for(const x of[...Ye.children])Ye.remove(x);He=null,$=-1}function Be(x){ie();let P=0,y=0,R=0,V=0,N=0;const K=[];for(const D of x.plan){V+=(D.tourne??0)*Math.PI/180;const B=new Rt;B.position.set(P,y,R),B.rotation.y=V,B.updateMatrix(),Ye.add(B),K.push({t:D,debut:N,depart:{x:P,y,z:R,cap:V},groupe:B,interieur:!!zr[D.decor].interieur});const[se,fe]=ze(V);P+=se*D.longueur*Qt,R+=fe*D.longueur*Qt,y+=(D.monte??0)*Qt,N+=D.longueur}He={troncons:K},K.forEach((D,B)=>yt(D,B));const ae=x.vagues.findIndex(D=>{var B;return((B=D.scenette)==null?void 0:B.quoi)==="noel"});if(ae>=0){const D=Sa(x,ae)[0],B=I(D),se=K[B.i];br(0,{parent:se.groupe,y:B.y-se.depart.y,z:-(D-se.debut)*Qt})}he=0,Ae=0}function Oe(x,P,y,R,V,N,K,ae){const D=y-x,B=R-P,se=K-V,fe=ae-N,qe=D*fe-B*se;if(Math.abs(qe)<1e-9)return null;const Ke=((V-x)*fe-(N-P)*se)/qe,bt=((V-x)*B-(N-P)*D)/qe;return Ke>=-.02&&Ke<=1.02&&bt>=0&&bt<=1?bt:null}function Xe(x,P,y,R,V,N){const K=x.groupe.matrix.clone().invert(),ae=Math.hypot(R-P,V-y),D=[];for(const B of He.troncons){const[se,fe]=ze(B.depart.cap),qe=B.t.longueur*Qt,Ke=new U(B.depart.x,B.depart.y,B.depart.z).applyMatrix4(K),bt=new U(B.depart.x+se*qe,B.depart.y+(B.t.monte??0)*Qt,B.depart.z+fe*qe).applyMatrix4(K),G=Oe(Ke.x,Ke.z,bt.x,bt.z,P,y,R,V);if(G===null)continue;const Q=(Ke.y+bt.y)/2;Q>-1.5&&Q<N-1&&D.push(G*ae)}return D}function yt(x,P){var bt;const{t:y,groupe:R}=x,V=zr[y.decor],N=y.longueur*Qt,K=(y.monte??0)*Qt;let ae=P*7919+y.decor.length*131+Math.round(y.longueur*10);const D=()=>(ae=ae*1103515245+12345&2147483647,ae/2147483647),B=(G,Q,Je,ft,at,ot=0)=>{const Et=S.create(G);return Et.scale.multiplyScalar(Q),Et.position.set(Je,ft,at),Et.rotation.y=ot,R.add(Et),Et},se=(G,Q,Je)=>{const ft=nh[G];if(!ft)return;const at=new An(new xn({map:wn(ft.rvb),blending:sn,depthWrite:!1}));at.scale.setScalar(ft.taille),at.position.set(Q.position.x,Q.position.y+ft.hauteur/16*Je,Q.position.z),R.add(at)},fe=(G,Q,Je,ft,at,ot=0,Et=0)=>{const Nt=new Mt(new Cn(G,Math.hypot(Q,ft)),at instanceof Nn?at:mt(at));return Nt.rotation.x=-Math.PI/2+Math.atan2(ft,Q),Nt.position.set(ot,Je+ft/2,Et-Q/2),R.add(Nt),Nt},qe=He.troncons.slice(0,P).reverse().find(G=>G.t.salle);if(K!==0&&(y.dans||V.interieur)){const G=Math.max(4,Math.round(Math.abs(K)/.42)),Q=y.decor==="maison"?"marche-bois":y.decor==="usine"?"marche-fer":"marche-pierre";for(let Je=0;Je<G;Je++){const ft=S.create(Q);ft.scale.set(N/G/(5/16),Math.abs(K)/G/(3/16),jt*1.7),ft.rotation.y=-Math.PI/2;const at=K>0?K*(Je+1)/G:K*Je/G;ft.position.set(0,at-Math.abs(K)/G,-((Je+.5)*N)/G),R.add(ft)}}else if(y.dans&&qe&&x.depart.y-qe.depart.y>.3){const G=S.create("marche-fer");G.scale.set(N/(5/16),.25/(3/16),jt*1.7),G.rotation.y=-Math.PI/2,G.position.set(0,-.25,-N/2),R.add(G)}if(y.dans)return;const Ke=V.interieur;if(Ke){const G=y.salle?y.salle.largeur*Qt:Ke.x*2,Q=y.salle?Math.max(y.salle.longueur*Qt,N):N;let Je=mt(V.sol);if(Ke.damier){const pt=E.clone();pt.repeat.set(G/(A*2),Q/(A*2)),pt.needsUpdate=!0,Je=new Ji({map:pt})}(y.salle||K===0)&&(fe(G,Q,0,0,Je),Ke.damier||fe(jt*2+1.6,N,.01,0,V.chemin)),fe(G,Q,Ke.hauteur,y.salle?0:K,Ke.plafond);let ft=0,at=Q,ot=0,Et=Q;if(!y.salle){const pt=He.troncons[P+1],vt=hi=>hi&&hi.interieur&&!hi.t.salle?Math.sign(hi.t.tourne??0):0,Xt=(bt=He.troncons[P-1])!=null&&bt.interieur&&!He.troncons[P-1].t.salle?Math.sign(y.tourne??0):0,Wn=vt(pt);ft=Xt*G/2,ot=-Xt*G/2,at=Q-Wn*G/2,Et=Q+Wn*G/2}const Nt=[[-G/2,-ft,-G/2,-at,0],[G/2,-ot,G/2,-Et,Math.PI]];y.salle&&Nt.push([-G/2,0,G/2,0,Math.PI/2],[-G/2,-Q,G/2,-Q,-Math.PI/2]);for(const[pt,vt,Xt,Wn,hi]of Nt){const Er=Math.hypot(Xt-pt,Wn-vt),Xf=y.salle?Xe(x,pt,vt,Xt,Wn,Ke.hauteur):[],ka=Math.max(1,Math.round(Er/Ke.largeur));for(let Va=0;Va<ka;Va++){const Ha=(Va+.5)*Er/ka;if(Xf.some($f=>Math.abs($f-Ha)<Ke.largeur*.62))continue;const jf=pt+(Xt-pt)*Ha/Er,xu=vt+(Wn-vt)*Ha/Er,Yf=B(Ke.mur,Ke.echelle*(Er/ka/Ke.largeur),jf,y.salle?0:K*Math.min(1,Math.max(0,-xu/N)),xu,hi);Yf.scale.y=Ke.echelle}}const Kt=G/2-1;if(Kt>jt+.4)for(const pt of[-1,1])for(let vt=-1.5;vt>-Q+1;vt-=V.pas*(.7+D()*.6)){const Xt=V.elements[Math.floor(D()*V.elements.length)],Wn=pt*Math.min(Kt,Math.max(jt+.6,Xt.x[0]+D()*(Xt.x[1]-Xt.x[0]))),hi=B(Xt.nom,Xt.echelle,Wn,y.salle?0:K*-vt/N,vt,(pt<0?0:Math.PI)+(D()-.5)*.3);Xt.travers&&(hi.rotation.y=D()*Math.PI*2,hi.rotation.z=(D()-.5)*.3),se(Xt.nom,hi,Xt.echelle)}if(y.decor==="passage")for(let pt=-1,vt=-1;pt>-N;pt-=2.6,vt=-vt){const Xt=B("torche",1.6,vt*(G/2-.3),K*-pt/N+2,pt,vt<0?0:Math.PI);se("torche",Xt,1.6)}if(y.decor==="maison"){let pt=0;for(const vt of[-1,1])for(let Xt=-.5;Xt>-Q;Xt-=1.15){const Wn=new An(new xn({map:wn(qo[pt++%qo.length]),blending:sn,depthWrite:!1}));Wn.scale.setScalar(.9),Wn.position.set(vt*(G/2-.5),7.4-Math.abs(Math.sin(Xt*.45))*1.3,Xt),R.add(Wn)}}if(y.decor==="etage"||y.decor==="bibliotheque")for(let pt=-3;pt>-Q;pt-=6){const vt=new An(new xn({map:wn("255, 235, 180"),blending:sn,depthWrite:!1}));vt.scale.setScalar(6),vt.position.set(0,Ke.hauteur-1.8,pt),R.add(vt)}if(y.decor==="etage"&&y.salle&&G>12)for(let pt=-4;pt>-Q+3;pt-=3.5+D()*4){const vt=B("mare-sang",2.4+D()*2,(D()<.5?-1:1)*(jt+1+D()*(G/2-jt-2)),.04,pt,D()*Math.PI*2);D()<.55&&B($i[Math.floor(D()*$i.length)],ps.lutin.echelle*Ri,vt.position.x+(D()-.5),.25,pt+(D()-.5)).rotation.set(0,D()*Math.PI*2,Math.PI/2)}if(y.decor==="base"&&y.salle){for(const pt of[-1,1])for(let vt=-3;vt>-Q+2;vt-=7)B("ecran-mural",3.2,pt*(G/2-.4),3.6,vt,pt<0?0:Math.PI);for(let pt=0;pt<3;pt++){const vt=new An(new xn({map:wn("200, 235, 255"),blending:sn,depthWrite:!1,opacity:.6}));vt.scale.set(8,2,1),vt.position.set(0,Ke.hauteur-.6,-((pt+.5)*Q)/3),R.add(vt)}}}else{const G=y.decor==="montagne"||y.decor==="lave",Q=-.015*(P%3),Je=P===He.troncons.length-1,ft=Je?80:40;if(fe(G?16:120,N+ft,Q-20*K/N,K*(N+ft)/N,V.sol,0,20),y.decor==="marecage"){const ot=new Cx({color:928816,specular:5933722,shininess:60,transparent:!0,opacity:.88}),Et=P===He.troncons.length-1;for(const Nt of Et?[0]:[-1,1]){const Kt=new Mt(new Cn(Et?120:50,N+40),ot);Kt.rotation.x=-Math.PI/2,Kt.position.set(Nt*(jt+1.2+25),.06,-N/2),R.add(Kt)}for(let Nt=0;Nt<10;Nt++){const Kt=new An(new xn({map:wn("150, 190, 210"),blending:sn,depthWrite:!1,opacity:.35}));Kt.scale.set(2.5+D()*3,.4,1),Kt.position.set((D()<.5?-1:1)*(jt+2+D()*10)*(Et?D():1),.1,-D()*N),R.add(Kt)}}if(Je&&fe(jt*2+1.6,50,K+.01,0,V.chemin,0,-N),y.decor==="marecage"&&P===He.troncons.length-1||fe(jt*2+1.6,N,.08,K,V.chemin),G){const ot=new Mt(new Cn(40,N+8),mt(y.decor==="lave"?3809316:6975616));ot.rotation.set(-Math.PI/2+Math.atan2(K,N),0,0),ot.rotateY(-.62),ot.position.set(-8-20*Math.cos(.62),K/2+20*Math.sin(.62)*.9,-N/2),R.add(ot);const Et=new Mt(new Cn(40,N+8),mt(y.decor==="lave"?3804166:1843240));Et.rotation.set(-Math.PI/2+Math.atan2(K,N),0,0),Et.rotateY(-.42),Et.position.set(8+20*Math.cos(.42),K/2-20*Math.sin(.42),-N/2),R.add(Et)}const at=ot=>{var Et;return y.tourne&&ot>-3||((Et=He.troncons[P+1])==null?void 0:Et.t.tourne)&&ot<-N+3};for(const ot of[-1,1])for(let Et=-1;Et>-N;Et-=V.pas*(.7+D()*.6)){const Nt=V.elements[Math.floor(D()*V.elements.length)];if(at(Et)||y.repere==="eglise"&&ot<0&&Et>-13)continue;let Kt=ot*(Nt.x[0]+D()*(Nt.x[1]-Nt.x[0])),pt=K*-Et/N;G&&Math.abs(Kt)>8&&(pt+=ot<0?(Math.abs(Kt)-8)*Math.tan(.62)*.9:-(Math.abs(Kt)-8)*Math.tan(.42)),G&&ot>0&&Nt.nom!=="coulee"&&Math.abs(Kt)>9&&(Kt=ot*(8+D()));const vt=B(Nt.nom,Nt.echelle,Kt,pt,Et,(ot<0?0:Math.PI)+(D()-.5)*.3);Nt.travers&&(vt.rotation.y=D()*Math.PI*2,vt.rotation.z=(D()-.5)*.45,vt.rotation.x=(D()-.5)*.25),Nt.travers&&D()<.6||se(Nt.nom,vt,Nt.echelle)}for(let ot=-2;ot>-N+1;ot-=2.5+D()*3)B("pave",1.6,(D()*2-1)*jt,.02+K*-ot/N,ot,D()*Math.PI);for(let ot=0;ot<Math.round(eh[y.decor]*N/zn);ot++){const Et=B("brume",2.2+D()*2.4,(D()*2-1)*11,.02,-D()*N,D()*Math.PI);Et.position.y+=K*-Et.position.z/N,Et.traverse(Nt=>{const Kt=Nt.material;Kt&&(Kt.depthWrite=!1,Kt.transparent=!0)})}}if(y.porte==="porte"?B("cadre-porte",2.4,0,0,0,-Math.PI/2):y.porte==="sas"?B("sas",2.4,0,0,0,-Math.PI/2):y.porte==="bibliotheque"&&B("bibliotheque",4.2,jt*.9,0,-1.6,Math.PI),y.repere==="eglise"){const G=B("eglise",7,-22,0,-5);G.traverse(Q=>{const Je=Q.material;Je!=null&&Je.isMeshStandardMaterial&&(Je.emissive=new Ve(10516544),Je.emissiveMap=Je.map,Je.emissiveIntensity=.9)});for(const[Q,Je,ft,at]of[[5.5,5,2,7],[5.5,5,-3,7],[6.5,4,9,6],[0,20,9,9]]){const ot=new An(new xn({map:wn("255, 200, 110"),blending:sn,depthWrite:!1,opacity:.8}));ot.scale.setScalar(at),ot.position.set(G.position.x+Q,Je,G.position.z+ft),R.add(ot)}for(let Q=-5.6;Q>-14;Q-=1.9)for(let Je=6;Je>-11;Je-=2.7){if(D()<.2)continue;B(D()<.7?"croix":"tombe",2.1+D()*.5,Q+(D()-.5)*.5,0,Je+(D()-.5)*.6).rotation.set((D()-.5)*.25,(D()-.5)*.4,(D()-.5)*.3)}}if(y.repere==="manoir"&&B("manoir",6,0,K,-N-.4,-Math.PI/2),y.repere==="bunker"&&B("porte-bunker",3.4,0,K,-N,-Math.PI/2),y.repere==="voie"){for(let G=0;G>-N;G-=3)B("voie",3,-9,.02+K*-G/N,G-1.5,Math.PI/2);D()<.6&&B("wagon",4.4,-9,0,-N*(.3+D()*.4),Math.PI/2)}if(y.repere==="faille"){for(const G of[-1,1])for(let Q=-2;Q>-N;Q-=5)B("roche-lave",8+D()*3,G*(15+D()*4),-2,Q,D()*Math.PI);for(let G=-20;G<=20;G+=8){const Q=B("coulee",5,G,.05,-N-4,D()*Math.PI);se("coulee",Q,5)}}}function tt(x){const P=He.troncons,y=P[x],R=y.interieur,V=R?y.t.salle||y.t.dans?3:1:4;P.forEach((N,K)=>{N.groupe.visible=Math.abs(K-x)<=V&&(N.interieur===R||Math.abs(K-x)===1)})}function w(x,P){if(!He||!Y)return;const y=$<0;x&&(he=y?x.distance:he+(x.distance-he)*Math.min(1,P*10)),be=!!x&&mu(x);const R=I(he,be);R.i!==$&&($=R.i,Pe(He.troncons[R.i].t.decor),tt(R.i));const V=x&&x.phase==="jeu"&&!x.entreVagues?x.niveau.vagues[x.vague]:void 0,N=V!=null&&V.regard?-V.regard*Math.PI/2:0,K=R.cap+(be?Math.PI:0)+N;y&&(Ae=K);const ae=((K-Ae+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;Ae+=Math.sign(ae)*Math.min(Math.abs(ae),P*2.4),Ye.rotation.y=-Ae;const[D,B]=ze(Ae);Ye.position.copy(nt.set(-(R.x+D*ni.z),-R.y,-(R.z+B*ni.z)).applyAxisAngle(M,-Ae))}const M=new U(0,1,0);function W(x){return!He||!Y?0:I(Math.max(0,he+(be?-1:1)*x/Qt),be).y-I(he,be).y}let oe=null;function pe(){const x=document.createElement("canvas");x.width=128,x.height=160;const P=x.getContext("2d");P.fillStyle="#e8dcb4",P.fillRect(0,0,128,160),P.fillStyle="#3a2a1a",P.font="bold 14px serif",P.fillText("Jour 1",10,20);for(let R=34;R<150;R+=9){let V=10;for(;V<116;){const N=4+(V*7+R*3)%13;P.fillRect(V,R,Math.min(N,116-V),2),V+=N+3}}P.fillStyle="rgba(140, 10, 20, 0.85)";for(const[R,V,N]of[[96,40,14],[104,56,7],[30,120,10],[40,132,5],[70,150,8]])P.beginPath(),P.arc(R,V,N,0,Math.PI*2),P.fill();P.fillRect(92,50,4,30);const y=new to(x);return y.colorSpace=on,y}S.setPlaceholder("portiere",()=>new Mt(new oi(.15,1.5,2.3),new Ji({color:9054762}))),S.setPlaceholder("page-carnet",()=>new Mt(new Cn(.42,.52),new rn({map:pe(),fog:!1,side:kn})));function le(x){const P=new Rt,y={groupe:P,t:0,regard:0,heli:null,alarme:[],approche:null,portiere:null,page:null},R=(N,K,ae,D,B)=>{const se=new An(new xn({map:wn(N),blending:sn,depthWrite:!1}));return se.scale.setScalar(K),se.position.set(ae,D,B),P.add(se),se},V=(N,K,ae,D,B,se=0)=>{const fe=S.create(N);return fe.scale.multiplyScalar(K),fe.position.set(ae,se,D),fe.rotation.y=B,P.add(fe),fe};switch(x){case"1":{V("voiture",4.4,6,-14,Math.PI*.5),R("255, 240, 190",4,4.4,1.1,-11.6),R("255, 240, 190",4,7.6,1.1,-11.6);const N=new Rt;N.position.set(4.6,.5,-13.2);const K=S.create("portiere");K.position.set(0,.75,-1.1),N.add(K),P.add(N),y.portiere=N,y.approche=new U(-5,0,10);const ae=S.create("page-carnet");return ae.position.set(.05,-.9,-1.05),ae.rotation.x=-.15,ae.visible=!1,s.add(ae),y.page=ae,y.regard=-.35,t.add(P),oe=y,10}case"6":V("voiture",4.4,5.5,-11,Math.PI*.8),R("255, 240, 190",4,4.2,1.1,-8.8),R("255, 240, 190",4,6.4,1.1,-9.6),y.regard=-.42;break;case"2":V("locomotive",4.4,-7.5,-26,Math.PI/2),V("wagon",4.4,-7.5,-15,Math.PI/2);for(let N=0;N<4;N++)R("255, 220, 140",2.6,-5.8,2.6,-12-N*2.2);y.regard=.4;break;case"3":for(let N=-3;N>-40;N-=3)V("voie",3,0,N,Math.PI/2);V("lanterne",3.2,2.4,-10,0),R("255, 80, 40",3,2.4,3.3,-10);break;case"4":for(let N=-3;N>-18;N-=3)V("voie",3,0,N,Math.PI/2);V("mur-usine",5.6,-6.5,-20,-Math.PI/2),V("mur-usine",5.6,6.5,-20,-Math.PI/2),R("255, 200, 90",5,0,7,-19.5);break;case"5":y.heli=V("helicoptere",4,-30,-34,Math.PI/2,15),R("230, 240, 255",7,0,-1,0).position.copy(new U(-30,13,-34)),y.regard=0;break;case"7":R("255, 210, 60",6,0,7,-7),R("255, 60, 40",3,-3,6,-7),R("255, 60, 40",3,3,6,-7);break;case"8":y.alarme=[R("255, 40, 30",10,-5,7,-8),R("255, 40, 30",10,5,7,-14),R("255, 40, 30",8,0,3,-20)];break;default:return 0}return t.add(P),oe=y,6}function Ge(x){const P=oe;if(!P)return;P.t+=x;const y=Math.min(1,P.t/1.6);if(Gt=P.regard*(1-(1-y)*(1-y)),P.approche){const R=Math.min(1,P.t/3.2),V=R*R*(3-2*R);if(P.groupe.position.copy(P.approche).multiplyScalar(V),P.t<3.2&&(Fe+=x*9),P.portiere&&(P.portiere.rotation.y=-1.25*Math.min(1,Math.max(0,(P.t-3.4)/1.4))),P.page){const N=Math.min(1,Math.max(0,(P.t-5.2)/.8));P.page.visible=P.t>5.2,P.page.position.y=-.9+N*.9,P.page.rotation.z=Math.sin(P.t*1.3)*.03}}if(P.heli){P.heli.position.x+=x*9,P.groupe.children.at(-1).position.x=P.heli.position.x;const R=P.heli.getObjectByName("rotor");R&&(R.rotation.y+=x*30)}P.alarme.forEach((R,V)=>{R.material.opacity=.35+.65*Math.abs(Math.sin(P.t*4+V))})}const Ee=new Ji({color:2760212});function De(x,P){const y=new Rt,R=S.create("tombe");R.scale.multiplyScalar(2.4),R.position.set(0,0,-1.1),R.rotation.set(-.7,Math.random()-.5,(Math.random()-.5)*.4);const V=new Mt(new oi(1.6,.35,2.4),Ee);V.position.set(0,.12,.3),V.rotation.y=Math.random()-.5,y.add(R,V),y.position.set(x,0,P),t.add(y),Y?Ye.attach(y):ct.push(y)}let st=null;function ge(){const x=S.create("arbre-mort");x.scale.multiplyScalar(6),x.rotation.set(0,.25,Math.PI/2-.12),x.position.set(6,.8,-36.66666666666667-2.5),t.add(x),st=x}S.setPlaceholder("rodeur",()=>new Rt),S.setPlaceholder("mare",()=>new Rt);const Ue=["255, 220, 60","120, 255, 120","255, 255, 255","255, 150, 40"],Ze=Array.from({length:2},(x,P)=>{const y=new Rt,R=S.create("rodeur");y.add(R),y.rotation.y=-Math.PI/2,y.scale.setScalar(1.6+P%3*.5),t.add(y);const V=Nc(y,Ue[P%Ue.length],.3+P%2*.1);return{racine:y,yeux:V,cote:P%2?1:-1,vitesse:2.2+P%4*.9,cligne:P*1.3,age:P*.8,vie:5,depart:9,pattes:["patte-avg","patte-avd","patte-arg","patte-ard"].map(N=>R.getObjectByName(N))}}),Qe=(x,P)=>{x.cote=Math.random()<.5?-1:1,x.depart=8+Math.random()*5,x.vie=3.5+Math.random()*3.5,x.age=-(20+Math.random()*30),x.racine.position.set(x.cote*x.depart,0,-12-Math.random()*16),x.racine.visible=!1};Ze.forEach((x,P)=>{Qe(x),x.age=-(12+P*22+Math.random()*10)});function Ne(x,P,y=!1){for(const R of Ze){if(y){R.racine.visible=!1;continue}if(R.age+=x,R.cligne+=x,R.age<0)continue;const V=R.age/R.vie,N=V<.2?V/.2:V<.65?1:1-(V-.65)/.35,K=V<.2||V>=.65;R.racine.position.x=R.cote*(R.depart-(R.depart-4.6)*N),R.racine.position.z+=P;const ae=R.cote>0?Math.PI+.5:-.5;R.racine.rotation.y=V<.65?ae:ae+Math.PI,(V>=1||R.racine.position.z>5)&&Qe(R);const D=Math.max(0,Math.min(1,V*5,(1-V)*4)),B=R.cligne%3.1<.14;for(const fe of R.yeux)fe.visible=!B&&D>.02,fe.material.opacity=D;R.racine.visible=D>.02;const se=K?Math.sin(R.cligne*14):0;R.pattes.forEach((fe,qe)=>{fe&&(fe.rotation.z=(qe===0||qe===3?se:-se)*.8)})}}const xt=new oi(1,1,1),je=new Map,Dt=["corps","tete","bras-g","bras-d","jambe-g","jambe-d","aile-g","aile-d","queue","patte-avg","patte-avd","patte-arg","patte-ard",...[1,2,3,4].flatMap(x=>[`patte-g${x}`,`patte-d${x}`])];function F(x,P){const y=ps[P],R=new Rt,V=new Rt,N=S.create(P==="lutin"?$i[x%$i.length]:P);V.add(N),R.add(V),R.rotation.y=-Math.PI/2,R.scale.setScalar(y.echelle*Ri);const K=new Map;for(const qe of Dt){const Ke=N.getObjectByName(qe);Ke&&K.set(qe,Ke)}const ae=new ci().setFromObject(R);t.add(R);const D=sh[P],B=D?Nc(R,P==="pere-noel"?rh:Uc,D):[],se=[],fe=[];if(Bl(P)){const qe=S.create(P==="golem"?"coulee":"mare");if(qe.scale.multiplyScalar(P==="golem"?8:5.5),se.push(qe),P==="golem"){const Ke=new An(new xn({map:wn("255, 110, 30"),blending:sn,depthWrite:!1}));Ke.scale.setScalar(16),qe.add(Ke)}for(let Ke=0;Ke<2;Ke++){const bt=new Mt(xt,new rn({color:P==="golem"?16747034:16722463,transparent:!0,blending:sn,depthWrite:!1,fog:!1}));bt.visible=!1,fe.push(bt),se.push(bt)}t.add(...se)}return{id:x,sorte:P,app:y,racine:R,bascule:V,parts:K,phase:x*1.7,hauteur:ae.max.y+.2,etat:"vivant",t:0,sursaut:0,alt:y.altitude,sousTerre:0,materiaux:null,yeux:B,extras:se,lasers:fe}}function we(x){var P;t.remove(x.racine,...x.extras);for(const y of x.yeux)y.material.dispose();for(const y of x.lasers)y.material.dispose();(P=x.materiaux)==null||P.forEach(y=>y.dispose()),je.delete(x.id)}function ee(x){const P=new Map;return x.racine.traverse(y=>{const R=y;if(!R.isMesh)return;const V=N=>{let K=P.get(N);return K||(K=N.clone(),K.transparent=!0,P.set(N,K)),K};R.material=Array.isArray(R.material)?R.material.map(V):V(R.material)}),[...P.values()]}function ue(x,P,y,R="rode"){const V=x.parts,N=Math.sin(x.phase),K=Math.cos(x.phase),ae=(fe,qe,Ke)=>{const bt=V.get(fe);bt&&(bt.rotation[qe]=Ke)},D=R==="menace",B=R==="charge";if(x.etat!=="tombe"&&x.sorte!=="choix")if(x.phase+=P*(3+y*3.2)*(B?1.8:1),x.app.bipede){const fe=D?2.6:1.4;ae("bras-g","z",fe+N*.1),ae("bras-d","z",fe-N*.1),ae("jambe-g","z",N*.55),ae("jambe-d","z",-N*.55),ae("tete","x",.22+K*.08),x.bascule.rotation.z=(B?-.38:-.14)+N*.03,x.bascule.rotation.x=K*.07}else{ae("bras-g","z",(D?2.2:1)+N*.25),ae("bras-d","z",(D?2.2:1)-N*.25),ae("aile-g","x",-Math.sin(x.phase*2.2)*.9),ae("aile-d","x",Math.sin(x.phase*2.2)*.9),ae("patte-avg","z",N*.75),ae("patte-ard","z",N*.75),ae("patte-avd","z",-N*.75),ae("patte-arg","z",-N*.75);for(let fe=1;fe<=4;fe++)ae(`patte-g${fe}`,"y",Math.sin(x.phase*1.6+fe*1.6)*.4),ae(`patte-d${fe}`,"y",Math.sin(x.phase*1.6+fe*1.6+Math.PI)*.4);ae("queue","y",Math.sin(x.phase*1.4)*.5),ae("tete","z",N*.06+(D?.5:0)),x.bascule.rotation.z=D?.35:B?-.2:0}let se=x.alt;x.etat!=="tombe"&&(x.sorte==="citrouille"&&(se+=Math.abs(N)*.55),(x.sorte==="fantome"||x.sorte==="chauve-souris")&&(se+=Math.sin(x.phase*.7)*.18),x.sorte==="sorciere"&&(se+=Math.sin(x.phase*.5)*.45,x.bascule.rotation.x=Math.sin(x.phase*.35)*.25),D&&(se+=Math.abs(Math.sin(x.phase*6))*.12),x.sorte.startsWith("potion")&&(se+=Math.sin(x.phase*.5)*.15,x.racine.rotation.y+=P*1.8)),x.sousTerre>0&&(x.sousTerre=Math.max(0,x.sousTerre-P*3.2),se-=x.hauteur*x.sousTerre*x.sousTerre-Math.sin((1-x.sousTerre)*Math.PI)*.5),x.racine.position.y=se,x.sursaut>0&&(x.sursaut=Math.max(0,x.sursaut-P*6)),x.racine.scale.setScalar(x.app.echelle*Ri*(1+x.sursaut*.12))}const Re=new jr(.1,8,6),Le=new rn({color:16769126,fog:!1}),gt=new oi(.14,.14,.14),zt=[],$t=[],Tt=new U(.45,2.05,.9);function fn(x,P){const y=new Mt(Re,Le);y.scale.setScalar(P?1.8:1),t.add(y);const R=x.racine.position.clone();R.y+=(x.hauteur-x.alt)*.55,zt.push({mesh:y,de:Tt.clone(),vers:R,t:0,duree:P?.14:.1}),H=P?1:.45}function Jn(x,P,y,R=1){for(let V=0;V<y;V++){const N=new Mt(gt,new rn({color:P}));N.scale.setScalar(R),N.position.copy(x.racine.position),N.position.y+=(x.hauteur-x.alt)*(.4+V%4*.1),t.add(N);const K=V/y*Math.PI*2;$t.push({mesh:N,v:new U(Math.cos(K)*2.4*R,2.5+V%3*R,Math.sin(K)*2.2+1.5),t:0})}}const li=360,ki=new nf(new jr(.06,5,4),new rn({color:7997968}),li);ki.frustumCulled=!1;const Wt=new Float32Array(li*3),bn=new Float32Array(li*3),Zn=new Float32Array(li);let lo=0;const ui=new rt,xr=new U,Mi=new U,uo=new mi,Mr=new mi,ho=new U(0,1,0);ui.makeScale(0,0,0);for(let x=0;x<li;x++)ki.setMatrixAt(x,ui);t.add(ki);const fo=40,za=new _a(1,9),b=Array.from({length:fo},()=>{const x=new Mt(za,new rn({color:5900044,transparent:!0,depthWrite:!1}));return x.rotation.x=-Math.PI/2,x.visible=!1,t.add(x),{m:x,age:0}});let z=0;function X(x,P,y){const R=b[z++%fo];R.m.position.set(x,.03,P),R.m.scale.set(y*(.7+Math.random()*.8),y*(.7+Math.random()*.8),1),R.m.rotation.z=Math.random()*Math.PI,R.m.visible=!0,R.age=0}const j=x=>!(x==="fantome"||x==="squelette"||x==="citrouille"||x==="choix"||x.startsWith("potion"));function k(x,P,y){ve(x.racine.position.x,x.racine.position.y+(x.hauteur-x.alt)*.6,x.racine.position.z+.3,P,y)}function ve(x,P,y,R,V){for(let N=0;N<R;N++){const K=lo++%li,ae=Math.random()*Math.PI*2,D=Math.random()**2;Wt[K*3]=x+(Math.random()-.5)*.3,Wt[K*3+1]=P+(Math.random()-.5)*.4,Wt[K*3+2]=y,bn[K*3]=Math.cos(ae)*D*3.2*V,bn[K*3+1]=(1+Math.random()*4.2)*V,bn[K*3+2]=(.8+Math.random()*3.2+Math.sin(ae)*D*1.5)*V,Zn[K]=.5+Math.random()**3*2.2}}function Ce(x,P){for(let y=0;y<li;y++){if(!Zn[y])continue;const R=y*3;if(bn[R+1]=bn[R+1]-13*x,Wt[R]=Wt[R]+bn[R]*x,Wt[R+1]=Wt[R+1]+bn[R+1]*x,Wt[R+2]=Wt[R+2]+bn[R+2]*x+P,Wt[R+1]<=.02)(Zn[y]>1.1||Math.random()<.12)&&X(Wt[R],Wt[R+2],.1+Zn[y]*.14),Zn[y]=0,ui.makeScale(0,0,0);else{Mi.set(bn[R],bn[R+1],bn[R+2]);const V=Mi.length();Mr.setFromUnitVectors(ho,Mi.divideScalar(V||1)),xr.set(Zn[y],Zn[y]*(1+Math.min(2.5,V*.25)),Zn[y]),ui.compose(Mi.set(Wt[R],Wt[R+1],Wt[R+2]),V?Mr:uo,xr)}ki.setMatrixAt(y,ui)}ki.instanceMatrix.needsUpdate=!0;for(const y of b)y.m.visible&&(y.age+=x,y.m.position.z+=P,y.m.material.opacity=Math.min(.85,Math.max(0,(9-y.age)/3)),(y.age>9||y.m.position.z>8)&&(y.m.visible=!1))}let xe=0,Fe=0;const ke=new U,$e=new U,We=new jr(1,10,8),St=[],Pt=new Ul(16742960,0,60,1.4);t.add(Pt);let Ut=0,en=0;function At(x,P,y,R){for(const[V,N]of[[16773280,.6],[16747050,1]]){const K=new Mt(We,new rn({color:V,transparent:!0,blending:sn,depthWrite:!1,fog:!1}));K.position.set(x,P,y),t.add(K),St.push({mesh:K,t:0,taille:R*N})}for(let V=0;V<14;V++){const N=new Mt(gt,new rn({color:V%3?1710623:16752688}));N.scale.setScalar(1.5+V%4),N.position.set(x,P,y),t.add(N);const K=V/14*Math.PI*2;$t.push({mesh:N,v:new U(Math.cos(K)*(3+V%5),5+V%6,Math.sin(K)*(3+V%4)),t:-.6})}Pt.position.set(x,P+2,y),Ut=1,en=1,xe=Math.max(xe,.45)}let Ie=null,Gt=0;const ct=[],un=2.4;function yi(x,P,y,R,V,N){const K=new Rt,ae=new Rt,D=S.create(P);return ae.add(D),K.add(ae),K.scale.setScalar(Ri),K.position.set(y,0,R),K.visible=!1,x.add(K),{racine:K,bascule:ae,parts:["jambe-g","jambe-d","bras-g","bras-d"].map(B=>D.getObjectByName(B)),depart:V,cible:null,etat:"attend",t:0,vitesse:N,butX:y,butZ:R}}function En(x,P){const y=new Rt;t.add(y);const R=(x==="train"?["locomotive","wagon","wagon"]:["helicoptere"]).map(D=>{const B=S.create(D);return B.scale.multiplyScalar(x==="train"?4.4:4),y.add(B),B}),V=x==="helico"?["rotor","rotor-queue"].map(D=>R[0].getObjectByName(D)).filter(D=>!!D):[],N=[0,1,2].map(D=>{const B=yi(y,"civil",P*(8.2-D*.5),-15+D*2.6,un+.7+D*.45,3.1-D*.3);return B.butX=P*(5.6+D*.7),B.butZ=-3-D*1.5,B}),K=N.map((D,B)=>{const se=yi(y,"zombie",P*(14+B),-19-B*2.2,un+1.5+B*.3,4.4);return se.cible=D,se}),ae=Array.from({length:4},(D,B)=>{const se=new An(new xn({map:wn(B%2?"255, 120, 30":"255, 190, 60"),blending:sn,depthWrite:!1}));return se.visible=!1,y.add(se),se});Ie={quoi:x,cote:P,t:0,groupe:y,vehicules:R,rotors:V,civils:N,zombies:K,flammes:ae,explosions:0,fini:!1}}function Ts(x,P,y){if(x.etat==="attend"){P.t>=x.depart&&(x.etat="court",x.racine.visible=!0);return}x.t+=y;const R=Math.sin(x.t*14),V=!!x.cible||x.etat==="mange";if(x.etat==="court"){const N=x.cible?x.cible.racine.position.x:x.butX,K=x.cible?x.cible.racine.position.z:x.butZ,ae=N-x.racine.position.x,D=K-x.racine.position.z,B=Math.hypot(ae,D)||1;B>.5&&(x.racine.position.x+=ae/B*x.vitesse*y,x.racine.position.z+=D/B*x.vitesse*y),x.racine.rotation.y=Math.atan2(ae,D)-Math.PI/2,x.bascule.rotation.z=-.25,x.parts[0]&&(x.parts[0].rotation.z=R*.9),x.parts[1]&&(x.parts[1].rotation.z=-R*.9),x.parts[2]&&(x.parts[2].rotation.z=V?1.4:2.9+R*.2),x.parts[3]&&(x.parts[3].rotation.z=V?1.4:2.9-R*.2),x.cible&&B<.9&&x.cible.etat==="court"?(x.cible.etat="tombe",x.cible.t=0,x.etat="mange",x.t=0,ve(x.cible.racine.position.x,1.6,x.cible.racine.position.z+P.groupe.position.z,45,1)):!x.cible&&B<=.5&&(x.racine.rotation.y+=y*4)}else x.etat==="tombe"?x.bascule.rotation.z=Math.min(Math.PI/2,x.bascule.rotation.z+y*6):(x.bascule.rotation.z=-.9+Math.sin(x.t*9)*.12,x.parts[2]&&(x.parts[2].rotation.z=.6+R*.4),x.parts[3]&&(x.parts[3].rotation.z=.6-R*.4))}function qt(x,P){for(let D=ct.length-1;D>=0;D--)ct[D].position.z+=P,ct[D].position.z>45&&(t.remove(ct[D]),ct.splice(D,1));const y=Ie,R=y&&!y.fini?-y.cote*.62:0;if(Gt+=(R-Gt)*Math.min(1,x*2.2),!y)return;y.t+=x,y.groupe.position.z+=P;const V=Math.min(1,y.t/un),N=1-(1-V)*(1-V),K=Math.min(1,Math.max(0,(y.t-un)/.5));if(y.quoi==="train")y.vehicules.forEach((D,B)=>{D.position.set(y.cote*(9-K*(B===0?1.8:B===1?.4:-.8)),K*(B===1?.5:0),-78+N*63-B*6.8+K*B*1.2),D.rotation.set(K*(B===1?.5:0),Math.PI/2+y.cote*K*(B===0?-.55:B===1?.75:-.35),K*(B===0?.3:B===2?-.2:0))});else{const D=y.vehicules[0];D.position.set(-y.cote*20+N*y.cote*31,16-N*N*15,-55+N*40),D.rotation.set(K*.35,V*7+Math.PI/2,(1-K)*Math.sin(y.t*9)*.35+K*.55);for(const B of y.rotors)B.rotation[B.name==="rotor"?"y":"z"]+=x*30*(1-K)}for(;y.explosions<3&&y.t>=un+y.explosions*.8;){const D=y.vehicules[y.explosions%y.vehicules.length];At(D.position.x+(y.explosions-1)*.8,2+y.explosions*.5,D.position.z+y.groupe.position.z,5+y.explosions),y.explosions++}y.t>un&&y.flammes.forEach((D,B)=>{const se=y.vehicules[B%y.vehicules.length];D.visible=!0,D.position.set(se.position.x+Math.sin(B*2.1)*1.5,2.6+Math.sin(y.t*11+B*2)*.35+B*.3,se.position.z+Math.cos(B*1.7)*1.5),D.scale.setScalar(4.5+Math.sin(y.t*17+B*3)*1.2)});for(const D of y.civils)Ts(D,y,x);for(const D of y.zombies)Ts(D,y,x);const ae=[...y.civils,...y.zombies].filter(D=>D.etat!=="attend");for(let D=0;D<ae.length;D++)for(let B=D+1;B<ae.length;B++){const se=ae[D],fe=ae[B];if(se.cible===fe||fe.cible===se)continue;const qe=fe.racine.position.x-se.racine.position.x,Ke=fe.racine.position.z-se.racine.position.z,bt=Math.hypot(qe,Ke),G=1.5;if(bt>=G)continue;const Q=(G-bt)/2,Je=bt>.01?qe/bt:1,ft=bt>.01?Ke/bt:0;se.etat==="court"&&(se.racine.position.x-=Je*Q,se.racine.position.z-=ft*Q),fe.etat==="court"&&(fe.racine.position.x+=Je*Q,fe.racine.position.z+=ft*Q)}}function di(){if(Ie){for(const x of Ie.zombies)x.racine.visible=!1;Ie.fini=!0,ct.push(Ie.groupe),Ie=null}}let kt=null;const tn=Math.PI/2,yr=-Math.PI/2;function Sr(x,P,y,R,V,N,K,ae){const D=new Rt,B=S.create(P);D.add(B),D.scale.setScalar(y),D.position.set(R,0,V),D.rotation.y=yr,t.add(D);const se=Nc(D,N,K);for(const fe of se)fe.visible=!1;return t.remove(D),D.rotation.y=tn,x.add(D),{racine:D,yeux:se,delai:ae,tourne:0,parts:["bras-g","bras-d","tete"].map(fe=>B.getObjectByName(fe))}}function br(x,P){const y=new Rt;P?(y.position.set(0,P.y,P.z),P.parent.add(y)):(y.position.z=-x,t.add(y));const R=S.create("trone");R.scale.multiplyScalar(3.2),R.position.set(0,0,-20),R.rotation.y=tn,y.add(R);const V=Sr(y,"pere-noel",ps["pere-noel"].echelle*Ri,0,-20.4,rh,.55,5.4);V.racine.position.y=-.3;const N=[[-6,-18.5,.5],[6,-18.5,-.5],[-8,-15.5,.9],[8,-15.5,-.9]].map(([D,B,se],fe)=>{const qe=Sr(y,"renne",ps.renne.echelle*Ri,D,B,Uc,.32,6.6+fe*.2);return qe.racine.rotation.y=tn+se,qe.tete=qe.parts[2],qe}),K=[];for(let D=0;D<3;D++)for(let B=0;B<5;B++){if(D===2&&B===2)continue;const se=D===0&&B===2;K.push(Sr(y,$i[(B+D*2)%$i.length],ps.lutin.echelle*Ri,(B-2)*1.9+D%2*.7,-10.5-D*2.1-B%2*.5,Uc,.2,se?2.3:4+(B*3+D*5)%7*.17))}K.sort((D,B)=>D.delai-B.delai);const ae=S.create("figurine");ae.scale.multiplyScalar(1.3),ae.position.set(.5,0,-1.3),y.add(ae),kt={groupe:y,lutins:K,pere:V,rennes:N,figurine:ae,t:-1,bataille:!1,craque:!1}}function kf(x,P){const y=kt;if(!y)return;y.groupe.parent===t&&(y.groupe.position.z+=P),y.t>=0&&(y.t+=x);const R=y.t<1.6,V=performance.now()/1e3,N=ae=>(y.t>=ae.delai&&(ae.tourne=Math.min(1,ae.tourne+x*2.6)),ae.tourne);y.lutins.forEach((ae,D)=>{const B=N(ae);ae.racine.rotation.y=tn-B*Math.PI,ae.racine.position.y=R?Math.abs(Math.sin(V*9+D*1.7))*.16:0;for(const fe of ae.yeux)fe.visible=B>.5;const se=B*(D===0&&y.t<4?2.8:1.4);ae.parts[0]&&(ae.parts[0].rotation.z=se),ae.parts[1]&&(ae.parts[1].rotation.z=se)});const K=N(y.pere);y.pere.racine.position.y=-.3+K*1.5,y.pere.racine.rotation.y=tn-K*Math.PI;for(const ae of y.pere.yeux)ae.visible=K>.5;y.pere.parts[0]&&(y.pere.parts[0].rotation.z=K*2.2),y.pere.parts[1]&&(y.pere.parts[1].rotation.z=K*2.2);for(const ae of y.rennes){const D=N(ae);ae.tete&&(ae.tete.rotation.y=D*Math.PI*(ae.racine.rotation.y>tn?-.85:.85));for(const B of ae.yeux)B.visible=D>.5}if(y.t>=1.6&&!y.craque){y.craque=!0,y.figurine.scale.y*=.25;for(let ae=0;ae<8;ae++){const D=new Mt(gt,new rn({color:[13115434,16765498,2052e3][ae%3]}));y.figurine.getWorldPosition(D.position),D.position.y+=.3,t.add(D);const B=ae/8*Math.PI*2;$t.push({mesh:D,v:new U(Math.cos(B)*2,2.5+ae%3,Math.sin(B)*2),t:0})}xe=Math.max(xe,.12)}}const Vi=[];function Vf(x){x.forEach(([P,y],R)=>{const V=S.create("baril");V.scale.multiplyScalar(2.3);const N=y*Qt,K=0;if(V.position.set(P*jt+(R*.37%1-.5)*.5,0,-N+1.1-K),V.rotation.y=R*1.3%3,t.add(V),Y&&Ye.attach(V),Vi.push({o:V,x:V.position.x,depart:V.position.x,t:1,v:null}),R%3===0){const ae=S.create("baril");ae.scale.multiplyScalar(2.3),ae.position.set(-P*jt*.8,0,-N-1.5-K),t.add(ae),Y&&Ye.attach(ae),Vi.push({o:ae,x:ae.position.x,depart:ae.position.x,t:1,v:null})}})}function Hf(x,P){const y=V=>(V.o.getWorldPosition(ke),Math.hypot(ke.x-x,ke.z-P));let R=Vi.filter(V=>!V.v).sort((V,N)=>y(V)-y(N))[0];if(R&&t.attach(R.o),!R||y(R)>3){const V=S.create("baril");V.scale.multiplyScalar(2.3),t.add(V),R={o:V,x,depart:x,t:1,v:null},Vi.push(R)}R.o.position.set(x,0,P+.9),R.v=new U((Math.random()-.5)*6,7,3+Math.random()*2)}function Gf(x,P){for(let y=Vi.length-1;y>=0;y--){const R=Vi[y];if(R.o.parent!==Ye){if(R.o.position.z+=P,R.v)R.v.y-=16*x,R.o.position.addScaledVector(R.v,x),R.o.rotation.x+=x*7,R.o.rotation.z+=x*5,R.o.position.y<0&&(R.o.position.y=0,R.v.set(R.v.x*.5,-R.v.y*.35,R.v.z*.5),Math.abs(R.v.y)<.6&&(R.v=null,R.o.rotation.set(Math.PI/2,0,R.o.rotation.z),R.o.position.y=.4,R.t=1,R.x=R.depart=R.o.position.x));else if(R.t<1){R.t+=x*1.1;const V=Math.min(1,Math.max(0,R.t)),N=1-(1-V)*(1-V);R.o.position.x=R.depart+(R.x-R.depart)*N,V<1?(R.o.rotation.set(Math.PI/2,0,-Math.sign(R.x-R.depart)*R.t*9),R.o.position.y=.4):(R.o.rotation.set(0,y*1.3%3,0),R.o.position.y=0)}R.o.position.z>9&&(t.remove(R.o),Vi.splice(y,1))}}}function Wf(x){for(let P=St.length-1;P>=0;P--){const y=St[P];y.t+=x;const R=y.t/.7;y.mesh.scale.setScalar(y.taille*(.2+Math.sqrt(Math.min(1,R))*.8)),y.mesh.material.opacity=Math.max(0,1-R),R>=1&&(t.remove(y.mesh),y.mesh.material.dispose(),St.splice(P,1))}Ut=Math.max(0,Ut-x*2.5),!Ie&&!ct.length&&(en=Math.max(0,en-x*.5)),Pt.intensity=Ut*900+en*(55+Math.sin(performance.now()*.02)*20)}function qf(x,P,y){var fe,qe,Ke,bt;for(const G of P)if(G.t==="tir"){const Q=je.get(G.id);Q&&(fn(Q,!1),Q.sursaut=1,j(Q.sorte)&&k(Q,9,.7))}else if(G.t==="mort"){const Q=je.get(G.id);Q&&(fn(Q,!0),Q.etat="touche",Q.t=0)}else if(G.t==="ruse"){const Q=je.get(G.id);Q&&(Q.sursaut=3)}else if(G.t==="blesse"){const Q=je.get(G.id);Q&&(Q.sursaut=2.5,k(Q,110,1.5))}else if(G.t==="morsure")xe=.5;else if(G.t==="freine")xe=Math.max(xe,.3);else if(G.t==="surgit"){xe=.22;const Q=x==null?void 0:x.ennemis.find(Je=>Je.id===G.id);Q&&te==="usine"&&!Q.chef&&Hf(Q.x*jt,-Q.d),Q&&x&&!x.entreVagues&&((fe=x.niveau.vagues[x.vague])!=null&&fe.tombes)&&De(Q.x*jt,-Q.d)}else if(G.t==="cachettes")Vf(G.places);else if(G.t==="scenette")G.scenette.quoi==="noel"?kt&&(kt.t=0):En(G.scenette.quoi,G.scenette.cote);else if(G.t==="scenette-fin")G.scenette.quoi==="noel"?kt&&(kt.bataille=!0):di();else if(G.t==="apparition"&&(kt!=null&&kt.bataille)){const Q=x==null?void 0:x.ennemis.find(Je=>Je.id===G.id);if((Q==null?void 0:Q.sorte)==="pere-noel")kt.pere.racine.visible=!1;else if(Q){const Je=kt.lutins.filter(ft=>ft.racine.visible).sort((ft,at)=>Math.abs(ft.racine.position.x-Q.x*jt)-Math.abs(at.racine.position.x-Q.x*jt))[0];Je&&(Je.racine.visible=!1)}}else G.t==="vide"?de=1:G.t==="recharge"&&(de=0,H=.8);const R=x?zl(x)*Qt:fy*.3,V=R>0,N=x&&!x.entreVagues?x.niveau.vagues[x.vague]:void 0,K=x!=null&&x.entreVagues?x.niveau.vagues[x.vague+1]:void 0,ae=(N==null?void 0:N.allure)==="fuite"&&V,D=R*y*(ae?-1:1);Y?J=0:ae?J=Math.min(5.5,J+y*.7):K!=null&&K.passage&&V&&(J+=y*(K.passage==="descend"?-.55:K.passage==="monte"?.9:.25)),w(x,y),x&&!Y&&(K==null?void 0:K.passage)==="perron"&&!ce&&(ce=S.create("manoir"),ce.scale.multiplyScalar(6),ce.rotation.y=-Math.PI/2,ce.position.set(0,0,-(x.attente*si*R)-7),t.add(ce)),ce&&(ce.position.z+=D);const B=x&&x.entreVagues&&x.vague<0&&x.phase==="jeu"?x.niveau.trajet:void 0;if(_.visible=B==="voiture",T.visible=B==="train",O.visible=!B&&!oe,B==="voiture"&&x&&x.attente<=ya*Bi&&!st&&ge(),st&&B!=="voiture"&&(t.remove(st),st=null),st&&(st.position.z+=D),Ge(y),D){re+=D,Fe+=y*9,Y||ye();for(const G of je.values())G.etat!=="vivant"&&(G.racine.position.z+=D)}if(x)for(const G of x.ennemis){let Q=je.get(G.id);if(Q||(Q=F(G.id,G.sorte),je.set(G.id,Q),G.mode==="surgit"?Q.sousTerre=1:G.mode==="sortie"&&(Q.sursaut=3)),Q.etat==="vivant"&&(Q.racine.position.x=G.x*jt,Q.racine.position.z=-G.d+(G.sorte==="choix"?1.6:0),ue(Q,x.gel>0&&!G.potion?0:y,G.vitesse,G.mode),Q.racine.position.y+=W(G.d),Bl(Q.sorte))){Q.extras[0].position.set(Q.racine.position.x,.03,Q.racine.position.z);const Je=G.mode==="menace",ft=G.mode==="charge";Q.lasers.forEach((at,ot)=>{if(at.visible=(Je||ft)&&!!Q.yeux[ot],!at.visible)return;Q.yeux[ot].getWorldPosition(ke),$e.set(ni.x+(ot?.18:-.18)+(Je?Math.sin(Q.phase*9+ot)*.5:0),ni.y-.5,ni.z-.6);const Et=ke.distanceTo($e),Nt=ft?.16+Math.abs(Math.sin(Q.phase*30))*.08:.035;at.position.copy(ke).lerp($e,.5),at.lookAt($e),at.scale.set(Nt,Nt,Et),at.material.opacity=ft?.95:.55});for(const at of Q.yeux)at.scale.setScalar(sh[Q.sorte]*(ft?2.4:Je?1.6:1)/(Q.app.echelle*Ri))}}for(const G of[...je.values()]){if(G.etat==="vivant"){(!x||!x.ennemis.some(at=>at.id===G.id))&&we(G);continue}G.t+=y;for(const at of G.yeux)at.visible=!1;for(const at of G.lasers)at.visible=!1;if(G.etat==="touche"){if(ue(G,y,0),G.t>=.14){G.etat="tombe",G.t=0;const at=G.app.echelle>1.5;j(G.sorte)?k(G,at?140:55,at?1.6:1.1):Jn(G,G.app.couleur,9,1)}continue}const Q=Math.min(1,G.t/.45),Je=1-(1-Q)*(1-Q),ft=Q>=1?Math.max(0,Math.sin(Math.min(1,(G.t-.45)/.25)*Math.PI))*.08:0;if(G.app.bipede?(G.bascule.rotation.z=-.14+(Math.PI/2+.14)*Je-ft,G.bascule.rotation.x=0):(G.bascule.rotation.z=0,G.bascule.rotation.x=Math.PI/2*Je-ft),G.alt=G.app.altitude*(1-Je),ue(G,y,0),G.t>.45+Qd){G.materiaux??(G.materiaux=ee(G));const at=Math.max(0,1-(G.t-.45-Qd)/py);for(const ot of G.materiaux)ot.opacity=at;at<=0&&we(G)}}for(let G=zt.length-1;G>=0;G--){const Q=zt[G];Q.t+=y,Q.mesh.position.lerpVectors(Q.de,Q.vers,Math.min(1,Q.t/Q.duree)),Q.t>=Q.duree&&(t.remove(Q.mesh),zt.splice(G,1))}for(let G=$t.length-1;G>=0;G--){const Q=$t[G];Q.t+=y,Q.v.y-=12*y,Q.mesh.position.addScaledVector(Q.v,y),Q.mesh.rotation.x+=y*9,Q.mesh.rotation.y+=y*7,(Q.t>.9||Q.mesh.position.y<0)&&(t.remove(Q.mesh),Q.mesh.material.dispose(),$t.splice(G,1))}Ce(y,D),Ne(y,D,!!B||!!oe||Y&&!!((qe=He==null?void 0:He.troncons[$])!=null&&qe.interieur)),qt(y,D),x&&!He&&x.phase==="jeu"&&x.entreVagues&&!kt&&((bt=(Ke=x.niveau.vagues[x.vague+1])==null?void 0:Ke.scenette)==null?void 0:bt.quoi)==="noel"&&br(x.attente*si*zl(x)*Qt),kf(y,D),Gf(y,D),Wf(y);const se=(x==null?void 0:x.phase)==="perdu";xe=Math.max(0,xe-y),s.position.set(ni.x+Math.sin(xe*70)*xe*.5+(V?Math.sin(Fe*.5)*.05:0),ni.y+J+Math.cos(xe*55)*xe*.3+(V?Math.abs(Math.sin(Fe))*.09:0)-(se?1.6:0),ni.z),s.quaternion.copy(r),Gt&&s.rotateOnWorldAxis(ho,Gt),se&&s.rotateZ(.5),H=Math.max(0,H-y*7),O.position.set(C.x,C.y-(de?.28:0)+(V?Math.sin(Fe)*.02:0),C.z+H*.12),O.rotation.x=H*.22-(de?.5:0),(!x||x.phase!=="jeu"||x.balles>0)&&(de=0)}function _u(){e.resize();const x=n.clientWidth||800,P=n.clientHeight||600;s.aspect=x/P,s.fov=s.aspect<1.2?74:62,s.updateProjectionMatrix()}return _u(),Pe("village"),{maj:qf,rendre:()=>i.render(t,s),ecran(x){const P=je.get(x);return!P||P.etat!=="vivant"||(ke.set(P.racine.position.x,P.racine.position.y+P.hauteur,P.racine.position.z).project(s),ke.z>1||ke.z<-1)?null:{x:(ke.x*.5+.5)*n.clientWidth,y:(-ke.y*.5+.5)*n.clientHeight}},decor:Pe,plan(x){kt&&(kt.groupe.removeFromParent(),kt=null),x?Be(x):(ie(),Y=!1)},activerPlan(x){Y=x&&!!He,Ye.visible=Y,$=-1,Y||Pe(te)},sortie:le,vider(){var x;oe&&(t.remove(oe.groupe),(x=oe.page)==null||x.removeFromParent(),oe=null),st&&(t.remove(st),st=null);for(const P of[...je.values()])we(P);Ie&&(t.remove(Ie.groupe),Ie=null),kt&&(kt.groupe.removeFromParent(),kt=null);for(const P of ct.splice(0))t.remove(P);for(const P of Vi.splice(0))P.o.removeFromParent();for(const P of St.splice(0))t.remove(P.mesh);Gt=0,en=0,Ut=0},redimensionner:_u}}const gu="nuitclavier.scores",_y=[gu,"nuitclavier.rythme","nuitclavier.son"],yf=30,Fc=()=>({reussis:[],meilleurs:{},parties:[]}),kr=n=>typeof n=="number"&&Number.isFinite(n);function xy(n){try{const e=JSON.parse(n.lire(gu)??"null");if(!e||typeof e!="object")return Fc();const t=Fc();if(Array.isArray(e.reussis)&&(t.reussis=e.reussis.filter(i=>typeof i=="string")),e.meilleurs&&typeof e.meilleurs=="object")for(const[i,s]of Object.entries(e.meilleurs))s&&kr(s.score)&&kr(s.mpm)&&kr(s.precision)&&(t.meilleurs[i]={score:s.score,mpm:s.mpm,precision:s.precision,date:String(s.date??"")});return Array.isArray(e.parties)&&(t.parties=e.parties.filter(i=>i&&kr(i.score)&&kr(i.mpm)&&typeof i.niveau=="string").slice(-yf)),t}catch{return Fc()}}function My(n,e,t,i,s,r){const o=n.meilleurs[e]??null,a=s.score>((o==null?void 0:o.score)??0),c=s.mots>=5&&s.mpm>((o==null?void 0:o.mpm)??0),l={date:r,niveau:e,rythme:t,gagne:i,score:s.score,mpm:s.mpm,motsParSeconde:s.motsParSeconde,precision:s.precision,mots:s.mots};return{sauvegarde:{reussis:i&&!n.reussis.includes(e)?[...n.reussis,e]:n.reussis,meilleurs:{...n.meilleurs,[e]:{score:Math.max(s.score,(o==null?void 0:o.score)??0),mpm:c?s.mpm:(o==null?void 0:o.mpm)??0,precision:a?s.precision:(o==null?void 0:o.precision)??s.precision,date:a||c?r:(o==null?void 0:o.date)??r}},parties:[...n.parties,l].slice(-yf)},recordScore:a,recordVitesse:c,ancien:o}}function yy(n,e){n.ecrire(gu,JSON.stringify(e))}function Sy(n,e,t){const i=e.indexOf(t);return i===0||i>0&&n.reussis.includes(e[i-1])}const Sf="nuitclavier.son";let jn=null,ys=null,ao=!1;try{ao=localStorage.getItem(Sf)==="non"}catch{}const sa=()=>ao;function by(n){ao=n;try{localStorage.setItem(Sf,n?"non":"oui")}catch{}}function gi(){if(ao)return null;try{if(jn??(jn=new AudioContext),jn.state==="suspended"&&jn.resume(),!ys){ys=jn.createBuffer(1,jn.sampleRate*.5,jn.sampleRate);const n=ys.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}return jn}catch{return null}}function nn(n,e,t,i=0){const s=gi();if(!s||!ys)return;const r=s.currentTime+i,o=s.createBufferSource();o.buffer=ys;const a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(Math.max(80,e/8),r+n);const c=s.createGain();c.gain.setValueAtTime(t,r),c.gain.exponentialRampToValueAtTime(.001,r+n),o.connect(a).connect(c).connect(s.destination),o.start(r),o.stop(r+n+.02)}function Ft(n,e,t,i,s="square",r=0){const o=gi();if(!o)return;const a=o.currentTime+r,c=o.createOscillator();c.type=s,c.frequency.setValueAtTime(n,a),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+t);const l=o.createGain();l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(l).connect(o.destination),c.start(a),c.stop(a+t+.02)}let Oc=null;function Ey(n){if(Oc)return Oc;const e=n.createWaveShaper(),t=new Float32Array(1024);for(let s=0;s<t.length;s++){const r=s/(t.length-1)*2-1;t[s]=Math.tanh(r*3.5)}e.curve=t;const i=n.createDynamicsCompressor();return i.threshold.value=-18,i.ratio.value=8,i.attack.value=.001,i.release.value=.12,e.connect(i).connect(n.destination),Oc=e,e}function oh(n){const e=gi();if(!e||!ys)return;const t=e.currentTime,i=Ey(e),s=(a,c,l,u,d,h=.7)=>{const f=e.createBufferSource();f.buffer=ys,f.playbackRate.value=.8+Math.random()*.4;const g=e.createBiquadFilter();g.type=a,g.Q.value=h,g.frequency.setValueAtTime(c,t),g.frequency.exponentialRampToValueAtTime(l,t+u);const v=e.createGain();v.gain.setValueAtTime(d,t),v.gain.exponentialRampToValueAtTime(.001,t+u),f.connect(g).connect(v).connect(i),f.start(t,Math.random()*.2),f.stop(t+u+.02)};s("highpass",2500,1200,.035,1.6),s("bandpass",1400,350,.11+n*.14,1.1,.9),s("lowpass",900,120,.25+n*.45,.35+n*.35);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(170-n*40,t),r.frequency.exponentialRampToValueAtTime(38,t+.1+n*.12);const o=e.createGain();o.gain.setValueAtTime(.9+n*.5,t),o.gain.exponentialRampToValueAtTime(.001,t+.12+n*.16),r.connect(o).connect(i),r.start(t),r.stop(t+.35)}const _r=new Map;let Vl=!1;function Hl(n){Vl||(Vl=!0,(async()=>{try{const e=await(await fetch("./assets/sons/sons.json")).json();await Promise.all(Object.entries(e).map(async([t,i])=>{const s=await(await fetch(`./assets/sons/${i}`)).arrayBuffer();_r.set(t,await n.decodeAudioData(s))}))}catch{}})())}function Jt(n,e,t,i=0,s=0,r=!1){const o=gi(),a=_r.get(n);if(!o||!a)return!1;const c=o.currentTime+s,l=o.createBufferSource();l.buffer=a,l.playbackRate.value=t*(.94+Math.random()*.12);const u=o.createGain();u.gain.setValueAtTime(e,c),i&&(u.gain.setValueAtTime(e,c+i*.5),u.gain.exponentialRampToValueAtTime(.001,c+i));let d=l;if(r){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=2200,l.connect(h),d=h}return d.connect(u).connect(o.destination),l.start(c),i&&l.stop(c+i+.02),!0}const bf=n=>440*2**((n-69)/12);function Ty(){const n=gi();if(!n)return;const e=n.createBiquadFilter();e.type="lowpass",e.frequency.value=850;const t=n.createGain();t.gain.value=.055;const i=n.createDelay(1);i.delayTime.value=.37;const s=n.createGain();s.gain.value=.5,e.connect(t).connect(n.destination),t.connect(i).connect(s).connect(i),s.connect(n.destination);let r=n.currentTime+.1;const o=(c,l,u)=>{for(const[d,h]of[[.5,.3],[1,.55],[2,.3],[3,.12],[4,.07]]){const f=n.createOscillator();f.frequency.value=bf(c)*d;const g=n.createGain();g.gain.setValueAtTime(1e-4,l),g.gain.exponentialRampToValueAtTime(h,l+.03),g.gain.setValueAtTime(h,l+u),g.gain.exponentialRampToValueAtTime(1e-4,l+u+.25),f.connect(g).connect(e),f.start(l),f.stop(l+u+.3)}},a=(c,l)=>{for(const[u,d]of c)o(u,r,d),r+=d;r+=l};a([[81,.13],[79,.13],[81,1.3]],.3),a([[79,.11],[77,.11],[76,.11],[74,.11],[73,.7],[74,1.3]],.6),a([[69,.13],[67,.13],[69,1.2]],.3),a([[64,.16],[65,.16],[61,.65],[62,1.3]],.6),a([[57,.13],[55,.13],[57,1.2]],.3),a([[55,.11],[53,.11],[52,.11],[50,.11],[49,.7],[50,1.3]],.5),o(38,r,6.4),[49,52,55,58,61,64].forEach((c,l)=>o(c,r+.5+l*.36,3.4-l*.36)),[50,54,57,62].forEach(c=>o(c,r+4.2,2.4))}const ah=[[79,1.5],[81,.5],[79,1],[76,3],[79,1.5],[81,.5],[79,1],[76,3],[86,2],[86,1],[83,3],[84,2],[84,1],[79,3],[81,2],[81,1],[84,1.5],[83,.5],[81,1],[79,1.5],[81,.5],[79,1],[76,3],[81,2],[81,1],[84,1.5],[83,.5],[81,1],[79,1.5],[81,.5],[79,1],[76,3],[86,2],[86,1],[89,1.5],[86,.5],[83,1],[84,3],[88,3],[84,1],[79,1],[76,1],[79,1.5],[77,.5],[74,1],[72,6]];let js=null;function Ef(n){const e=jn;if(js){const u=js;js=null,u.minuterie&&clearTimeout(u.minuterie),e&&u.gain.gain.setTargetAtTime(0,e.currentTime,.4)}const t=n?gi():null;if(!t)return;const i=t.createGain();i.gain.value=.16;const s=t.createDelay(1);s.delayTime.value=.23;const r=t.createGain();r.gain.value=.35,i.connect(t.destination),i.connect(s).connect(r).connect(s),r.connect(t.destination);const o={gain:i,minuterie:null};js=o;let a=0;const c=(u,d,h)=>{for(const[f,g,v]of[[1,.5,1.6],[4.07,.12,.35],[2,.08,.8]]){const p=t.createOscillator();p.type="sine",p.frequency.value=bf(u)*f*2**(h/1200);const m=t.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(g,d+.004),m.gain.exponentialRampToValueAtTime(1e-4,d+v),p.connect(m).connect(i),p.start(d),p.stop(d+v+.05)}},l=()=>{if(js!==o)return;const u=a++%4,d=.24*(1+u*.12);let h=t.currentTime+.1;ah.forEach(([f,g],v)=>{const p=1+v/ah.length*.15*(u+1);Math.random()>.06&&c(f-u*.5,h,(Math.random()-.5)*70+(v%7===3?-45:0)),h+=g*d*p}),o.minuterie=setTimeout(l,(h-t.currentTime+1.2)*1e3)};l()}const ch=["chouette","loup","fantome","corbeau","orgue","hyene","chouette","ours","sorciere","corbeau","loup","chouette","orgue"],Ay={chien:["chien",.55,1,1.6],cochon:["cochon",.6,1,1.8],"chauve-souris":["chauve-souris",.45,1,1.1],loup:["ours",.45,1.5,1.5],ours:["ours",.7,1,2.4],hyene:["hyene",.8,.85,1.2],poulpe:["ours",.8,.5,3],golem:["ours",.55,.7,3],lutin:["rire-mauvais",.5,1.7,1.3],fantome:["fantome",.55,1,3.5],sorciere:["sorciere",.7,1,3],epouvantail:["corbeau",.6,.85,2],"homme-citrouille":["rire-mauvais",.55,.8,1.8],renne:["ours",.6,1.25,1.6],"pere-noel":["hohoho",1.2,.58,2.6],geant:["ours",.85,.8,2.8],momie:["ours",.8,.62,3]};let Vr=null,wy=0,jo=null;function lh(n){const e=jn;if(jo&&e){const r=jo;jo=null,r.gain.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>{try{r.src.stop()}catch{}},1500)}const t=_r.get("grillons");if(!n||!e||ao||!t)return;const i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createGain();s.gain.setValueAtTime(0,e.currentTime),s.gain.linearRampToValueAtTime(.16,e.currentTime+2),i.connect(s).connect(e.destination),i.start(),jo={src:i,gain:s}}let Yo=null;function Gl(n){const e=jn;if(Yo&&e){const o=Yo;Yo=null,o.gain.gain.setTargetAtTime(0,e.currentTime,.15),setTimeout(()=>{try{o.src.stop()}catch{}},800)}const t=n?gi():null,i=_r.get("moteur");if(!t||!i)return;const s=t.createBufferSource();s.buffer=i,s.loop=!0,s.loopStart=.2,s.loopEnd=i.duration-.2;const r=t.createGain();r.gain.setValueAtTime(0,t.currentTime),r.gain.linearRampToValueAtTime(.55,t.currentTime+1.5),s.connect(r).connect(t.destination),s.start(),Yo={src:s,gain:r}}function Tf(n){n!==!!js&&Ef(n)}function Af(n){if(Vr&&(clearTimeout(Vr),Vr=null),lh(!1),n||(Ef(!1),Gl(!1)),!n)return;let e=0;const t=()=>{Vr!==null&&(_r.has("grillons")?lh(!0):e++<20&&setTimeout(t,500))};setTimeout(t,300);const i=s=>{Vr=setTimeout(()=>{const r=ch[wy++%ch.length];r==="orgue"?Ty():r==="hyene"?Jt("hyene",.3,.8,0,0,!0):r==="ours"?Jt("ours",.22,.9,3.5,0,!0):Jt(r,r==="loup"?.3:.22,1,r==="loup"?10:0,0,!0),i(8e3+Math.random()*9e3)},s)};i(5e3)}async function Ry(n){try{jn??(jn=new AudioContext);const e=Object.entries(await(await fetch("./assets/sons/sons.json")).json());let t=0;await Promise.all(e.map(async([i,s])=>{try{_r.set(i,await jn.decodeAudioData(await(await fetch(`./assets/sons/${s}`)).arrayBuffer()))}catch{}n(++t,e.length)})),Vl=!0}catch{}}function wf(){const n=gi();n&&Hl(n)}const et={bip(){for(let n=0;n<4;n++)Ft(1180,1180,.16,.06,"square",n*.55)},freinage(){Ft(1400,700,1.4,.05,"sawtooth"),nn(1.6,4200,.22),nn(.6,700,.5,1.5)},tir(){const n=gi();n&&Hl(n),Jt("tir",.18,1.2,.35)||oh(.15)},coup(){const n=gi();n&&Hl(n),!Jt("coup",1,1)&&!Jt("tir",1,.85)&&oh(1)},faute(){const n=Jt("clic",2.6,1,.3);n&&Jt("clic",2.4,1.08,.3,.15);for(const e of n?[0,.15]:[0,.11])nn(.018,7e3,.5,e),Ft(2400,1500,.02,.12,"square",e)},vide(){et.faute()},recharge(){nn(.05,5e3,.3),nn(.07,2500,.35,.14),Ft(300,600,.08,.12,"triangle",.14)},cri(n,e=!1){const t=Ay[n];return!!t&&Jt(t[0],t[1]*(e?.5:1),t[2],t[3])},menace(){Ft(110,70,.4,.18,"sawtooth")},rires(n){Jt("rires",.55,1.2,n),Jt("rires",.4,1.5,Math.max(.5,n-.4),.4),Jt("rire-mauvais",.35,1.45,n,.2);for(let e=.3;e<n-.8;e+=2.3)Jt("hohoho",1,.62,0,e)},hohoho(n=0){Jt("hohoho",1.2,.58,0,n)},pereNoel(n=0){Jt("hohoho",1.3,.58,0,n),Jt("rire-mauvais",1,.62,5,n+2.1)},grince(n=6){Jt("escalier",.9,1,n)},crac(n=0){nn(.05,6e3,.7,n),Ft(1500,400,.05,.25,"square",n),nn(.03,3e3,.4,n+.07)},hurle(n=0){Jt("cri",1,1.3,0,n)},gronde(n=0){Jt("rire-mauvais",.9,.55,4,n),Ft(70,38,1.6,.4,"sawtooth",n)},voiture(){Gl(!1),Jt("depart-course",.9,1)||(Ft(55,110,2.2,.16,"sawtooth"),nn(8.5,500,.1))},moteur(n){Gl(n)},wagon(){nn(8.8,380,.14);for(let n=.3;n<8.6;n+=.62)nn(.05,1600,.22,n),nn(.05,1300,.18,n+.13)},explosion(n=0){Jt("tir",1,.38,0,n),nn(1.2,500,.6,n),Ft(70,28,.9,.5,"sine",n)},train(){for(let n=0;n<12;n++)nn(.22,300+n*40,.12+n*.03,n*.19);Ft(880,860,.9,.14,"square",.6),Ft(1108,1090,.9,.1,"square",.6),nn(.9,5e3,.35,2.1)},helico(){for(let n=0;n<26;n++)nn(.07,420,.3,n*.085+(n>16?(n-16)*.012:0));Ft(520,200,2.2,.08,"sawtooth",.2)},laser(){Ft(220,2400,1.5,.13,"sawtooth"),Ft(330,3200,1.5,.08,"square"),Ft(2600,300,.5,.25,"sawtooth",1.5),nn(.4,6e3,.3,1.5)},surgit(){Ft(180,950,.28,.3,"sawtooth"),Ft(190,1010,.3,.2,"square"),nn(.3,4e3,.3)},potion(){[520,660,880].forEach((n,e)=>Ft(n,n*1.02,.14,.15,"sine",e*.08))},morsure(){nn(.3,900,.5),Ft(240,60,.35,.3,"sawtooth")},blesse(){nn(.3,1500,.5),Ft(90,40,.45,.4,"sawtooth")},juste(){Ft(520,520,.09,.16,"triangle"),Ft(780,780,.14,.16,"triangle",.09)},faux(){Ft(200,90,.4,.25,"sawtooth")},vague(){Ft(196,196,.18,.14,"triangle"),Ft(147,147,.3,.14,"triangle",.18)},gagne(){[392,494,587,784].forEach((n,e)=>Ft(n,n,.2,.16,"triangle",e*.14))},perdu(){[294,247,196,131].forEach((n,e)=>Ft(n,n*.97,.3,.18,"sawtooth",e*.22))}},Cy=400;class Py{constructor(e,t){Dn(this,"debut");Dn(this,"clics",0);Dn(this,"touches",0);Dn(this,"defils",0);Dn(this,"dernierDefil",-1/0);Dn(this,"distance",0);Dn(this,"devant");Dn(this,"devantDepuis");Dn(this,"tempsDevant",0);this.debut=e,this.devant=t,this.devantDepuis=e}clic(){this.clics++}touche(){this.touches++}defil(e){e-this.dernierDefil>Cy&&this.defils++,this.dernierDefil=e}souris(e,t,i){i>0&&(this.distance+=Math.hypot(e,t)/i)}premierPlan(e,t){e!==this.devant&&(this.devant&&(this.tempsDevant+=t-this.devantDepuis),this.devant=e,this.devantDepuis=t)}relever(e){const t=this.tempsDevant+(this.devant?e-Math.max(this.devantDepuis,this.debut):0),i={clics:this.clics,touches:this.touches,defil:this.defils,souris:Math.round(this.distance*100)/100,premier:Math.min(60,Math.round(t/100)/10)};return this.debut=e,this.devantDepuis=e,this.clics=this.touches=this.defils=0,this.distance=0,this.tempsDevant=0,i}}const Ly=(n,e)=>e?Math.round(100*n/e):0,Ys=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Iy(n,e="#1f5fbf"){const t=Math.min(...n.map(h=>h[0])),i=Math.max(...n.map(h=>h[1])),s=560,r=90,o=20,a=70,c=10,l=h=>c+(h-t)/(i-t||1)*(s-2*c);let u="",d="";for(const[h,f,g]of n){const v=g?o:a;u+=`${u?"L":"M"}${l(h).toFixed(1)},${v} L${l(f).toFixed(1)},${v} `,d+=`<line x1="${l(h).toFixed(1)}" y1="8" x2="${l(h).toFixed(1)}" y2="${r-8}" stroke="#bbb" stroke-dasharray="3 3"/><text x="${((l(h)+l(f))/2).toFixed(1)}" y="${r-2}" text-anchor="middle" font-size="13" fill="#555">${g}</text>`}return`<svg viewBox="0 0 ${s} ${r+6}" width="100%" style="max-width:${s}px;display:block;margin:8px auto" role="img" aria-label="${Ys("Chronogramme : "+n.map(h=>h[2]).join(" "))}">`+d+`<path d="${u}" fill="none" stroke="${e}" stroke-width="4" stroke-linejoin="round"/></svg>`}const Dy="ABCDEFGH",uh="#1e7a3c",Bc="#2d5d8a";function Uy(n,e){var o;const t=((o=n.votes)==null?void 0:o.reduce((a,c)=>a+c,0))??0,i=n.question.choix.map((a,c)=>{var E,S;const l=n.montre&&c===n.bonne,u=n.montre&&c!==n.bonne,d=n.moi===c,h=((E=n.votes)==null?void 0:E[c])??0,f=Ly(h,t),g=l?uh:d?Bc:"#c9c2b4",v=n.montre?`linear-gradient(90deg,${l?"rgba(30,122,60,.22)":"rgba(178,58,46,.14)"} ${f}%,#fff ${f}%)`:d?"#e3edf7":"#fff",p=[d?`<span style="background:${Bc};color:#fff;border-radius:6px;padding:1px 7px;font-size:13px">${n.montre?"ta réponse":"ton choix"}</span>`:"",l?`<span style="color:${uh};font-weight:700">✓ bonne réponse</span>`:"",n.montre?`<span style="margin-left:auto;font-weight:700;white-space:nowrap">${h} élève${h>1?"s":""} · ${f} %</span>`:""].join(" "),m=n.montre&&((S=n.pourquoi)!=null&&S[c])?`<div style="margin-top:6px;font-size:15px;color:${u?"#5a3a36":"#1d4a2c"}">${Ys(n.pourquoi[c])}</div>`:"",A=n.montre?"div":"button";return`<${A} ${A==="button"?`type="button" data-choix="${c}"`:""} style="display:block;width:100%;text-align:left;margin:8px 0;padding:10px 14px;border:3px solid ${g};border-radius:10px;background:${v};color:#222;font:inherit;${A==="button"?"cursor:pointer;":""}"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><strong style="font-size:18px">${Dy[c]}</strong><span style="flex:1 1 60%">${Ys(a)}</span>${p}</div>${m}</${A}>`}).join(""),s=`${n.repondu} élève${n.repondu>1?"s ont":" a"} répondu sur ${n.presents} connecté${n.presents>1?"s":""}`,r=n.montre?`${t} réponse${t>1?"s":""}. On en parle ensemble ; le professeur passera ensuite à la suite.`:(n.moi!==void 0&&n.moi>=0?"Réponse envoyée. Tu peux encore changer d'avis jusqu'à ce que le professeur montre les réponses.":"Choisis ta réponse : personne ne verra ton nom, seulement combien d'élèves ont pris chaque choix.")+` <span style="color:#666">(${s})</span>`;return`<div style="font-size:14px;color:#666;letter-spacing:.02em">CORRECTION COLLECTIVE · ${Ys(n.titre)} · question ${n.rang+1} sur ${n.total}</div>`+(n.question.notion?`<div style="font-size:14px;color:${Bc};margin-top:2px">Notion : ${Ys(n.question.notion)}</div>`:"")+`<h2 style="font-size:22px;line-height:1.3;margin:10px 0">${Ys(n.question.enonce)}</h2>`+(n.question.signal?Iy(n.question.signal):"")+i+`<p style="margin:12px 0 0;font-size:15px">${r}</p>`}const Ci=1,Wl={pseudo:20,journal:50,reponse:500},Ny=1e4,ql={attendVisa:"attend-visa",lu:"lu",document:"document"},Fy=25e3,Oy=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),By=4e4;function zy(n,e=By){if(n.length>e)return null;try{const t=JSON.parse(n);return Oy(t)?t:null}catch{return null}}function ky(n){const e=zy(n,1/0);return!e||typeof e.t!="string"||typeof e.v!="number"?null:e}const Rf={texte:1e3,image:6e5},Vy=1600;async function Cf(n){let e,t,i;if(n instanceof Blob){const r=await createImageBitmap(n);e=r,t=r.width,i=r.height}else e=n,t=n.videoWidth,i=n.videoHeight;if(!t||!i)throw new Error("Image vide.");let s=Math.min(Vy,Math.max(t,i));for(let r=0;r<8;r++){const o=s/Math.max(t,i),a=document.createElement("canvas");a.width=Math.max(1,Math.round(t*o)),a.height=Math.max(1,Math.round(i*o));const c=a.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,a.width,a.height),c.drawImage(e,0,0,a.width,a.height);const l=a.toDataURL("image/jpeg",r<2?.82:.7);if(l.length<=Rf.image)return l;s=Math.round(s*.75)}throw new Error("Image trop grande.")}function Hy(n){var e;for(const t of((e=n.clipboardData)==null?void 0:e.items)??[])if(t.kind==="file"&&t.type.startsWith("image/"))return t.getAsFile();return null}const Gy=()=>{var n;return typeof navigator<"u"&&!!((n=navigator.mediaDevices)!=null&&n.getDisplayMedia)};async function Wy(){const n={video:{displaySurface:"browser"},audio:!1,preferCurrentTab:!0,selfBrowserSurface:"include"},e=await navigator.mediaDevices.getDisplayMedia(n);try{const t=document.createElement("video");return t.muted=!0,t.srcObject=e,await t.play(),await new Promise(i=>setTimeout(i,300)),await Cf(t)}finally{for(const t of e.getTracks())t.stop()}}const ms="#2d5d8a",qy='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-4 4v-4H4z"/><path d="M8 9h8M8 12h5" stroke-linecap="round"/></svg>',Xy=12e3;function jy(){if(document.getElementById("dlm-chat-style"))return;const n=document.createElement("style");n.id="dlm-chat-style",n.textContent=`@keyframes dlm-chat-secoue{0%,100%{transform:rotate(0)}15%{transform:rotate(-16deg) scale(1.12)}30%{transform:rotate(14deg) scale(1.12)}45%{transform:rotate(-10deg)}60%{transform:rotate(8deg)}75%{transform:rotate(-4deg)}}
.dlm-chat-secoue{animation:dlm-chat-secoue .7s ease-in-out 2}
@media (prefers-reduced-motion:reduce){.dlm-chat-secoue{animation:none;outline:4px solid #e0a030}}
#dlm-chat-bouton:focus-visible,#dlm-chat button:focus-visible,#dlm-chat textarea:focus-visible{outline:3px solid #e0a030;outline-offset:2px}`,document.head.appendChild(n)}const Yy=n=>new Date(n).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});function Bt(n,e,t){const i=document.createElement(n);return i.style.cssText=e,t!==void 0&&(i.textContent=t),i}function _n(n,e){n.style.display=e?n.dataset.affichage??"":"none"}function $y(n){const e=Bt("div","position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:16px;box-sizing:border-box"),t=Bt("img","max-width:100%;max-height:100%;object-fit:contain;background:#fff;border-radius:4px");t.src=n,t.alt="Image du chat en grand",e.appendChild(t);const i=()=>{e.remove(),removeEventListener("keydown",s,!0)},s=r=>{r.key==="Escape"&&(r.stopPropagation(),i())};e.onclick=i,addEventListener("keydown",s,!0),document.body.appendChild(e)}function Ky(n,e,t){jy();const i="dlm.suivi.chatvu."+e;let s=Number(t.lire(i))||0,r=[],o=!1,a=null,c=0,l=!1;const u=Bt("button",`position:fixed;right:16px;bottom:64px;z-index:99990;width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:${ms};color:#fff;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:0`);u.id="dlm-chat-bouton",u.type="button",u.dataset.affichage="flex",_n(u,!1),u.innerHTML=qy,u.title="Discussion de la classe",u.setAttribute("aria-label","Discussion de la classe");const d=Bt("span","position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;border-radius:11px;background:#c0392b;color:#fff;font:700 13px/22px system-ui,sans-serif;text-align:center;padding:0 5px;box-sizing:border-box;border:2px solid #fff");_n(d,!1),u.appendChild(d);const h=Bt("section","position:fixed;right:16px;bottom:132px;z-index:99991;width:min(380px,calc(100vw - 32px));height:min(520px,calc(100vh - 150px));display:flex;flex-direction:column;background:#fbf8f1;color:#222;border:3px solid "+ms+";border-radius:14px;box-shadow:0 10px 36px rgba(0,0,0,.4);font:15px/1.4 system-ui,sans-serif;overflow:hidden");h.id="dlm-chat",h.dataset.affichage="flex",_n(h,!1),h.setAttribute("aria-label","Discussion de la classe");const f=Bt("div",`display:flex;align-items:center;gap:8px;padding:10px 12px;background:${ms};color:#fff`),g=Bt("strong","flex:1","Discussion de la classe"),v=Bt("button","border:0;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 4px","×");v.type="button",v.setAttribute("aria-label","Fermer la discussion"),f.append(g,v);const p=Bt("div","flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px");p.setAttribute("role","log");const m=Bt("p","margin:auto 0;color:#6c675d;text-align:center;font-size:14px","Écris ici, ou envoie une capture de ton écran. Toute la classe et le professeur voient tes messages."),A=Bt("form","display:grid;gap:6px;padding:10px 12px;border-top:1px solid #d6cfbf;background:#f4efe4"),E=Bt("div","display:flex;align-items:center;gap:8px;font-size:13px");E.dataset.affichage="flex",_n(E,!1);const S=Bt("img","max-height:60px;max-width:120px;border:1px solid #aaa;border-radius:4px");S.alt="Image prête à partir";const O=Bt("button","border:1px solid #999;background:#fff;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:13px","Retirer l'image");O.type="button",E.append(S,O);const L=Bt("textarea","box-sizing:border-box;width:100%;resize:none;font:15px system-ui,sans-serif;padding:6px 8px;border:2px solid #888;border-radius:8px;background:#fff;color:#222");L.rows=2,L.maxLength=1e3,L.placeholder="Écris à la classe (Ctrl+V colle une capture)",L.setAttribute("aria-label","Message à la classe");const C=Bt("div","display:flex;flex-wrap:wrap;gap:6px"),H=`font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:6px;border:2px solid ${ms};background:#fff;color:${ms};cursor:pointer`,de=Bt("button",H,"Capturer mon écran");de.type="button",Gy()||_n(de,!1);const _=Bt("button",H,"Joindre une image");_.type="button";const T=Bt("input","display:none");T.type="file",T.accept="image/*";const ne=Bt("button",`margin-left:auto;font:700 14px system-ui,sans-serif;padding:6px 14px;border:0;border-radius:6px;background:${ms};color:#fff;cursor:pointer`,"Envoyer");C.append(de,_,T,ne);const q=Bt("p","margin:0;font-size:13px;color:#b8442b;min-height:0");q.setAttribute("role","status"),A.append(E,L,C,q),h.append(f,p,A);for(const $ of["keydown","keyup","keypress","pointerdown","mousedown","click","wheel","touchstart"])h.addEventListener($,be=>be.stopPropagation());u.addEventListener("pointerdown",$=>$.stopPropagation());const re=$=>$.de!==n.moi();function te(){return r.filter($=>re($)&&$.ts>s)}const Z=()=>te().some($=>$.de==="prof");function ce(){const $=r.filter(re).pop();$&&$.ts>s&&(s=$.ts,t.ecrire(i,String(s))),_n(d,!1)}function J(){u.classList.remove("dlm-chat-secoue"),u.offsetWidth,u.classList.add("dlm-chat-secoue")}function Te(){const $=te().length;d.textContent=$>9?"9+":String($),_n(d,$>0&&!o),u.title=$?`${$} nouveau${$>1?"x":""} message${$>1?"s":""}`:"Discussion de la classe"}function ye($){const be=$.de==="prof",ze=$.de===n.moi(),nt=Bt("div",`max-width:85%;align-self:${ze?"flex-end":"flex-start"};background:${be?"#fff8dc":ze?"#dbe8f5":"#f1eee6"};border:2px solid ${be?ms:ze?"#9fb9d3":"#cfc9bb"};border-radius:12px;padding:6px 10px;display:grid;gap:4px`),I=Bt("div","font-size:12px;color:#6c675d",`${be?"Professeur"+($.a==="tous"?"":", à toi"):ze?"Toi":$.pseudo} · ${Yy($.ts)}`);if(nt.appendChild(I),$.texte){const ie=Bt("div","white-space:pre-wrap;overflow-wrap:anywhere");ie.textContent=$.texte,nt.appendChild(ie)}if($.image){const ie=Bt("img","max-width:100%;max-height:180px;border-radius:6px;cursor:zoom-in;justify-self:start");ie.src=$.image,ie.alt=be?"Image du professeur":ze?"Ta capture":"Capture de "+$.pseudo,ie.onclick=()=>$y($.image),ie.onload=()=>{p.scrollTop=p.scrollHeight},nt.appendChild(ie)}else $.imageRetiree&&nt.appendChild(Bt("div","font-size:12px;font-style:italic;color:#6c675d","(image plus disponible)"));return nt}function Pe(){p.replaceChildren(...r.length?r.map(ye):[m]),p.scrollTop=p.scrollHeight}function Ye(){var be;const $=n.etat()==="connecte";$&&(_n(u,!0),l=!0),ne.disabled=de.disabled=_.disabled=!$,!$&&l?q.textContent="Pas connecté au suivi : ton message ne peut pas partir pour l'instant.":(be=q.textContent)!=null&&be.startsWith("Pas connecté")&&(q.textContent="")}function He($){o=$,_n(h,$),u.setAttribute("aria-expanded",String($)),$&&(ce(),Pe(),L.focus()),Te()}function Y($){a=$,S.src=$,_n(E,!0),q.textContent=""}async function he($){q.textContent="";try{Y(await Cf($))}catch{q.textContent="Cette image ne peut pas être lue."}}u.onclick=()=>He(!o),v.onclick=()=>He(!1),O.onclick=()=>{a=null,_n(E,!1)},_.onclick=()=>T.click(),T.onchange=()=>{var be;const $=(be=T.files)==null?void 0:be[0];T.value="",$&&he($)},L.addEventListener("paste",$=>{const be=Hy($);be&&($.preventDefault(),he(be))}),L.addEventListener("keydown",$=>{$.key==="Enter"&&!$.shiftKey&&($.preventDefault(),A.requestSubmit()),$.key==="Escape"&&He(!1)}),de.onclick=async()=>{q.textContent="",_n(h,!1),_n(u,!1);try{Y(await Wy())}catch{q.textContent="Capture annulée."}finally{_n(u,!0),_n(h,o),L.focus()}},A.addEventListener("submit",$=>{$.preventDefault();const be=L.value.trim();if(!be&&!a){L.focus();return}if(Date.now()<c){q.textContent="Attends quelques secondes avant d'envoyer encore.";return}if(!n.chat({...be?{texte:be}:{},...a?{image:a}:{}})){Ye();return}c=Date.now()+(a?3e3:1e3),L.value="",a=null,_n(E,!1),q.textContent=""}),n.surEtat(Ye),n.surChat(($,be)=>{r=$,o&&(ce(),Pe()),Te(),(be?be.de==="prof"&&!o:Z())&&J()}),setInterval(()=>{!o&&l&&Z()&&J()},Xy);const Ae=()=>document.body.append(u,h);document.body?Ae():addEventListener("DOMContentLoaded",Ae),Ye()}const Jy=500,Zy=1e3,dh=[1e3,2e3,4e3,8e3,15e3],Qy=Wl.journal,eS=3e4,tS=3e4,nS={maintenant:()=>Date.now(),plusTard:(n,e)=>setTimeout(n,e),annuler:n=>clearTimeout(n)},iS=()=>{const n=new Map;return{lire:e=>n.get(e)??null,ecrire:(e,t)=>void n.set(e,t)}};function hh(){const n=()=>{};return{actif:!1,demarrer:n,position:n,vue:n,evenement:n,activite:n,surEtat:n,fermer:n,surAide:n,surMessage:n,surDeblocage:n,surReglages:n,lu:n,demanderVisa:n,repondre:n,surVerdict:n,surChat:n,surCorrection:n,surPause:n,enPause:()=>!1,voter:()=>!1,chat:()=>!1,moi:()=>null,etat:()=>"inactif",visaRequis:()=>!1}}const sS=(n,e)=>!!n&&!!e&&n.niveau===e.niveau&&n.etape===e.etape&&n.detail===e.detail;function rS(n){const e=n.horloge??nS,t=n.stockage??iS(),i="dlm.suivi.vu."+n.salle;let s=Math.max(0,parseInt(t.lire(i)??"0",10)||0),r="attente",o="",a=null,c=!1,l=!1,u=!1,d=!1,h=null,f=!1,g=0,v=null,p=null,m=null,A=null,E=-1/0,S=null,O=null,L=null,C=0,H=!1,de=!1,_=null,T=null,ne=-1/0;const q=[];let re=[];const te={etat:[],aide:[],message:[],deblocage:[],reglages:[],verdict:[],chat:[],correction:[],pause:[]};let Z=null,ce=!1;function J(ie){if(ie!==ce){ce=ie;for(const Be of te.pause)Be(ie)}}function Te(ie){if(!(ie===null&&Z===null)){Z=ie;for(const Be of te.correction)Be(ie)}}function ye(ie){if(ie!==r){r=ie;for(const Be of te.etat)Be(ie)}}function Pe(){const ie=I.visaRequis();if(ie!==de){de=ie;for(const Be of te.reglages)Be(ie)}}function Ye(ie){f=ie,Pe()}function He(ie){if(c){Y(ie);return}q.push(ie),q.length>Qy&&q.shift()}function Y(ie){a==null||a.envoyer(JSON.stringify(ie))}function he(){!c||!_||sS(_,T)||(T=_,ne=e.maintenant(),Y({v:Ci,t:"position",position:_}))}function Ae(){if(p!==null)return;const ie=ne+Jy-e.maintenant();if(ie<=0){he();return}p=e.plusTard(()=>{p=null,he()},ie)}function $(){!c||m===null||m===A||(A=m,E=e.maintenant(),a==null||a.envoyer(`{"v":${Ci},"t":"vue","vue":${m}}`))}function be(){if(S!==null)return;const ie=E+Zy-e.maintenant();if(ie<=0){$();return}S=e.plusTard(()=>{S=null,$()},ie)}function ze(ie){var Oe,Xe;if(ie.n<=s)return;if(s=ie.n,t.ecrire(i,String(s)),ie.genre==="debloquer"){for(const yt of te.deblocage)yt(ie.niveau);return}if(ie.genre==="verdict"){if(!te.verdict.length){(Oe=n.affichageParDefaut)==null||Oe.call(n,ie,I);return}for(const yt of te.verdict)yt(ie.question,ie.juste,ie.indice,ie.n);return}if(!(ie.genre==="aide"?te.aide:te.message).length){(Xe=n.affichageParDefaut)==null||Xe.call(n,ie,I);return}if(ie.genre==="aide")for(const yt of te.aide)yt(ie.aide,ie.n);else for(const yt of te.message)yt(ie.texte,ie.n)}function ht(){L!==null&&e.annuler(L),L=e.plusTard(()=>{L=null;const ie=a;C++,ie==null||ie.fermer(),mt()},Fy)}function mt(){if(c=!1,Te(null),J(!1),a=null,L!==null&&(e.annuler(L),L=null),l)return;if(u){ye("fermee"),v=e.plusTard(()=>{v=null,nt()},tS);return}ye("connexion"),O===null&&!H&&(O=e.plusTard(()=>{O=null,H=!0,Pe()},eS));const ie=dh[Math.min(g,dh.length-1)];g++,v=e.plusTard(()=>{v=null,nt()},ie)}function nt(){if(l)return;ye("connexion"),c=!1;const ie=++C;a=n.transport({ouvert:()=>{var Be;if(ie===C){c=!0,Y({v:Ci,t:"bonjour",salle:n.salle,pseudo:o,appareil:n.appareil,...n.page?{page:n.page}:{},jeu:n.jeu,version:n.version,niveaux:n.niveaux,aides:n.aides??[],vu:s}),(Be=n.qcm)!=null&&Be.length&&Y({v:Ci,t:"qcm",questions:n.qcm}),T=null,he(),A=null,$();for(const Oe of q.splice(0))Y(Oe)}},message:Be=>{if(ie!==C)return;const Oe=ky(Be);if(Oe)switch((Oe.t==="battement"||L!==null)&&ht(),Oe.t){case"bienvenue":g=0,u=!1,d=!0,h=Oe.eleve,H=!1,O!==null&&(e.annuler(O),O=null),ye("connecte"),Ye(Oe.visa),J(Oe.pause===!0);break;case"reglages":Ye(Oe.visa);break;case"pause":J(Oe.pause);break;case"ordre":ze(Oe.ordre);break;case"correction":Te(Oe.correction);break;case"chat-histoire":re=Oe.bulles;for(const Xe of te.chat)Xe(re,null);break;case"chat":if(re.some(Xe=>Xe.n===Oe.bulle.n))break;re=[...re,Oe.bulle];for(const Xe of te.chat)Xe(re,Oe.bulle);break;case"erreur":if(Oe.code==="salle-fermee"){u=!0,Ye(!1);break}(Oe.code==="salle-inconnue"||Oe.code==="salle-pleine"||Oe.code==="version")&&(Ye(!1),l=!0,ye("refuse"));break}},ferme:()=>{ie===C&&mt()}})}const I={actif:!0,demarrer(ie){o||l||(o=ie.trim().slice(0,Wl.pseudo)||"?",nt())},position(ie){_={...ie},c&&Ae()},vue(ie){m=JSON.stringify(ie),c&&be()},evenement(ie,Be){He({v:Ci,t:"evenement",nom:ie,...Be?{donnees:Be}:{}})},repondre(ie,Be){const Oe=Be.trim().slice(0,Wl.reponse);Oe&&He({v:Ci,t:"reponse",question:ie,texte:Oe})},surVerdict(ie){te.verdict.push(ie)},activite(ie,Be){c&&Y({v:Ci,t:"activite",tranche:ie,ecran:Be})},etat:()=>r,surEtat(ie){te.etat.push(ie)},surAide(ie){te.aide.push(ie)},surMessage(ie){te.message.push(ie)},surDeblocage(ie){te.deblocage.push(ie)},surReglages(ie){te.reglages.push(ie)},lu(ie){I.evenement(ql.lu,{n:ie})},chat(ie){var Oe;if(!c||r!=="connecte")return!1;const Be=(Oe=ie.texte)==null?void 0:Oe.trim().slice(0,Rf.texte);return!Be&&!ie.image?!1:(Y({v:Ci,t:"chat",...Be?{texte:Be}:{},...ie.image?{image:ie.image}:{}}),!0)},surChat(ie){te.chat.push(ie)},voter(ie,Be){return!c||r!=="connecte"?!1:(Y({v:Ci,t:"vote",question:ie,choix:Be}),!0)},surCorrection(ie){te.correction.push(ie),Z&&ie(Z)},surPause(ie){te.pause.push(ie),ce&&ie(!0)},enPause:()=>ce,moi:()=>h,visaRequis:()=>n.visa!==!1&&d&&f&&!l&&!H,demanderVisa(ie){I.evenement(ql.attendVisa,{niveau:ie})},fermer(){l=!0,v!==null&&e.annuler(v),p!==null&&e.annuler(p),S!==null&&e.annuler(S),O!==null&&e.annuler(O),L!==null&&e.annuler(L),a==null||a.fermer()}};return I}function oS(n){let e=null,t=null,i=null;const s=a=>{var l;if(!e)return;const c=a.target;(l=c==null?void 0:c.closest)!=null&&l.call(c,"#dlm-chat")||a.stopPropagation()};addEventListener("keydown",s,!0),addEventListener("keyup",s,!0);function r(){e=document.createElement("div"),e.id="dlm-correction",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Correction collective"),e.style.cssText="position:fixed;inset:0;z-index:99980;background:rgba(10,12,16,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px;box-sizing:border-box;font:17px/1.4 system-ui,sans-serif",t=document.createElement("div"),t.style.cssText="width:min(760px,100%);background:#fbf8f1;color:#222;border-radius:14px;padding:18px 22px;box-shadow:0 10px 40px rgba(0,0,0,.5);box-sizing:border-box",e.appendChild(t),t.addEventListener("click",a=>{const c=a.target.closest("[data-choix]");if(!c||!i||i.montre)return;const l=Number(c.dataset.choix);n.voter(i.question.id,l)&&(i={...i,moi:l},o())}),document.body.appendChild(e)}function o(){if(!i){e==null||e.remove(),e=null,t=null;return}e||r(),t.innerHTML=Uy(i)}n.surCorrection(a=>{const c=a&&(i==null?void 0:i.question.id)!==a.question.id;i=a,o(),c&&(e==null||e.scrollTo(0,0))})}const aS=["pointerdown","pointerup","pointermove","mousedown","mouseup","mousemove","click","dblclick","contextmenu","wheel","touchstart","touchmove","touchend"];function cS(n){let e=null;const t=r=>{e&&r.stopPropagation()};addEventListener("keydown",t,!0),addEventListener("keypress",t,!0);function i(){if(!e){e=document.createElement("div"),e.id="dlm-pause",e.setAttribute("role","alertdialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Pause : regardez le tableau"),e.tabIndex=-1,e.style.cssText="position:fixed;inset:0;z-index:100001;background:rgba(12,16,24,.94);color:#fbf8f1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px;box-sizing:border-box;font:20px/1.4 system-ui,sans-serif;cursor:default;user-select:none",e.innerHTML=`<div aria-hidden="true" style="display:flex;gap:18px"><span style="width:26px;height:90px;border-radius:6px;background:#f2c14e"></span><span style="width:26px;height:90px;border-radius:6px;background:#f2c14e"></span></div><div style="font-size:clamp(40px,9vw,84px);font-weight:800;letter-spacing:.04em">PAUSE</div><div style="font-size:clamp(22px,4vw,34px);font-weight:600">Regardez le tableau.</div><div style="font-size:17px;opacity:.75">Le professeur a mis la classe en pause. Ton jeu t'attend, tel quel.</div>`;for(const r of aS)e.addEventListener(r,o=>{o.stopPropagation(),o.cancelable&&r!=="touchmove"&&o.preventDefault()});document.activeElement instanceof HTMLElement&&document.activeElement.blur(),document.body.appendChild(e),e.focus()}}function s(){e==null||e.remove(),e=null}n.surPause(r=>r?i():s())}const lS=new TextEncoder;async function uS(n){return new Uint8Array(await crypto.subtle.digest("SHA-256",lS.encode(n)))}async function dS(n){return crypto.subtle.importKey("raw",await uS("dlm-suivi:"+n),"AES-GCM",!1,["encrypt","decrypt"])}function hS(n){if(!/^[A-Za-z0-9_-]+$/.test(n))return null;try{const e=atob(n.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-n.length%4)%4));return Uint8Array.from(e,t=>t.charCodeAt(0))}catch{return null}}const fS=/^wss?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/;async function pS(n){const e=n.indexOf(".");if(e<=0)return null;const t=n.slice(0,e).toUpperCase(),i=hS(n.slice(e+1));if(!i||i.length<29)return null;try{const s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},await dS(t),i.slice(12)),r=new TextDecoder().decode(s);return fS.test(r)?{salle:t,serveur:r}:null}catch{return null}}function mS(n){return e=>{let t;try{t=new WebSocket(n)}catch{return setTimeout(()=>e.ferme(),0),{envoyer(){},fermer(){}}}return t.onopen=()=>e.ouvert(),t.onmessage=i=>{typeof i.data=="string"&&e.message(i.data)},t.onclose=()=>e.ferme(),{envoyer:i=>{t.readyState===WebSocket.OPEN&&t.send(i)},fermer:()=>t.close()}}}function gS(n){const e=new URLSearchParams(n.search).get("serveur");return e||(n.protocol==="https:"?"wss://":"ws://")+n.host+"/ws"}function vS(n){return new Promise(e=>{const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(10,12,16,.75);font:16px system-ui,sans-serif";const i=document.createElement("form");i.style.cssText="background:#f4efe4;color:#222;padding:24px 28px;border-radius:10px;max-width:340px;box-shadow:0 8px 30px rgba(0,0,0,.4)",i.innerHTML='<p style="margin:0 0 12px">Ton professeur suit la séance.<br>Écris ton prénom (ou un pseudo).</p><input maxlength="20" autocomplete="off" style="width:100%;box-sizing:border-box;font-size:18px;padding:8px;border:2px solid #555;border-radius:6px"><button style="margin-top:12px;font-size:16px;padding:8px 16px;border:0;border-radius:6px;background:#2d5d8a;color:#fff;cursor:pointer">Entrer</button>';const s=i.querySelector("input");s.value=n,i.addEventListener("submit",r=>{r.preventDefault();const o=s.value.trim();if(!o){s.focus();return}t.remove(),e(o)}),t.appendChild(i),document.body.appendChild(t),s.focus()})}const fh="dlm-suivi-bulles";function zc(n,e,t){let i=document.getElementById(fh);i||(i=document.createElement("div"),i.id=fh,i.style.cssText="position:fixed;top:14px;right:14px;z-index:99998;display:flex;flex-direction:column;gap:10px;max-width:min(360px,calc(100vw - 28px));font:16px/1.4 system-ui,sans-serif",document.body.appendChild(i));const s=document.createElement("div");s.setAttribute("role","status"),s.style.cssText="background:#fff8dc;color:#222;border:3px solid #2d5d8a;border-radius:12px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.35)";const r=document.createElement("div");r.textContent=n,r.style.cssText="font-weight:700;color:#2d5d8a;margin-bottom:4px";const o=document.createElement("p");o.textContent=e,o.style.margin="0 0 10px";const a=document.createElement("button");a.textContent="J'ai lu",a.style.cssText="font-size:15px;padding:6px 14px;border:0;border-radius:6px;background:#2d5d8a;color:#fff;cursor:pointer",a.onclick=()=>{s.remove(),t()},s.append(r,o,a),i.appendChild(s)}const _S={1:"Un rappel du professeur",2:"Une piste du professeur",3:"Un gros coup de pouce du professeur"};function xS(n,e){return n?{titre:"Réponse validée par le professeur",texte:e||"Bravo, ta réponse est juste."}:{titre:"Réponse à revoir",texte:e||"Relis la question, puis envoie une nouvelle réponse."}}const ph="dlm.suivi.appareil",mh="dlm.suivi.pseudo";function ra(n){try{return localStorage.getItem(n)}catch{return null}}function oa(n,e){try{localStorage.setItem(n,e)}catch{}}function MS(){let n=ra(ph);return n||(n=Math.random().toString(36).slice(2,10)+Date.now().toString(36),oa(ph,n)),n}const yS=Math.random().toString(36).slice(2,10)+Date.now().toString(36),gh=()=>document.visibilityState==="visible"&&document.hasFocus();function SS(){return{fenetre:[innerWidth,innerHeight],ecran:[screen.width,screen.height],zoom:Math.round(devicePixelRatio*100)/100,pleinEcran:!!document.fullscreenElement}}function bS(n){const e=new Py(Date.now(),gh()),t={capture:!0,passive:!0};let i=null,s=null;addEventListener("pointerdown",()=>e.clic(),t),addEventListener("keydown",()=>e.touche(),t),addEventListener("wheel",()=>e.defil(Date.now()),t),addEventListener("touchmove",()=>e.defil(Date.now()),t),addEventListener("pointermove",a=>{a.pointerType==="mouse"&&i!==null&&s!==null&&e.souris(a.clientX-i,a.clientY-s,innerWidth),i=a.clientX,s=a.clientY},t);const r=()=>e.premierPlan(gh(),Date.now()),o=()=>n.activite(e.relever(Date.now()),SS());addEventListener("focus",r,t),addEventListener("blur",r,t),document.addEventListener("visibilitychange",()=>{r(),document.visibilityState==="hidden"&&o()}),setInterval(o,Ny)}const ES=/\.(pdf|docx?|odt|pptx?|odp|xlsx?|ods|zip)$/i;function TS(n){const e=n.dataset.suiviDocument;if(e==="non")return null;let t;try{t=new URL(n.href,location.href).pathname}catch{return null}if(!(e!==void 0||n.hasAttribute("download")||ES.test(t)))return null;let i=t.split("/").pop()||t;try{i=decodeURIComponent(i)}catch{}const s=(e||n.textContent||"").replace(/\s+/g," ").trim().slice(0,80);return{fichier:i,titre:s||i}}function AS(n){const e=t=>{var r,o;if(t.type==="auxclick"&&t.button!==1)return;const i=(o=(r=t.target)==null?void 0:r.closest)==null?void 0:o.call(r,"a[href]");if(!(i instanceof HTMLAnchorElement))return;const s=TS(i);s&&n.evenement(ql.document,{...s,resume:`A ouvert « ${s.titre} »`})};addEventListener("click",e,{capture:!0,passive:!0}),addEventListener("auxclick",e,{capture:!0,passive:!0})}const wS={connecter(n){var a,c,l;if(typeof location>"u")return hh();const e=new URLSearchParams(location.search),t=(a=e.get("t"))==null?void 0:a.trim(),i=(c=t?t.split(".")[0]:e.get("salle"))==null?void 0:c.trim().toUpperCase();if(!i)return hh();let s="";const r=t?pS(t).then(u=>(u&&(s=u.serveur),!!u),()=>!1):Promise.resolve((s=gS(location),!0)),o=rS({salle:i,appareil:MS(),page:yS,jeu:n.jeu,version:n.version,niveaux:n.niveaux,aides:n.aides??[],...(l=n.qcm)!=null&&l.length?{qcm:n.qcm}:{},...n.visa===!1?{visa:!1}:{},transport:u=>mS(s)(u),stockage:{lire:ra,ecrire:oa},affichageParDefaut:(u,d)=>{if(u.genre==="aide")zc(_S[u.aide.palier],u.aide.texte,()=>d.lu(u.n));else if(u.genre==="message")zc("Message du professeur",u.texte,()=>d.lu(u.n));else if(u.genre==="verdict"){const h=xS(u.juste,u.indice);zc(h.titre,h.texte,()=>d.lu(u.n))}}});return bS(o),AS(o),n.chat!==!1&&Ky(o,i,{lire:ra,ecrire:oa}),oS(o),cS(o),r.then(u=>{if(!u){console.warn("Suivi : lien abîmé, le jeu continue sans suivi.");return}const d=e.get("pseudo");d?o.demarrer(d):vS(ra(mh)??"").then(h=>{oa(mh,h),o.demarrer(h)})}),o}},Pf={titre:"Contractuel Evil",accroche:"Tu avances dans la rue. Ils sortent de partout. Chacun porte un mot de la leçon : tape-le, le coup part.","regles.1":"Tape la première lettre d'un mot pour viser celui qui le porte, puis finis le mot.","regles.2":"Pas besoin des accents ni des majuscules : pour « é », tape « e ».","regles.3":"Un mot fini, une cartouche. Chargeur vide : tape « reload ».","regles.4":"Retour arrière lâche le mot commencé, pour viser celui qui te fonce dessus.","regles.5":"Un boss pose une question : tape la bonne réponse. Une mauvaise réponse, et il te charge.","regles.6":"Une fiole au bord du chemin ? Tape son mot pour la boire.","potion.sang":"Potion de sang : une goutte de plus !","potion.gel":"Potion de gel : ils sont figés !","rythme.titre":"Difficulté","rythme.tranquille":"Facile","rythme.normal":"Normal","rythme.rapide":"Difficile","rythme.cauchemar":"Cauchemar","rythme.detail":"{mpm} mots par minute","rythme.points":"points × {points}","niveau.numero":"Niveau {n}","niveau.inconnu":"? ? ?","niveau.jouer":"Jouer","niveau.ferme":"Gagne le niveau {n} pour ouvrir celui-ci.","niveau.record":"Ton record : {score} points, {mpm} mots par minute","niveau.jamais":"Pas encore joué","mission.titre":"Dossier n° {n}","mission.partir":"En route","mission.retour":"Retour","mission.difficulte":"Difficulté : {nom}, {mpm} mots par minute.","carnet.bouton":"Le carnet","carnet.titre":"Le carnet de Camille Ferrand, journaliste","carnet.vide":"Tu n'as encore trouvé aucune page. Il y en a une à la fin de chaque niveau gagné.","carnet.manque":"Page pas encore trouvée (niveau {n}).","carnet.trouvee":"Par terre, une page tachée de sang :","annonce.decor.maison":"Le grand hall","annonce.decor.etage":"L'étage","annonce.decor.cuisine":"La cuisine","annonce.decor.montagne":"La montagne","annonce.decor.bibliotheque":"La bibliothèque","annonce.decor.passage":"Un passage secret...","annonce.decor.base":"La base","annonce.decor.tunnel":"Le tunnel","annonce.decor.lave":"La montagne s'ouvre !","annonce.chef.golem":"Quelque chose sort de la lave !","annonce.passage.perron":"Les marches grincent...","annonce.passage.monte":"Vite, l'escalier !","annonce.passage.descend":"Un passage secret...","annonce.trajet.voiture":"En voiture...","annonce.trajet.train":"Le train de nuit...","annonce.freine":"La route est barrée ! À pied.","annonce.bruit.gauche":"Un bruit, à gauche !","annonce.bruit.droite":"Un bruit, à droite !","annonce.ruse":"Il change de mot !","annonce.chef.emetteur":"L'émetteur ! Envoie le message.","annonce.crac":"Crac !","scores.bouton":"Mes parties","scores.titre":"Mes dernières parties","scores.vide":"Aucune partie pour l'instant.","scores.ligne":"{date} : niveau {niveau}, {score} points, {mpm} mots par minute, {precision} % de frappes justes ({rythme}, {issue})","scores.gagne":"gagné","scores.perdu":"perdu","scores.fermer":"Fermer","son.oui":"Son : oui","son.non":"Son : coupé","hud.sang":"Sang","hud.balles":"Cartouches","hud.score":"Points","hud.serie":"Série","hud.vitesse":"mots/min","hud.distance":"mètres","fin.distance":"Distance","fin.distance.valeur":"{metres} m","fin.distance.detail":"parcourus dans ce niveau.","niveau.scores":"Scores","scores.niveau.titre":"Scores du niveau {n} : {titre}","scores.niveau.record":"Ton record : {score} points, {mpm} mots par minute, {precision} % de frappes justes.","scores.classe.absent":"Le classement de la classe s'affichera ici quand le jeu sera relié au serveur de suivi.","scores.classe.titre":"La classe","hud.vague":"Vague {n} sur {total}","hud.pause":"Pause (Échap)","recharge.mot":"RELOAD","recharge.consigne":"Chargeur vide ! Tape « reload »","annonce.vague":"Vague {n}","annonce.marche":"La voie est libre...","annonce.chef.geant":"Le géant arrive !","annonce.chef.momie":"La momie arrive !","annonce.chef.poulpe":"Le poulpe sort de l'eau !","annonce.chef.pere-noel":"Il se lève...","annonce.scenette.noel":"Des rires, au fond...","annonce.decor.village":"Le village","annonce.decor.marecage":"Le marécage","annonce.decor.ville":"La ville","annonce.decor.chateau":"Le château","annonce.decor.gare":"La voie ferrée","annonce.decor.usine":"L'usine","annonce.decor.foret":"La forêt","annonce.scenette.train":"Le train déraille !","annonce.scenette.helico":"L'hélicoptère tombe !","annonce.scenette.fin":"Ils se retournent contre toi !","question.enonce":"Quel mot veut dire : « {def} » ?","question.consigne":"Tape la bonne réponse.","question.juste":"Oui ! {mot} : {def}","question.faux":"Non. « {mot} », c'est : {def}","pause.titre":"Pause","pause.reprendre":"Reprendre","pause.quitter":"Quitter la partie","fin.gagne":"NIVEAU {n} RÉUSSI","fin.perdu":"Ils t'ont eu !","fin.perdu.detail":"Tu as tenu jusqu'à la vague {n} sur {total}. Recommence : les mêmes mots reviennent.","fin.score":"Points","fin.vitesse":"Vitesse","fin.vitesse.valeur":"{mpm} mots par minute","fin.vitesse.detail":"{mps} mot de la leçon par seconde. Pour les dactylos, 5 caractères font un mot.","fin.precision":"Frappes justes","fin.precision.valeur":"{precision} %","fin.precision.detail":"{erreurs} fautes de frappe, meilleure série : {serie} mots sans faute.","fin.questions":"Questions des boss","fin.questions.valeur":"{justes} sur {total}","fin.questions.detail":"bonnes réponses du premier coup ou non : chaque erreur compte.","fin.record.score":"Nouveau record de points ! Avant : {avant}.","fin.record.vitesse":"Nouveau record de vitesse ! Avant : {avant} mots par minute.","fin.premiere":"C'est ta première partie sur ce niveau : ce score est celui à battre.","fin.conseil.precision":"Tu vas plus vite quand tu ne te trompes pas : ralentis un peu, et vise 95 % de frappes justes.","fin.conseil.vitesse":"Presque aucune faute : tu peux essayer la difficulté au-dessus.","fin.mots":"Les mots que tu as tapés","fin.rejouer":"Rejouer","fin.suivant":"Niveau suivant","fin.accueil":"Retour au début","prof.effacer":"Effacer l'enregistrement","prof.effacer.confirmer":"Effacer les scores, les niveaux ouverts et le carnet de Contractuel Evil sur cet ordinateur ? Les autres jeux et le prénom du suivi ne sont pas touchés.",chargement:"La nuit tombe...","chargement.modeles":"Les monstres se préparent : {fait} sur {total}","chargement.sons":"On accorde les cris : {fait} sur {total}","suivi.vue":"Vague {vague} sur {total}, {score} points, {mpm} mots/min, {precision} % de frappes justes, sang : {vies} sur {max}","suivi.fin.gagne":"Niveau {n} réussi ({rythme}) : {score} points, {mpm} mots/min ({mps} mot/s), {precision} % de frappes justes, {mots} mots, questions : {justes} sur {questions}","suivi.fin.perdu":"Niveau {n} perdu à la vague {vague} sur {total} ({rythme}) : {score} points, {mpm} mots/min ({mps} mot/s), {precision} % de frappes justes, {mots} mots, questions : {justes} sur {questions}","suivi.record":" Record battu.","suivi.question":"Question du boss : {enonce} Réponse tapée : « {mot} » ({issue}).","suivi.question.juste":"juste","suivi.question.faux":"faux"};function me(n,e={}){return Pf[n].replace(/\{(\w+)\}/g,(t,i)=>String(e[i]??""))}const Ot=n=>n.toLocaleString("fr-FR"),RS="2026-12-08";function CS(){return wS.connecter({jeu:"nuit-du-clavier",version:RS,niveaux:pi.map(n=>({id:n.id,titre:n.titre})),visa:!1})}function Lf(n,e,t){if(!n.actif)return;const i=e.niveau.vagues.length,s=Math.max(1,Math.min(i,e.vague+1));n.position({niveau:e.niveau.id,etape:`vague ${s}/${i}`,detail:`${Ot(t.score)} pts, ${Ot(t.mpm)} mots/min`}),n.vue({titre:`Niveau ${e.niveau.id} : ${e.niveau.titre}`.slice(0,80),resume:me("suivi.vue",{vague:s,total:i,score:Ot(t.score),mpm:Ot(t.mpm),precision:t.precision,vies:e.vies,max:Ms})})}function PS(n,e,t,i,s){var o;if(!n.actif)return;const r=me("question.enonce",{def:t.def});n.evenement("question",{niveau:e.niveau.id,juste:s,qcm:{enonce:r.slice(0,300),choix:t.choix.map(a=>a.mot),choisi:i,bonne:t.bonne},resume:me("suivi.question",{enonce:r,mot:((o=t.choix[i])==null?void 0:o.mot)??"?",issue:me(s?"suivi.question.juste":"suivi.question.faux")}).slice(0,300)})}function LS(n,e,t,i){if(!n.actif)return;const s=e.phase==="gagne",r=e.niveau.vagues.length,o={n:e.niveau.id,rythme:`${e.rythme.id}, ${e.rythme.mpm} mots/min visés`,score:Ot(t.score),mpm:Ot(t.mpm),mps:Ot(t.motsParSeconde),precision:t.precision,mots:t.mots,vague:Math.max(1,Math.min(r,e.vague+1)),total:r,justes:t.reponsesJustes,questions:t.reponsesJustes+t.reponsesFausses};n.evenement(s?"reussite":"echec",{niveau:e.niveau.id,rythme:e.rythme.id,score:t.score,mpm:t.mpm,motsParSeconde:t.motsParSeconde,precision:t.precision,mots:t.mots,erreurs:t.erreurs,serie:t.meilleureSerie,secondes:t.secondes,distance:t.distance,reponsesJustes:t.reponsesJustes,reponsesFausses:t.reponsesFausses,record:i,resume:(me(s?"suivi.fin.gagne":"suivi.fin.perdu",o)+(i?me("suivi.record"):"")).slice(0,300)}),n.position({niveau:e.niveau.id,etape:s?"réussi":"perdu",detail:`${Ot(t.score)} pts, ${Ot(t.mpm)} mots/min, ${t.precision} %`})}const If=new URLSearchParams(location.search);If.has("prof");const Df="nuitclavier.rythme",Fa={lire:n=>{try{return localStorage.getItem(n)}catch{return null}},ecrire:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}};function IS(){for(const n of _y)try{localStorage.removeItem(n)}catch{}}If.has("raz")&&IS();const dt=n=>document.getElementById(n);function _e(n,e="",t=""){const i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i}for(const n of document.querySelectorAll("[data-tx]"))n.textContent=Pf[n.dataset.tx]??"";let Hn=xy(Fa),Ui=no.find(n=>n.id===Fa.lire(Df))??no[0],Me=null,Ni=!1,Sn;const io=CS(),vu=pi.map(n=>n.id),DS=()=>{const n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},co=n=>me(`rythme.${n}`),US=["accueil","mission","fin","pause","scores"];function NS(){const n=_e("h1","titre-sang",me("titre"));for(let e=0;e<9;e++){const t=_e("i","coulure-titre");t.style.left=`${7+e*10.5+e%3*1.5}%`,t.style.setProperty("--longueur",`${14+e*37%34}px`),t.style.animationDelay=`${e*.37%2.2}s`,n.append(t)}return n}function Uf(n){const e=_e("div","page-carnet"),t=_h[n];return t&&e.append(_e("div","jour",t.jour),_e("p","",t.texte)),e}function FS(n){const e=dt("mission");e.replaceChildren(_e("div","numero",me("mission.titre",{n:n.id})),_e("h2","",n.titre)),n.id===pi[0].id&&e.append(_e("p","recit",Zf)),e.append(_e("p","recit",Qf[n.id]??""),_e("p","lib",me("mission.difficulte",{nom:co(Ui.id),mpm:Ui.mpm})));const t=_e("div","bas");t.append(Ln(me("mission.partir"),()=>Xl(n),"principal"),Ln(me("mission.retour"),os)),e.append(t),zi("mission")}function OS(){const n=dt("scores");n.replaceChildren(_e("h2","",me("carnet.titre"))),Hn.reussis.length||n.append(_e("p","",me("carnet.vide")));for(const e of pi)Hn.reussis.includes(e.id)?n.append(Uf(e.id)):Hn.reussis.length&&n.append(_e("p","cadenas",me("carnet.manque",{n:e.id})));pi.every(e=>Hn.reussis.includes(e.id))&&n.append(_e("p","recit",xh)),n.append(Ln(me("scores.fermer"),os,"principal")),zi("scores")}function zi(n){for(const t of US)dt(t).hidden=t!==n;dt("etiquettes").hidden=n!==null,Af(n===null&&!!Me);const e=!!Me&&n!=="accueil"&&n!=="scores";dt("hud").hidden=!e,dt("chargeur").hidden=!e||n==="fin",(!e||n==="fin")&&(dt("recharge").hidden=!0)}function Ln(n,e,t=""){const i=_e("button",t,n);return i.addEventListener("click",e),i}function os(){Me=null,Sn.vider(),Sn.plan(null),Sn.decor("village"),Ba();const n=dt("accueil");n.replaceChildren(),n.append(NS(),_e("p","accroche",me("accroche")));const e=_e("ul","regles");for(const r of["regles.1","regles.2","regles.3","regles.4","regles.5","regles.6"])e.append(_e("li","",me(r)));n.append(e);const t=_e("div","rythmes");t.append(_e("span","lib",me("rythme.titre")));for(const r of no){const o=Ln(co(r.id),()=>{Ui=r,Fa.ecrire(Df,r.id),os()},r===Ui?"rythme choisi":"rythme");o.setAttribute("aria-pressed",String(r===Ui)),o.append(_e("small","",me("rythme.detail",{mpm:r.mpm})),_e("small","",me("rythme.points",{points:r.points}))),t.append(o)}n.append(t);const i=_e("div","niveaux");pi.forEach((r,o)=>{const a=Sy(Hn,vu,r.id),c=_e("div",a?"niveau":"niveau ferme");if(c.append(_e("div","numero",me("niveau.numero",{n:r.id})),_e("h2","",a?r.titre:me("niveau.inconnu"))),a){c.append(_e("p","",r.sousTitre));const l=Hn.meilleurs[r.id];c.append(_e("p","record",l?me("niveau.record",{score:Ot(l.score),mpm:Ot(l.mpm)}):me("niveau.jamais")))}if(a){const l=_e("div","bas");l.append(Ln(me("niveau.jouer"),()=>FS(r),"principal"),Ln(me("niveau.scores"),()=>BS(r))),c.append(l)}else c.append(_e("p","cadenas",me("niveau.ferme",{n:pi[o-1].id})));i.append(c)}),n.append(i);const s=_e("div","bas");s.append(Ln(me("carnet.bouton"),OS),Ln(me("scores.bouton"),zS)),n.append(s),zi("accueil")}function BS(n){const e=dt("scores");e.replaceChildren(_e("h2","",me("scores.niveau.titre",{n:n.id,titre:n.titre})));const t=Hn.meilleurs[n.id];e.append(_e("p","record",t?me("scores.niveau.record",{score:Ot(t.score),mpm:Ot(t.mpm),precision:t.precision}):me("niveau.jamais")));const i=_e("ol","parties");for(const s of Hn.parties.filter(r=>r.niveau===n.id).reverse())i.append(_e("li","",me("scores.ligne",{date:s.date.split("-").reverse().join("/"),niveau:s.niveau,score:Ot(s.score),mpm:Ot(s.mpm),precision:s.precision,rythme:co(s.rythme).toLowerCase(),issue:me(s.gagne?"scores.gagne":"scores.perdu")})));e.append(i,_e("h3","",me("scores.classe.titre")),_e("p","cadenas",me("scores.classe.absent")),Ln(me("scores.fermer"),os,"principal")),zi("scores")}function zS(){const n=dt("scores");n.replaceChildren(_e("h2","",me("scores.titre"))),Hn.parties.length||n.append(_e("p","",me("scores.vide")));const e=_e("ol","parties");for(const t of[...Hn.parties].reverse())e.append(_e("li","",me("scores.ligne",{date:t.date.split("-").reverse().join("/"),niveau:t.niveau,score:Ot(t.score),mpm:Ot(t.mpm),precision:t.precision,rythme:co(t.rythme).toLowerCase(),issue:me(t.gagne?"scores.gagne":"scores.perdu")})));n.append(e,Ln(me("scores.fermer"),os,"principal")),zi("scores")}function Xl(n){wf(),Me=ZM(n,Ui),Ni=!1,ua=0,Sn.vider();const e=pi[vu.indexOf(n.id)-1];ba=tr(Me)&&e?e.plan.at(-1).decor:n.plan[xf(n,Me.distance)].decor,Sn.plan(n),Sn.decor(ba),Sn.activerPlan(!tr(Me)),aa=tr(Me),Ba(),zi(null),Ff(),Mn(me("annonce.marche")),io.evenement("debut",{niveau:n.id,rythme:Ui.id,resume:`Commence le niveau ${n.id} (${co(Ui.id)}, ${Ui.mpm} mots/min visés)`}),Lf(io,Me,Na(Me))}function Oa(n){!Me||Me.phase!=="jeu"||(Ni=n,n?(dt("pause").replaceChildren(_e("h2","",me("pause.titre")),Ln(me("pause.reprendre"),()=>Oa(!1),"principal"),Ln(me("pause.quitter"),os)),zi("pause")):zi(null))}let ba="village",aa=!1;function kS(){if(!Me)return;if(aa&&!tr(Me)){aa=!1;const e=dt("fondu");e.classList.remove("passe"),e.offsetWidth,e.classList.add("passe"),setTimeout(()=>Sn.activerPlan(!0),260)}if(aa)return;const n=Me.niveau.plan[xf(Me.niveau,Me.distance)].decor;Tf(Me.phase==="jeu"&&!Ni&&(n==="maison"||n==="etage"||n==="bibliotheque")),n!==ba&&(ba=n,Mn(me(`annonce.decor.${n}`)))}let Nf=0,nr=null;function jl(){var d;if(nr&&(clearTimeout(nr),nr=null),!Me)return;const n=Me,e=Na(n),t=n.phase==="gagne",i=My(Hn,n.niveau.id,n.rythme.id,t,e,DS());Hn=i.sauvegarde,yy(Fa,Hn),LS(io,n,e,i.recordScore||i.recordVitesse),Nf=performance.now(),t?et.gagne():et.perdu();const s=n.niveau.vagues.length,r=dt("fin");r.replaceChildren(),r.append(_e("h1",t?"gagne":"perdu",t?me("fin.gagne",{n:n.niveau.id}):me("fin.perdu"))),t?(r.append(_e("p","recit",((d=_h[n.niveau.id])==null?void 0:d.lieu)??me("carnet.trouvee")),Uf(n.niveau.id)),n.niveau.id===pi.at(-1).id&&r.append(_e("p","recit",xh))):r.append(_e("p","",me("fin.perdu.detail",{n:Math.max(1,Math.min(s,n.vague+1)),total:s})));const o=_e("div","stats"),a=(h,f,g="")=>{const v=_e("div","stat");v.append(_e("span","lib",h),_e("b","",f)),g&&v.append(_e("small","",g)),o.append(v)};a(me("fin.score"),Ot(e.score)),a(me("fin.vitesse"),me("fin.vitesse.valeur",{mpm:Ot(e.mpm)}),me("fin.vitesse.detail",{mps:Ot(e.motsParSeconde)})),a(me("fin.precision"),me("fin.precision.valeur",{precision:e.precision}),me("fin.precision.detail",{erreurs:e.erreurs,serie:e.meilleureSerie})),a(me("fin.distance"),me("fin.distance.valeur",{metres:Ot(e.distance)}),me("fin.distance.detail"));const c=e.reponsesJustes+e.reponsesFausses;if(c&&a(me("fin.questions"),me("fin.questions.valeur",{justes:e.reponsesJustes,total:c}),me("fin.questions.detail")),r.append(o),i.ancien?(i.recordScore&&r.append(_e("p","record",me("fin.record.score",{avant:Ot(i.ancien.score)}))),i.recordVitesse&&r.append(_e("p","record",me("fin.record.vitesse",{avant:Ot(i.ancien.mpm)})))):r.append(_e("p","record",me("fin.premiere"))),e.precision<90?r.append(_e("p","conseil",me("fin.conseil.precision"))):t&&e.precision>=97&&n.rythme!==no.at(-1)&&r.append(_e("p","conseil",me("fin.conseil.vitesse"))),n.vus.length){r.append(_e("h3","",me("fin.mots")));const h=_e("dl","lexique");for(const f of n.vus)h.append(_e("dt","",f.mot),_e("dd","",f.def));r.append(h)}const l=_e("div","bas"),u=pi[vu.indexOf(n.niveau.id)+1];t&&u&&l.append(Ln(me("fin.suivant"),()=>Xl(u),"principal")),l.append(Ln(me("fin.rejouer"),()=>Xl(n.niveau),t&&u?"":"principal"),Ln(me("fin.accueil"),os)),r.append(l),Ba(),zi("fin")}function Ff(){if(!Me)return;const n=Na(Me),e=dt("gouttes");e.childElementCount!==Ms&&e.replaceChildren(...Array.from({length:Ms},()=>_e("i","goutte"))),[...e.children].forEach((i,s)=>i.classList.toggle("vide",s>=Me.vies)),dt("vies-texte").textContent=`${Me.vies}/${Ms}`;const t=dt("cartouches");t.childElementCount!==xa&&t.replaceChildren(...Array.from({length:xa},()=>_e("i","cartouche"))),[...t.children].forEach((i,s)=>i.classList.toggle("vide",s>=Me.balles)),dt("hud-score").textContent=Ot(Me.score),dt("hud-serie").textContent=String(Me.serie),dt("hud-multi").textContent=` × ${Ol(Me.serie)}`,dt("hud-vitesse").textContent=Ot(Math.round(n.mpm)),dt("hud-distance").textContent=Ot(n.distance),dt("hud-vague").textContent=me("hud.vague",{n:Math.max(1,Math.min(Me.niveau.vagues.length,Me.vague+1)),total:Me.niveau.vagues.length}),Of()}function Of(){const n=!!Me&&Me.phase==="jeu"&&Me.balles<=0;if(dt("recharge").hidden=!n,!n||!Me)return;const e=me("recharge.mot");dt("recharge-mot").replaceChildren(_e("span","fait",e.slice(0,Me.recharge)),_e("span","suivant",e.slice(Me.recharge,Me.recharge+1)),_e("span","",e.slice(Me.recharge+1)))}let ca=0;function Mn(n,e=""){const t=dt("annonce");t.textContent=n,t.className=`visible ${e}`,ca=performance.now()+2200}let la=0;function kc(n,e,t=""){const i=dt("definition");i.replaceChildren(_e("b","",n),document.createTextNode(e?` : ${e}`:"")),i.className=`visible ${t}`,la=performance.now()+4500}function VS(n){const e=_e("div","question");return e.append(_e("div","enonce",me("question.enonce",{def:n.def})),_e("div","consigne",me("question.consigne"))),e}function HS(){const n=dt("sang-ecran");n.classList.remove("coule"),n.offsetWidth,n.classList.add("coule"),n.replaceChildren(...Array.from({length:7},(e,t)=>{const i=_e("i","coulure");return i.style.left=`${6+t*14+t%2*5}%`,i.style.height=`${18+t*37%30}%`,i.style.animationDelay=`${t%3*.08}s`,i}))}function GS(n){var i;if(!Me)return;let e=!1,t=0;for(const s of n)switch(s.t){case"vague":{const r=Me.niveau.vagues[s.n-1];if(r!=null&&r.regard){Mn(me(r.regard<0?"annonce.bruit.gauche":"annonce.bruit.droite"),"chef"),et.grince(1.5),et.cri(r.sortes[0]??"")||et.menace();break}Mn(me("annonce.vague",{n:s.n})),et.vague(),e=!0;break}case"apparition":{const r=Me.ennemis.find(o=>o.id===s.id);(r==null?void 0:r.sorte)==="pere-noel"?(Mn(me("annonce.chef.pere-noel"),"chef"),et.pereNoel()):r!=null&&r.chef?(Mn(me(`annonce.chef.${r.sorte}`),"chef"),et.cri(r.sorte)||et.menace()):r&&Math.random()<.45&&et.cri(r.sorte,!0);break}case"marche":{const r=Me.niveau.vagues[s.vers-1];((i=r==null?void 0:r.scenette)==null?void 0:i.quoi)==="noel"&&(Mn(me("annonce.scenette.noel")),et.rires(5)),r!=null&&r.passage&&(Mn(me(`annonce.passage.${r.passage}`)),et.grince(5));break}case"trajet":Mn(me(`annonce.trajet.${s.quoi}`)),s.quoi==="voiture"?et.voiture():et.wagon();break;case"ruse":Mn(me("annonce.ruse"),"chef"),et.pereNoel();break;case"scenette":if(s.scenette.quoi==="noel"){et.rires(1.6),et.crac(1.6),setTimeout(()=>{(Me==null?void 0:Me.phase)==="jeu"&&Mn(me("annonce.crac"),"chef")},1600),et.hurle(3.3),et.gronde(5.4),et.hohoho(6.6);break}Mn(me(`annonce.scenette.${s.scenette.quoi}`),"chef"),s.scenette.quoi==="train"?et.train():et.helico();for(const r of[2.4,3.2,4])et.explosion(r);break;case"scenette-fin":s.scenette.quoi!=="noel"&&(Mn(me("annonce.scenette.fin"),"chef"),et.menace());break;case"tir":t++;break;case"mort":kc(s.mot.mot,s.mot.def),et.coup(),e=!0;break;case"blesse":et.blesse();break;case"menace":{const r=Me.ennemis.find(o=>o.id===s.id);(r==null?void 0:r.sorte)==="poulpe"||(r==null?void 0:r.sorte)==="golem"?et.laser():(r==null?void 0:r.sorte)==="pere-noel"?et.pereNoel():(!r||!et.cri(r.sorte))&&et.menace();break}case"morsure":HS(),et.morsure(),e=!0;break;case"vide":et.vide();break;case"recharge":et.recharge();break;case"question":et.menace();break;case"surgit":{const r=Me.ennemis.find(o=>o.id===s.id);et.surgit(),et.cri((r==null?void 0:r.sorte)??""),r!=null&&r.chef&&Mn(me(`annonce.chef.${r.sorte}`),"chef");break}case"potion":Mn(me(s.effet==="sang"?"potion.sang":"potion.gel"),"potion"),kc(s.mot.mot,s.mot.def),et.potion(),e=!0;break;case"reponse":{const r=s.question.choix[s.choisi];kc(me(s.juste?"question.juste":"question.faux",{mot:r.mot,def:r.def}),"",s.juste?"juste":"faux"),s.juste?et.juste():et.faux(),PS(io,Me,s.question,s.choisi,s.juste);break}case"erreur":{et.faute();const r=dt("etiquettes");r.classList.remove("faute"),r.offsetWidth,r.classList.add("faute");break}case"fin":{const r=s.gagne?Sn.sortie(Me.niveau.id):0;if(!r){jl();break}Ba(),Tf(!1),Me.niveau.id==="1"?(et.moteur(!0),et.bip(),setTimeout(()=>et.grince(1.2),3400)):Me.niveau.id==="6"&&et.bip(),nr=setTimeout(()=>{nr=null,jl()},r*1e3);break}case"freine":Mn(me("annonce.freine"),"chef"),et.freinage();break}t&&et.tir(),n.length&&Ff(),e&&Me.phase==="jeu"&&Lf(io,Me,Na(Me))}const Wr=new Map;function Ba(){dt("etiquettes").replaceChildren(),Wr.clear()}function WS(){var t,i;const n=dt("etiquettes");if(!Me||Me.phase!=="jeu")return;const e=new Set;for(const s of Me.ennemis){e.add(s.id);let r=Wr.get(s.id);const o=Me.cible===s.id;r||(r={racine:_e("div","mot"),cle:""},Wr.set(s.id,r),n.append(r.racine));const a=s.mode==="menace"||s.mode==="charge",c=((t=s.chef)==null?void 0:t.question)??null,l=`${s.mot.mot}|${s.cle}|${s.fait}|${o}|${a}|${((i=s.chef)==null?void 0:i.coups)??""}|${(c==null?void 0:c.def)??""}`;if(r.cle!==l){r.cle=l;const d=s.mot.mot;if(r.racine.replaceChildren(),s.chef){const h=_e("div","coups");for(let f=0;f<s.chef.total;f++)h.append(_e("i",f<s.chef.coups?"coup":"coup pris"));r.racine.append(h)}c&&r.racine.append(VS(c)),s.cle&&r.racine.append(_e("span","fait",d.slice(0,s.fait)),_e("span","suivant",d.slice(s.fait,s.fait+1)),_e("span","reste",d.slice(s.fait+1))),r.racine.className=`mot${o?" cible":""}${s.chef?" chef":""}${s.sorte==="choix"?" choix":""}${s.potion?" potion":""}${a?" danger":""}${c?" pose":""}`}const u=Sn.ecran(s.id);r.racine.style.display=u?"":"none",u&&(r.racine.style.transform=`translate(-50%, -100%) translate(${Math.round(u.x)}px, ${Math.round(Math.max(c?250:104,u.y))}px)`,r.racine.style.zIndex=String(o?999:a?500:100-Math.round(s.d)))}for(const[s,r]of Wr)e.has(s)||(r.racine.remove(),Wr.delete(s))}addEventListener("keydown",n=>{const e=n.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))&&Me){if(n.key==="Escape"){Me.phase==="jeu"&&Oa(!Ni);return}if(Me.phase!=="jeu"){if(nr&&(n.key===" "||n.key==="Enter")){n.preventDefault(),jl();return}performance.now()-Nf<1500&&(n.key===" "||n.key==="Enter")&&n.preventDefault();return}if(!(Ni||n.ctrlKey||n.metaKey||n.altKey)){if(n.key==="Backspace"){n.preventDefault(),dy(Me);return}n.key.length===1&&(n.preventDefault(),uy(Me,n.key),Of())}}});dt("bouton-pause").addEventListener("click",n=>{n.currentTarget.blur(),Oa(!0)});function Bf(){dt("bouton-son").textContent=me(sa()?"son.non":"son.oui")}dt("bouton-son").addEventListener("click",n=>{n.currentTarget.blur(),by(!sa()),Bf(),sa()||wf(),Af(!sa()&&!!Me&&Me.phase==="jeu"&&!Ni)});Bf();document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Oa(!0)});addEventListener("resize",()=>Sn==null?void 0:Sn.redimensionner());let vh=performance.now(),ua=0;function zf(n){requestAnimationFrame(zf);const e=n-vh;e<31||(vh=n,qS(Math.min(.1,e/1e3),n))}function qS(n,e){let t=[];if(Me&&Me.phase==="jeu"&&!Ni){for(ua+=n;ua>=si&&Me.phase==="jeu";)ly(Me),ua-=si;t=hy(Me)}Ni||Sn.maj(Me,t,n),Sn.rendre(),GS(t),kS(),WS(),Me&&Me.phase==="jeu"&&!Ni&&Me.tick%6===0&&(dt("hud-distance").textContent=Ot(Math.round(Me.distance))),ca&&e>ca&&(dt("annonce").className="",ca=0),la&&e>la&&(dt("definition").className="",la=0)}async function XS(){const n=(s,r,o,a)=>{dt("barre-pleine").style.width=`${Math.round(s*100)}%`,dt("barre-texte").textContent=me(r,{fait:o,total:a})};let e=1,t=0;try{e=Object.keys((await(await fetch("./assets/models/manifest.json")).json()).models).length}catch{}const i=new PerformanceObserver(s=>{t+=s.getEntries().filter(r=>r.name.split("?")[0].endsWith(".glb")).length,n(Math.min(.6,t/e*.6),"chargement.modeles",Math.min(t,e),e)});i.observe({type:"resource"}),n(0,"chargement.modeles",0,e),Sn=await vy(dt("scene")),i.disconnect(),await Ry((s,r)=>n(.6+s/r*.4,"chargement.sons",s,r)),dt("chargement").remove(),os(),requestAnimationFrame(zf)}XS();
