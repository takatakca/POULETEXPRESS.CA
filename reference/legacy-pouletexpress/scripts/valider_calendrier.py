#!/usr/bin/env python3
"""Valide le calendrier de contenu mensuel de Poulet Express.

Lecture seule : ne publie rien, n'envoie rien. Biblioteque standard seulement.
Usage : python3 scripts/valider_calendrier.py contenu/2027-01-calendrier.md
Code de sortie : 0 = aucune erreur ; 1 = au moins une erreur.
Signé : Taktak
"""
import datetime
import re
import sys

JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]
MOIS = {"janvier": 1, "février": 2, "mars": 3, "avril": 4, "mai": 5, "juin": 6,
        "juillet": 7, "août": 8, "septembre": 9, "octobre": 10, "novembre": 11,
        "décembre": 12}
TITRE = re.compile(r"^## (\w+) (\d{1,2}) (\w+) (\d{4}) — (.+)$", re.UNICODE)
INTERDITS = [
    (re.compile(r"\$"), "prix affiché (règle Bol : aucun prix dans les posts)"),
    (re.compile(r"no[eë]l", re.I), "référence à Noël"),
    (re.compile(r"24\s*/\s*7|24\s*h", re.I), "mention 24/7 (interdite dans les noms/posts)"),
    (re.compile(r"\b\d{3}[-. ]\d{3}[-. ]\d{4}\b"), "numéro de téléphone en dur (utiliser {{TEL}})"),
]


def decouper(texte):
    """Retourne la liste des (titre, corps) pour chaque section '## '."""
    parts = re.split(r"(?m)^(?=## )", texte)
    return [p for p in parts if p.startswith("## ")]


def valider(texte, annee=None, mois=None):
    erreurs = []
    sections = decouper(texte)
    attendu = None
    for i, sec in enumerate(sections, 1):
        titre = sec.splitlines()[0]
        m = TITRE.match(titre)
        if not m:
            erreurs.append(f"section {i}: titre illisible: {titre!r}")
            continue
        jour, num, mois_txt, an, _ = m.groups()
        num, an = int(num), int(an)
        mm = MOIS.get(mois_txt.lower())
        if mm is None:
            erreurs.append(f"section {i}: mois inconnu {mois_txt!r}")
            continue
        d = datetime.date(an, mm, num)
        if JOURS[d.weekday()] != jour:
            erreurs.append(f"{d}: le jour devrait être {JOURS[d.weekday()]}, trouvé {jour}")
        if attendu is not None and d != attendu:
            erreurs.append(f"{d}: date inattendue (attendu {attendu}) — jour manquant ou doublon")
        attendu = d + datetime.timedelta(days=1)
        if i == 1:
            annee, mois = an, mm
            if num != 1:
                erreurs.append(f"{d}: le calendrier ne commence pas le 1er")
        if (an, mm) != (annee, mois):
            erreurs.append(f"{d}: hors du mois du calendrier")
        for rx, msg in INTERDITS:
            if rx.search(sec):
                erreurs.append(f"{d}: {msg}")
        if "{{LIEN}}" not in sec:
            erreurs.append(f"{d}: marqueur {{{{LIEN}}}} absent")
        if "#PouletExpress" not in sec:
            erreurs.append(f"{d}: hashtag #PouletExpress absent")
        if sec.count("**Visuel :**") != 1:
            erreurs.append(f"{d}: il faut exactement un bloc « Visuel »")
        if "BOL CHOIX DU CHEF" in sec.upper() and "Spécial Bol −50 %" not in sec:
            erreurs.append(f"{d}: post Bol sans l'offre « Spécial Bol −50 % »")
    if sections and annee is not None:
        dernier = attendu - datetime.timedelta(days=1)
        suivant = dernier + datetime.timedelta(days=1)
        if suivant.month == mois:
            erreurs.append(f"le calendrier s'arrête le {dernier}, avant la fin du mois")
    if not sections:
        erreurs.append("aucune section trouvée")
    return erreurs, len(sections)


def main(argv):
    if len(argv) != 2:
        print(__doc__)
        return 2
    with open(argv[1], encoding="utf-8") as f:
        erreurs, n = valider(f.read())
    print(f"{n} posts lus")
    for e in erreurs:
        print("ERREUR:", e)
    print("OK" if not erreurs else f"{len(erreurs)} erreur(s)")
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
