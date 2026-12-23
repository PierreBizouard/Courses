var w=`# -*- coding: utf-8 -*-
"""
aide_erreurs : des explications détaillées, en français, des erreurs Python.

Placer ce fichier à côté du notebook (dans Capytale : fichier joint à
l'activité), puis exécuter dans la première cellule :

    import aide_erreurs
    aide_erreurs.activer()

Chaque message d'erreur de Python est alors complété par un encadré qui
explique ce que dit Python, où l'erreur a eu lieu, pourquoi elle se produit,
comment la corriger, et quelles valeurs avaient les variables de la ligne.

Fonctionne dans Jupyter (Notebook, JupyterLab, VS Code, Colab, JupyterLite)
et dans Basthon / Capytale. Ailleurs (console, script), l'explication est
affichée en texte ; on peut aussi appeler explique() après une erreur.

L'analyse est faite sur place, à partir du message d'erreur et des valeurs des
variables : aucune donnée n'est envoyée sur Internet.

Fonctions :
    activer()        installe l'aide (une fois, en début de notebook)
    desactiver()     revient aux messages d'origine
    explique()       explique la dernière erreur (affichage manuel)
    indices({...})   ajoute des indices propres à une activité : {nom: texte}
    question_ia()    prépare, pour la dernière erreur, une question à copier
                     dans un assistant IA autorisé par l'établissement

Mode programme (la salle des machines de Dans la machine, un fichier main.py au lieu de
cellules) : activer_programme("main.py"), puis explication(exc) rend l'encadré en HTML et en
texte. Les phrases qui parlent de cellules et de notebook sont alors dites pour un programme ;
en mode notebook (Capytale, Jupyter), rien ne change.
"""

import builtins
import difflib
import html as _html
import keyword
import linecache
import os
import re
import sys
import textwrap
import traceback

__version__ = "1.0"
__all__ = ["activer", "desactiver", "explique", "indices", "question_ia",
           "activer_programme", "explication"]

_INDICES = {}
_ETAT = {
    "environnement": None,
    "affichage": None,
    "restaurer": [],
    "nb": 0,
    "methode": 2,
    "html": True,
    "derniere": None,
    # mode programme : les fichiers de l'élève (main.py), jamais pris pour une bibliothèque
    "programme": False,
    "fichiers": set(),
}


def _dans(notebook, programme):
    """La phrase qui convient : notebook (cellules) ou programme (un fichier main.py)."""
    return programme if _ETAT["programme"] else notebook
_ICI = os.path.abspath(__file__) if "__file__" in globals() else ""
_MARQUE = "_aide_erreurs_original"


# ---------------------------------------------------------------------------
# Fonctions publiques
# ---------------------------------------------------------------------------

def activer(methode=True, html=True):
    """Installe l'aide aux erreurs pour la suite de la session.

    methode : rappeler la méthode générale de lecture d'une erreur (pour les
              deux premières erreurs seulement).
    html    : encadré mis en forme (sinon, texte simple).
    """
    desactiver(silencieux=True)
    _ETAT["methode"] = 2 if methode else 0
    _ETAT["html"] = html
    env = None
    ip = _ipython()
    if ip is not None:
        env = _installer_ipython(ip)
        _ETAT["affichage"] = "riche"
    if env is None:
        env = _installer_basthon()
        if env is not None:
            _ETAT["affichage"] = "riche"
    if env is None:
        env = _installer_excepthook()
        _ETAT["affichage"] = "texte"
    _ETAT["environnement"] = env
    print("Aide aux erreurs activée (%s) : chaque erreur sera suivie "
          "d'une explication en français." % env)


def desactiver(silencieux=False):
    """Retire l'aide : les erreurs s'affichent à nouveau comme d'habitude."""
    while _ETAT["restaurer"]:
        fonction = _ETAT["restaurer"].pop()
        try:
            fonction()
        except Exception:
            pass
    if _ETAT["environnement"] and not silencieux:
        print("Aide aux erreurs désactivée.")
    _ETAT["environnement"] = None


def explique(erreur=None):
    """Explique la dernière erreur (ou l'exception donnée en argument)."""
    if erreur is None:
        erreur = getattr(sys, "last_exc", None) or getattr(sys, "last_value", None)
    if erreur is None:
        print("Aucune erreur récente à expliquer.")
        return
    tb = getattr(erreur, "__traceback__", None)
    if tb is None and erreur is getattr(sys, "last_value", None):
        tb = getattr(sys, "last_traceback", None)
    _expliquer(erreur, tb, force=True)


def activer_programme(*fichiers):
    """Mode programme : les erreurs viennent de fichiers (main.py) et non de cellules.
    Aucun crochet n'est installé : l'appelant demande l'explication avec explication()."""
    _ETAT["programme"] = True
    _ETAT["fichiers"].update(fichiers)
    _ETAT["affichage"] = "riche"


def explication(erreur, tb=None, secours=None):
    """L'encadré d'une erreur : {"html", "texte", "type", "titre", "generique", "code"}, ou None si l'analyse échoue.
    « generique » : l'aide ne connaît pas cette erreur, l'encadré ne dit que des généralités. L'appelant peut alors
    redemander l'encadré avec l'explication d'un autre outil : secours = {"pourquoi": [...], "faire": [...]}.
    Une erreur qui porte un attribut « conseil » s'explique elle-même : son message, puis ce conseil."""
    if tb is None:
        tb = getattr(erreur, "__traceback__", None)
    try:
        a = _analyser(erreur, tb)
        code = ((a["lieu"] or {}).get("code") or "").strip()
        conseil = getattr(erreur, "conseil", None)
        if conseil:
            a.update(faire=[conseil], pourquoi=[], bibliotheque=None, _generique=False)
        elif code.startswith("raise"):
            a["_generique"] = False  # l'élève lève lui-même cette erreur : il n'y a rien à lui apprendre
        if secours:
            a["pourquoi"] = secours["pourquoi"]
            a["faire"] = _uniques(secours["faire"] + a["faire"])
        else:
            _ETAT["nb"] += 1
        a["methode"] = _ETAT["nb"] <= _ETAT["methode"]
        _memoriser(erreur, a)
        return {"html": _vers_html(a), "texte": _vers_texte(a), "type": a["type"], "titre": a["titre"],
                "generique": a["_generique"], "code": code}
    except Exception:
        return None


def indices(dictionnaire=None, **autres):
    """Ajoute des indices propres à l'activité, utilisés quand un nom pose
    problème. Exemple : indices({"image": "image est créée à l'étape 1."})"""
    if dictionnaire:
        _INDICES.update(dictionnaire)
    _INDICES.update(autres)


def question_ia():
    """Affiche, pour la dernière erreur, une question prête à copier dans un
    assistant IA autorisé (le code et le message d'erreur, sans rien d'autre)."""
    d = _ETAT.get("derniere")
    if not d:
        print("Aucune erreur récente.")
        return
    print("Je débute en Python (niveau lycée). Voici mon code et le message "
          "d'erreur obtenu. Explique-moi en français, simplement, ce que "
          "signifie cette erreur et pourquoi elle se produit, puis donne-moi "
          "un indice pour la corriger, sans écrire toute la correction à ma "
          "place.\\n\\nCode :\\n\`\`\`python\\n%s\\n\`\`\`\\n\\nMessage d'erreur :\\n\`\`\`\\n%s\\n\`\`\`"
          % (d["code"].rstrip(), d["traceback"].rstrip()))


# ---------------------------------------------------------------------------
# Installation selon l'environnement
# ---------------------------------------------------------------------------

def _ipython():
    try:
        from IPython import get_ipython
        ip = get_ipython()
    except Exception:
        return None
    if ip is None or not hasattr(ip, "set_custom_exc"):
        return None
    return ip


def _installer_ipython(ip):
    def gestionnaire(shell, etype, evalue, tb, tb_offset=None):
        shell.showtraceback((etype, evalue, tb), tb_offset=tb_offset)
        _expliquer(evalue, tb)
        return None

    ip.set_custom_exc((Exception,), gestionnaire)
    _ETAT["restaurer"].append(lambda: ip.set_custom_exc((), None))

    actuel = ip.showsyntaxerror
    original = getattr(actuel, _MARQUE, actuel)

    def showsyntaxerror(*args, **kwargs):
        exc = sys.exc_info()[1]
        resultat = original(*args, **kwargs)
        if exc is None:
            exc = getattr(sys, "last_value", None)
        if isinstance(exc, SyntaxError):
            _expliquer(exc, None)
        return resultat

    setattr(showsyntaxerror, _MARQUE, original)
    ip.showsyntaxerror = showsyntaxerror

    def restaurer():
        try:
            del ip.showsyntaxerror
        except Exception:
            pass

    _ETAT["restaurer"].append(restaurer)
    if "google.colab" in sys.modules:
        return "Google Colab"
    if "pyodide" in sys.modules or sys.platform == "emscripten":
        return "JupyterLite"
    if type(ip).__name__ == "TerminalInteractiveShell":
        return "IPython"
    return "Jupyter"


def _installer_basthon():
    try:
        import basthon
        console = basthon.kernel._console
        for nom in ("formattraceback", "formatsyntaxerror"):
            getattr(console, nom)
    except Exception:
        return None
    for nom in ("formattraceback", "formatsyntaxerror"):
        actuel = getattr(console, nom)
        original = getattr(actuel, _MARQUE, actuel)

        def remplacement(e, _original=original):
            texte = _original(e)
            _expliquer(e, getattr(e, "__traceback__", None))
            return texte

        setattr(remplacement, _MARQUE, original)
        setattr(console, nom, remplacement)

        def restaurer(_nom=nom):
            try:
                delattr(console, _nom)
            except Exception:
                pass

        _ETAT["restaurer"].append(restaurer)
    return "Basthon / Capytale"


def _installer_excepthook():
    actuel = sys.excepthook
    precedent = getattr(actuel, _MARQUE, actuel)

    def crochet(etype, valeur, tb):
        precedent(etype, valeur, tb)
        _expliquer(valeur, tb)

    setattr(crochet, _MARQUE, precedent)
    sys.excepthook = crochet
    _ETAT["restaurer"].append(lambda: setattr(sys, "excepthook", precedent))
    return "console Python"


# ---------------------------------------------------------------------------
# Explication : analyse puis affichage
# ---------------------------------------------------------------------------

def _expliquer(exc, tb, force=False):
    # une même erreur peut passer par deux chemins (IPython) : on ne l'explique qu'une fois
    if not force and exc is _ETAT.get("dernier_exc"):
        return
    _ETAT["dernier_exc"] = exc
    try:
        a = _analyser(exc, tb)
        _ETAT["nb"] += 1
        a["methode"] = _ETAT["nb"] <= _ETAT["methode"]
        _memoriser(exc, a)
        _afficher(a)
    except Exception as interne:
        try:
            print("(aide_erreurs : pas d'explication disponible pour cette erreur, "
                  "%s : %s)" % (type(interne).__name__, interne))
        except Exception:
            pass


def _memoriser(exc, a):
    try:
        lignes = linecache.getlines(a.get("_fichier") or "")
        code = "".join(lignes) if lignes else (a["lieu"] or {}).get("code", "")
        pile = traceback.extract_tb(exc.__traceback__) if exc.__traceback__ else []
        debut = 0
        for i, fs in enumerate(pile):
            if not _est_bibliotheque(fs.filename):
                debut = i
                break
        pile = pile[debut:]
        tb_texte = ("Traceback (most recent call last):\\n" if pile else "") + \\
            "".join(traceback.format_list(pile)) + \\
            "".join(traceback.format_exception_only(type(exc), exc))
    except Exception:
        code, tb_texte = "", a["message"]
    _ETAT["derniere"] = {"code": code, "traceback": tb_texte}


def _afficher(a):
    texte = _vers_texte(a)
    riche = _ETAT["affichage"] == "riche" or (
        _ETAT["affichage"] is None and (_ipython() is not None or "basthon" in sys.modules))
    if riche and _ETAT["html"]:
        try:
            from IPython.display import display
            display({"text/plain": texte, "text/html": _vers_html(a)}, raw=True)
            return
        except Exception:
            pass
    print(texte)


class _Contexte(object):
    """Ce que l'on sait de l'erreur, et ce que l'on va en dire."""

    def __init__(self, exc):
        self.exc = exc
        self.type = type(exc).__name__
        if isinstance(exc, SyntaxError):
            self.msg = exc.msg or ""
        else:
            self.msg = str(exc)
        self.titre = "une erreur pendant l'exécution"
        self.pourquoi = []
        self.faire = []
        self.indice = None
        self.lieu = None
        self.appel = None
        self.bibliotheque = None
        self.frame = None
        self.ligne = ""
        self.noms = []
        self.fichier = None
        self.traduction = None
        self.sans_suggestion = False
        self.variables_forcees = []
        self.generique = False  # vrai si aucune explication propre à cette erreur n'a été trouvée

    # recherche de valeurs dans le programme
    def trouver(self, nom):
        f = self.frame
        if f is not None:
            try:
                if nom in f.f_locals:
                    return True, f.f_locals[nom]
            except Exception:
                pass
            if nom in f.f_globals:
                return True, f.f_globals[nom]
        else:
            principal = sys.modules.get("__main__")
            if principal is not None and nom in vars(principal):
                return True, vars(principal)[nom]
        if hasattr(builtins, nom):
            return True, getattr(builtins, nom)
        return False, None

    def valeurs(self):
        res = []
        for nom in self.noms:
            ok, v = self.trouver(nom)
            if ok:
                res.append((nom, v))
        return res

    def tableaux(self):
        return [(n, v) for n, v in self.valeurs() if _est_tableau(v)]

    def espace_de_noms(self):
        noms = set()
        f = self.frame
        if f is not None:
            try:
                noms.update(f.f_locals.keys())
            except Exception:
                pass
            noms.update(f.f_globals.keys())
        else:
            principal = sys.modules.get("__main__")
            if principal is not None:
                noms.update(vars(principal).keys())
        noms.update(n for n in dir(builtins) if not n.startswith("_"))
        return [n for n in noms if not n.startswith("_") and n not in ("In", "Out")]

    def noms_proches(self, nom):
        candidats = [n for n in self.espace_de_noms() if n != nom]
        exacts = [n for n in candidats if n.lower() == nom.lower()]
        proches = difflib.get_close_matches(nom, candidats, n=3, cutoff=0.75)
        return _uniques(exacts + proches)[:3]


def _analyser(exc, tb):
    c = _Contexte(exc)
    _localiser(c, exc, tb)
    gestionnaire = _choisir(exc)
    gestionnaire(c)
    if isinstance(exc, (NameError, AttributeError, ImportError, SyntaxError, FileNotFoundError)):
        c.bibliotheque = None
    a_traduire = _derniere_ligne(exc, sans_type=True)
    if c.sans_suggestion:
        a_traduire = re.sub(r"\\.? Did you mean: .*$", "", a_traduire)
    a = {
        "type": c.type,
        "titre": c.titre,
        "message": _derniere_ligne(exc),
        "traduction": c.traduction or _traduire(a_traduire),
        "lieu": c.lieu,
        "appel": c.appel,
        "bibliotheque": c.bibliotheque,
        "pourquoi": c.pourquoi,
        "faire": _uniques(c.faire),
        "variables": _variables_a_montrer(c),
        "indice": c.indice,
        "_fichier": c.fichier,
        "_generique": c.generique,
    }
    return a


def _derniere_ligne(exc, sans_type=False):
    try:
        # avec la pile d'appels, Python calcule aussi sa suggestion (« Did you mean »)
        lignes = traceback.format_exception(type(exc), exc, exc.__traceback__)
        derniere = [l for l in "".join(lignes).splitlines() if l.strip()][-1].strip()
    except Exception:
        derniere = "%s: %s" % (type(exc).__name__, exc)
    if sans_type:
        m = re.match(r"^[A-Za-z_][\\w.]*(?::\\s?(.*))?$", derniere, re.DOTALL)
        if m:
            return (m.group(1) or "").strip()
        m = re.match(r"^[A-Za-z_][\\w.]*:\\s(.*)$", derniere, re.DOTALL)
        if m:
            return m.group(1).strip()
    return derniere


# ---------------------------------------------------------------------------
# Où l'erreur a-t-elle eu lieu ?
# ---------------------------------------------------------------------------

def _est_cellule(fichier):
    return ((fichier.startswith("<") and not fichier.startswith("<frozen"))
            or "ipykernel_" in fichier or "ipython-input-" in fichier)


def _est_bibliotheque(fichier):
    if _ETAT["programme"]:
        # mode programme : seuls les fichiers de l'élève sont à lui (la salle des machines est dans /salle)
        return fichier not in _ETAT["fichiers"]
    if fichier.startswith("<frozen"):
        return True
    if _est_cellule(fichier):
        return False
    if fichier.endswith((".pyx", ".pxd")) or not os.path.isabs(fichier):
        return True
    n = fichier.replace("\\\\", "/")
    if _ICI and os.path.abspath(fichier) == _ICI:
        return True
    if "site-packages" in n or "dist-packages" in n or "/lib/python3" in n:
        return True
    for prefixe in (sys.prefix, sys.base_prefix, getattr(sys, "exec_prefix", "")):
        if prefixe and n.startswith(prefixe.replace("\\\\", "/") + "/lib"):
            return True
    return False


_INTERNES = {"IPython", "ipykernel", "basthon", "pyodide", "_pyodide", "asyncio", "runpy",
             "codeop", "traceback", "linecache", "importlib", "aide_erreurs", "pyodide_kernel"}


def _nom_bibliotheque(frame):
    try:
        module = frame.f_globals.get("__name__", "") or ""
    except Exception:
        module = ""
    racine = module.split(".")[0]
    if not racine or racine in _INTERNES:
        return None
    return {"PIL": "PIL (Pillow)", "cv2": "OpenCV", "salle": "de la salle des machines"}.get(racine, racine)


def _etiquette(fichier):
    if _ETAT["programme"] and fichier == "<console>":
        return "console"
    ip = _ipython()
    if ip is not None:
        try:
            d = ip.compile.format_code_name(fichier)
            if d:
                m = re.search(r"\\d+", d[1])
                return "cellule [%s]" % m.group(0) if m else "cellule"
        except Exception:
            pass
    m = re.match(r"<basthon-input-(\\d+)-", fichier)
    if m:
        return "cellule [%s]" % m.group(1)
    if _est_cellule(fichier):
        return "cellule"
    return "fichier %s" % os.path.basename(fichier)


def _ligne_source(fichier, numero, secours=""):
    try:
        ligne = linecache.getline(fichier, numero)
    except Exception:
        ligne = ""
    ligne = ligne.rstrip("\\n").rstrip("\\r")
    return ligne if ligne.strip() else (secours or "")


def _localiser(c, exc, tb):
    if isinstance(exc, SyntaxError):
        texte = (exc.text or "").rstrip("\\n")
        if exc.filename and exc.lineno and not texte:
            texte = _ligne_source(exc.filename, exc.lineno)
        col = (exc.offset - 1) if exc.offset else None
        fin = getattr(exc, "end_offset", None)
        fin = (fin - 1) if fin else None
        if col is not None and (fin is None or fin <= col or getattr(exc, "end_lineno", exc.lineno) != exc.lineno):
            fin = col + 1
        if col is not None and texte:
            col = max(0, min(col, len(texte)))
            fin = max(col + 1, min(fin, len(texte) + 1))
        c.lieu = {"ou": _etiquette(exc.filename or "<cellule>"), "ligne": exc.lineno,
                  "code": texte, "col": col, "fin": fin, "fonction": None}
        c.ligne = texte
        c.fichier = exc.filename
        return
    if tb is None:
        return
    cadres = []
    try:
        paires = list(traceback.walk_tb(tb))
        resumes = traceback.extract_tb(tb)
    except Exception:
        return
    for (frame, numero), fs in zip(paires, resumes):
        fichier = frame.f_code.co_filename
        try:
            fourni = bool(frame.f_globals.get("__aide_erreurs_bibliotheque__"))
        except Exception:
            fourni = False
        cadres.append({
            "frame": frame, "fs": fs, "fichier": fichier, "ligne": fs.lineno,
            "fonction": frame.f_code.co_name,
            # un module fourni avec l'activité peut se déclarer « bibliothèque » :
            # l'explication montre alors la ligne de l'élève qui l'a appelé
            "biblio": _est_bibliotheque(fichier) or fourni,
        })
    if not cadres:
        return
    utiles = [k for k in cadres if not k["biblio"]]
    lieu = utiles[-1] if utiles else cadres[-1]
    dernier = cadres[-1]
    if dernier is not lieu and dernier["biblio"]:
        c.bibliotheque = _nom_bibliotheque(dernier["frame"])
    c.frame = lieu["frame"]
    c.fichier = lieu["fichier"]
    c.lieu = _decrire_cadre(lieu)
    c.ligne = c.lieu["code"]
    c.noms = _noms_de_la_ligne(c.ligne)
    if lieu["fonction"] != "<module>" and len(utiles) >= 2 and utiles[0] is not lieu:
        c.appel = _decrire_cadre(utiles[0])


def _decrire_cadre(k):
    fs = k["fs"]
    code = _ligne_source(k["fichier"], k["ligne"], getattr(fs, "line", "") or "")
    col = getattr(fs, "colno", None)
    fin = getattr(fs, "end_colno", None)
    if getattr(fs, "end_lineno", fs.lineno) != fs.lineno:
        fin = len(code)
    if col is None or fin is None or not (0 <= col < fin <= len(code)):
        col = fin = None
    elif code[:col].strip() == "" and code[fin:].strip() == "":
        col = fin = None  # toute la ligne : inutile de souligner
    fonction = None if k["fonction"] == "<module>" else k["fonction"]
    return {"ou": _etiquette(k["fichier"]), "ligne": k["ligne"], "code": code,
            "col": col, "fin": fin, "fonction": fonction}


_RE_NOM = re.compile(r"(?<![\\w.])([A-Za-z_]\\w*)")


def _noms_de_la_ligne(code):
    if not code:
        return []
    texte = re.sub(r"(\\"[^\\"\\n]*\\"|'[^'\\n]*')", "''", code)
    texte = texte.split("#", 1)[0]
    noms = []
    for m in _RE_NOM.finditer(texte):
        nom = m.group(1)
        if keyword.iskeyword(nom) or nom in noms or nom in ("True", "False", "None"):
            continue
        avant = texte[:m.start()]
        apres = texte[m.end():]
        if re.match(r"\\s*=(?!=)", apres):
            continue
        if re.search(r"\\b(def|class|import|as|from)\\s+$", avant):
            continue
        if re.search(r"\\bfor\\s+[\\w\\s,]*$", avant) and re.match(r"[\\w\\s,]*\\bin\\b", apres):
            continue
        noms.append(nom)
    return noms


def _variables_a_montrer(c):
    res = []
    for nom, v in c.valeurs():
        if type(v).__name__ == "module":
            continue
        if hasattr(builtins, nom) and (callable(v) or getattr(builtins, nom) is v):
            continue
        if isinstance(v, type) and getattr(v, "__module__", "") != "__main__":
            continue
        res.append((nom, _decrire(v)))
        if len(res) >= 6:
            break
    return res


# ---------------------------------------------------------------------------
# Description des valeurs
# ---------------------------------------------------------------------------

def _est_tableau(v):
    t = type(v)
    return t.__name__ == "ndarray" and t.__module__ == "numpy"


def _est_image_pil(v):
    try:
        mods = [k.__module__ for k in type(v).__mro__]
    except Exception:
        return False
    return any(m.startswith("PIL.") for m in mods) and hasattr(v, "size") and hasattr(v, "mode")


def _court(s, n=60):
    s = str(s)
    return s if len(s) <= n else s[:n - 1] + "…"


def _num(x):
    try:
        if float(x) == int(x):
            return str(int(x))
    except Exception:
        pass
    try:
        return "%.4g" % x
    except Exception:
        return str(x)


def _pluriel(n, mot, pluriel=None):
    return "%d %s" % (n, mot if n <= 1 else (pluriel or mot + "s"))


def _signature(f):
    try:
        import inspect
        return str(inspect.signature(f))
    except Exception:
        return "(...)"


def _decrire_tableau(a):
    forme = tuple(a.shape)
    txt = "tableau numpy de forme %s" % (forme,)
    if a.ndim == 3 and forme[2] in (3, 4):
        txt += " (image de %d lignes × %d colonnes × %d couleurs)" % forme
    elif a.ndim == 2:
        txt += " (%d lignes × %d colonnes : une valeur par pixel)" % forme
    elif a.ndim == 1:
        txt += " (%s)" % _pluriel(forme[0], "valeur")
    txt += ", type %s" % a.dtype
    try:
        if a.size and a.dtype.kind == "b":
            txt += ", %s à True" % _pluriel(int(a.sum()), "case")
        elif a.size and a.dtype.kind in "iuf":
            mn, mx = a.min(), a.max()
            if mn != mn or mx != mx:
                txt += ", contient des valeurs non définies (nan)"
            else:
                txt += ", valeurs de %s à %s" % (_num(mn), _num(mx))
        elif not a.size:
            txt += ", vide"
    except Exception:
        pass
    return txt


def _decrire(v):
    t = type(v)
    try:
        if v is None:
            return "None (rien : aucune valeur)"
        if isinstance(v, bool):
            return "%r (booléen)" % v
        if isinstance(v, int):
            return "%r (nombre entier)" % v
        if isinstance(v, float):
            return "%r (nombre à virgule)" % v
        if isinstance(v, str):
            return "texte %s (%s)" % (_court(repr(v)), _pluriel(len(v), "caractère"))
        if _est_tableau(v):
            return _decrire_tableau(v)
        if t.__module__ == "numpy" and hasattr(v, "dtype") and hasattr(v, "item"):
            return "%s (nombre numpy de type %s)" % (_num(v.item()), v.dtype)
        if _est_image_pil(v):
            return ("image PIL de %d × %d pixels (largeur × hauteur), mode %s ; "
                    "ce n'est pas un tableau numpy" % (v.size[0], v.size[1], v.mode))
        if isinstance(v, list):
            return "liste de %s : %s" % (_pluriel(len(v), "élément"), _court(repr(v)))
        if isinstance(v, tuple):
            return "tuple de %s : %s" % (_pluriel(len(v), "élément"), _court(repr(v)))
        if isinstance(v, dict):
            return "dictionnaire de %s : %s" % (_pluriel(len(v), "clé"), _court(repr(list(v.keys()))))
        if isinstance(v, (set, frozenset)):
            return "ensemble de %s" % _pluriel(len(v), "élément")
        if isinstance(v, range):
            return "intervalle %r (%s)" % (v, _pluriel(len(v), "valeur"))
        if hasattr(v, "__code__"):
            return "fonction %s%s" % (v.__name__, _signature(v))
        if isinstance(v, type):
            return "type (classe) %s" % v.__name__
        if callable(v):
            return "fonction %s" % getattr(v, "__name__", t.__name__)
        return "objet de type %s : %s" % (t.__name__, _court(repr(v)))
    except Exception:
        return "objet de type %s" % t.__name__


_TYPES_FR = {
    "int": "un nombre entier (int)",
    "float": "un nombre à virgule (float)",
    "complex": "un nombre complexe",
    "str": "un texte (str)",
    "bool": "un booléen (True ou False)",
    "list": "une liste (list)",
    "tuple": "un tuple (suite de valeurs non modifiable)",
    "dict": "un dictionnaire (dict)",
    "set": "un ensemble (set)",
    "NoneType": "None (rien, aucune valeur)",
    "function": "une fonction",
    "builtin_function_or_method": "une fonction",
    "method": "une méthode",
    "module": "un module",
    "type": "un type (une classe)",
    "range": "un intervalle (range)",
    "ndarray": "un tableau numpy",
    "numpy.ndarray": "un tableau numpy",
}


def _type_fr(nom):
    nom = nom.strip("'\\"")
    if nom in _TYPES_FR:
        return _TYPES_FR[nom]
    court = nom.split(".")[-1]
    if court in _TYPES_FR:
        return _TYPES_FR[court]
    if court == "Image" or court.endswith("ImageFile"):
        return "une image PIL"
    if re.match(r"(numpy\\.)?(u?int\\d+|float\\d+|bool_?)$", nom):
        return "un nombre numpy (%s)" % court
    return "un objet de type %s" % nom


# ---------------------------------------------------------------------------
# Traduction des messages de Python
# ---------------------------------------------------------------------------

def _bornes(m):
    n = int(m.group("n"))
    return "l'indice %s est en dehors du tableau sur l'axe %s (taille %d : indices de 0 à %d)" % (
        m.group("i"), m.group("ax"), n, n - 1)


_TRADUCTIONS = [
    (r"name '(\\w+)' is not defined", r"le nom « \\1 » n'est pas défini"),
    (r"Did you mean: '([^']+)'\\?", r"Vouliez-vous dire « \\1 » ?"),
    (r"Did you mean: ([\\w.]+)\\?", r"Vouliez-vous dire « \\1 » ?"),
    (r"Did you forget to import '(\\w+)'\\?", r"Avez-vous oublié d'importer « \\1 » ?"),
    (r"Or did you forget to import '(\\w+)'\\?", r"Ou avez-vous oublié d'importer « \\1 » ?"),
    (r"cannot access local variable '(\\w+)' where it is not associated with a value",
     r"impossible d'utiliser la variable locale « \\1 » : elle n'a pas encore reçu de valeur"),
    (r"local variable '(\\w+)' referenced before assignment",
     r"la variable locale « \\1 » est utilisée avant d'avoir reçu une valeur"),
    (r"module '([\\w.]+)' has no attribute '(\\w+)'", r"le module « \\1 » n'a pas d'attribut « \\2 »"),
    (r"'([\\w.]+)' object has no attribute '(\\w+)'",
     r"un objet de type « \\1 » n'a pas d'attribut (ni de méthode) « \\2 »"),
    (r"unsupported operand type\\(s\\) for (.+?): '([\\w.]+)' and '([\\w.]+)'",
     r"opération « \\1 » impossible entre « \\2 » et « \\3 »"),
    (r"bad operand type for unary (.+?): '([\\w.]+)'", r"opération « \\1 » impossible sur « \\2 »"),
    (r'can only concatenate str \\(not "([\\w.]+)"\\) to str',
     r"on ne peut coller (+) à un texte que du texte, pas « \\1 »"),
    (r'can only concatenate list \\(not "([\\w.]+)"\\) to list',
     r"on ne peut coller (+) à une liste qu'une autre liste, pas « \\1 »"),
    (r"'([\\w.]+)' object is not callable",
     r"un objet de type « \\1 » n'est pas une fonction : on ne peut pas l'appeler avec des parenthèses"),
    (r"'([\\w.]+)' object is not subscriptable",
     r"un objet de type « \\1 » ne contient pas d'éléments accessibles avec des crochets [ ]"),
    (r"'([\\w.]+)' object does not support item assignment",
     r"on ne peut pas modifier un élément d'un objet de type « \\1 »"),
    (r"'([\\w.]+)' object is not iterable",
     r"on ne peut pas parcourir un objet de type « \\1 » (avec for, list(), etc.)"),
    (r"argument of type '([\\w.]+)' is not iterable",
     r"on ne peut pas chercher dans un objet de type « \\1 » (avec in)"),
    (r"object of type '([\\w.]+)' has no len\\(\\)", r"un objet de type « \\1 » n'a pas de longueur (len)"),
    (r"([\\w.]+)\\(\\) missing (\\d+) required positional arguments?: (.+)",
     r"il manque \\2 argument(s) obligatoire(s) à « \\1 » : \\3"),
    (r"([\\w.]+)\\(\\) takes (\\d+) positional arguments? but (\\d+) (?:were|was) given",
     r"« \\1 » accepte \\2 argument(s) mais en a reçu \\3"),
    (r"([\\w.]+)\\(\\) takes from (\\d+) to (\\d+) positional arguments but (\\d+) were given",
     r"« \\1 » accepte de \\2 à \\3 arguments mais en a reçu \\4"),
    (r"([\\w.]+)\\(\\) got an unexpected keyword argument '(\\w+)'",
     r"« \\1 » n'a pas de paramètre nommé « \\2 »"),
    (r"([\\w.]+)\\(\\) got multiple values for argument '(\\w+)'",
     r"« \\1 » a reçu deux valeurs pour le paramètre « \\2 »"),
    (r"operands could not be broadcast together with remapped shapes.*",
     r"impossible de combiner case par case des tableaux de formes incompatibles"),
    (r"operands could not be broadcast together with shapes (.+?)\\s*$",
     r"impossible de combiner case par case des tableaux de formes \\1"),
    (r"could not broadcast input array from shape (\\(.*?\\)) into shape (\\(.*?\\))",
     r"impossible de copier un tableau de forme \\1 dans une zone de forme \\2"),
    (r"shape mismatch: value array of shape (\\(.*?\\)) could not be broadcast to indexing result of shape (\\(.*?\\))",
     r"formes incompatibles : impossible de ranger un tableau de forme \\1 dans une sélection de forme \\2"),
    (r"index (?P<i>-?\\d+) is out of bounds for axis (?P<ax>\\d+) with size (?P<n>\\d+)", _bornes),
    (r"too many indices for array: array is (\\d+)-dimensional, but (\\d+) were indexed",
     r"trop d'indices : le tableau a \\1 dimension(s) mais \\2 indices ont été donnés"),
    (r"boolean index did not match indexed array along (?:axis|dimension) (\\d+); (?:size of axis|dimension) is (\\d+) but (?:size of corresponding boolean axis|corresponding boolean dimension) is (\\d+)",
     r"le masque ne correspond pas au tableau sur l'axe \\1 : taille \\2 pour le tableau, \\3 pour le masque"),
    (r"list index out of range", r"indice en dehors de la liste"),
    (r"list assignment index out of range", r"indice en dehors de la liste (affectation)"),
    (r"tuple index out of range", r"indice en dehors du tuple"),
    (r"string index out of range", r"indice en dehors du texte"),
    (r"(list|tuple) indices must be integers or slices, not (\\w+)",
     r"les indices d'une \\1 doivent être des entiers (ou des tranches), pas « \\2 »"),
    (r"string indices must be integers.*", r"les indices d'un texte doivent être des entiers"),
    (r"slice indices must be integers or None or have an __index__ method",
     r"les bornes d'une tranche doivent être des entiers"),
    (r"only integers, slices \\(\`:\`\\), ellipsis \\(\`\\.\\.\\.\`\\), numpy\\.newaxis \\(\`None\`\\) and integer or boolean arrays are valid indices",
     r"seuls des entiers, des tranches (:) ou des tableaux d'entiers ou de booléens peuvent servir d'indices"),
    (r"arrays used as indices must be of integer \\(or boolean\\) type",
     r"les tableaux servant d'indices doivent contenir des entiers (ou des booléens)"),
    (r"only integer scalar arrays can be converted to a scalar index",
     r"seul un entier peut servir d'indice"),
    (r"'(\\w+)' object cannot be interpreted as an integer",
     r"un objet de type « \\1 » ne peut pas être utilisé comme nombre entier"),
    (r"too many values to unpack \\(expected (\\d+), got (\\d+)\\)",
     r"trop de valeurs à répartir : \\1 attendue(s), \\2 obtenue(s)"),
    (r"too many values to unpack \\(expected (\\d+)\\)", r"trop de valeurs à répartir : \\1 attendue(s)"),
    (r"not enough values to unpack \\(expected (\\d+), got (\\d+)\\)",
     r"pas assez de valeurs à répartir : \\1 attendue(s), \\2 obtenue(s)"),
    (r"cannot unpack non-iterable (\\w+) object", r"impossible de répartir un objet de type « \\1 »"),
    (r"invalid literal for int\\(\\) with base 10: (.+)", r"impossible de convertir \\1 en nombre entier"),
    (r"could not convert string to float: (.+)", r"impossible de convertir le texte \\1 en nombre à virgule"),
    (r"math domain error", r"valeur en dehors du domaine de définition de la fonction mathématique"),
    (r"math range error", r"résultat trop grand pour être représenté"),
    (r"^(?:float )?division by zero$", r"division par zéro"),
    (r"integer (?:division or )?modulo by zero", r"division par zéro"),
    (r"integer division by zero", r"division par zéro"),
    (r"The truth value of an array with more than one element is ambiguous.*",
     r"la valeur vraie ou fausse d'un tableau de plusieurs éléments est ambiguë (utiliser a.any() ou a.all())"),
    (r"setting an array element with a sequence.*", r"on essaie de ranger plusieurs valeurs dans une seule case du tableau"),
    (r"cannot reshape array of size (\\d+) into shape (.+)",
     r"impossible de réorganiser un tableau de \\1 valeurs en forme \\2"),
    (r"\\[Errno 2\\] No such file or directory: (.+)", r"fichier ou dossier introuvable : \\1"),
    (r"\\[Errno 13\\] Permission denied: (.+)", r"permission refusée : \\1"),
    (r"\\[Errno 21\\] Is a directory: (.+)", r"c'est un dossier, pas un fichier : \\1"),
    (r"No module named '([\\w.]+)'", r"aucun module nommé « \\1 »"),
    (r"cannot import name '(\\w+)' from '([\\w.]+)'(?: \\(.*?\\))?", r"impossible d'importer « \\1 » depuis « \\2 »"),
    (r"Cannot cast ufunc '(\\w+)' output from dtype\\('(\\w+)'\\) to dtype\\('(\\w+)'\\) with casting rule 'same_kind'",
     r"impossible de ranger le résultat de « \\1 » (type \\2) dans un tableau de type \\3"),
    (r"Cannot handle this data type: (.+)", r"type de données non accepté pour une image : \\1"),
    (r"Python integer (-?\\d+) out of bounds for (\\w+)", r"l'entier \\1 ne tient pas dans le type \\2"),
    (r"lam < 0 or lam is NaN|lam < 0 or lam contains NaNs|lam < 0",
     r"la moyenne donnée à la loi de Poisson est négative ou non définie"),
    (r"Invalid shape (\\(.*?\\)) for image data", r"forme \\1 invalide pour une image"),
    (r"x and y must have same first dimension, but have shapes (\\(.*?\\)) and (\\(.*?\\))",
     r"x et y doivent avoir la même longueur, mais ont les formes \\1 et \\2"),
    (r"cannot identify image file (.+)", r"fichier image non reconnu : \\1"),
    (r"cannot write mode (\\w+) as (\\w+)", r"impossible d'enregistrer une image en mode \\1 au format \\2"),
    (r"unknown file extension: (.*)", r"extension de fichier inconnue : \\1"),
    (r"images do not match", r"les images n'ont pas la même taille ou le même mode"),
    (r"maximum recursion depth exceeded.*", r"nombre maximal d'appels imbriqués dépassé"),
    (r"unhashable type: '(\\w+)'", r"un objet de type « \\1 » ne peut pas servir de clé"),
    (r"'([<>=!]=?)' not supported between instances of '([\\w.]+)' and '([\\w.]+)'",
     r"comparaison « \\1 » impossible entre « \\2 » et « \\3 »"),
    (r"can't multiply sequence by non-int of type '(\\w+)'",
     r"on ne peut pas multiplier une liste (ou un texte) par « \\1 »"),
    (r"only (?:length-1|0-dimensional) arrays can be converted to Python scalars",
     r"seul un tableau d'une seule valeur peut être converti en nombre"),
    (r"zero-size array to reduction operation (\\w+) which has no identity",
     r"opération « \\1 » impossible sur un tableau vide"),
    (r"(\\w+)\\(\\) (?:arg|iterable argument) is an? empty sequence|(\\w+)\\(\\) iterable argument is empty",
     r"la séquence donnée est vide"),
    (r"empty range (?:for|in) randrange.*", r"intervalle vide pour le tirage au hasard"),
    (r"invalid syntax\\. Perhaps you forgot a comma\\?", r"syntaxe invalide. Une virgule oubliée ?"),
    (r"invalid syntax\\. Maybe you meant '==' or ':=' instead of '='\\?",
     r"syntaxe invalide. Vouliez-vous écrire == à la place de = ?"),
    (r"cannot assign to (.+?)(?: here)?\\. Maybe you meant '==' instead of '='\\?",
     r"impossible de donner une valeur à « \\1 ». Vouliez-vous écrire == à la place de = ?"),
    (r"cannot assign to (.+)", r"impossible de donner une valeur à « \\1 »"),
    (r"^invalid syntax$", r"syntaxe invalide"),
    (r"expected ':'", r"deux-points « : » attendus"),
    (r"'(.)' was never closed", r"« \\1 » ouvert mais jamais refermé"),
    (r"unmatched '(.)'", r"« \\1 » fermant sans ouvrant correspondant"),
    (r"closing parenthesis '(.)' does not match opening parenthesis '(.)'.*",
     r"« \\1 » ne correspond pas à « \\2 » ouvert avant"),
    (r"unterminated triple-quoted string literal.*", r"texte entre triples guillemets jamais refermé"),
    (r"unterminated string literal.*", r"texte jamais refermé : il manque le guillemet de fin"),
    (r"invalid character '(.)' \\((U\\+[0-9A-Fa-f]+)\\)", r"caractère invalide « \\1 » (\\2)"),
    (r"invalid non-printable character (U\\+[0-9A-Fa-f]+)", r"caractère invisible invalide (\\1)"),
    (r"invalid decimal literal", r"nombre mal écrit"),
    (r"invalid digit '(\\d)' in octal literal", r"nombre mal écrit (zéro au début)"),
    (r"leading zeros in decimal integer literals are not permitted.*",
     r"un nombre entier ne peut pas commencer par 0"),
    (r"expected an indented block after (.+?) on line (\\d+)",
     r"bloc décalé (indenté) attendu après la ligne \\2"),
    (r"expected an indented block", r"bloc décalé (indenté) attendu"),
    (r"unexpected indent", r"décalage (indentation) inattendu"),
    (r"unindent does not match any outer indentation level",
     r"le retrait ne correspond à aucun niveau de décalage précédent"),
    (r"inconsistent use of tabs and spaces in indentation",
     r"mélange de tabulations et d'espaces dans le décalage"),
    (r"Missing parentheses in call to 'print'.*", r"parenthèses manquantes dans l'appel à print"),
    (r"incomplete input", r"code incomplet"),
    (r"unexpected EOF while parsing", r"fin du code inattendue"),
    (r"'return' outside function", r"« return » en dehors d'une fonction"),
    (r"positional argument follows keyword argument",
     r"un argument sans nom est placé après un argument nommé"),
]


def _traduire(message):
    if not message:
        return None
    resultat = message
    change = False
    for motif, remplacement in _TRADUCTIONS:
        try:
            nouveau, n = re.subn(motif, remplacement, resultat)
        except Exception:
            continue
        if n:
            resultat = nouveau
            change = True
    return resultat if change else None


# ---------------------------------------------------------------------------
# Les explications, type d'erreur par type d'erreur
# ---------------------------------------------------------------------------

_GESTIONNAIRES = []


def _pour(*types):
    def decorer(f):
        _GESTIONNAIRES.append((types, f))
        return f
    return decorer


def _choisir(exc):
    t = type(exc)
    if t.__name__ == "error" and t.__module__.startswith("cv2"):
        return _h_opencv
    noms_mro = [k.__name__ for k in t.__mro__]
    for types, f in _GESTIONNAIRES:
        for k in types:
            if isinstance(k, str):
                if k in noms_mro:
                    return f
            elif isinstance(exc, k):
                return f
    return _h_generique


def _re(motif, texte, groupe=1):
    m = re.search(motif, texte or "")
    return m.group(groupe) if m else None


_MODULES_COURANTS = {
    "np": ("numpy", "import numpy as np"),
    "numpy": ("numpy", "import numpy"),
    "plt": ("matplotlib (graphiques)", "import matplotlib.pyplot as plt"),
    "pd": ("pandas", "import pandas as pd"),
    "Image": ("PIL (images)", "from PIL import Image"),
    "cv2": ("OpenCV", "import cv2"),
    "math": ("math", "import math"),
    "random": ("random (hasard)", "import random"),
    "time": ("time", "import time"),
    "os": ("os", "import os"),
    "sqrt": ("math", "from math import sqrt"),
    "pi": ("math", "from math import pi"),
    "randint": ("random", "from random import randint"),
}

_FONCTIONS_PYTHON = {"max", "min", "sum", "len", "list", "str", "int", "float", "print",
                     "input", "round", "range", "type", "abs", "pow", "dict", "set",
                     "tuple", "sorted", "map", "filter", "id", "open", "format", "next"}


@_pour(UnboundLocalError)
def _h_unbound(c):
    nom = _re(r"'(\\w+)'", c.msg) or "?"
    c.titre = "une variable locale utilisée avant d'avoir une valeur"
    c.pourquoi.append(
        "La variable \`%s\` reçoit une valeur (avec \`=\`) quelque part dans cette fonction. "
        "Python la considère donc comme une variable locale, propre à la fonction, du début "
        "à la fin de celle-ci. Or, à cette ligne, elle n'a pas encore reçu de valeur. Une "
        "variable du même nom créée en dehors de la fonction n'est pas utilisée." % nom)
    c.faire.append("Donner une valeur à \`%s\` au début de la fonction, avant de l'utiliser." % nom)
    c.faire.append("Ou bien transmettre la valeur à la fonction comme paramètre : "
                   "\`def ma_fonction(%s):\`, puis l'appeler avec \`ma_fonction(valeur)\`." % nom)


@_pour(NameError)
def _h_nom(c):
    nom = getattr(c.exc, "name", None) or _re(r"name '(\\w+)' is not defined", c.msg) or "?"
    c.titre = "un nom que Python ne connaît pas"
    c.pourquoi.append(
        "Au moment d'exécuter cette ligne, Python ne connaît aucune variable, fonction ou "
        "module nommé \`%s\`. Un nom n'existe qu'après avoir été créé par une instruction "
        "déjà exécutée : une affectation (\`%s = ...\`), une définition (\`def %s(...):\`) "
        "ou une importation (\`import %s\`)." % (nom, nom, nom, nom))
    # si l'activité connaît ce nom, c'est presque toujours une cellule non exécutée :
    # inutile de proposer un nom voisin (par exemple le module Image pour image)
    proches = [] if nom in _INDICES else c.noms_proches(nom)
    if nom in _MODULES_COURANTS:
        module, ligne = _MODULES_COURANTS[nom]
        c.pourquoi.append(
            "\`%s\` désigne habituellement le module %s. Un module doit être importé avant "
            "d'être utilisé, avec la ligne \`%s\`." % (nom, module, ligne))
        c.faire.append(_dans(
            "Exécuter la cellule qui contient \`%s\` (en général la première du "
            "notebook), ou ajouter cette ligne au début de la cellule." % ligne,
            "Ajouter la ligne \`%s\` au début du programme." % ligne))
    if proches:
        liste = " ou ".join("\`%s\`" % p for p in proches)
        c.pourquoi.append(
            "Un nom très proche existe : %s. C'est peut-être une faute de frappe. "
            "Python distingue les majuscules des minuscules : \`Image\` et \`image\` sont "
            "deux noms différents." % liste)
        c.faire.append("S'il s'agit d'une faute de frappe, écrire %s à la place de \`%s\`."
                       % (liste, nom))
        c.faire.append(_dans("Sinon, retrouver la cellule qui crée \`%s\` et l'exécuter." % nom,
                             "Sinon, vérifier que la ligne qui crée \`%s\` est bien au-dessus de "
                             "celle-ci." % nom))
    elif nom not in _MODULES_COURANTS:
        c.pourquoi.append(_dans(
            "Dans un notebook, ce qui compte n'est pas l'ordre des cellules sur la page, "
            "mais l'ordre dans lequel elles ont été exécutées. Si la cellule qui crée ce nom "
            "n'a pas encore été exécutée, ou si le noyau a été redémarré (ce qui efface toutes "
            "les variables), le nom n'existe pas.",
            "Un programme s'exécute de haut en bas : le nom doit être créé par une ligne "
            "située plus haut que celle qui l'utilise. Une variable créée dans une fonction "
            "n'existe que dans cette fonction."))
        if nom in _INDICES:
            c.faire.append(_dans("Exécuter la cellule qui crée \`%s\` (voir l'indice ci-dessous), "
                                 "puis relancer celle-ci." % nom,
                                 "Créer \`%s\` plus haut dans le programme (voir l'indice "
                                 "ci-dessous)." % nom))
        else:
            c.faire.append("Vérifier l'orthographe exacte du nom, majuscules comprises.")
        if not _ETAT["programme"]:
            c.faire.append("En cas de doute, relancer toutes les cellules depuis le début, dans "
                           "l'ordre.")
        if nom not in _INDICES and re.search(r"print\\s*\\(.*\\b%s\\b" % re.escape(nom), c.ligne or ""):
            c.faire.append("Si \`%s\` devait être un texte et non une variable, l'écrire entre "
                           "guillemets : \`\\"%s\\"\`." % (nom, nom))
    if nom in _INDICES:
        c.indice = _INDICES[nom]


_ATTR_PIL = {"save", "show", "resize", "convert", "crop", "rotate", "paste", "putpixel",
             "getpixel", "thumbnail", "filter", "split", "getdata", "load", "mode"}
_ATTR_NUMPY = {"shape", "dtype", "astype", "ndim", "reshape", "mean", "max", "min",
               "sum", "T", "flatten", "clip", "std", "argmax", "argmin"}


def _qui_vaut_none(c):
    return [n for n, v in c.valeurs() if v is None]


def _expliquer_none(c):
    nones = _qui_vaut_none(c)
    qui = ("%s vaut \`None\`, c'est-à-dire « rien, aucune valeur ». "
           % " et ".join("\`%s\`" % n for n in nones)) if nones else \\
        "\`None\` signifie « rien, aucune valeur ». "
    c.pourquoi.append(
        qui + "Une variable contient \`None\` quand on lui a donné le résultat d'une fonction "
        "qui ne renvoie rien : une fonction écrite sans \`return\`, une méthode qui modifie sur "
        "place et ne renvoie rien (comme \`liste.sort()\` ou \`liste.append(...)\`), ou encore "
        "\`cv2.imread(...)\` quand le fichier image est introuvable (OpenCV ne signale alors "
        "aucune erreur et renvoie \`None\`).")
    c.faire.append("Afficher la variable avec \`print(...)\` juste avant cette ligne pour voir "
                   "ce qu'elle contient.")
    c.faire.append("Remonter à l'endroit où la variable a reçu sa valeur et vérifier que la "
                   "fonction utilisée renvoie bien quelque chose (présence de \`return\`).")
    if "imread" in (c.ligne or "") or any(n in ("cv2",) for n in c.noms):
        c.faire.append("Si l'image vient de \`cv2.imread\`, vérifier le nom et l'emplacement "
                       "du fichier.")


@_pour(AttributeError)
def _h_attribut(c):
    attr = getattr(c.exc, "name", None) or _re(r"attribute '(\\w+)'", c.msg) or "?"
    obj = getattr(c.exc, "obj", None)
    a_obj = hasattr(c.exc, "obj")
    nom_type = _re(r"'([\\w.]+)' object has no attribute", c.msg)
    nom_module = _re(r"module '([\\w.]+)' has no attribute", c.msg)
    c.titre = "un attribut ou une méthode qui n'existe pas"
    if nom_module:
        c.pourquoi.append(
            "Le point \`.\` permet d'utiliser ce que contient un module : \`np.sqrt\` est la "
            "fonction \`sqrt\` du module \`numpy\`. Ici, le module \`%s\` ne contient rien qui "
            "s'appelle \`%s\`." % (nom_module, attr))
        module = obj if (a_obj and type(obj).__name__ == "module") else sys.modules.get(nom_module)
        proches = difflib.get_close_matches(attr, [n for n in dir(module) if not n.startswith("_")],
                                            n=3, cutoff=0.6) if module is not None else []
        if proches:
            c.faire.append("Vérifier l'orthographe. Noms proches dans ce module : %s."
                           % ", ".join("\`%s\`" % p for p in proches))
        else:
            c.faire.append("Vérifier l'orthographe et le nom exact de la fonction dans la "
                           "documentation du module.")
        return
    if nom_type == "NoneType":
        c.titre = "une variable qui ne contient rien (None)"
        c.pourquoi.append(
            "Le point \`.\` permet d'accéder à ce que possède un objet : une information (un "
            "attribut, comme \`image.shape\`) ou une action (une méthode). Mais ici l'objet est "
            "\`None\` : il ne possède ni \`.%s\`, ni rien d'autre." % attr)
        _expliquer_none(c)
        return
    c.pourquoi.append(
        "Le point \`.\` permet d'accéder à ce que possède un objet : une information (un "
        "attribut, comme \`image.shape\`) ou une action (une méthode, comme \`liste.append(5)\`). "
        "Ici, on demande \`.%s\` à %s, qui ne possède rien de ce nom."
        % (attr, _type_fr(nom_type or type(obj).__name__)))
    nb_avant = len(c.faire)
    c.sans_suggestion = True  # la suggestion automatique de Python est souvent hors sujet ici
    if a_obj:
        est_tab, est_pil = _est_tableau(obj), _est_image_pil(obj)
        est_liste = isinstance(obj, (list, tuple))
    else:
        est_tab = nom_type in ("numpy.ndarray", "ndarray")
        est_pil = bool(nom_type) and (nom_type == "Image" or nom_type.endswith("ImageFile"))
        est_liste = nom_type in ("list", "tuple")
    if est_tab and attr in _ATTR_PIL:
        c.pourquoi.append(
            "L'objet est un tableau numpy, pas une image PIL. Les deux représentent une image "
            "mais ne s'utilisent pas de la même façon : un tableau numpy se manipule avec des "
            "calculs et des indices \`[ligne, colonne]\`, une image PIL possède des méthodes "
            "comme \`.save()\`, \`.resize()\` ou \`.show()\`.")
        c.faire.append("Convertir le tableau en image PIL avec \`Image.fromarray(tableau)\` (le "
                       "tableau doit être de type \`uint8\`), puis utiliser la méthode : par "
                       "exemple \`Image.fromarray(tableau).save(\\"resultat.png\\")\`.")
    elif est_pil and attr in _ATTR_NUMPY:
        c.pourquoi.append(
            "L'objet est une image PIL, pas un tableau numpy : il ne possède pas \`.%s\`." % attr)
        c.faire.append("Convertir l'image en tableau numpy : \`tableau = np.array(image_pil)\`.")
        if attr == "shape":
            c.faire.append("Pour connaître la taille d'une image PIL sans la convertir, "
                           "utiliser \`.size\`, qui donne (largeur, hauteur).")
    elif est_liste and attr in _ATTR_NUMPY:
        c.pourquoi.append(
            "L'objet est une liste (ou un tuple) Python, pas un tableau numpy : les listes "
            "ne possèdent pas \`.%s\`." % attr)
        c.faire.append("Convertir la liste en tableau numpy : \`tableau = np.array(liste)\`.")
    elif nom_type == "str":
        c.pourquoi.append(
            "L'objet est un texte. Peut-être la variable contient-elle un nom de fichier, et "
            "non l'image ou le tableau correspondant ?")
        if attr in _ATTR_NUMPY or attr in _ATTR_PIL:
            c.faire.append("Ouvrir d'abord le fichier : \`image = np.array(Image.open(nom_du_fichier))\`.")
    elif nom_type == "tuple" and attr in ("append", "remove", "insert", "pop"):
        c.pourquoi.append("Un tuple ne peut pas être modifié après sa création.")
        c.faire.append("Utiliser une liste à la place : \`list(mon_tuple)\`.")
    if len(c.faire) == nb_avant:
        c.sans_suggestion = False
    if a_obj and obj is not None and len(c.faire) == nb_avant:
        candidats = [n for n in dir(obj) if not n.startswith("_")]
        proches = difflib.get_close_matches(attr, candidats, n=3, cutoff=0.7)
        if proches:
            c.faire.append("Vérifier l'orthographe. Noms proches pour cet objet : %s."
                           % ", ".join("\`%s\`" % p for p in proches))
    if not c.faire:
        c.faire.append("Vérifier le type de l'objet avec \`print(type(...))\`, puis le nom "
                       "exact de l'attribut ou de la méthode.")


def _h_type_ufunc(c, m):
    de, vers = m.group(2), m.group(3)
    c.titre = "un tableau d'entiers ne peut pas recevoir des nombres à virgule"
    precision = (", qui ne contient que des entiers de 0 à 255 : c'est le type habituel "
                 "des images") if vers == "uint8" else ""
    c.pourquoi.append(
        "Le tableau qui reçoit le résultat est de type \`%s\`%s. Une opération « sur place » "
        "comme \`+=\`, \`-=\`, \`*=\` ou \`/=\` veut ranger dans ce tableau un résultat de type "
        "\`%s\` (nombres à virgule), ce que numpy refuse, pour ne pas perdre d'information "
        "sans prévenir." % (vers, precision, de))
    c.faire.append("Faire les calculs sur une version à virgule de l'image : "
                   "\`img = img.astype(float)\`, puis revenir aux entiers à la fin : "
                   "\`img = np.clip(img, 0, 255).astype(np.uint8)\`.")
    c.faire.append("Ou écrire l'opération sans « sur place » : \`img = img * 0.5\` au lieu "
                   "de \`img *= 0.5\`.")


def _h_type_pil(c, m):
    detail = m.group(1)
    c.titre = "un tableau que PIL ne sait pas transformer en image"
    code = _re(r"([<>|=]?[a-z]\\d+)\\s*$", detail) or ""
    noms_types = {"f8": "float64 (nombres à virgule)", "f4": "float32 (nombres à virgule)",
                  "i8": "int64 (grands entiers)", "i4": "int32 (grands entiers)",
                  "b1": "bool (vrai/faux)", "u2": "uint16"}
    lu = noms_types.get(code.lstrip("<>|="), code)
    c.pourquoi.append(
        "\`Image.fromarray(...)\` transforme un tableau numpy en image PIL, mais n'accepte "
        "que certains types de tableaux. Pour une image en couleur, il faut des entiers de 0 "
        "à 255 (type \`uint8\`) et une forme (hauteur, largeur, 3).%s"
        % ((" Ici le tableau est de type %s." % lu) if lu else ""))
    c.faire.append("Si les valeurs vont de 0 à 255 : "
                   "\`Image.fromarray(np.clip(tableau, 0, 255).astype(np.uint8))\`.")
    c.faire.append("Si les valeurs vont de 0 à 1 : multiplier d'abord par 255.")
    c.faire.append("Vérifier la forme avec \`print(tableau.shape)\` : elle doit être "
                   "(hauteur, largeur, 3), ou (hauteur, largeur) pour une image en gris.")


def _h_type_operande(c, m):
    op, ta, tb = m.group(1), m.group(2), m.group(3)
    c.pourquoi.append(
        "L'opération \`%s\` n'a pas de sens entre %s et %s." % (op, _type_fr(ta), _type_fr(tb)))
    types = {ta, tb}
    if "NoneType" in types:
        _expliquer_none(c)
    elif "str" in types and (types & {"int", "float"}):
        c.pourquoi.append(
            "L'une des valeurs est un texte, même si elle ressemble à un nombre : \`\\"5\\"\` "
            "(texte) n'est pas \`5\` (nombre). C'est souvent le cas de ce que renvoie \`input()\`, "
            "qui donne toujours du texte.")
        c.faire.append("Convertir le texte en nombre : \`int(texte)\` ou \`float(texte)\` ; ou, "
                       "pour fabriquer un texte, convertir le nombre : \`str(nombre)\`.")
    elif "list" in types and (types & {"int", "float"}):
        c.pourquoi.append(
            "Une liste Python n'est pas un tableau de calcul : on ne peut pas lui ajouter ou "
            "la multiplier par un nombre case par case.")
        c.faire.append("Convertir la liste en tableau numpy : \`np.array(liste) * 0.5\`.")
    elif any(_type_fr(t) == "une image PIL" for t in types):
        c.faire.append("Pour calculer avec les pixels, convertir d'abord l'image PIL en "
                       "tableau numpy : \`tableau = np.array(image_pil)\`.")
    elif types & {"function", "method", "builtin_function_or_method"}:
        c.pourquoi.append(
            "L'une des valeurs est une fonction, et non son résultat : il manque "
            "probablement les parenthèses de l'appel.")
        c.faire.append("Appeler la fonction avec des parenthèses : \`f(x)\` et non \`f\`.")
    if not c.faire:
        c.faire.append("Afficher le type de chaque valeur avec \`print(type(...))\` et "
                       "convertir celle qui ne convient pas.")


def _h_type_concat(c, m):
    t = m.group(1)
    c.pourquoi.append(
        "Le signe \`+\` entre deux textes les colle l'un après l'autre : \`\\"bon\\" + \\"jour\\"\` "
        "donne \`\\"bonjour\\"\`. Mais on ne peut pas coller directement %s à un texte."
        % _type_fr(t))
    c.faire.append("Convertir la valeur en texte : \`\\"angle = \\" + str(angle)\`.")
    c.faire.append("Ou utiliser une f-string : \`f\\"angle = {angle}\\"\`.")
    c.faire.append("Ou donner plusieurs arguments à print : \`print(\\"angle =\\", angle)\`.")


def _h_type_appel(c, m):
    t = m.group(1)
    ligne = c.ligne or ""
    c.pourquoi.append(
        "Des parenthèses placées juste après un nom signifient « appeler cette fonction ». "
        "Ici, l'objet placé avant les parenthèses est %s, pas une fonction." % _type_fr(t))
    if re.search(r"\\.(shape|size|dtype|ndim|T)\\s*\\(", ligne):
        attr = _re(r"\\.(shape|size|dtype|ndim|T)\\s*\\(", ligne)
        c.pourquoi.append("\`.%s\` est une information, pas une action : elle s'écrit sans "
                          "parenthèses." % attr)
        c.faire.append("Écrire \`image.%s\` et non \`image.%s()\`." % (attr, attr))
        return
    ecrasees = []
    for nom in c.noms:
        if nom in _FONCTIONS_PYTHON and re.search(r"(?<![\\w.])%s\\s*\\(" % nom, ligne):
            ok, v = c.trouver(nom)
            if ok and v is not getattr(builtins, nom, None):
                ecrasees.append(nom)
    if ecrasees:
        n = ecrasees[0]
        c.pourquoi.append(
            "La fonction \`%s\` de Python a été remplacée par une variable du même nom (une "
            "ligne comme \`%s = ...\` a été exécutée)." % (n, n))
        c.faire.append(_dans("Renommer cette variable (par exemple \`%s_valeur\`), puis exécuter "
                             "\`del %s\` ou redémarrer le noyau." % (n, n),
                             "Renommer cette variable (par exemple \`%s_valeur\`), puis relancer "
                             "le programme." % n))
        return
    if re.search(r"(?<![\\w.])\\d+(\\.\\d+)?\\s*\\(", ligne) or re.search(r"\\)\\s*\\(", ligne):
        c.pourquoi.append("Python ne fait pas de multiplication implicite : \`2(x + 1)\` est "
                          "compris comme l'appel d'une fonction nommée 2.")
        c.faire.append("Écrire le signe de multiplication : \`2 * (x + 1)\`.")
    if t in ("list", "tuple", "dict", "numpy.ndarray", "ndarray", "str"):
        c.faire.append("Pour lire un élément, utiliser des crochets et non des parenthèses : "
                       "\`liste[0]\`, \`image[10, 20]\`.")
    if t == "NoneType":
        _expliquer_none(c)
    if t == "module":
        c.faire.append("Un module ne s'appelle pas : utiliser l'une de ses fonctions, par "
                       "exemple \`Image.open(...)\` et non \`Image(...)\`.")
    if not c.faire:
        c.faire.append("Vérifier ce que contient le nom placé avant les parenthèses avec "
                       "\`print(type(...))\`.")


def _h_type_indexable(c, m):
    t = m.group(1)
    c.pourquoi.append(
        "Les crochets \`[ ]\` servent à lire un élément d'une liste, d'un texte ou d'un "
        "tableau (\`image[10, 20]\`). Ici, l'objet placé avant les crochets est %s, qui ne "
        "contient pas d'éléments." % _type_fr(t))
    if t == "NoneType":
        _expliquer_none(c)
    elif t in ("function", "method", "builtin_function_or_method"):
        c.faire.append("Pour appeler une fonction, utiliser des parenthèses : \`f(x)\` et non "
                       "\`f[x]\`.")
    elif _type_fr(t) == "une image PIL":
        c.faire.append("Convertir l'image PIL en tableau numpy pour accéder aux pixels : "
                       "\`tableau = np.array(image_pil)\`, puis \`tableau[ligne, colonne]\`.")
    elif t in ("int", "float") or t.startswith("numpy."):
        c.faire.append("Vérifier la variable : elle contient un simple nombre, alors qu'on "
                       "attendait une liste ou un tableau.")
    if not c.faire:
        c.faire.append("Vérifier ce que contient la variable avec \`print(type(...))\`.")


def _h_type_affectation(c, m):
    t = m.group(1)
    c.pourquoi.append("On ne peut pas modifier un élément de %s." % _type_fr(t))
    if t == "tuple":
        c.faire.append("Un tuple ne se modifie pas : le convertir en liste avec \`list(...)\`, "
                       "ou en créer un nouveau.")
    elif t == "str":
        c.faire.append("Un texte ne se modifie pas : fabriquer un nouveau texte, par exemple "
                       "avec \`texte.replace(\\"a\\", \\"b\\")\`.")
    elif _type_fr(t) == "une image PIL":
        c.faire.append("Convertir l'image en tableau numpy (\`tableau = np.array(image_pil)\`), "
                       "modifier \`tableau[ligne, colonne] = ...\`, puis revenir à une image "
                       "avec \`Image.fromarray(tableau)\`.")
    else:
        c.faire.append("Utiliser une liste ou un tableau numpy, qui peuvent être modifiés.")


def _fonction_appelee(c, nom):
    ok, f = c.trouver(nom.split(".")[-1]) if nom else (False, None)
    return f if ok and callable(f) else None


def _h_type_arguments(c, m, cas):
    fonction = m.group(1)
    f = _fonction_appelee(c, fonction)
    signature = ("\`%s%s\`" % (fonction.split(".")[-1], _signature(f))) if f is not None else None
    if cas == "manque":
        c.pourquoi.append(
            "La fonction \`%s\` doit recevoir des valeurs (des arguments) qui n'ont pas été "
            "données : %s." % (fonction, m.group(3)))
        c.faire.append("Ajouter les valeurs manquantes dans l'appel, dans l'ordre des "
                       "paramètres.")
    elif cas == "trop":
        c.pourquoi.append(
            "La fonction \`%s\` a reçu plus de valeurs qu'elle n'en accepte." % fonction)
        if re.search(r"\\d,\\d", c.ligne or ""):
            c.pourquoi.append(
                "La ligne contient un nombre écrit avec une virgule. En Python, la virgule "
                "sépare les valeurs : \`0,5\` est compris comme deux valeurs, 0 et 5.")
            c.faire.append("Écrire les nombres décimaux avec un point : \`0.5\`.")
        c.faire.append("Vérifier le nombre de valeurs données et les virgules qui les "
                       "séparent.")
    elif cas == "nomme":
        param = m.group(2)
        c.pourquoi.append(
            "La fonction \`%s\` n'a pas de paramètre nommé \`%s\`." % (fonction, param))
        if f is not None:
            try:
                import inspect
                noms = list(inspect.signature(f).parameters)
                proches = difflib.get_close_matches(param, noms, n=2, cutoff=0.5)
                if proches:
                    c.faire.append("Nom proche : %s." % ", ".join("\`%s\`" % p for p in proches))
            except Exception:
                pass
        c.faire.append("Vérifier l'orthographe du paramètre.")
    if signature:
        c.pourquoi.append("Paramètres attendus : %s." % signature)


def _h_type_indice(c):
    c.pourquoi.append(
        "Un indice (un numéro de case) doit être un nombre entier. Attention : la division "
        "\`/\` donne toujours un nombre à virgule, même quand le résultat tombe juste "
        "(\`10 / 2\` vaut \`5.0\`).")
    c.faire.append("Utiliser la division entière \`//\` ou convertir avec \`int(...)\`.")
    c.faire.append("Pour un tableau d'indices numpy : \`indices.astype(int)\` (après "
                   "\`np.round(...)\` si besoin).")


_INTRO_TYPES = ("En Python, chaque valeur a un type : nombre entier, nombre à virgule, texte, "
                "liste, tableau numpy, image PIL… Chaque opération et chaque fonction "
                "n'accepte que certains types.")


@_pour(TypeError)
def _h_type(c):
    c.titre = "un type de valeur qui ne convient pas"
    msg = c.msg
    m = re.search(r"Cannot cast ufunc '(\\w+)' output from dtype\\('(\\w+)'\\) to dtype\\('(\\w+)'\\)", msg)
    if m:
        return _h_type_ufunc(c, m)
    m = re.search(r"Cannot handle this data type: (.+)", msg)
    if m:
        return _h_type_pil(c, m)
    m = re.search(r"unsupported operand type\\(s\\) for (.+?): '([\\w.]+)' and '([\\w.]+)'", msg)
    if m:
        c.pourquoi.append(_INTRO_TYPES)
        return _h_type_operande(c, m)
    m = re.search(r'can only concatenate str \\(not "([\\w.]+)"\\) to str', msg)
    if m:
        c.titre = "un texte collé à une valeur qui n'est pas du texte"
        return _h_type_concat(c, m)
    m = re.search(r"'([\\w.]+)' object is not callable", msg)
    if m:
        c.titre = "un objet utilisé comme une fonction"
        return _h_type_appel(c, m)
    m = re.search(r"'([\\w.]+)' object is not subscriptable", msg)
    if m:
        c.titre = "des crochets sur un objet qui n'a pas d'éléments"
        return _h_type_indexable(c, m)
    m = re.search(r"'([\\w.]+)' object does not support item assignment", msg)
    if m:
        c.titre = "un objet qu'on ne peut pas modifier"
        return _h_type_affectation(c, m)
    m = re.search(r"([\\w.]+)\\(\\) missing (\\d+) required (?:positional|keyword-only) arguments?: (.+)", msg)
    if m:
        c.titre = "un appel de fonction auquel il manque des valeurs"
        return _h_type_arguments(c, m, "manque")
    m = re.search(r"([\\w.]+)\\(\\) takes (?:from \\d+ to )?(\\d+) positional arguments? but (\\d+) (?:were|was) given", msg)
    if m:
        c.titre = "un appel de fonction avec trop de valeurs"
        return _h_type_arguments(c, m, "trop")
    m = re.search(r"([\\w.]+)\\(\\) got an unexpected keyword argument '(\\w+)'", msg)
    if m:
        c.titre = "un paramètre nommé qui n'existe pas"
        return _h_type_arguments(c, m, "nomme")
    if re.search(r"indices must be integers|interpreted as an integer|integer scalar arrays|"
                 r"slice indices must be integers", msg):
        c.titre = "un indice qui n'est pas un nombre entier"
        return _h_type_indice(c)
    c.pourquoi.append(_INTRO_TYPES)
    m = re.search(r"object of type '([\\w.]+)' has no len\\(\\)|'([\\w.]+)' object is not iterable", msg)
    if m:
        t = m.group(1) or m.group(2)
        c.pourquoi.append("%s ne contient pas une suite d'éléments que l'on pourrait "
                          "compter ou parcourir." % _type_fr(t).capitalize())
        if t in ("int", "float"):
            c.faire.append("Pour répéter une action n fois, écrire \`for i in range(n):\`.")
        if t == "NoneType":
            _expliquer_none(c)
        return
    if re.search(r"can't multiply sequence by non-int", msg):
        c.pourquoi.append("Multiplier une liste par un nombre ne multiplie pas ses éléments "
                          "(\`[1, 2] * 2\` donne \`[1, 2, 1, 2]\`) et n'est possible qu'avec un "
                          "entier.")
        c.faire.append("Pour calculer case par case, utiliser un tableau numpy : "
                       "\`np.array(liste) * 0.5\`.")
        return
    m = re.search(r"'([<>=!]=?)' not supported between instances of '([\\w.]+)' and '([\\w.]+)'", msg)
    if m:
        c.pourquoi.append("On ne peut pas comparer %s et %s." % (_type_fr(m.group(2)), _type_fr(m.group(3))))
        if "str" in (m.group(2), m.group(3)):
            c.faire.append("Convertir le texte en nombre avant de comparer : \`int(texte)\` ou "
                           "\`float(texte)\`.")
        if "NoneType" in (m.group(2), m.group(3)):
            _expliquer_none(c)
        return
    if re.search(r"only (?:length-1|0-dimensional) arrays can be converted to Python scalars", msg):
        c.pourquoi.append("Une fonction qui attend un seul nombre (comme \`math.sqrt\`, \`int\` "
                          "ou \`float\`) a reçu un tableau entier.")
        c.faire.append("Utiliser la version numpy, qui calcule case par case : \`np.sqrt(tableau)\` "
                       "au lieu de \`math.sqrt(tableau)\`.")
        return
    if re.search(r"unhashable type", msg):
        c.faire.append("Une liste ne peut pas servir de clé de dictionnaire : utiliser un "
                       "tuple \`(a, b)\` à la place.")
        return
    m = re.search(r"Invalid shape (\\(.*?\\)) for image data", msg)
    if m:
        c.pourquoi.append("\`imshow\` affiche un tableau de forme (hauteur, largeur), "
                          "(hauteur, largeur, 3) ou (hauteur, largeur, 4). La forme %s ne "
                          "correspond pas à une image." % m.group(1))
        c.faire.append("Vérifier la forme du tableau avec \`print(tableau.shape)\`.")
        return
    c.generique = True
    c.faire.append("Afficher le type des valeurs utilisées dans la ligne avec "
                   "\`print(type(...))\`, puis convertir celle qui ne convient pas.")


def _formes(texte):
    res = []
    for g in re.findall(r"\\(([\\d,\\s]*)\\)", texte):
        nombres = [int(x) for x in re.findall(r"\\d+", g)]
        res.append(tuple(nombres))
    return res


def _alignement(formes):
    n = max(len(f) for f in formes)
    largeur = max([len(str(d)) for f in formes for d in f] + [3])
    lignes = []
    for i, f in enumerate(formes):
        cases = [" " * largeur] * (n - len(f)) + [str(d).rjust(largeur) for d in f]
        lignes.append("forme %d :    %s" % (i + 1, "   ".join(cases)))
    verdicts = []
    for j in range(n):
        dims = [f[j - (n - len(f))] for f in formes if j - (n - len(f)) >= 0]
        verdicts.append("oui" if len(set(d for d in dims if d != 1)) <= 1 else "non")
    lignes.append("compatible ? %s" % "   ".join(v.rjust(largeur) for v in verdicts))
    return "\\n".join(lignes)


def _noms_de_forme(c, forme):
    return [n for n, v in c.tableaux() if tuple(v.shape) == tuple(forme)]


def _h_broadcast(c):
    c.titre = "des tableaux de formes incompatibles"
    formes = _formes(c.msg.split("shapes", 1)[-1]) if "remapped" not in c.msg else []
    c.pourquoi.append(
        "Numpy sait calculer case par case entre deux tableaux (\`+\`, \`-\`, \`*\`, \`/\`, "
        "comparaisons), à condition que leurs formes soient compatibles. Il compare les "
        "dimensions en partant de la dernière : chaque paire doit être égale, ou l'une des "
        "deux doit valoir 1 (elle est alors répétée).")
    if len(formes) >= 2:
        c.pourquoi.append(("bloc", _alignement(formes)))
    if len(formes) == 2:
        a, b = formes
        if len(a) == 3 and len(b) == 2 and a[:2] == b or len(b) == 3 and len(a) == 2 and b[:2] == a:
            carte = a if len(a) == 2 else b
            noms = _noms_de_forme(c, carte)
            c.pourquoi.append(
                "Une image en couleur (3 valeurs par pixel) est combinée avec une carte qui "
                "n'a qu'une valeur par pixel. Pour que la carte s'applique aux trois "
                "couleurs, il faut lui ajouter une dernière dimension de taille 1 : sa forme "
                "devient %s." % ((carte + (1,)),))
            if noms:
                c.faire.append("Écrire \`%s[:, :, np.newaxis]\` à la place de \`%s\` dans le calcul."
                               % (noms[0], noms[0]))
            else:
                c.faire.append("Ajouter \`[:, :, np.newaxis]\` après la carte de forme %s dans "
                               "le calcul." % (carte,))
        elif len(a) >= 2 and len(b) >= 2 and a[:2] == b[:2][::-1] and a[0] != a[1]:
            c.pourquoi.append(
                "Les deux premières dimensions sont inversées : lignes et colonnes ont été "
                "échangées (confusion entre x et y). La forme d'une image est (hauteur, "
                "largeur), c'est-à-dire (lignes, colonnes).")
            c.faire.append("Vérifier l'ordre (hauteur, largeur) à la création du tableau, ou "
                           "le transposer avec \`.T\`.")
        elif len(a) >= 2 and len(b) >= 2 and a[:2] != b[:2]:
            c.pourquoi.append(
                "Les deux tableaux n'ont pas la même taille en pixels : %d × %d d'un côté, "
                "%d × %d de l'autre (lignes × colonnes). Cela arrive par exemple quand une "
                "carte a été calculée pour une image puis appliquée à une autre image, de "
                "taille différente." % (a[0], a[1], b[0], b[1]))
            c.faire.append("Recalculer la carte à partir de la taille de l'image réellement "
                           "utilisée : \`h, w = image.shape[:2]\`, puis refaire les calculs qui "
                           "en dépendent.")
            c.faire.append("Ou redimensionner l'image à la taille attendue.")
    for nom, v in c.tableaux():
        c.variables_forcees.append(nom)
    c.faire.append("Afficher la forme de chaque tableau avec \`print(nom.shape)\`.")


@_pour(ValueError)
def _h_valeur(c):
    msg = c.msg
    c.titre = "une valeur qui ne convient pas"
    if "could not be broadcast together" in msg:
        return _h_broadcast(c)
    m = re.search(r"(too many|not enough) values to unpack \\(expected (\\d+)(?:, got (\\d+))?\\)", msg)
    if m:
        c.titre = "pas le même nombre de variables et de valeurs"
        attendu = int(m.group(2))
        c.pourquoi.append(
            "La ligne répartit plusieurs valeurs dans plusieurs variables, comme "
            "\`a, b = 1, 2\`. Il faut autant de variables à gauche du \`=\` que de valeurs à "
            "droite : ici %s à gauche%s." % (
                _pluriel(attendu, "variable"),
                (", et %s à droite" % _pluriel(int(m.group(3)), "valeur")) if m.group(3) else ""))
        if ".shape" in (c.ligne or ""):
            c.pourquoi.append(
                "\`image.shape\` contient autant de nombres que le tableau a de dimensions : 3 "
                "pour une image en couleur (hauteur, largeur, couleurs), 2 pour une image en "
                "niveaux de gris.")
            c.faire.append("Écrire \`h, w = image.shape[:2]\` (seulement les deux premiers "
                           "nombres), ou \`h, w, c = image.shape\`.")
        c.faire.append("Ajuster le nombre de variables à gauche du \`=\`.")
        return
    m = re.search(r"invalid literal for int\\(\\) with base 10: (.+)|could not convert string to float: (.+)", msg)
    if m:
        valeur = m.group(1) or m.group(2)
        c.titre = "un texte qui ne peut pas être converti en nombre"
        c.pourquoi.append("Le texte %s ne représente pas un nombre que Python sait lire." % valeur)
        if "," in valeur:
            c.pourquoi.append("Python écrit les nombres décimaux avec un point, pas avec une "
                              "virgule.")
            c.faire.append("Écrire \`3.5\` et non \`3,5\`.")
        if valeur.strip("'\\"") == "":
            c.pourquoi.append("Le texte est vide : par exemple, Entrée a été appuyée sans rien "
                              "taper.")
        if "int()" in msg and re.match(r"['\\"]-?\\d+\\.\\d*['\\"]$", valeur):
            c.faire.append("Ce texte contient un nombre à virgule : utiliser \`float(...)\` au "
                           "lieu de \`int(...)\`.")
        c.faire.append("Vérifier ce qui a été tapé ou lu, avec \`print(repr(texte))\`.")
        return
    if "math domain error" in msg:
        c.titre = "une fonction mathématique hors de son domaine"
        c.pourquoi.append("Une fonction du module \`math\` a reçu une valeur pour laquelle elle "
                          "n'est pas définie : racine carrée d'un nombre négatif, logarithme "
                          "de 0 ou d'un nombre négatif, \`acos\` d'un nombre hors de [-1, 1]…")
        c.faire.append("Afficher la valeur donnée à la fonction avec \`print(...)\` juste avant "
                       "la ligne.")
        return
    if "truth value of an array" in msg:
        c.titre = "une condition sur un tableau entier"
        c.pourquoi.append(
            "Une condition (\`if\`, \`while\`, \`and\`, \`or\`, \`not\`) attend une seule valeur, vraie "
            "ou fausse. Or comparer un tableau à un nombre (par exemple \`angles > 10\`) donne "
            "un tableau de True et de False, un par case : Python ne peut pas décider si "
            "l'ensemble est vrai ou faux.")
        c.faire.append("Pour agir sur chaque pixel, utiliser un masque : \`image[angles > 10] = 0\`, "
                       "ou \`np.where(angles > 10, valeur_si_vrai, valeur_si_faux)\`.")
        c.faire.append("Pour combiner deux conditions sur des tableaux, utiliser \`&\` (et) et "
                       "\`|\` (ou), avec des parenthèses : \`(angles > 10) & (angles < 20)\`.")
        c.faire.append("Pour savoir si au moins une case (ou toutes) vérifie la condition : "
                       "\`(angles > 10).any()\` ou \`.all()\`.")
        return
    m = re.search(r"could not broadcast input array from shape (\\(.*?\\)) into shape (\\(.*?\\))", msg)
    if m:
        c.titre = "une zone qui n'a pas la forme de ce qu'on y range"
        c.pourquoi.append(
            "On copie un tableau de forme %s dans une partie d'un autre tableau qui a la "
            "forme %s." % (m.group(1), m.group(2)))
        c.faire.append("Vérifier les bornes de la tranche : \`image[y1:y2, x1:x2]\` contient "
                       "\`y2 - y1\` lignes et \`x2 - x1\` colonnes. Une tranche qui dépasse du "
                       "tableau est raccourcie sans prévenir.")
        return
    if re.search(r"lam < 0", msg):
        c.titre = "une moyenne négative pour la loi de Poisson"
        c.pourquoi.append(
            "\`np.random.poisson(moyenne)\` tire au hasard des nombres entiers positifs autour "
            "d'une moyenne, qui ne peut pas être négative ni non définie (nan).")
        c.faire.append("Vérifier que l'image contient des valeurs entre 0 et 255 et que le "
                       "nombre de photons choisi est positif.")
        return
    m = re.search(r"cannot reshape array of size (\\d+) into shape (.+)", msg)
    if m:
        c.pourquoi.append(
            "Réorganiser un tableau (\`reshape\`) ne change pas le nombre de ses valeurs : il "
            "en contient %s, ce qui ne correspond pas à la forme %s." % (m.group(1), m.group(2)))
        c.faire.append("Vérifier que le produit des dimensions demandées est égal au nombre "
                       "de valeurs du tableau.")
        return
    if "setting an array element with a sequence" in msg:
        c.pourquoi.append(
            "On essaie de ranger plusieurs valeurs dans une seule case d'un tableau, ou de "
            "créer un tableau à partir de listes de longueurs différentes.")
        c.faire.append("Vérifier que toutes les lignes ont le même nombre d'éléments, et "
                       "qu'on range une seule valeur par case.")
        return
    if "unknown file extension" in msg:
        c.pourquoi.append("Le nom du fichier doit se terminer par une extension d'image "
                          "connue, qui indique le format d'enregistrement.")
        c.faire.append("Utiliser par exemple \`\\"resultat.png\\"\` ou \`\\"resultat.jpg\\"\`.")
        return
    if "images do not match" in msg:
        c.faire.append("Mettre les deux images à la même taille et au même mode : "
                       "\`.resize(...)\` et \`.convert(\\"RGB\\")\`.")
        return
    c.generique = True
    c.pourquoi.append(
        "La fonction a reçu une valeur du bon type, mais qui ne convient pas : en dehors des "
        "valeurs permises, de mauvaise forme ou de mauvaise taille.")
    c.faire.append("Afficher les valeurs utilisées dans la ligne avec \`print(...)\` et les "
                   "comparer à ce qu'attend la fonction.")


@_pour(IndexError)
def _h_indice(c):
    msg = c.msg
    c.titre = "un indice en dehors des limites"
    m = re.search(r"index (-?\\d+) is out of bounds for axis (\\d+) with size (\\d+)", msg)
    if m:
        i, ax, n = int(m.group(1)), int(m.group(2)), int(m.group(3))
        c.pourquoi.append(
            "Les cases d'un tableau sont numérotées à partir de 0 : sur un axe de taille %d, "
            "les indices vont de 0 à %d. L'indice %d est donc en dehors du tableau." % (n, n - 1, i))
        c.pourquoi.append(
            "Pour une image, l'axe 0 correspond aux lignes (la hauteur, coordonnée y), l'axe "
            "1 aux colonnes (la largeur, coordonnée x) et l'axe 2 aux couleurs (0 = rouge, "
            "1 = vert, 2 = bleu).")
        if i == n:
            c.pourquoi.append("C'est l'erreur classique du « un de trop » : le dernier indice "
                              "est %d, pas %d." % (n - 1, n))
        if i < 0:
            c.pourquoi.append("Un indice négatif compte à partir de la fin (-1 est le dernier) ; "
                              "ici, il remonte trop loin.")
        if ax == 2 and n in (3, 4):
            c.pourquoi.append("Les couleurs sont numérotées 0, 1 et 2 : il n'y a pas de couche %d." % i)
        if ax == 0:
            larges = [nom for nom, v in c.tableaux() if v.ndim >= 2 and 0 <= i < v.shape[1]]
            if larges:
                c.pourquoi.append(
                    "Confusion possible entre x et y : on écrit \`image[y, x]\`, la ligne "
                    "d'abord, la colonne ensuite. L'indice %d serait valable comme numéro de "
                    "colonne." % i)
        c.faire.append("Afficher la forme du tableau (\`print(image.shape)\`) et la valeur de "
                       "l'indice juste avant la ligne.")
        return
    m = re.search(r"too many indices for array: array is (\\d+)-dimensional, but (\\d+) were indexed", msg)
    if m:
        c.pourquoi.append(
            "Le tableau a %s, mais %s ont été donnés. Par exemple, une image en niveaux de gris "
            "n'a que 2 dimensions (ligne, colonne) : il n'y a pas d'indice de couleur."
            % (_pluriel(int(m.group(1)), "dimension"), _pluriel(int(m.group(2)), "indice")))
        c.faire.append("Vérifier le nombre de dimensions avec \`print(tableau.ndim, tableau.shape)\`.")
        return
    if re.search(r"only integers, slices|arrays used as indices must be of integer", msg):
        _h_type_indice(c)
        return
    m = re.search(r"boolean index did not match indexed array along (?:axis|dimension) (\\d+); "
                  r"(?:size of axis|dimension) is (\\d+) but (?:size of corresponding boolean axis|"
                  r"corresponding boolean dimension) is (\\d+)", msg)
    if m:
        c.pourquoi.append(
            "Le masque (le tableau de True et de False) doit avoir la même taille que le "
            "tableau sélectionné : %s d'un côté, %s de l'autre." % (m.group(2), m.group(3)))
        c.faire.append("Calculer le masque à partir de la même image, de même taille.")
        return
    if re.search(r"(list|tuple|string) index out of range|list assignment index out of range", msg):
        sequences = [(n, v) for n, v in c.valeurs() if isinstance(v, (list, tuple, str))]
        detail = ""
        if sequences:
            n, v = sequences[0]
            detail = (" Ici, \`%s\` contient %s, numérotés de 0 à %d."
                      % (n, _pluriel(len(v), "élément"), len(v) - 1)) if v else (" Ici, \`%s\` est vide." % n)
        c.pourquoi.append(
            "Les éléments sont numérotés à partir de 0 : le dernier a pour indice "
            "\`len(...) - 1\`.%s" % detail)
        c.faire.append("Vérifier la longueur avec \`print(len(...))\` et la valeur de l'indice.")
        return
    c.faire.append("Vérifier la taille de la séquence et la valeur de l'indice.")


@_pour(KeyError)
def _h_cle(c):
    cle = c.exc.args[0] if c.exc.args else None
    c.titre = "une clé absente du dictionnaire"
    c.traduction = "la clé %r n'existe pas" % (cle,)
    c.pourquoi.append(
        "Un dictionnaire associe des clés à des valeurs (\`couleurs[\\"rouge\\"]\`). La clé %r "
        "n'existe pas dans ce dictionnaire. Attention à l'orthographe, aux majuscules, aux "
        "espaces et au type : la clé \`1\` n'est pas la clé \`\\"1\\"\`." % (cle,))
    for nom, v in c.valeurs():
        if isinstance(v, dict):
            cles = list(v.keys())
            c.pourquoi.append("Clés de \`%s\` : %s." % (nom, _court(", ".join(repr(k) for k in cles), 120)))
            proches = difflib.get_close_matches(str(cle), [str(k) for k in cles], n=2, cutoff=0.6)
            if proches:
                c.faire.append("Clé proche : %s." % ", ".join("\`%r\`" % p for p in proches))
            break
    c.faire.append("Utiliser \`dictionnaire.get(cle, valeur_par_defaut)\` si la clé peut manquer.")


@_pour(ZeroDivisionError)
def _h_division(c):
    c.titre = "une division par zéro"
    zeros = [n for n, v in c.valeurs() if isinstance(v, (int, float)) and not isinstance(v, bool) and v == 0]
    c.pourquoi.append(
        "Diviser par zéro n'a pas de sens en mathématiques : Python s'arrête plutôt que de "
        "donner un résultat faux.%s" % ((" Ici, %s vaut 0." % " et ".join("\`%s\`" % z for z in zeros)) if zeros else ""))
    c.faire.append("Chercher pourquoi le diviseur vaut 0, en l'affichant avec \`print(...)\`.")
    c.faire.append("Si ce cas peut arriver, le traiter à part : \`if diviseur != 0:\`.")
    c.pourquoi.append("Avec des tableaux numpy, une division par zéro ne provoque pas d'erreur : "
                      "elle donne \`inf\` (infini) ou \`nan\` (non défini), avec un simple "
                      "avertissement.")


@_pour(OverflowError)
def _h_debordement(c):
    c.titre = "un nombre trop grand pour son type"
    m = re.search(r"Python integer (-?\\d+) out of bounds for (\\w+)", c.msg)
    if m:
        if m.group(2) == "uint8":
            debut = "Le type \`uint8\`, celui des images, ne contient que les entiers de 0 à 255."
        else:
            debut = "Le type \`%s\` ne contient qu'une plage limitée d'entiers." % m.group(2)
        c.pourquoi.append("%s La valeur %s ne peut pas y être rangée." % (debut, m.group(1)))
        c.faire.append("Faire les calculs en nombres à virgule (\`img.astype(float)\`), puis "
                       "revenir à \`uint8\` à la fin avec \`np.clip(img, 0, 255).astype(np.uint8)\`.")
        c.pourquoi.append("Attention : entre deux tableaux \`uint8\`, numpy ne signale rien et "
                          "« fait le tour » après 255 (250 + 10 donne 4).")
        return
    c.pourquoi.append("Le résultat est trop grand pour être représenté, par exemple "
                      "\`math.exp(1000)\` ou \`2.0 ** 10000\`.")
    c.faire.append("Vérifier les valeurs du calcul avec \`print(...)\`.")


@_pour(RecursionError)
def _h_recursion(c):
    c.titre = "une fonction qui s'appelle sans fin"
    c.pourquoi.append("Une fonction s'appelle elle-même (directement ou par une autre "
                      "fonction) sans jamais s'arrêter, jusqu'à dépasser la limite d'appels "
                      "imbriqués.")
    c.faire.append("Vérifier qu'il existe un cas d'arrêt, atteint à coup sûr.")


@_pour(MemoryError)
def _h_memoire(c):
    c.titre = "pas assez de mémoire"
    c.pourquoi.append("Le calcul demande plus de mémoire que l'ordinateur (ou le navigateur) "
                      "ne peut en donner : tableau trop grand, image de trop haute définition…")
    c.faire.append("Réduire la taille de l'image ou du tableau, par exemple avec "
                   "\`image_pil.resize((1100, 600))\`.")


@_pour(FileNotFoundError, IsADirectoryError, NotADirectoryError, PermissionError)
def _h_fichier(c):
    nom = getattr(c.exc, "filename", None)
    c.titre = "un fichier introuvable" if isinstance(c.exc, FileNotFoundError) else "un problème d'accès au fichier"
    if isinstance(c.exc, PermissionError):
        c.pourquoi.append("Le système refuse l'accès à ce fichier (droits insuffisants ou "
                          "fichier ouvert ailleurs).")
        c.faire.append(_dans("Enregistrer dans le dossier du notebook, sous un autre nom.",
                             "Enregistrer sous un autre nom, sans dossier."))
        return
    if isinstance(c.exc, IsADirectoryError):
        c.pourquoi.append("Le chemin indiqué est un dossier, pas un fichier.")
        c.faire.append("Ajouter le nom du fichier au chemin.")
        return
    dossier = os.path.dirname(str(nom)) if nom else ""
    try:
        courant = os.getcwd()
    except Exception:
        courant = "?"
    c.pourquoi.append(
        "Python cherche le fichier \`%s\` %s et ne le trouve pas. Le nom doit être exactement le "
        "même, majuscules et extension comprises : \`photo.JPG\` n'est pas \`photo.jpg\`, et "
        "\`photo.jpeg\` n'est pas \`photo.jpg\`."
        % (nom, ("dans le dossier \`%s\`" % dossier) if dossier else ("dans le dossier courant (\`%s\`)" % courant)))
    c.faire.append("Vérifier l'orthographe exacte du nom du fichier, majuscules et "
                   "extension comprises.")
    try:
        presents = sorted(f for f in os.listdir(dossier or ".")
                          if not f.startswith((".", "__")) and os.path.isfile(os.path.join(dossier or ".", f)))
    except Exception:
        presents = []
    if nom and presents:
        base = os.path.basename(str(nom))
        proches = [f for f in presents if f.lower() == base.lower()]
        proches += difflib.get_close_matches(base, presents, n=3, cutoff=0.6)
        proches = _uniques(proches)
        if proches:
            c.faire.append("Un fichier au nom proche existe : %s. Corriger le nom dans le code."
                           % ", ".join("\`%s\`" % p for p in proches))
        c.pourquoi.append("Fichiers présents dans ce dossier : %s."
                          % _court(", ".join(presents[:20]), 400))
    elif not presents:
        c.pourquoi.append("Le dossier ne contient aucun fichier visible.")
    c.faire.append(_dans("Vérifier que le fichier a bien été ajouté au même endroit que le notebook "
                         "(dans Capytale : fichier joint à l'activité, ou chargé pendant la séance).",
                         "Vérifier que le fichier fait partie du projet (ses onglets au-dessus de "
                         "l'éditeur) : sinon, l'ajouter avec Fichier > Ajouter un fichier."))


@_pour("UnidentifiedImageError")
def _h_image_inconnue(c):
    c.titre = "un fichier qui n'est pas une image lisible"
    c.pourquoi.append("Le fichier existe, mais PIL ne reconnaît pas son format d'image : "
                      "fichier abîmé, mauvais fichier, ou format non pris en charge comme "
                      "HEIC (le format des photos d'iPhone).")
    c.faire.append("Convertir la photo en JPEG ou en PNG, puis recommencer.")


@_pour(UnicodeDecodeError)
def _h_unicode(c):
    c.titre = "un fichier illisible comme texte"
    c.pourquoi.append("\`open(...)\` ouvre par défaut un fichier comme du texte. Ce fichier "
                      "contient autre chose (une image par exemple), ou un texte enregistré "
                      "avec un autre encodage.")
    c.faire.append("Pour une image, utiliser \`Image.open(nom_du_fichier)\`.")
    c.faire.append("Pour un texte, essayer \`open(nom, encoding=\\"utf-8\\")\` ou "
                   "\`encoding=\\"latin-1\\"\`.")


@_pour(ModuleNotFoundError)
def _h_module(c):
    nom = getattr(c.exc, "name", None) or _re(r"No module named '([\\w.]+)'", c.msg) or "?"
    racine = nom.split(".")[0]
    c.titre = "un module introuvable"
    c.pourquoi.append(
        "Python ne trouve aucun module nommé \`%s\`. Soit le nom est mal écrit (majuscules "
        "comprises : \`numpy\` et non \`Numpy\`), soit ce module n'est pas installé dans cet "
        "environnement." % nom)
    paquets = {"cv2": "opencv-python", "PIL": "pillow", "sklearn": "scikit-learn",
               "skimage": "scikit-image", "yaml": "pyyaml", "bs4": "beautifulsoup4"}
    try:
        import pkgutil
        disponibles = set(m.name for m in pkgutil.iter_modules())
    except Exception:
        disponibles = set()
    disponibles.update(k.split(".")[0] for k in list(sys.modules))
    proches = [d for d in disponibles if d.lower() == racine.lower() and d != racine]
    proches += difflib.get_close_matches(racine, sorted(disponibles), n=2, cutoff=0.8)
    proches = [p for p in _uniques(proches) if p != racine]
    if proches:
        c.faire.append("Corriger le nom : %s." % " ou ".join("\`import %s\`" % p for p in proches))
        return
    connus = {"numpy", "matplotlib", "pandas", "scipy", "PIL", "cv2", "sklearn", "skimage",
              "sympy", "seaborn", "requests", "networkx", "folium", "yaml", "bs4"}
    c.faire.append(_dans("Si \`%s\` est un fichier \`%s.py\` fourni avec l'activité, il doit se trouver "
                         "dans le même dossier que le notebook (dans Capytale : fichier joint à "
                         "l'activité)." % (racine, racine),
                         "Si \`%s\` est un fichier \`%s.py\` fourni avec l'activité, l'ajouter au "
                         "projet (Fichier > Ajouter un fichier)." % (racine, racine)))
    if _ETAT["programme"]:
        c.faire.append("Ici, les modules disponibles sont ceux de Pyodide : numpy, PIL (Pillow), "
                       "cv2 (OpenCV), matplotlib, scipy et la bibliothèque standard de Python.")
    elif racine in connus:
        c.faire.append("Dans un Jupyter installé sur l'ordinateur, installer le module avec "
                       "\`%%pip install %s\` dans une cellule. Dans Capytale, seuls les modules "
                       "proposés par la plateforme sont disponibles." % paquets.get(racine, racine))
    else:
        c.faire.append("Sinon, demander à l'enseignant si ce module est disponible ici.")


@_pour(ImportError)
def _h_import(c):
    c.titre = "une importation impossible"
    m = re.search(r"cannot import name '(\\w+)' from '([\\w.]+)'", c.msg)
    if m:
        nom, module = m.group(1), m.group(2)
        c.pourquoi.append("Le module \`%s\` existe, mais ne contient rien qui s'appelle \`%s\`."
                          % (module, nom))
        mod = sys.modules.get(module)
        if mod is not None:
            proches = difflib.get_close_matches(nom, [n for n in dir(mod) if not n.startswith("_")], n=3, cutoff=0.6)
            if proches:
                c.faire.append("Noms proches : %s (attention aux majuscules)."
                               % ", ".join("\`%s\`" % p for p in proches))
        c.faire.append("Vérifier l'orthographe exacte, par exemple \`from PIL import Image\` "
                       "(I majuscule).")
        return
    c.faire.append("Vérifier le nom du module et qu'il est bien installé.")


_CARACTERES = {
    "«": "\\"", "»": "\\"", "“": "\\"", "”": "\\"", "„": "\\"", "’": "'", "‘": "'", "′": "'",
    "–": "-", "—": "-", "−": "-", "×": "*", "÷": "/", "…": "...", "≤": "<=", "≥": ">=",
    "≠": "!=", "²": "**2", "³": "**3", "·": "*", "√": "np.sqrt(...)", "π": "np.pi",
}


@_pour(SyntaxError)
def _h_syntaxe(c):
    msg = c.msg
    texte = c.ligne or ""
    if isinstance(c.exc, TabError):
        c.titre = "un mélange de tabulations et d'espaces"
    elif isinstance(c.exc, IndentationError):
        c.titre = "un décalage de ligne (indentation) incorrect"
    else:
        c.titre = "une ligne que Python ne sait pas lire (syntaxe)"
    c.pourquoi.append(_dans(
        "Avant d'exécuter une cellule, Python lit tout son contenu et vérifie qu'il respecte "
        "la grammaire du langage (la syntaxe). Ici, il a trouvé une construction qu'il ne "
        "comprend pas : la cellule n'a pas été exécutée du tout, pas même ses premières lignes.",
        "Avant d'exécuter un programme, Python lit tout le fichier et vérifie qu'il respecte "
        "la grammaire du langage (la syntaxe). Ici, il a trouvé une construction qu'il ne "
        "comprend pas : le programme n'a pas été exécuté du tout, pas même ses premières lignes."))
    m = re.search(r"invalid character '(.)' \\(U\\+([0-9A-Fa-f]+)\\)", msg)
    if m:
        car = m.group(1)
        remplacement = _CARACTERES.get(car)
        c.pourquoi.append(
            "Le caractère « %s » ressemble peut-être à un symbole de Python, mais n'en est pas "
            "un. Cela arrive souvent après un copier-coller depuis un traitement de texte, un "
            "PDF ou une page web, qui remplacent automatiquement certains caractères "
            "(guillemets, apostrophes, tirets)." % car)
        if remplacement:
            c.faire.append("Remplacer « %s » par \`%s\`, tapé au clavier." % (car, remplacement))
        else:
            c.faire.append("Supprimer ce caractère et le retaper au clavier.")
        return
    if "non-printable character" in msg:
        c.pourquoi.append(
            "La ligne contient un caractère invisible, souvent une espace insécable, ajoutée "
            "par un copier-coller ou par une combinaison de touches (Alt Gr + Espace, "
            "Option + Espace sur Mac).")
        c.faire.append("Effacer les espaces de la ligne et les retaper avec la barre d'espace.")
        return
    if "expected ':'" in msg:
        c.pourquoi.append("Les lignes qui commencent par \`if\`, \`elif\`, \`else\`, \`for\`, \`while\` "
                          "ou \`def\` doivent se terminer par deux-points \`:\`.")
        c.faire.append("Ajouter \`:\` à la fin de la ligne.")
        return
    m = re.search(r"'(.)' was never closed", msg)
    if m:
        b = m.group(1)
        fermante = {"(": ")", "[": "]", "{": "}"}.get(b, b)
        c.pourquoi.append(
            "Le signe \`%s\` ouvert ici n'est jamais refermé par \`%s\`. Python continue à lire "
            "en cherchant la fermeture, si bien que l'erreur est parfois signalée plus loin "
            "que l'oubli réel." % (b, fermante))
        c.faire.append("Compter les \`%s\` et les \`%s\` de la ligne : il doit y en avoir autant."
                       % (b, fermante))
        return
    if re.search(r"unmatched '(.)'", msg):
        c.pourquoi.append("Une parenthèse (ou un crochet) fermante n'a pas d'ouvrante "
                          "correspondante : il y en a une de trop, ou il manque une ouvrante "
                          "plus tôt.")
        c.faire.append("Compter les parenthèses ouvrantes et fermantes de la ligne.")
        return
    if "does not match opening parenthesis" in msg:
        c.pourquoi.append("Les paires doivent correspondre : \`(\` avec \`)\`, \`[\` avec \`]\`, "
                          "\`{\` avec \`}\`.")
        c.faire.append("Remplacer le signe fermant par celui qui correspond à l'ouvrant.")
        return
    if "unterminated" in msg and "string" in msg:
        c.pourquoi.append(
            "Un texte commence par un guillemet (\`'\` ou \`\\"\`) mais n'est pas refermé sur la "
            "même ligne. Les deux guillemets doivent être du même type.")
        if re.search(r"\\b[ldjnmstc]'|\\bqu'", texte, re.IGNORECASE):
            c.pourquoi.append(
                "Le texte contient une apostrophe (comme dans « l'image ») : si le texte est "
                "entre apostrophes, Python croit qu'il s'arrête là.")
            c.faire.append("Mettre le texte entre guillemets doubles : \`\\"l'image\\"\`.")
        c.faire.append("Ajouter le guillemet de fin, du même type que celui du début.")
        return
    if "invalid decimal literal" in msg or "invalid digit" in msg:
        c.pourquoi.append(
            "Un nombre est immédiatement suivi de lettres, par exemple \`2x\` ou \`3eme\`. Python "
            "ne fait pas de multiplication implicite, et un nom de variable ne peut pas "
            "commencer par un chiffre (\`essai1\` est permis, \`1essai\` ne l'est pas).")
        c.faire.append("Pour multiplier, écrire le signe : \`2 * x\`.")
        return
    if "leading zeros" in msg:
        c.faire.append("Écrire le nombre sans zéro au début : \`8\` et non \`08\`.")
        return
    if "forgot a comma" in msg:
        c.pourquoi.append("Deux éléments se suivent sans séparation, par exemple dans une "
                          "liste ou entre les arguments d'une fonction.")
        c.faire.append("Ajouter la virgule manquante entre les deux éléments.")
        return
    if "'==' or ':=' instead of '='" in msg or "instead of '='" in msg:
        c.pourquoi.append("Dans une condition (\`if\`, \`while\`), on compare avec \`==\` (double "
                          "égal). Le signe \`=\` seul sert à donner une valeur à une variable.")
        c.faire.append("Écrire \`==\` pour comparer : \`if x == 3:\`.")
        return
    if msg.startswith("cannot assign to"):
        c.pourquoi.append(
            "Le signe \`=\` range la valeur de droite dans la variable de gauche. À gauche, il "
            "faut donc un nom de variable (ou une case de tableau, comme \`image[0, 0]\`), et "
            "non un calcul, un appel de fonction ou une valeur : \`x + 1 = y\` est interdit.")
        c.faire.append("Mettre le nom de la variable à gauche : \`y = x + 1\`.")
        return
    if isinstance(c.exc, TabError):
        c.pourquoi.append("Le décalage de cette ligne mélange des tabulations et des espaces, "
                          "que Python ne sait pas comparer.")
        c.faire.append("Effacer le décalage de la ligne et le refaire comme celui des autres "
                       "lignes du bloc.")
        return
    if "expected an indented block" in msg:
        c.pourquoi.append(
            "Après une ligne terminée par \`:\` (\`for\`, \`if\`, \`def\`…), les lignes du bloc "
            "doivent être décalées vers la droite (indentées), en général de 4 espaces ou "
            "d'une tabulation. Ici, la ligne suivante n'est pas décalée.")
        c.faire.append("Décaler vers la droite la ou les lignes du bloc (touche Tab).")
        return
    if "unexpected indent" in msg:
        c.pourquoi.append(
            "Cette ligne est décalée vers la droite alors que rien ne l'exige : elle ne suit "
            "pas une ligne terminée par \`:\`. Souvent, c'est une espace en trop au début de "
            "la ligne.")
        c.faire.append("Supprimer les espaces au début de la ligne pour l'aligner sur la "
                       "précédente.")
        return
    if "unindent does not match" in msg:
        c.pourquoi.append(
            "Le décalage de cette ligne ne correspond à aucun des décalages précédents : par "
            "exemple 3 espaces au lieu de 4.")
        c.faire.append("Aligner la ligne exactement sur le bloc auquel elle appartient.")
        return
    if "Missing parentheses in call to 'print'" in msg:
        c.faire.append("En Python 3, \`print\` est une fonction : \`print(\\"bonjour\\")\`.")
        return
    if "incomplete input" in msg or "unexpected EOF" in msg:
        c.pourquoi.append("Le code s'arrête alors qu'il n'est pas terminé : parenthèse non "
                          "refermée, bloc vide après \`:\`…")
        c.faire.append(_dans("Compléter la fin de la cellule.", "Compléter la fin du programme."))
        return
    if "'return' outside function" in msg:
        c.faire.append("\`return\` ne s'utilise qu'à l'intérieur d'une fonction (\`def\`). "
                       "Pour afficher un résultat, utiliser \`print(...)\`.")
        return
    if "positional argument follows keyword argument" in msg:
        c.faire.append("Placer les arguments nommés (comme \`force=0.1\`) après les arguments "
                       "sans nom.")
        return
    if re.search(r"\\belse\\s+if\\b", texte):
        c.faire.append("En Python, on écrit \`elif\` et non \`else if\`.")
        return
    if re.search(r"=>|=<", texte):
        c.faire.append("Les comparaisons s'écrivent \`>=\` et \`<=\`, le signe égal en second.")
        return
    if re.search(r"(?<![=<>!])=(?!=)", texte) and re.match(r"\\s*(if|elif|while)\\b", texte):
        c.faire.append("Pour comparer, écrire \`==\` (double égal) et non \`=\`.")
        return
    c.pourquoi.append(
        "La position indiquée est l'endroit où Python s'est aperçu du problème ; l'erreur se "
        "trouve parfois juste avant, à la fin de la ligne précédente.")
    c.faire.append("Regarder l'endroit souligné et ce qui le précède : opérateur manquant "
                   "(\`*\`), virgule, guillemet, parenthèse, deux-points…")


@_pour(AssertionError)
def _h_assertion(c):
    c.titre = "une vérification qui a échoué"
    c.pourquoi.append("Une instruction \`assert\` vérifie qu'une condition est vraie. Ici elle "
                      "est fausse%s." % ((" : " + c.msg) if c.msg else ""))
    c.faire.append("Relire la condition testée et vérifier les valeurs avec \`print(...)\`.")


@_pour(NotImplementedError)
def _h_non_ecrit(c):
    c.titre = "une fonction pas encore écrite"
    c.faire.append("Compléter le code de la fonction à l'endroit indiqué.")


@_pour("UnidentifiedImageError", OSError)
def _h_systeme(c):
    c.titre = "une erreur de fichier ou de système"
    m = re.search(r"cannot write mode (\\w+) as (\\w+)", c.msg)
    if m:
        c.pourquoi.append("Le format %s n'accepte pas les images en mode %s (par exemple la "
                          "transparence RGBA ne peut pas être enregistrée en JPEG)."
                          % (m.group(2), m.group(1)))
        c.faire.append("Convertir avant d'enregistrer : \`image_pil.convert(\\"RGB\\").save(...)\`, "
                       "ou enregistrer en PNG.")
        return
    c.generique = True
    c.faire.append("Vérifier le nom, l'emplacement et le format du fichier.")


def _h_opencv(c):
    c.titre = "OpenCV a refusé les données reçues"
    if "_src.empty()" in c.msg or "empty()" in c.msg:
        c.pourquoi.append(
            "OpenCV a reçu une image vide. Presque toujours, l'image vient de "
            "\`cv2.imread(...)\` et le fichier n'a pas été trouvé : \`cv2.imread\` ne signale "
            "alors aucune erreur et renvoie \`None\`.")
        c.faire.append("Vérifier le nom et l'emplacement du fichier image ; tester avec "
                       "\`print(image is None)\` juste après \`cv2.imread\`.")
        return
    if "remap" in c.msg:
        c.pourquoi.append("\`cv2.remap\` attend des cartes de coordonnées de type \`float32\`, "
                          "de la même taille que l'image de sortie.")
        c.faire.append("Convertir les cartes : \`map_x.astype(np.float32)\`, et vérifier leur "
                       "forme.")
        return
    c.generique = True
    c.pourquoi.append(
        "OpenCV vérifie le type et la forme des tableaux qu'on lui donne. Il attend en "
        "général des images de type \`uint8\` (entiers de 0 à 255) ou \`float32\`, de forme "
        "(hauteur, largeur, 3) ou (hauteur, largeur).")
    c.faire.append("Afficher \`image.dtype\` et \`image.shape\`, puis convertir si besoin avec "
                   "\`.astype(np.uint8)\` ou \`.astype(np.float32)\`.")


def _h_generique(c):
    c.generique = True
    nom_base = None
    for k in type(c.exc).__mro__[1:]:
        if k.__name__ in ("ValueError", "TypeError", "LookupError", "ArithmeticError",
                          "OSError", "RuntimeError", "ImportError"):
            nom_base = k.__name__
            break
    descriptions = {
        "ValueError": "une valeur qui ne convient pas",
        "TypeError": "un type de valeur qui ne convient pas",
        "LookupError": "un élément introuvable",
        "ArithmeticError": "une erreur de calcul",
        "OSError": "une erreur de fichier ou de système",
        "RuntimeError": "une erreur pendant l'exécution",
        "ImportError": "une importation impossible",
    }
    c.titre = descriptions.get(nom_base, "une erreur pendant l'exécution")
    c.pourquoi.append(
        "L'erreur %s a interrompu %s : les lignes situées après la ligne fautive "
        "n'ont pas été exécutées." % (c.type, _dans("la cellule", "le programme")))
    if c.bibliotheque:
        c.pourquoi.append("Elle s'est déclenchée à l'intérieur du module %s, à cause des "
                          "valeurs que la ligne ci-dessus lui a données." % c.bibliotheque)
    c.faire.append("Lire attentivement la description après le nom de l'erreur, puis "
                   "vérifier les valeurs utilisées dans la ligne avec \`print(...)\`.")


# ---------------------------------------------------------------------------
# Mise en forme
# ---------------------------------------------------------------------------

def _uniques(elements):
    vus, res = set(), []
    for e in elements:
        if e not in vus:
            vus.add(e)
            res.append(e)
    return res


def _avec_article(ou):
    """« la cellule [8] », « le fichier main.py »."""
    return ("le " if ou.startswith("fichier") else "la ") + ou


def _phrase_lieu(lieu, bibliotheque=None):
    if lieu is None:
        return ""
    if lieu.get("fonction"):
        p = "Dans la fonction \`%s\` (%s), ligne %s :" % (lieu["fonction"], lieu["ou"], lieu["ligne"])
    else:
        p = "%s, ligne %s :" % (lieu["ou"].capitalize(), lieu["ligne"])
    return p


_S_BOITE = ("border-left:5px solid #e07b00;background:rgba(224,123,0,0.07);"
            "padding:10px 14px;margin:8px 0;border-radius:4px;"
            "font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;"
            "font-size:14px;line-height:1.5;color:inherit;max-width:62em;")
_S_TITRE = "font-weight:700;font-size:15px;margin-bottom:4px;"
_S_ETIQ = "font-weight:700;margin:10px 0 2px 0;"
_S_CODE = ("background:rgba(127,127,127,0.16);padding:1px 4px;border-radius:3px;"
           "font-family:Menlo,Consolas,'DejaVu Sans Mono',monospace;font-size:12.5px;")
_S_PRE = ("background:rgba(127,127,127,0.12);padding:6px 10px;border-radius:4px;"
          "margin:4px 0;overflow-x:auto;font-family:Menlo,Consolas,'DejaVu Sans Mono',monospace;"
          "font-size:12.5px;line-height:1.45;white-space:pre;color:inherit;")
_S_FAUTE = "background:rgba(230,60,60,0.28);border-bottom:2px solid #d33;"
_S_INDICE = "margin-top:10px;padding:6px 10px;border-radius:4px;background:rgba(40,140,220,0.13);"
_S_METHODE = "margin-top:10px;font-size:12.5px;opacity:0.8;"
_S_LISTE = "margin:2px 0 2px 1.4em;padding:0;"


def _code_html(s):
    sortie = []
    for i, morceau in enumerate(re.split(r"\`([^\`]+)\`", s)):
        if i % 2:
            sortie.append('<code style="%s">%s</code>' % (_S_CODE, _html.escape(morceau)))
        else:
            sortie.append(_html.escape(morceau))
    return "".join(sortie)


def _bloc_ligne_html(lieu):
    code = lieu.get("code") or ""
    if not code:
        return ""
    prefixe = "%4s │ " % lieu.get("ligne", "")
    col, fin = lieu.get("col"), lieu.get("fin")
    e = _html.escape
    if col is not None and fin is not None and 0 <= col < fin <= len(code) + 1:
        fin = min(fin, len(code))
        if fin <= col:
            corps = e(code[:col]) + '<span style="%s">&nbsp;</span>' % _S_FAUTE
        else:
            corps = (e(code[:col]) + '<span style="%s">' % _S_FAUTE + e(code[col:fin])
                     + "</span>" + e(code[fin:]))
    else:
        corps = e(code)
    return '<pre style="%s"><span style="opacity:0.5">%s</span>%s</pre>' % (_S_PRE, e(prefixe), corps)


_METHODE = ("Méthode pour toute erreur : 1. lire la dernière ligne du message de Python "
            "(le nom de l'erreur, puis sa description) ; 2. regarder la ligne indiquée ; "
            "3. vérifier les valeurs des variables avec \`print(...)\` ; 4. corriger une "
            "seule chose à la fois, puis relancer.")


def _vers_html(a):
    e = _html.escape
    h = ['<div style="%s">' % _S_BOITE]
    h.append('<div style="%s">Aide : %s, %s</div>' % (_S_TITRE, e(a["type"]), e(a["titre"])))
    h.append('<div><span style="opacity:0.75">Python dit :</span> <code style="%s">%s</code></div>'
             % (_S_CODE, e(a["message"])))
    if a["traduction"]:
        h.append('<div><span style="opacity:0.75">En français :</span> %s</div>' % e(a["traduction"]))
    if a["lieu"]:
        h.append('<div style="%s">Où ?</div>' % _S_ETIQ)
        h.append("<div>%s</div>" % _code_html(_phrase_lieu(a["lieu"])))
        h.append(_bloc_ligne_html(a["lieu"]))
        if a["appel"]:
            h.append("<div>%s</div>" % _code_html(
                "Cette fonction a été appelée depuis %s, ligne %s :"
                % (_avec_article(a["appel"]["ou"]), a["appel"]["ligne"])))
            h.append(_bloc_ligne_html(a["appel"]))
        if a["bibliotheque"]:
            h.append("<div>%s</div>" % _code_html(
                "L'erreur s'est déclenchée à l'intérieur du module %s, mais c'est cette ligne "
                "qui lui a transmis des valeurs qui ne conviennent pas." % a["bibliotheque"]))
    if a["pourquoi"]:
        h.append('<div style="%s">Pourquoi ?</div>' % _S_ETIQ)
        for p in a["pourquoi"]:
            if isinstance(p, tuple):
                h.append('<pre style="%s">%s</pre>' % (_S_PRE, e(p[1])))
            else:
                h.append('<div style="margin:3px 0">%s</div>' % _code_html(p))
    if a["faire"]:
        h.append('<div style="%s">Que faire ?</div>' % _S_ETIQ)
        h.append('<ol style="%s">' % _S_LISTE)
        for f in a["faire"]:
            h.append("<li>%s</li>" % _code_html(f))
        h.append("</ol>")
    if a["variables"]:
        h.append('<div style="%s">Valeurs au moment de l\\'erreur</div>' % _S_ETIQ)
        h.append('<ul style="%s">' % _S_LISTE)
        for nom, desc in a["variables"]:
            h.append('<li><code style="%s">%s</code> : %s</li>' % (_S_CODE, e(nom), e(desc)))
        h.append("</ul>")
    if a["indice"]:
        h.append('<div style="%s"><b>Indice pour cette activité :</b> %s</div>'
                 % (_S_INDICE, _code_html(a["indice"])))
    if a.get("methode"):
        h.append('<div style="%s">%s</div>' % (_S_METHODE, _code_html(_METHODE)))
    h.append("</div>")
    return "".join(h)


def _envelopper(texte, retrait="    "):
    return textwrap.fill(texte, width=88, initial_indent=retrait, subsequent_indent=retrait)


def _bloc_ligne_texte(lieu):
    code = lieu.get("code") or ""
    if not code:
        return []
    prefixe = "    %4s | " % lieu.get("ligne", "")
    lignes = [prefixe + code]
    col, fin = lieu.get("col"), lieu.get("fin")
    if col is not None and fin is not None:
        lignes.append(" " * (len(prefixe) + col) + "^" * max(1, min(fin, len(code)) - col))
    return lignes


def _vers_texte(a):
    t = []
    t.append("=" * 88)
    t.append("AIDE : %s, %s" % (a["type"], a["titre"]))
    t.append("Python dit  : %s" % a["message"])
    if a["traduction"]:
        t.append("En français : %s" % a["traduction"])
    if a["lieu"]:
        t.append("")
        t.append("Où ? " + _phrase_lieu(a["lieu"]))
        t.extend(_bloc_ligne_texte(a["lieu"]))
        if a["appel"]:
            t.append("Cette fonction a été appelée depuis %s, ligne %s :"
                     % (_avec_article(a["appel"]["ou"]), a["appel"]["ligne"]))
            t.extend(_bloc_ligne_texte(a["appel"]))
        if a["bibliotheque"]:
            t.append(_envelopper("L'erreur s'est déclenchée à l'intérieur du module %s, mais "
                                 "c'est cette ligne qui lui a transmis des valeurs qui ne "
                                 "conviennent pas." % a["bibliotheque"], ""))
    if a["pourquoi"]:
        t.append("")
        t.append("Pourquoi ?")
        for p in a["pourquoi"]:
            if isinstance(p, tuple):
                t.extend("      " + l for l in p[1].splitlines())
            else:
                t.append(_envelopper(p))
    if a["faire"]:
        t.append("")
        t.append("Que faire ?")
        for i, f in enumerate(a["faire"], 1):
            t.append(textwrap.fill(f, width=88, initial_indent="  %d. " % i,
                                   subsequent_indent="     "))
    if a["variables"]:
        t.append("")
        t.append("Valeurs au moment de l'erreur :")
        for nom, desc in a["variables"]:
            t.append(textwrap.fill("%s : %s" % (nom, desc), width=88,
                                   initial_indent="  - ", subsequent_indent="    "))
    if a["indice"]:
        t.append("")
        t.append(textwrap.fill("Indice pour cette activité : " + a["indice"], width=88))
    if a.get("methode"):
        t.append("")
        t.append(textwrap.fill(_METHODE, width=88))
    t.append("=" * 88)
    return "\\n".join(t)
`,E=`# Les aides à l'écriture de la salle des machines, appelées par l'éditeur pendant que l'élève tape :
# - analyser(source) : le linter (erreurs de syntaxe, noms définis nulle part, pièges de débutant), en français ;
# - completer(source, avant) : la complétion après un point (« Image. », « cv2. », « img. ») ;
# - documenter(source, nom) : la signature, la documentation et la fiche en français d'un nom.
# pyflakes complète le linter et jedi la complétion quand le worker a pu les charger (accord du 23 décembre 2026) ; sans
# eux, tout marche encore avec compile(), le module ast, dir() et inspect.

import ast
import builtins
import difflib
import importlib
import inspect
import json
import keyword
import re
import sys

import aide_erreurs
import salle
from fiches import FICHES

FOURNIS = {"montrer", "image_en_ligne", "__name__", "__file__", "__doc__"}


def _sans_balises(texte):
    return texte.replace("\`", "")


# ---------------------------------------------------------------------------
# Linter
# ---------------------------------------------------------------------------

def _diag(ligne, col, fin_ligne, fin_col, gravite, message):
    return {"ligne": ligne, "col": col, "finLigne": fin_ligne, "finCol": fin_col, "gravite": gravite,
            "message": message}


def _colonnes(source, n):
    """Début et fin d'un nœud en caractères : ast compte en octets UTF-8, un « é » en vaut deux."""
    lignes = source.split("\\n")

    def car(ligne, octets):
        texte = lignes[ligne - 1] if 0 < ligne <= len(lignes) else ""
        return len(texte.encode("utf-8")[:octets].decode("utf-8", "ignore"))
    return n.lineno, car(n.lineno, n.col_offset), n.end_lineno, car(n.end_lineno, n.end_col_offset)


def _noms_definis(arbre):
    """Tous les noms qui reçoivent une valeur quelque part (sans tenir compte de l'ordre ni des fonctions :
    le linter ne signale que les noms définis nulle part, pour ne jamais se tromper)."""
    noms, etoile = set(), False
    for n in ast.walk(arbre):
        if isinstance(n, ast.Name) and isinstance(n.ctx, (ast.Store, ast.Del)):
            noms.add(n.id)
        elif isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            noms.add(n.name)
        elif isinstance(n, ast.arguments):
            for a in n.posonlyargs + n.args + n.kwonlyargs + [n.vararg, n.kwarg]:
                if a is not None:
                    noms.add(a.arg)
        elif isinstance(n, (ast.Import, ast.ImportFrom)):
            for a in n.names:
                if a.name == "*":
                    etoile = True
                else:
                    noms.add(a.asname or a.name.split(".")[0])
        elif isinstance(n, ast.ExceptHandler) and n.name:
            noms.add(n.name)
        elif isinstance(n, (ast.Global, ast.Nonlocal)):
            noms.update(n.names)
        elif isinstance(n, (ast.MatchAs, ast.MatchStar)) and n.name:
            noms.add(n.name)
    return noms, etoile


def _en_francais(m, connus):
    """(gravité, message en français, mot à souligner) d'un message de pyflakes ; None : on n'en dit rien."""
    genre, args = type(m).__name__, m.message_args
    nom = str(args[0]) if args else ""
    court = nom.split(" as ")[-1].split(".")[0]
    if genre == "UnusedImport":
        return "info", f"« {nom} » est importé mais jamais utilisé", court
    if genre == "UnusedVariable":
        return "info", f"La variable « {nom} » reçoit une valeur, mais n'est jamais utilisée ensuite", nom
    if genre == "UndefinedName":
        idee = difflib.get_close_matches(nom, sorted(connus - {nom}), n=1, cutoff=0.65)
        return "warning", (f"« {nom} » n'existe pas à cet endroit : une variable créée dans une fonction n'existe que "
                           f"dans cette fonction" + (f". Ou bien « {idee[0]} » ?" if idee else "")), nom
    if genre == "UndefinedLocal":
        return "warning", (f"« {nom} » est utilisée avant d'avoir une valeur dans cette fonction (elle y est modifiée "
                           f"plus bas : Python la croit locale)"), nom
    if genre == "RedefinedWhileUnused":
        return "warning", f"« {nom} » est définie une deuxième fois : la première (ligne {args[1]}) ne sert à rien", nom
    if genre == "ImportShadowedByLoopVar":
        return "warning", f"La boucle remplace le module « {nom} » par une valeur : choisir un autre nom", nom
    if genre == "FStringMissingPlaceholders":
        return "info", "Ce f-string ne contient aucune accolade { } : le f ne sert à rien", ""
    if genre == "IsLiteral":
        return "warning", "Pour comparer des valeurs, écrire == (et non is)", ""
    if genre == "ReturnOutsideFunction":
        return "error", "return ne s'utilise que dans une fonction (def)", "return"
    if genre in ("ContinueOutsideLoop", "BreakOutsideLoop"):
        return "error", "break et continue ne s'utilisent que dans une boucle", ""
    if genre == "MultiValueRepeatedKeyLiteral":
        return "warning", f"La clé {nom} est écrite deux fois dans ce dictionnaire : seule la dernière compte", ""
    if genre in ("IfTuple", "AssertTuple"):
        return "warning", "Cette condition est toujours vraie : la virgule en fait un groupe de valeurs", ""
    return None


def _de_pyflakes(arbre, source, deja, connus, etoile):
    if "pyflakes" not in sys.modules:
        return []
    try:
        from pyflakes.checker import Checker
        messages = Checker(arbre, filename="main.py", builtins=FOURNIS).messages
    except Exception:
        return []
    lignes, res = source.split("\\n"), []
    # « utilisée avant d'avoir une valeur » dit déjà tout : pas en plus « jamais utilisée »
    trop_tot = {m.message_args[0] for m in messages if type(m).__name__ == "UndefinedLocal"}
    messages = [m for m in messages if not (type(m).__name__ == "UnusedVariable" and m.message_args[0] in trop_tot)]
    for m in sorted(messages, key=lambda m: (m.lineno, m.col)):
        fr = None if m.lineno in deja or (etoile and type(m).__name__ == "UndefinedName") else _en_francais(m, connus)
        if not fr or not 0 < m.lineno <= len(lignes):
            continue
        gravite, message, mot = fr
        texte = lignes[m.lineno - 1]
        col = len(texte.encode("utf-8")[:m.col].decode("utf-8", "ignore"))
        trouve = re.search(rf"(?<!\\w){re.escape(mot)}(?!\\w)", texte[col:]) if mot else None
        if trouve:
            res.append(_diag(m.lineno, col + trouve.start(), m.lineno, col + trouve.end(), gravite, message))
        else:
            res.append(_diag(m.lineno, col, m.lineno, len(texte.rstrip()), gravite, message))
    return res


def _appels(arbre):
    return {n.func.id for n in ast.walk(arbre) if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}


def analyser(source, exercice=False):
    """Les problèmes du programme, sans l'exécuter : liste JSON de diagnostics.
    Dans un exercice, une fonction jamais appelée est normale : c'est « Vérifier » qui l'appelle."""
    diags = []
    try:
        arbre = compile(source, "main.py", "exec", ast.PyCF_ONLY_AST)
    except SyntaxError as e:
        ligne = e.lineno or 1
        col = max(0, (e.offset or 1) - 1)
        fin = (e.end_offset or 0) - 1
        fin_ligne = e.end_lineno or ligne
        if fin_ligne != ligne or fin <= col:
            fin_ligne, fin = ligne, col + 1
        message = aide_erreurs._traduire(e.msg or "") or e.msg or "syntaxe invalide"
        message = message[0].upper() + message[1:]
        try:
            a = aide_erreurs._analyser(e, None)
            if a["faire"]:
                message = message.rstrip(" .")
                message += (" " if message[-1] in "?!" else ". ") + _sans_balises(a["faire"][0]).removesuffix(":.")
        except Exception:
            pass
        diags.append(_diag(ligne, col, fin_ligne, fin, "error", message))
        return json.dumps(diags)
    except (ValueError, OverflowError):
        return json.dumps(diags)

    definis, etoile = _noms_definis(arbre)
    connus = definis | set(dir(builtins)) | FOURNIS
    deja = set()
    for n in ast.walk(arbre):
        # un nom lu qui n'est défini nulle part : une faute de frappe, ou un texte sans guillemets
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load) and not etoile and n.id not in connus:
            proches = difflib.get_close_matches(n.id, sorted(connus - {n.id}), n=1, cutoff=0.65)
            exacts = [k for k in connus if k.lower() == n.id.lower() and k != n.id]
            idee = (exacts or proches)
            message = f"« {n.id} » n'est défini nulle part dans le programme"
            message += f" : vouliez-vous dire « {idee[0]} » ?" if idee else " : faute de frappe, ou texte sans guillemets ?"
            if (n.id, n.lineno) not in deja:
                deja.add((n.id, n.lineno))
                diags.append(_diag(*_colonnes(source, n), "warning", message))
        # « print » seul, sans parenthèses : rien ne s'affiche
        elif isinstance(n, ast.Expr) and isinstance(n.value, ast.Name) and n.value.id in ("print", "input"):
            diags.append(_diag(*_colonnes(source, n), "warning",
                               f"{n.value.id} sans parenthèses ne fait rien : écrire {n.value.id}(...)"))
        # une comparaison seule sur sa ligne : sans doute un = voulu
        elif isinstance(n, ast.Expr) and isinstance(n.value, ast.Compare) and isinstance(n.value.ops[0], ast.Eq):
            diags.append(_diag(*_colonnes(source, n), "warning",
                               "Cette comparaison (==) ne change rien : pour ranger une valeur dans une variable, "
                               "un seul signe ="))
    diags += _de_pyflakes(arbre, source, {d["ligne"] for d in diags}, connus, etoile)
    # une fonction définie mais jamais appelée (gag G41 de Pyperasse)
    appelees = _appels(arbre) | {n.attr for n in ast.walk(arbre) if isinstance(n, ast.Attribute)}
    utilisees = {n.id for n in ast.walk(arbre) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)}
    for n in arbre.body:
        if not exercice and isinstance(n, ast.FunctionDef) and n.name not in appelees and n.name not in utilisees:
            debut = n.col_offset + 4  # « def » est en début de ligne : pas d'accent avant
            diags.append(_diag(n.lineno, debut, n.lineno, debut + len(n.name), "info",
                               f"La fonction {n.name} est définie mais jamais appelée : elle ne fera rien "
                               f"tant qu'aucune ligne n'écrit {n.name}(...)"))
    return json.dumps(diags)


# ---------------------------------------------------------------------------
# Trouver l'objet derrière un nom (cv2.cvtColor, Image.open, img.resize...)
# ---------------------------------------------------------------------------

def _imports(source):
    """Les imports du programme : nom local -> (module, attribut ou None)."""
    res = {}
    try:
        arbre = ast.parse(source)
    except SyntaxError:
        # programme en cours d'écriture : on lit quand même les lignes d'import
        arbre = ast.parse("\\n".join(l for l in source.splitlines() if re.match(r"\\s*(import|from)\\s", l)) or "pass")
    for n in ast.walk(arbre):
        if isinstance(n, ast.Import):
            for a in n.names:
                res[a.asname or a.name.split(".")[0]] = (a.name if a.asname else a.name.split(".")[0], None)
        elif isinstance(n, ast.ImportFrom) and n.module and not n.level:
            for a in n.names:
                if a.name != "*":
                    res[a.asname or a.name] = (n.module, a.name)
    return res


_IMAGE, _TABLEAU = ("PIL.Image", "Image"), ("numpy", "ndarray")
# Ce que rendent les fonctions du parcours : jedi ne sait pas le deviner pour Pillow et OpenCV (essayé avec jedi 0.19.2).
RENVOIE = {
    **{f"PIL.Image.{f}": _IMAGE for f in ("open", "new", "fromarray", "Image.convert", "Image.resize", "Image.crop",
                                          "Image.rotate", "Image.copy")},
    "image_en_ligne": _IMAGE,
    **{f"cv2.{f}": _TABLEAU for f in ("imread", "cvtColor", "resize", "GaussianBlur", "Canny")},
}


def _deviner(source, nom, profondeur=0):
    """La classe d'une variable pas encore calculée, d'après sa dernière affectation (img = Image.open(...))."""
    appels = re.findall(rf"^[ \\t]*{re.escape(nom)}[ \\t]*=[ \\t]*([A-Za-z_][\\w.]*)\\(", source, re.M)
    if not appels or profondeur > 5:
        return None
    ok, fonction = _resoudre(source, appels[-1], profondeur + 1)
    cible = RENVOIE.get(appels[-1]) or (RENVOIE.get(_qualifie(fonction, appels[-1], source)) if ok else None)
    try:
        return getattr(importlib.import_module(cible[0]), cible[1]) if cible else None
    except Exception:
        return None


def _resoudre(source, chemin, profondeur=0):
    """L'objet désigné par « a.b.c », cherché dans les variables du dernier lancement puis dans les imports."""
    parties = chemin.split(".")
    tete = parties[0]
    espace = salle.espace_courant()
    trouve, obj = False, None
    if tete in espace:
        trouve, obj = True, espace[tete]
    else:
        imp = _imports(source).get(tete)
        if imp:
            try:
                module = importlib.import_module(imp[0])
                obj = getattr(module, imp[1]) if imp[1] else module
                trouve = True
            except Exception:
                try:
                    obj, trouve = importlib.import_module(f"{imp[0]}.{imp[1]}"), True
                except Exception:
                    trouve = False
        elif hasattr(builtins, tete):
            trouve, obj = True, getattr(builtins, tete)
        else:
            obj = _deviner(source, tete, profondeur)
            trouve = obj is not None
    if not trouve:
        return False, None
    for p in parties[1:]:
        try:
            obj = getattr(obj, p)
        except Exception:
            return False, None
    return True, obj


def _genre(obj):
    if inspect.ismodule(obj):
        return "namespace"
    if inspect.isclass(obj):
        return "class"
    if callable(obj):
        return "function"
    if isinstance(obj, (int, float, str)):
        return "constant"
    return "variable"


def _signature(obj, nom=""):
    try:
        return f"{nom}{inspect.signature(obj)}"
    except (TypeError, ValueError):
        doc = inspect.getdoc(obj) or ""
        premiere = doc.strip().splitlines()[0] if doc.strip() else ""
        # OpenCV met la signature en tête de sa documentation : « cvtColor(src, code[, dst]) -> dst »
        if premiere and "(" in premiere and len(premiere) < 200:
            return premiere
        return nom


def _qualifie(obj, chemin, source):
    """Le nom complet d'un objet, pour retrouver sa fiche : « PIL.Image.open », « cv2.cvtColor »."""
    tete = chemin.split(".")[0]
    imp = _imports(source).get(tete)
    if imp:
        base = imp[0] + ("." + imp[1] if imp[1] else "")
        return ".".join([base] + chemin.split(".")[1:])
    if hasattr(obj, "__module__") and hasattr(obj, "__qualname__"):
        return f"{obj.__module__}.{obj.__qualname__}"
    return chemin


def _fiche(obj, chemin, source):
    """La fiche en français d'un objet : par son nom complet, son nom seul, ou la classe qui porte l'attribut."""
    fiche = FICHES.get(_qualifie(obj, chemin, source)) or FICHES.get(chemin)
    if fiche or "." not in chemin:
        return fiche
    parent, attribut = chemin.rsplit(".", 1)
    ok, p = _resoudre(source, parent)
    for classe in ((p if inspect.isclass(p) else type(p)).__mro__ if ok else ()):
        fiche = FICHES.get(f"{classe.__module__}.{classe.__qualname__}.{attribut}")
        if fiche:
            return fiche
    return None


def _jedi(source):
    """L'analyse de jedi : les variables pas encore calculées et les fonctions de l'élève. None s'il n'est pas chargé."""
    if "jedi" not in sys.modules:
        return None
    import jedi  # InterpreterEnvironment : les modules de ce Python-ci, sans lancer un autre processus
    return jedi.Script(source, path="main.py", environment=jedi.InterpreterEnvironment())


def _completer_jedi(source, position):
    try:
        s = _jedi(source)
        if s is None or not position:
            return None
        noms = [c for c in s.complete(*position) if not c.name.startswith("_")]
        genres = {"module": "namespace", "class": "class", "function": "function", "instance": "variable"}
        return {"options": [{"label": c.name, "type": genres.get(c.type, "variable"), "detail": "", "fiche": False}
                            for c in noms[:300]], "tronque": len(noms) > 300}
    except Exception:
        return None


def _documenter_jedi(source, position):
    try:
        s = _jedi(source)
        noms = s.help(*position) if s and position else []
        if not noms or noms[0].type in ("keyword", "statement", "param"):
            return None
        n = noms[0]
        signatures = n.get_signatures()
        qualifie = n.full_name or n.name
        return {"nom": n.name, "signature": signatures[0].to_string() if signatures else "",
                "doc": n.docstring(raw=True)[:1500], "fiche": FICHES.get(qualifie) or FICHES.get(n.name)}
    except Exception:
        return None


def completer(source, avant, position=None):
    """Propositions après un point, pour la fin de « avant » (le texte de la ligne jusqu'au curseur).
    « position » : (ligne, colonne) du curseur, pour jedi quand le nom n'a pas encore de valeur."""
    vide = {"options": []}
    m = re.search(r"([A-Za-z_][\\w.]*)\\.(\\w*)$", avant)
    if not m:
        return json.dumps(vide)  # un nom seul : l'éditeur le propose déjà (mots-clés, fonctions, noms du programme)
    ok, obj = _resoudre(source, m.group(1))
    if not ok:
        return json.dumps(_completer_jedi(source, position) or vide)
    prefixe, options = m.group(2), []
    for nom in dir(obj):
        if not nom.startswith(prefixe) or (nom.startswith("_") and not prefixe.startswith("_")):
            continue
        try:
            valeur = getattr(obj, nom)
        except Exception:
            continue
        options.append({"label": nom, "type": _genre(valeur),
                        "detail": _signature(valeur, nom)[:90] if callable(valeur) else type(valeur).__name__,
                        "fiche": bool(_fiche(valeur, f"{m.group(1)}.{nom}", source))})
    # d'abord ce qui a une fiche en français, puis les fonctions, puis le reste (cv2 a plus de 2 000 noms)
    ordre = {"function": 1, "class": 1, "namespace": 2, "variable": 2, "constant": 3}
    options.sort(key=lambda o: (not o["fiche"], ordre.get(o["type"], 2), o["label"].lower()))
    return json.dumps({"options": options[:300], "tronque": len(options) > 300})


def documenter(source, chemin, position=None):
    """La signature, la documentation (début) et la fiche en français d'un nom : JSON, ou "null"."""
    if keyword.iskeyword(chemin.split(".")[0]):
        return "null"
    ok, obj = _resoudre(source, chemin)
    if not ok:
        return json.dumps(_documenter_jedi(source, position))
    fiche = _fiche(obj, chemin, source)
    doc = inspect.getdoc(obj) or ""
    if not (callable(obj) or inspect.ismodule(obj)):
        doc = f"{type(obj).__name__} : {repr(obj)[:200]}"
    return json.dumps({
        "nom": _qualifie(obj, chemin, source),
        "signature": _signature(obj, chemin.split(".")[-1]) if callable(obj) else "",
        "doc": doc[:1500],
        "fiche": fiche,
    })
`,j=`# Fiches en français des fonctions du parcours, montrées au survol avant la documentation d'origine (en anglais).
# Clé : le nom complet (PIL.Image.open, cv2.cvtColor) ou le nom seul (montrer, print). À relire par l'enseignant.


def _f(role, exemple, **params):
    return {"role": role, "params": [[k.rstrip("_"), v] for k, v in params.items()], "exemple": exemple}


_IMG = "PIL.Image.Image."

FICHES = {
    # La salle des machines
    "montrer": _f("Affiche une image dans la console.", "montrer(img, \\"avant\\")",
                  image="image Pillow, ou tableau numpy en rouge, vert, bleu", titre="légende, facultative"),
    "image_en_ligne": _f("Télécharge une image depuis une adresse web et la rend comme image Pillow. "
                         "Le site doit l'autoriser (Wikimedia Commons le fait).",
                         "img = image_en_ligne(\\"https://...\\")", adresse="l'adresse de l'image, avec https://"),
    # Python
    "print": _f("Affiche des valeurs dans la console, séparées par une espace.", "print(\\"total :\\", 12)",
                sep="ce qui sépare les valeurs (une espace si on ne dit rien)",
                end="ce qui suit la dernière valeur (un retour à la ligne si on ne dit rien)"),
    "input": _f("Affiche une question, attend une ligne tapée au clavier et rend cette ligne : toujours un texte.",
                "age = int(input(\\"Ton âge ? \\"))", prompt="la question affichée"),
    "range": _f("Une suite d'entiers, pour une boucle for. La fin n'est pas comprise.",
                "for i in range(3):\\n    print(i)  # 0, 1, 2",
                start="premier nombre (0 si on ne dit rien)", stop="fin, non comprise", step="pas (1 si on ne dit rien)"),
    "len": _f("Le nombre d'éléments d'une liste, ou de caractères d'un texte.", "len([4, 8, 15])  # 3"),
    "int": _f("Convertit en nombre entier. Un nombre à virgule perd sa partie décimale.", "int(\\"42\\")  # 42"),
    "float": _f("Convertit en nombre à virgule (avec un point, pas une virgule).", "float(\\"3.5\\")  # 3.5"),
    "str": _f("Convertit en texte.", "\\"note : \\" + str(15)"),
    # Pillow
    "PIL.Image.open": _f("Ouvre une image du projet.", "img = Image.open(\\"photo.png\\")",
                         fp="le nom du fichier, exactement comme dans les onglets"),
    "PIL.Image.new": _f("Fabrique une image d'une seule couleur (noire si on ne dit rien).",
                        "img = Image.new(\\"RGB\\", (200, 100), (255, 0, 0))",
                        mode="\\"RGB\\" pour la couleur, \\"L\\" pour les niveaux de gris",
                        size="(largeur, hauteur) en pixels", color="la couleur de départ, (rouge, vert, bleu)"),
    "PIL.Image.fromarray": _f("Fabrique une image Pillow depuis un tableau numpy.", "img = Image.fromarray(tableau)",
                              obj="tableau d'entiers de 0 à 255 (dtype uint8)"),
    _IMG + "getpixel": _f("Lit la couleur d'un pixel : (rouge, vert, bleu), chacun de 0 à 255, pour une image RGB.",
                          "r, v, b = img.getpixel((10, 20))",
                          xy="(x, y) : x depuis la gauche, y depuis le haut, en partant de 0"),
    _IMG + "putpixel": _f("Change la couleur d'un pixel.", "img.putpixel((10, 20), (255, 0, 0))",
                          xy="(x, y), en partant de 0", value="la nouvelle couleur"),
    _IMG + "size": _f("Les dimensions de l'image : (largeur, hauteur).", "largeur, hauteur = img.size"),
    _IMG + "mode": _f("Le type de pixels : \\"RGB\\" (couleur), \\"L\\" (gris), \\"RGBA\\" (couleur et transparence)...",
                      "print(img.mode)"),
    _IMG + "convert": _f("Rend une copie de l'image dans un autre mode.", "gris = img.convert(\\"L\\")",
                         mode="\\"L\\" (gris), \\"RGB\\" (couleur), \\"1\\" (noir ou blanc)"),
    _IMG + "resize": _f("Rend une copie redimensionnée. Les proportions ne sont pas gardées toutes seules.",
                        "petite = img.resize((200, 100))", size="(largeur, hauteur)"),
    _IMG + "crop": _f("Rend un morceau rectangulaire de l'image.", "bout = img.crop((10, 10, 60, 40))",
                      box="(gauche, haut, droite, bas) ; droite et bas ne sont pas compris"),
    _IMG + "rotate": _f("Rend une copie tournée, dans le sens inverse des aiguilles d'une montre.",
                        "tournee = img.rotate(90, expand=True)", angle="en degrés",
                        expand="True pour agrandir l'image afin que tout tienne dedans"),
    _IMG + "save": _f("Enregistre l'image dans le projet ; l'extension choisit le format.", "img.save(\\"resultat.png\\")",
                      fp="le nom du fichier"),
    _IMG + "show": _f("Affiche l'image. Ici, elle apparaît dans la console.", "img.show()"),
    # OpenCV
    "cv2.imread": _f("Ouvre une image du projet comme tableau numpy. Couleurs dans l'ordre bleu, vert, rouge. "
                     "Si le fichier n'existe pas, rend None sans erreur.",
                     "image = cv2.imread(\\"photo.png\\")", filename="le nom du fichier",
                     flags="cv2.IMREAD_GRAYSCALE pour l'ouvrir en gris"),
    "cv2.imwrite": _f("Enregistre un tableau (bleu, vert, rouge) dans un fichier image.",
                      "cv2.imwrite(\\"resultat.png\\", image)", filename="le nom du fichier", img="le tableau"),
    "cv2.imshow": _f("Affiche une image (bleu, vert, rouge). Ici, elle apparaît dans la console.",
                     "cv2.imshow(\\"contours\\", image)", winname="le titre", mat="le tableau"),
    "cv2.cvtColor": _f("Change la façon de coder les couleurs : gris, ordre rouge vert bleu, teinte...",
                       "gris = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)", src="le tableau de départ",
                       code="la conversion : cv2.COLOR_BGR2GRAY, cv2.COLOR_BGR2RGB, cv2.COLOR_BGR2HSV..."),
    "cv2.resize": _f("Rend une copie redimensionnée.", "petite = cv2.resize(image, (200, 100))",
                     src="le tableau de départ", dsize="(largeur, hauteur), dans cet ordre"),
    "cv2.GaussianBlur": _f("Rend une copie floue : utile pour effacer le bruit.",
                           "flou = cv2.GaussianBlur(image, (5, 5), 0)", src="le tableau de départ",
                           ksize="taille du flou, deux nombres impairs", sigmaX="force ; 0 : calculée depuis la taille"),
    "cv2.threshold": _f("Seuillage : chaque pixel devient clair ou sombre selon qu'il dépasse le seuil. "
                        "Rend deux valeurs : le seuil et l'image.",
                        "seuil, nb = cv2.threshold(gris, 127, 255, cv2.THRESH_BINARY)",
                        src="une image en gris", thresh="le seuil", maxval="la valeur des pixels au-dessus du seuil",
                        type="cv2.THRESH_BINARY, ou cv2.THRESH_BINARY_INV pour l'inverse"),
    "cv2.Canny": _f("Détecte les contours : blanc sur les bords, noir ailleurs.", "bords = cv2.Canny(gris, 100, 200)",
                    image="une image en gris", threshold1="seuil bas", threshold2="seuil haut"),
    "cv2.rectangle": _f("Dessine un rectangle sur l'image, qui est modifiée.",
                        "cv2.rectangle(image, (10, 10), (60, 40), (0, 0, 255), 2)", img="le tableau",
                        pt1="un coin, (x, y)", pt2="le coin opposé", color="(bleu, vert, rouge)",
                        thickness="épaisseur en pixels ; -1 pour un rectangle plein"),
    "cv2.circle": _f("Dessine un cercle sur l'image, qui est modifiée.",
                     "cv2.circle(image, (50, 50), 20, (0, 255, 0), 2)", img="le tableau", center="le centre, (x, y)",
                     radius="le rayon en pixels", color="(bleu, vert, rouge)", thickness="épaisseur ; -1 pour un disque plein"),
}
`,N=`# Le côté Python de la salle des machines : lancer main.py, montrer les images et les graphiques, expliquer les
# erreurs, vérifier un exercice. Chargé une fois par le worker (src/worker.ts). Le module JS « salle_js » envoie les
# images à la page et télécharge un fichier en ligne.

import builtins
import codeop
import io
import json
import linecache
import os
import re
import sys
import textwrap
import traceback

import aide_erreurs
import salle_js
from pyodide.ffi import to_js

_espace = {"__name__": "__main__"}
_debut = {}
_attente = []

# L'aide aux erreurs : aide_erreurs.py (de l'enseignant). friendly-traceback n'est appelé qu'en dernier recours, quand
# elle ne connaît pas l'erreur (décision du 23 décembre 2026, docs/parcours-python/CADRAGE.md, Q6).
aide_erreurs.activer_programme("main.py", "<console>")
_derniere = None


def _retenir_source(fichier, source):
    """Le texte du programme pour les explications (la ligne fautive, soulignée)."""
    linecache.cache[fichier] = (len(source), None, source.splitlines(True), fichier)


def _empreinte():
    """Taille et date de chaque fichier du dossier de travail, pour retrouver ceux que le programme a écrits."""
    res = {}
    for nom in os.listdir("."):
        if os.path.isfile(nom):
            st = os.stat(nom)
            res[nom] = (st.st_size, st.st_mtime_ns)
    return res


# ---------------------------------------------------------------------------
# Images et graphiques dans la console
# ---------------------------------------------------------------------------

def _png_de(obj, bgr):
    """Les octets PNG d'une image Pillow, ou d'un tableau numpy (OpenCV : couleurs en BGR)."""
    if hasattr(obj, "save") and hasattr(obj, "mode"):
        tampon = io.BytesIO()
        img = obj if obj.mode in ("RGB", "RGBA", "L", "LA", "P", "1") else obj.convert("RGB")
        img.save(tampon, format="PNG")
        return tampon.getvalue()
    import numpy as np
    tab = np.asarray(obj)
    if tab.dtype != np.uint8:
        if tab.dtype == bool:
            tab = tab.astype(np.uint8) * 255
        elif np.issubdtype(tab.dtype, np.floating) and tab.size and tab.max() <= 1.0:
            tab = (tab * 255).clip(0, 255).astype(np.uint8)
        else:
            tab = tab.clip(0, 255).astype(np.uint8)
    if "cv2" in sys.modules:
        import cv2
        if not bgr and tab.ndim == 3 and tab.shape[2] == 3:
            tab = cv2.cvtColor(tab, cv2.COLOR_RGB2BGR)
        ok, octets = cv2.imencode(".png", tab)
        if not ok:
            raise ValueError("impossible de transformer ce tableau en image")
        return octets.tobytes()
    from PIL import Image
    if bgr and tab.ndim == 3 and tab.shape[2] == 3:
        tab = tab[:, :, ::-1]
    return _png_de(Image.fromarray(tab), False)


def _refus(erreur, conseil):
    """Une erreur de la salle, avec ce qu'il faut faire (affiché par aide_erreurs.py)."""
    erreur.conseil = conseil
    return erreur


def montrer(image, titre=""):
    """Affiche une image dans la console : image Pillow, ou tableau numpy en RGB (pour OpenCV, cv2.imshow)."""
    if not (hasattr(image, "save") or hasattr(image, "shape")):
        raise _refus(TypeError(f"montrer() attend une image (Pillow ou tableau numpy), pas « {type(image).__name__} »"),
                     "Donner une image à \`montrer\`, par exemple \`montrer(Image.open(\\"photo.png\\"))\`.")
    salle_js.image(to_js(_png_de(image, False)), str(titre))


def image_en_ligne(adresse):
    """Télécharge une image depuis une adresse web et la rend comme image Pillow.
    Le site doit accepter qu'une autre page lise ses images (en-tête CORS), comme Wikimedia Commons."""
    from PIL import Image
    adresse = str(adresse)
    if not adresse.startswith(("https://", "http://")):
        raise _refus(ValueError("l'adresse doit commencer par https://"), "Copier l'adresse complète de l'image, https:// compris.")
    octets = salle_js.telecharger(adresse)
    if octets is None:
        raise _refus(ConnectionError(
            "le site n'a pas permis de lire cette image (il n'envoie pas l'autorisation CORS, ou l'adresse est fausse)"),
            "Prendre une image de Wikimedia Commons, ou télécharger l'image puis l'ajouter au projet "
            "(Fichier > Ajouter un fichier).")
    return Image.open(io.BytesIO(bytes(octets.to_py())))


def _montrer_figures():
    """plt.show() : chaque figure ouverte part dans la console comme une image, puis elle est fermée."""
    import matplotlib.pyplot as plt
    for num in plt.get_fignums():
        fig = plt.figure(num)
        tampon = io.BytesIO()
        fig.savefig(tampon, format="png", dpi=100, bbox_inches="tight")
        salle_js.image(to_js(tampon.getvalue()), "")
    plt.close("all")


def _brancher_images(source=""):
    """img.show(), cv2.imshow() et plt.show() affichent dans la console au lieu d'ouvrir une fenêtre.
    Le module est importé ici, avant le programme, s'il l'importe (Pyodide l'a déjà téléchargé) : sinon le
    programme trouverait les fonctions d'origine."""
    try:
        if re.search(r"^\\s*(from|import)\\s+PIL\\b", source, re.M):
            import PIL.Image  # noqa: F401
        if re.search(r"^\\s*(from|import)\\s+cv2\\b", source, re.M):
            import cv2  # noqa: F401
        if re.search(r"^\\s*(from|import)\\s+matplotlib\\b", source, re.M):
            import matplotlib
            matplotlib.use("Agg")  # dessin en mémoire : pas de fenêtre dans un navigateur
            import matplotlib.pyplot  # noqa: F401
    except ImportError:
        pass  # le programme lèvera lui-même l'erreur, à sa ligne
    if "PIL.Image" in sys.modules:
        from PIL import Image
        if not getattr(Image.Image.show, "_salle", False):
            def show(self, title=None, **_):
                montrer(self, title or "")
            show._salle = True
            Image.Image.show = show
    if "cv2" in sys.modules:
        import cv2
        if not getattr(cv2.imshow, "_salle", False):
            def imshow(titre, image):
                salle_js.image(to_js(_png_de(image, True)), str(titre))
            imshow._salle = True
            cv2.imshow = imshow
            cv2.waitKey = lambda *a, **k: -1
            cv2.destroyAllWindows = lambda *a, **k: None
            cv2.destroyWindow = lambda *a, **k: None
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as plt
        if not getattr(plt.show, "_salle", False):
            def show(*_, **__):
                _montrer_figures()
            show._salle = True
            plt.show = show


builtins.montrer = montrer
builtins.image_en_ligne = image_en_ligne


# ---------------------------------------------------------------------------
# Erreurs
# ---------------------------------------------------------------------------

def _explication(e, tb):
    """L'encadré d'aide_erreurs.py : {"html", "connue", "code"}. « connue » est faux s'il ne dit que des généralités :
    le worker appelle alors secourir(). None pour un arrêt demandé par l'élève."""
    global _derniere
    if isinstance(e, KeyboardInterrupt):
        return None
    _derniere = (e, tb)
    r = aide_erreurs.explication(e, tb)
    if r is None:
        return {"html": "", "connue": False, "code": ""}
    return {"html": r["html"], "connue": not r["generique"], "code": r["code"]}


def _paragraphes(texte):
    """Le texte de friendly-traceback pour l'encadré : phrases recollées, morceaux de code gardés tels quels."""
    res = []
    for bloc in re.split(r"\\n\\s*\\n", textwrap.dedent(texte).strip("\\n")):
        lignes = bloc.split("\\n")
        if all(l.startswith("    ") for l in lignes if l.strip()):
            res.append(("code", textwrap.dedent(bloc)))
        elif bloc.strip():
            res.append(" ".join(l.strip() for l in lignes))
    return res


def secourir():
    """La dernière erreur, inconnue d'aide_erreurs.py : l'explication de friendly-traceback dans le même encadré.
    JSON {"html", "connue", "code"} ; "null" s'il ne sait pas non plus (l'erreur part alors au suivi)."""
    if _derniere is None or "friendly_traceback" not in sys.modules:
        return "null"
    e, tb = _derniere
    try:
        import friendly_traceback as ft
        from friendly_traceback.config import session
        from friendly_traceback.ft_gettext import no_information, unknown_case
        from friendly_traceback.source_cache import cache
        for nom in ("main.py", "<console>"):
            if nom in linecache.cache:
                cache.add(nom, "".join(linecache.cache[nom][2]))
        ft.set_lang("fr")
        info = session.get_traceback_info(type(e), e, tb)
        session.recorded_tracebacks.clear()
        cause, idee = info.get("cause", ""), info.get("suggest", "")
        if not cause.strip() or cause.strip() in (no_information().strip(), unknown_case().strip()):
            return "null"
        # friendly écrit le chemin complet : l'élève ne connaît que main.py
        court = lambda t: t.replace(os.getcwd() + "/", "").replace("HOME:/", "")
        faire = [] if not idee.strip() or idee.strip() == unknown_case().strip() else [" ".join(court(idee).split())]
        r = aide_erreurs.explication(e, tb, {"pourquoi": _paragraphes(court(cause)), "faire": faire})
        return json.dumps({"html": r["html"], "connue": True, "code": r["code"]} if r else None)
    except Exception:
        return "null"


def _erreur(e, source, fichier="main.py"):
    """L'erreur au format de la page : type, message, ligne de main.py, trace sans les lignes de la salle, aide."""
    tb = e.__traceback__
    # retirer les cadres de ce fichier (exec, compile) : l'élève ne voit que son programme
    while tb is not None and tb.tb_frame.f_code.co_filename.endswith("salle.py"):
        tb = tb.tb_next
    ligne = None
    if isinstance(e, SyntaxError) and e.filename == fichier:
        ligne = e.lineno
    else:
        for cadre in traceback.extract_tb(tb):
            if cadre.filename == fichier:
                ligne = cadre.lineno
    if isinstance(e, SyntaxError):
        # le programme n'a pas démarré : seulement la ligne fautive et le chapeau ^, comme python main.py
        trace = "".join(traceback.format_exception_only(type(e), e))
    else:
        te = traceback.TracebackException(type(e), e, tb)
        # montrer(), image_en_ligne()... : leurs lignes internes n'apprennent rien à l'élève
        te.stack = traceback.StackSummary.from_list([c for c in te.stack if not c.filename.endswith("salle.py")])
        trace = "".join(te.format())
    message = e.msg if isinstance(e, SyntaxError) else str(e)
    return {"type": type(e).__name__, "message": message, "ligne": ligne if fichier == "main.py" else None,
            "trace": trace, "aide": _explication(e, tb)}


def _executer(source, espace):
    _retenir_source("main.py", source)
    try:
        code = compile(source, "main.py", "exec")
        exec(code, espace)
        return None
    except SystemExit:
        return None
    except BaseException as e:
        return _erreur(e, source)
    finally:
        sys.stdout.flush()
        sys.stderr.flush()


# ---------------------------------------------------------------------------
# Lancer, console, vérifier
# ---------------------------------------------------------------------------

def lancer(source):
    """Lance main.py dans un espace neuf (comme python main.py). Renvoie l'erreur en JSON, ou "null"."""
    global _espace, _debut
    _brancher_images(source)
    _debut = _empreinte()
    _espace = {"__name__": "__main__"}
    _attente.clear()
    return json.dumps(_executer(source, _espace))


def fichiers_changes():
    """Les noms des fichiers créés ou changés depuis le début du dernier lancement."""
    apres = _empreinte()
    return json.dumps([n for n, e in apres.items() if _debut.get(n) != e])


def evaluer(ligne):
    """Une ligne tapée dans la console, après le programme : ses variables restent là (comme python -i)."""
    _brancher_images(ligne)
    _attente.append(ligne)
    source = "\\n".join(_attente)
    _retenir_source("<console>", source)
    try:
        code = codeop.compile_command(source, "<console>", "single")
    except BaseException as e:
        _attente.clear()
        return json.dumps({"erreur": _erreur(e, source, "<console>"), "suite": False})
    if code is None:
        return json.dumps({"erreur": None, "suite": True})
    _attente.clear()
    try:
        exec(code, _espace)
        return json.dumps({"erreur": None, "suite": False})
    except BaseException as e:
        return json.dumps({"erreur": _erreur(e, source, "<console>"), "suite": False})
    finally:
        sys.stdout.flush()
        sys.stderr.flush()


def verifier(source, tests):
    """Lance le programme de l'élève, puis les tests cachés de l'exercice dans le même espace."""
    espace = {"__name__": "__main__"}
    _brancher_images(source + "\\n" + tests)
    err = _executer(source, espace)
    if err is not None:
        return json.dumps({"erreur": err, "tests": []})
    resultats = []
    espace["_resultats"] = resultats
    try:
        exec(compile(tests, "<tests>", "exec"), espace)
    except BaseException as e:
        resultats.append({"nom": "tests", "ok": False, "detail": f"{type(e).__name__}: {e}"})
    return json.dumps({"erreur": None, "tests": resultats})


def espace_courant():
    """Les variables du dernier lancement (pour la complétion et la documentation)."""
    return _espace
`;const I="314.0.8",v=`https://cdn.jsdelivr.net/pyodide/v${I}/full/`,m={ATTENTE:0,ARRET:2},a=(e,n=[])=>self.postMessage(e,n);let i=null,u=null,l=null,s=null,d=null;const b="/home/pyodide",q="https://files.pythonhosted.org/packages/",T=["asttokens","executing","pure-eval","six","stack-data",`${q}df/9c/cd62dbb7ebb4a979d0a5b8d909bd764fa125224045f00b36b81db90f3542/friendly_traceback-0.7.61-py3-none-any.whl`],k=[`${q}fd/52/98c9a0e4718abe887121279457bc7140115df22d714b7183880eb61e359f/pyflakes-4.1.0-py2.py3-none-any.whl`];function y(e){const n=new TextDecoder;return{write(r){const t=n.decode(r,{stream:!0});return t&&a({t:"sortie",flux:e,texte:t}),r.length}}}function L(){if(!s)throw new Error("input() a besoin de la mémoire partagée du navigateur, absente ici : recharge la page.");if(Atomics.store(s.etat,0,m.ATTENTE),a({t:"entree",invite:""}),Atomics.wait(s.etat,0,m.ATTENTE),Atomics.load(s.etat,0)===m.ARRET)return i==null||i.checkInterrupt(),null;const e=Atomics.load(s.etat,1);return new TextDecoder().decode(s.octets.slice(0,e))+`
`}async function P(e){a({t:"etat",texte:"Chargement de Python..."});const{loadPyodide:n}=await import(`${v}pyodide.mjs`);i=await n({indexURL:v}),i.setStdout(y("out")),i.setStderr(y("err")),e.entree&&(s={etat:new Int32Array(e.entree,0,2),octets:new Uint8Array(e.entree,8)}),i.setStdin({stdin:L}),e.arret&&(d=new Uint8Array(e.arret),i.setInterruptBuffer(d)),i.registerJsModule("salle_js",{image(t,o){const h=t instanceof Uint8Array?t.slice():new Uint8Array(t.toJs());a({t:"image",png:h,titre:String(o??"")},[h.buffer])},telecharger(t){try{const o=new XMLHttpRequest;return o.open("GET",t,!1),o.responseType="arraybuffer",o.send(),o.status===200?new Uint8Array(o.response):void 0}catch{return}}}),i.FS.mkdirTree("/salle");const r={aide_erreurs:w,ecriture:E,fiches:j,salle:N};for(const[t,o]of Object.entries(r))i.FS.writeFile(`/salle/${t}.py`,o);i.runPython(`import sys, os
sys.path.insert(0, "/salle")
os.chdir("${b}")`),u=i.pyimport("salle"),l=i.pyimport("ecriture"),a({t:"pret",version:`${String(i.runPython(`import platform
platform.python_version()`))} (Pyodide ${i.version})`}),_("pyflakes",k,"pyflakes.checker").then(()=>_("jedi",["jedi"],"jedi"))}async function p(e){i&&(await i.loadPackagesFromImports(/\bimage_en_ligne\b/.test(e)?`import PIL
${e}`:e,{messageCallback:n=>{/^Loading /.test(n)&&a({t:"etat",texte:`Téléchargement : ${n.slice(8)}`})},errorCallback:n=>a({t:"sortie",flux:"err",texte:`${n}
`})}),a({t:"etat",texte:""}))}function x(e){for(const[n,r]of Object.entries(e))/^[\w.\- ]+$/.test(n)&&i.FS.writeFile(`${b}/${n}`,r)}function A(){const e=JSON.parse(String(u.fichiers_changes())),n={};for(const r of e){const t=i.FS.readFile(`${b}/${r}`);t.length>5e6||(n[r]=/\.(py|txt|csv|json|md)$/i.test(r)?new TextDecoder().decode(t):t)}return n}async function S(e){let n="null";try{i&&l&&(e.quoi!=="analyser"&&await p(e.code.split(`
`).filter(r=>/^(import|from)\s+\w/.test(r)).join(`
`)),n=String(e.position?l[e.quoi](e.code,e.arg,e.position):l[e.quoi](e.code,e.arg)))}catch{}a({t:"outil",id:e.id,resultat:n})}const f=new Map;function _(e,n,r){let t=f.get(e);return t||(t=(async()=>(await i.loadPackage(n,{messageCallback:()=>{},errorCallback:()=>{}}),i.runPython(`import ${r}`),!0))().catch(()=>(f.delete(e),!1)),f.set(e,t)),t}const C=e=>new Promise(n=>setTimeout(()=>n(!1),e));async function g(e){if(!(e!=null&&e.aide)||e.aide.connue)return e;a({t:"etat",texte:"Je cherche une explication..."});const n=await Promise.race([_("friendly",T,"friendly_traceback"),C(1e4)]);return a({t:"etat",texte:""}),n?(c(),{...e,aide:JSON.parse(String(u.secourir()))??e.aide}):{...e,aide:{...e.aide,sansFriendly:!0}}}function c(){d&&(d[0]=0)}self.onmessage=async e=>{const n=e.data;try{if(n.t==="init")return await P(n);if(n.t==="outil")return await S(n);if(!i||!u)throw new Error("Python n'est pas encore chargé");if(n.t==="lancer"){await p(n.code),x(n.fichiers),c();const r=JSON.parse(String(u.lancer(n.code))),t=A();a({t:"fin",id:n.id,erreur:await g(r),fichiers:t})}else if(n.t==="evaluer"){await p(n.ligne),c();const r=JSON.parse(String(u.evaluer(n.ligne)));a({t:"fin",id:n.id,erreur:await g(r.erreur),suite:r.suite})}else if(n.t==="verifier"){await p(`${n.code}
${n.tests}`),x(n.fichiers),c();const r=JSON.parse(String(u.verifier(n.code,n.tests)));a({t:"fin",id:n.id,erreur:await g(r.erreur),tests:r.tests})}}catch(r){a({t:"panne",texte:r instanceof Error?r.message:String(r)})}};
