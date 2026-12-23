import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / "scripts"))
import valider_calendrier as v  # noqa: E402

RACINE = pathlib.Path(__file__).resolve().parent.parent
BON = ("## Vendredi 1 janvier 2027 — Test\n\nTexte {{LIEN}} #PouletExpress\n\n"
       "**Visuel :** x\n\n")


def cal(*extra):
    return BON + "".join(extra)


class TestValidateur(unittest.TestCase):
    def test_calendrier_reel_valide(self):
        texte = (RACINE / "contenu" / "2027-01-calendrier.md").read_text(encoding="utf-8")
        erreurs, n = v.valider(texte)
        self.assertEqual(n, 31)
        self.assertEqual(erreurs, [])

    def test_mauvais_jour_detecte(self):
        texte = BON.replace("Vendredi", "Lundi")
        erreurs, _ = v.valider(texte)
        self.assertTrue(any("devrait être Vendredi" in e for e in erreurs))

    def test_prix_detecte(self):
        erreurs, _ = v.valider(BON.replace("Texte", "Seulement 9,99 $"))
        self.assertTrue(any("prix" in e for e in erreurs))

    def test_noel_et_24_7_detectes(self):
        erreurs, _ = v.valider(BON.replace("Texte", "Noël 24/7"))
        self.assertTrue(any("Noël" in e for e in erreurs))
        self.assertTrue(any("24/7" in e for e in erreurs))

    def test_telephone_en_dur_detecte(self):
        erreurs, _ = v.valider(BON.replace("Texte", "Appelez 450-999-4999"))
        self.assertTrue(any("téléphone" in e for e in erreurs))

    def test_jour_manquant_detecte(self):
        saut = ("## Dimanche 3 janvier 2027 — Test\n\nx {{LIEN}} #PouletExpress\n\n"
                "**Visuel :** x\n")
        erreurs, _ = v.valider(BON + saut)
        self.assertTrue(any("date inattendue" in e for e in erreurs))

    def test_bol_sans_offre_detecte(self):
        erreurs, _ = v.valider(BON.replace("Texte", "Le BOL CHOIX DU CHEF"))
        self.assertTrue(any("Spécial Bol" in e for e in erreurs))

    def test_marqueur_lien_absent(self):
        erreurs, _ = v.valider(BON.replace("{{LIEN}}", ""))
        self.assertTrue(any("LIEN" in e for e in erreurs))

    def test_calendrier_tronque_detecte(self):
        erreurs, _ = v.valider(BON)
        self.assertTrue(any("avant la fin du mois" in e for e in erreurs))


if __name__ == "__main__":
    unittest.main()
