/* Les mini-feuilles des exemples des fiches rédigées (voir ExampleSheet).
   Rangées à part de curated.ts pour ne pas alourdir l'accueil : seule la page
   d'une fiche les charge. Par nom anglais, dans l'ordre des exemples, puis
   celle de l'exemple avancé en dernier. */
import type { ExampleGrid } from "./types";

export const GRIDS: Record<string, ExampleGrid[]> = {
  SUM: [
    {
      rows: [
        [["Produit", "Product"], ["Ventes", "Sales"], null, ["Total", "Total"]],
        [["Café", "Coffee"], 1250],
        [["Thé", "Tea"], 840],
        [["Jus", "Juice"], 620],
        [["Eau", "Water"], 310],
        [["Chocolat", "Chocolate"], 980],
        [["Biscuits", "Biscuits"], 450]
      ],
      at: "D2",
      result: [
        [4450]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["Toute la colonne en une formule", "The whole column in one formula"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Mois", "Month"], ["Boutique", "Shop"], ["En ligne", "Online"], null, ["Total T1", "Q1 total"]],
        [["Janv.", "Jan"], 1200, 800],
        [["Févr.", "Feb"], 1350, 950],
        [["Mars", "Mar"], 1100, 1020]
      ],
      at: "E2",
      result: [
        [6420]
      ],
      fmt: {
        B: "eur",
        C: "eur",
        E: "eur"
      }
    },
    {
      rows: [
        [["Ville", "City"], ["Ventes", "Sales"], null, ["Total Dakar", "Dakar total"]],
        ["Dakar", 1200],
        ["Thiès", 800],
        ["Dakar", 950],
        ["Saint-Louis", 600],
        ["Dakar", 400],
        ["Thiès", 700]
      ],
      at: "D2",
      result: [
        [2550]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["Seulement les 3 lignes de Dakar", "Only the 3 Dakar rows"],
      noteAt: "D4"
    }
  ],
  IF: [
    {
      rows: [
        [["Élève", "Student"], ["Note", "Grade"], ["Résultat", "Result"]],
        ["Awa", 12],
        ["Kofi", 8.5, ["Refusé", "Fail"]],
        ["Mariam", 17, ["Admis", "Pass"]],
        ["Ibrahima", 9, ["Refusé", "Fail"]],
        ["Fatou", 10, ["Admis", "Pass"]]
      ],
      at: "C2",
      result: [
        [["Admis", "Pass"]]
      ],
      note: ["10 pile : admis aussi, grâce au >=", "Exactly 10: a pass too, thanks to >="],
      noteAt: "E6"
    },
    {
      rows: [
        [["Élève", "Student"], ["Note", "Grade"], ["Mention", "Honours"]],
        ["Awa", 12],
        ["Kofi", 8.5, ["Refusé", "Fail"]],
        ["Mariam", 17, ["Très bien", "Very good"]],
        ["Ibrahima", 9, ["Refusé", "Fail"]],
        ["Fatou", 10, ["Passable", "Fair"]]
      ],
      at: "C2",
      result: [
        [["Bien", "Good"]]
      ]
    }
  ],
  XLOOKUP: [
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [12.9]
      ],
      fmt: {
        C: "eur2",
        F: "eur2"
      }
    },
    {
      rows: [
        [["Nom", "Name"], ["Montant", "Amount"], null, ["Nom cherché", "Name"], ["Dernier versement", "Last payment"]],
        ["Awa", 50, null, "Kofi"],
        ["Kofi", 30],
        ["Mariam", 40],
        ["Kofi", 45],
        ["Awa", 20],
        ["Kofi", 60]
      ],
      at: "E2",
      result: [
        [60]
      ],
      fmt: {
        B: "eur",
        F: "eur"
      },
      note: ["Le premier versement de Kofi était 30 €", "Kofi's first payment was €30"],
      noteAt: "D5"
    }
  ],
  SUMIF: [
    {
      rows: [
        [["Ville", "City"], ["Ventes", "Sales"], null, ["Total Dakar", "Dakar total"]],
        ["Dakar", 1200],
        ["Thiès", 800],
        ["Dakar", 950],
        ["Saint-Louis", 600],
        ["Dakar", 400],
        ["Thiès", 700]
      ],
      at: "D2",
      result: [
        [2550]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["1 200 + 950 + 400", "1,200 + 950 + 400"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Ville", "City"], ["Ventes", "Sales"], null, ["Ville", "City"], ["Total", "Total"]],
        ["Dakar", 1200, null, "Thiès"],
        ["Thiès", 800],
        ["Dakar", 950],
        ["Saint-Louis", 600],
        ["Dakar", 400],
        ["Thiès", 700]
      ],
      at: "E2",
      result: [
        [1500]
      ],
      fmt: {
        B: "eur",
        E: "eur"
      },
      note: ["Changez D2, le total suit", "Change D2, the total follows"],
      noteAt: "D4"
    }
  ],
  AVERAGEIF: [
    {
      rows: [
        [["Ville", "City"], ["Ventes", "Sales"], null, ["Moyenne Dakar", "Dakar average"]],
        ["Dakar", 1200],
        ["Thiès", 800],
        ["Dakar", 950],
        ["Saint-Louis", 600],
        ["Dakar", 400],
        ["Thiès", 1000]
      ],
      at: "D2",
      result: [
        [850]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["3 ventes à Dakar", "3 sales in Dakar"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Participant", "Participant"], ["Note /20", "Score /20"], null, ["Moyenne des admis", "Pass average"]],
        ["Aminata", 14],
        ["Ibrahima", 9],
        ["Fatou", 16],
        ["Cheikh", 12],
        ["Mariama", 7],
        ["Ousmane", 15]
      ],
      at: "D2",
      result: [
        [14.25]
      ],
      fmt: {
        D: "dec2"
      },
      note: ["Le 9 et le 7 sont ignorés", "The 9 and the 7 are left out"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Participant", "Participant"], ["Note /20", "Score /20"], null, ["Moyenne sans les 0", "Average without 0s"]],
        ["Aminata", 14],
        ["Ibrahima", 9],
        [["Cheikh (absent)", "Cheikh (absent)"], 0],
        ["Fatou", 12],
        ["Mariama", 15],
        ["Ousmane", 10]
      ],
      at: "D2",
      result: [
        [12]
      ],
      note: ["MOYENNE donnerait 10", "AVERAGE would give 10"],
      noteAt: "D4"
    }
  ],
  COUNTIF: [
    {
      rows: [
        [["Commande", "Order"], ["Montant", "Amount"], null, ["Plus de 50 €", "Over €50"]],
        ["C-1001", 35],
        ["C-1002", 72],
        ["C-1003", 18],
        ["C-1004", 120],
        ["C-1005", 55],
        ["C-1006", 49]
      ],
      at: "D2",
      result: [
        [3]
      ],
      fmt: {
        B: "eur"
      },
      note: ["72, 120 et 55", "72, 120 and 55"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Nom", "Name"], ["Fois", "Times"]],
        ["Awa"],
        ["Kofi", 2],
        ["Awa", 3],
        ["Mariam", 1],
        ["Kofi", 2],
        ["Awa", 3]
      ],
      at: "B2",
      result: [
        [3]
      ],
      note: ["Mariam est la seule à n'apparaître qu'une fois", "Mariam is the only one who appears just once"],
      noteAt: "D3"
    }
  ],
  SUMIFS: [
    {
      rows: [
        [["Ville", "City"], ["Ventes", "Sales"], null, ["Dakar > 500 €", "Dakar > €500"]],
        ["Dakar", 1200],
        ["Thiès", 800],
        ["Dakar", 450],
        ["Saint-Louis", 600],
        ["Dakar", 950],
        ["Dakar", 300]
      ],
      at: "D2",
      result: [
        [2150]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["1 200 + 950", "1,200 + 950"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Ville", "City"], ["Produit", "Product"], ["Ventes", "Sales"], null, ["Ville", "City"], ["Café", "Coffee"], ["Thé", "Tea"]],
        ["Dakar", ["Café", "Coffee"], 1200, null, "Dakar", null, 500],
        ["Dakar", ["Thé", "Tea"], 500, null, "Thiès", 1100, 650],
        ["Thiès", ["Café", "Coffee"], 800, null, "Saint-Louis", 600, 400],
        ["Thiès", ["Thé", "Tea"], 650, null],
        ["Saint-Louis", ["Café", "Coffee"], 600, null],
        ["Dakar", ["Café", "Coffee"], 950, null],
        ["Saint-Louis", ["Thé", "Tea"], 400, null],
        ["Thiès", ["Café", "Coffee"], 300, null]
      ],
      at: "F2",
      result: [
        [2150]
      ],
      fmt: {
        C: "eur",
        F: "eur",
        G: "eur"
      },
      copied: "F2:G4",
      note: ["Une formule, six résultats", "One formula, six results"],
      noteAt: "E6"
    }
  ],
  COUNTIFS: [
    {
      rows: [
        [["Nom", "Name"], ["Ville", "City"], ["Statut", "Status"], null, ["Actifs à Dakar", "Active in Dakar"]],
        ["Awa", "Dakar", ["Actif", "Active"]],
        ["Kofi", "Thiès", ["Actif", "Active"]],
        ["Mariam", "Dakar", ["Inactif", "Inactive"]],
        ["Ibrahima", "Dakar", ["Actif", "Active"]],
        ["Fatou", "Saint-Louis", ["Actif", "Active"]],
        ["Yao", "Dakar", ["Actif", "Active"]],
        ["Aminata", "Thiès", ["Inactif", "Inactive"]]
      ],
      at: "E2",
      result: [
        [3]
      ],
      note: ["Awa, Ibrahima et Yao", "Awa, Ibrahima and Yao"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Nom", "Name"], ["Ville", "City"], ["Statut", "Status"], null, ["Ville", "City"], ["Actif", "Active"], ["Inactif", "Inactive"]],
        ["Awa", "Dakar", ["Actif", "Active"], null, "Dakar", null, 1],
        ["Kofi", "Thiès", ["Actif", "Active"], null, "Thiès", 1, 1],
        ["Mariam", "Dakar", ["Inactif", "Inactive"], null, "Saint-Louis", 1, 0],
        ["Ibrahima", "Dakar", ["Actif", "Active"], null],
        ["Fatou", "Saint-Louis", ["Actif", "Active"], null],
        ["Yao", "Dakar", ["Actif", "Active"], null],
        ["Aminata", "Thiès", ["Inactif", "Inactive"], null]
      ],
      at: "F2",
      copied: "F2:G4",
      result: [
        [3]
      ],
      note: ["Une formule, six résultats", "One formula, six results"],
      noteAt: "E6"
    }
  ],
  AVERAGE: [
    {
      rows: [
        [["Élève", "Student"], ["Note", "Grade"], null, ["Moyenne", "Average"]],
        ["Awa", 12],
        ["Kofi", 8.5],
        ["Mariam", 17],
        ["Ibrahima", 9],
        ["Fatou", 10],
        ["Yao", 14]
      ],
      at: "D2",
      result: [
        [11.75]
      ],
      fmt: {
        D: "dec2"
      }
    },
    {
      rows: [
        [["Matière", "Subject"], ["Note", "Grade"], ["Coef.", "Weight"], null, ["Moyenne pondérée", "Weighted average"]],
        [["Maths", "Maths"], 14, 3],
        [["Français", "French"], 11, 2],
        [["Anglais", "English"], 16, 1],
        [["Histoire", "History"], 9, 2]
      ],
      at: "E2",
      result: [
        [12.25]
      ],
      fmt: {
        E: "dec2"
      },
      note: ["La moyenne simple serait 12,5", "The plain average would be 12.5"],
      noteAt: "E4"
    }
  ],
  VLOOKUP: [
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [12.9]
      ],
      fmt: {
        C: "eur2",
        F: "eur2"
      },
      note: ["Colonne 3 du tableau : le prix", "Column 3 of the table: the price"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [12.9]
      ],
      fmt: {
        C: "eur2",
        F: "eur2"
      }
    }
  ],
  INDEX: [
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Résultat", "Result"]],
        ["P-101", ["Cahier", "Notebook"], 1.5],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "E2",
      result: [
        [["Classeur", "Binder"]]
      ],
      fmt: {
        C: "eur2"
      },
      note: ["Ligne 3 du tableau = ligne 4 de la feuille", "Table row 3 = sheet row 4"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Produit cherché", "Product"], ["Prix", "Price"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, ["Classeur", "Binder"]],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [3.2]
      ],
      fmt: {
        C: "eur2",
        F: "eur2"
      }
    }
  ],
  MATCH: [
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Position", "Position"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [4]
      ],
      fmt: {
        C: "eur2"
      },
      note: ["4e de la liste, ligne 5 de la feuille", "4th in the list, sheet row 5"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Nom", "Name"], ["Montant", "Amount"], null, ["Nom cherché", "Name"], ["Dernière position", "Last position"]],
        ["Awa", 50, null, "Kofi"],
        ["Kofi", 30],
        ["Mariam", 40],
        ["Kofi", 45],
        ["Awa", 20],
        ["Kofi", 60]
      ],
      at: "E2",
      result: [
        [6]
      ],
      fmt: {
        B: "eur"
      },
      note: ["EQUIV tout court donnerait 2", "Plain MATCH would give 2"],
      noteAt: "D5"
    }
  ],
  IFERROR: [
    {
      rows: [
        [["Produit", "Product"], ["Montant", "Amount"], ["Quantité", "Quantity"], ["Prix unitaire", "Unit price"]],
        [["Café", "Coffee"], 90, 20, 4.5],
        [["Thé", "Tea"], 60, 0],
        [["Jus", "Juice"], 60, 24, 2.5],
        [["Eau", "Water"], 30, 30, 1]
      ],
      at: "D3",
      result: [
        [0]
      ],
      fmt: {
        B: "eur",
        D: "eur2"
      },
      note: ["Sans SIERREUR : #DIV/0!", "Without IFERROR: #DIV/0!"],
      noteAt: "F3"
    },
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-109"],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [["Code inconnu", "Unknown code"]]
      ],
      fmt: {
        C: "eur2"
      }
    }
  ],
  CONCAT: [
    {
      rows: [
        [["Prénom", "First name"], ["Nom", "Last name"], ["Nom complet", "Full name"]],
        ["Awa", "Diallo"],
        ["Kofi", "Mensah", "Kofi Mensah"],
        ["Mariam", "Traoré", "Mariam Traoré"],
        ["Yao", "Kouassi", "Yao Kouassi"]
      ],
      at: "C2",
      result: [
        ["Awa Diallo"]
      ]
    },
    {
      rows: [
        [["Prénom", "First name"], null, ["Liste", "List"]],
        ["Awa"],
        ["Kofi"],
        [null],
        ["Mariam"],
        ["Yao"]
      ],
      at: "C2",
      result: [
        ["Awa, Kofi, Mariam, Yao"]
      ],
      note: ["La cellule vide est ignorée", "The empty cell is skipped"],
      noteAt: "C4"
    }
  ],
  TEXTJOIN: [
    {
      rows: [
        [["Prénom", "First name"], null, ["Liste", "List"]],
        ["Awa"],
        ["Kofi"],
        ["Mariam"],
        ["Yao"]
      ],
      at: "C2",
      result: [
        ["Awa, Kofi, Mariam, Yao"]
      ]
    },
    {
      rows: [
        [["Prénom", "First name"], ["Statut", "Status"], null, ["Actifs", "Active"]],
        ["Awa", ["Actif", "Active"]],
        ["Kofi", ["Inactif", "Inactive"]],
        ["Mariam", ["Actif", "Active"]],
        ["Yao", ["Actif", "Active"]],
        ["Fatou", ["Inactif", "Inactive"]]
      ],
      at: "D2",
      result: [
        ["Awa, Mariam, Yao"]
      ]
    }
  ],
  TODAY: [
    {
      rows: [
        [["Aujourd'hui", "Today"]]
      ],
      at: "A2",
      result: [
        ["2026-12-19"]
      ],
      fmt: {
        A: "date"
      },
      note: ["Demain, elle affichera le 20", "Tomorrow, it will show the 20th"],
      noteAt: "C2"
    },
    {
      rows: [
        [["Facture", "Invoice"], ["Échéance", "Due date"], ["Statut", "Status"]],
        ["F-01", "2026-12-10"],
        ["F-02", "2027-01-05", "OK"],
        ["F-03", "2026-12-18", ["À relancer", "Chase up"]],
        ["F-04", "2026-12-31", "OK"]
      ],
      at: "C2",
      result: [
        [["À relancer", "Chase up"]]
      ],
      fmt: {
        B: "date"
      },
      note: ["Calculé le 19/12/2026", "Worked out on 12/19/2026"],
      noteAt: "E2"
    }
  ],
  NOW: [
    {
      rows: [
        [["Maintenant", "Now"]]
      ],
      at: "A2",
      result: [
        ["2026-12-19T14:35"]
      ],
      fmt: {
        A: "datetime"
      }
    },
    {
      rows: [
        [["Ticket", "Ticket"], ["Ouvert le", "Opened"], ["Écoulé", "Elapsed"]],
        ["T-301", "2026-12-19T09:20"],
        ["T-298", "2026-12-18T16:05", 0.9375],
        ["T-290", "2026-12-17T11:50", 2.1145833333333335]
      ],
      at: "C2",
      result: [
        [0.21875]
      ],
      fmt: {
        B: "datetime",
        C: "duration"
      },
      note: ["Calculé le 19/12/2026 à 14:35", "Worked out on 12/19/2026 at 14:35"],
      noteAt: "E2"
    }
  ],
  ROUND: [
    {
      rows: [
        [["Valeur", "Value"], ["Arrondi", "Rounded"]],
        [12.3456],
        [7.891, 7.89],
        [9.999, 10]
      ],
      at: "B2",
      result: [
        [12.35]
      ],
      note: ["12,3456 devient 12,35", "12.3456 becomes 12.35"],
      noteAt: "D2"
    },
    {
      rows: [
        [["Élève", "Student"], ["Note", "Grade"], null, ["Moyenne", "Average"]],
        ["Awa", 12],
        ["Kofi", 8.5],
        ["Mariam", 17],
        ["Ibrahima", 9],
        ["Fatou", 10],
        ["Yao", 14]
      ],
      at: "D2",
      result: [
        [11.8]
      ],
      note: ["11,75 devient 11,8", "11.75 becomes 11.8"],
      noteAt: "D4"
    }
  ],
  MAX: [
    {
      rows: [
        [["Produit", "Product"], ["Ventes", "Sales"], null, ["Meilleure vente", "Best sale"]],
        [["Café", "Coffee"], 1250],
        [["Thé", "Tea"], 840],
        [["Jus", "Juice"], 620],
        [["Eau", "Water"], 310],
        [["Chocolat", "Chocolate"], 980],
        [["Biscuits", "Biscuits"], 450]
      ],
      at: "D2",
      result: [
        [1250]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      }
    },
    {
      rows: [
        [["Ville", "City"], ["Ventes", "Sales"], null, ["Record de Thiès", "Thiès record"]],
        ["Dakar", 1200],
        ["Thiès", 800],
        ["Dakar", 950],
        ["Saint-Louis", 600],
        ["Dakar", 400],
        ["Thiès", 700]
      ],
      at: "D2",
      result: [
        [800]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["Le record général (1 200 €) est à Dakar", "The overall record (€1,200) is in Dakar"],
      noteAt: "D4"
    }
  ],
  MIN: [
    {
      rows: [
        [["Produit", "Product"], ["Ventes", "Sales"], null, ["Plus petite vente", "Smallest sale"]],
        [["Café", "Coffee"], 1250],
        [["Thé", "Tea"], 840],
        [["Jus", "Juice"], 620],
        [["Eau", "Water"], 310],
        [["Chocolat", "Chocolate"], 980],
        [["Biscuits", "Biscuits"], 450]
      ],
      at: "D2",
      result: [
        [310]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      }
    },
    {
      rows: [
        [["Article", "Item"], ["Stock", "Stock"], null, ["Plus petit stock", "Lowest stock"]],
        [["Cahier", "Notebook"], 120],
        [["Stylo bleu", "Blue pen"], 0],
        [["Classeur", "Binder"], 45],
        [["Calculatrice", "Calculator"], 18],
        [["Agrafeuse", "Stapler"], 0],
        [["Règle", "Ruler"], 75]
      ],
      at: "D2",
      result: [
        [18]
      ],
      note: ["MIN tout court donnerait 0", "Plain MIN would give 0"],
      noteAt: "D4"
    }
  ],
  OFFSET: [
    {
      rows: [
        [["Mois", "Month"], ["Ventes", "Sales"], null, ["Dernier mois", "Last month"]],
        [["Janv.", "Jan"], 1200],
        [["Févr.", "Feb"], 1350],
        [["Mars", "Mar"], 1100],
        [["Avr.", "Apr"], 1420],
        [["Mai", "May"], 1500]
      ],
      at: "D2",
      result: [
        [1500]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["5 lignes sous B1 : B6", "5 rows below B1: B6"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Mois", "Month"], ["Ventes", "Sales"], null, ["Moyenne 3 mois", "3-month average"]],
        [["Janv.", "Jan"], 1200],
        [["Févr.", "Feb"], 1350],
        [["Mars", "Mar"], 1100],
        [["Avr.", "Apr"], 1420],
        [["Mai", "May"], 1500]
      ],
      at: "D2",
      result: [
        [1340]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["Mars, avril et mai", "March, April and May"],
      noteAt: "D4"
    }
  ],
  INDIRECT: [
    {
      rows: [
        [["Mois", "Month"], ["Ventes", "Sales"], null, ["Adresse", "Address"], ["Valeur", "Value"]],
        [["Janv.", "Jan"], 1200, null, "B4"],
        [["Févr.", "Feb"], 1350],
        [["Mars", "Mar"], 1100],
        [["Avr.", "Apr"], 1420],
        [["Mai", "May"], 1500]
      ],
      at: "E2",
      result: [
        [1100]
      ],
      fmt: {
        B: "eur",
        E: "eur"
      },
      note: ["Changez D2 : la valeur suit", "Change D2: the value follows"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Mois", "Month"], ["Ventes", "Sales"], null, ["Jusqu'à la ligne", "Up to row"], ["Total", "Total"]],
        [["Janv.", "Jan"], 1200, null, 4],
        [["Févr.", "Feb"], 1350],
        [["Mars", "Mar"], 1100],
        [["Avr.", "Apr"], 1420],
        [["Mai", "May"], 1500]
      ],
      at: "E2",
      result: [
        [3650]
      ],
      fmt: {
        B: "eur",
        E: "eur"
      },
      note: ["Janvier à mars", "January to March"],
      noteAt: "D4"
    }
  ],
  UNIQUE: [
    {
      rows: [
        [["Participant", "Participant"], ["Ville", "City"], null, ["Villes", "Cities"]],
        ["Awa", "Dakar"],
        ["Kofi", "Thiès"],
        ["Mariam", "Dakar"],
        ["Ibrahima", "Saint-Louis"],
        ["Fatou", "Ziguinchor"],
        ["Yao", "Thiès"],
        ["Aminata", "Dakar"],
        ["Moussa", "Kaolack"]
      ],
      at: "D2",
      result: [
        ["Dakar"],
        ["Thiès"],
        ["Saint-Louis"],
        ["Ziguinchor"],
        ["Kaolack"]
      ],
      note: ["8 inscriptions, 5 villes", "8 sign-ups, 5 cities"],
      noteAt: "D8"
    },
    {
      rows: [
        [["Participant", "Participant"], ["Ville", "City"], null, ["Une seule fois", "Only once"]],
        ["Awa", "Dakar"],
        ["Kofi", "Thiès"],
        ["Mariam", "Dakar"],
        ["Ibrahima", "Saint-Louis"],
        ["Fatou", "Ziguinchor"],
        ["Yao", "Thiès"],
        ["Aminata", "Dakar"],
        ["Moussa", "Kaolack"]
      ],
      at: "D2",
      result: [
        ["Saint-Louis"],
        ["Ziguinchor"],
        ["Kaolack"]
      ],
      note: ["Dakar et Thiès reviennent plusieurs fois : écartées", "Dakar and Thiès come up several times: left out"],
      noteAt: "D6"
    }
  ],
  FILTER: [
    {
      rows: [
        [["Nom", "Name"], ["Service", "Department"], ["Statut", "Status"], null, ["Nom", "Name"], ["Service", "Department"]],
        ["Awa Diallo", ["Finances", "Finance"], ["Actif", "Active"]],
        ["Kofi Mensah", ["Formation", "Training"], ["Inactif", "Inactive"]],
        ["Mariam Traoré", ["Formation", "Training"], ["Actif", "Active"]],
        ["Ibrahima Sow", ["Logistique", "Logistics"], ["Actif", "Active"]],
        ["Fatou Ndiaye", ["Finances", "Finance"], ["Inactif", "Inactive"]],
        ["Yao Kouassi", ["Logistique", "Logistics"], ["Actif", "Active"]],
        ["Aminata Bâ", ["Formation", "Training"], ["Inactif", "Inactive"]]
      ],
      at: "E2",
      result: [
        ["Awa Diallo", ["Finances", "Finance"]],
        ["Mariam Traoré", ["Formation", "Training"]],
        ["Ibrahima Sow", ["Logistique", "Logistics"]],
        ["Yao Kouassi", ["Logistique", "Logistics"]]
      ],
      note: ["4 personnes actives sur 7", "4 active people out of 7"],
      noteAt: "E7"
    },
    {
      rows: [
        [["Nom", "Name"], ["Service", "Department"], ["Statut", "Status"], null, ["Équipe active", "Active team"]],
        ["Awa Diallo", ["Finances", "Finance"], ["Actif", "Active"]],
        ["Kofi Mensah", ["Formation", "Training"], ["Inactif", "Inactive"]],
        ["Mariam Traoré", ["Formation", "Training"], ["Actif", "Active"]],
        ["Ibrahima Sow", ["Logistique", "Logistics"], ["Actif", "Active"]],
        ["Fatou Ndiaye", ["Finances", "Finance"], ["Inactif", "Inactive"]],
        ["Yao Kouassi", ["Logistique", "Logistics"], ["Actif", "Active"]],
        ["Aminata Bâ", ["Formation", "Training"], ["Inactif", "Inactive"]]
      ],
      at: "E2",
      result: [
        ["Awa Diallo, Ibrahima Sow, Mariam Traoré, Yao Kouassi"]
      ]
    }
  ],
  SORT: [
    {
      rows: [
        [["Participant", "Participant"], ["Ville", "City"], null, ["Villes triées", "Sorted cities"]],
        ["Awa", "Dakar"],
        ["Kofi", "Thiès"],
        ["Mariam", "Dakar"],
        ["Ibrahima", "Saint-Louis"],
        ["Fatou", "Ziguinchor"],
        ["Yao", "Thiès"],
        ["Aminata", "Dakar"],
        ["Moussa", "Kaolack"]
      ],
      at: "D2",
      result: [
        ["Dakar"],
        ["Kaolack"],
        ["Saint-Louis"],
        ["Thiès"],
        ["Ziguinchor"]
      ]
    },
    {
      rows: [
        [["Nom", "Name"], ["Ville", "City"], ["Ventes", "Sales"], null, ["Nom", "Name"], ["Ville", "City"], ["Ventes", "Sales"]],
        ["Awa", "Dakar", 8200],
        ["Kofi", "Thiès", 5600],
        ["Mariam", "Dakar", 12300],
        ["Ibrahima", "Saint-Louis", 9100],
        ["Fatou", "Thiès", 4300],
        ["Yao", "Dakar", 15800],
        ["Aminata", "Saint-Louis", 7400],
        ["Moussa", "Thiès", 10900],
        ["Khadija", "Dakar", 6700],
        ["Seydou", "Saint-Louis", 3900]
      ],
      at: "E2",
      result: [
        ["Yao", "Dakar", 15800],
        ["Mariam", "Dakar", 12300],
        ["Moussa", "Thiès", 10900]
      ],
      fmt: {
        C: "eur",
        G: "eur"
      },
      note: ["Les 3 meilleurs vendeurs", "The 3 best sellers"],
      noteAt: "E6"
    }
  ],
  NETWORKDAYS: [
    {
      rows: [
        [["Début", "Start"], ["Fin", "End"], null, ["Jours ouvrés", "Working days"]],
        ["2026-12-01", "2026-12-31"]
      ],
      at: "D2",
      result: [
        [23]
      ],
      fmt: {
        A: "date",
        B: "date"
      },
      note: ["31 jours, moins 8 jours de week-end", "31 days, minus 8 weekend days"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Début", "Start"], ["Fin", "End"], ["Jours ouvrés", "Working days"], null, ["Jours fériés", "Holidays"]],
        ["2026-12-01", "2027-01-15", null, null, "2026-12-25"],
        [null, null, null, null, "2027-01-01"]
      ],
      at: "C2",
      result: [
        [32]
      ],
      fmt: {
        A: "date",
        B: "date",
        E: "date"
      },
      note: ["34 sans les jours fériés", "34 without the holidays"],
      noteAt: "C4"
    }
  ],
  EOMONTH: [
    {
      rows: [
        [["Date", "Date"], ["Fin du mois", "Month end"]],
        ["2026-02-10"],
        ["2026-12-19", "2026-12-31"],
        ["2027-04-05", "2027-04-30"]
      ],
      at: "B2",
      result: [
        ["2026-02-28"]
      ],
      fmt: {
        A: "date",
        B: "date"
      }
    },
    {
      rows: [
        [["Signature", "Signed"], null, ["Mois", "Month"], ["Échéance", "Due date"]],
        ["2027-01-15", null, 1],
        [null, null, 2, "2027-03-31"],
        [null, null, 3, "2027-04-30"],
        [null, null, 4, "2027-05-31"]
      ],
      at: "D2",
      result: [
        ["2027-02-28"]
      ],
      fmt: {
        A: "date",
        D: "date"
      }
    }
  ],
  IFNA: [
    {
      rows: [
        [["Code", "Code"], ["Prix (€)", "Price (€)"], null, ["Code cherché", "Code to find"], ["Prix", "Price"]],
        ["P-101", 1.5, null, "P-109"],
        ["P-102", 0.8],
        ["P-103", 3.2],
        ["P-104", 12.5]
      ],
      at: "E2",
      result: [
        [["Inconnu", "Unknown"]]
      ],
      fmt: {
        B: "eur2"
      },
      note: ["Au lieu de #N/A", "Instead of #N/A"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Code commandé", "Code ordered"], ["Produit", "Product"], null, ["Code", "Code"], ["Produit", "Product"]],
        ["P-102", null, null, "P-101", ["Cahier", "Notebook"]],
        ["P-109", "", null, "P-102", ["Stylo", "Pen"]],
        ["P-101", ["Cahier", "Notebook"], null, "P-103", ["Classeur", "Binder"]]
      ],
      at: "B2",
      result: [
        [["Stylo", "Pen"]]
      ],
      note: ["Un blanc pour P-109", "A blank for P-109"],
      noteAt: "B6"
    },
    {
      rows: [
        [["Catalogue 2026", "2026 catalogue"], ["Prix (€)", "Price (€)"], null, ["Code cherché", "Code to find"], ["Prix", "Price"]],
        ["P-101", 1.5, null, "P-090"],
        ["P-102", 0.8],
        ["P-103", 3.2],
        [],
        [["Anciens produits", "Old products"], ["Prix (€)", "Price (€)"]],
        ["P-090", 4.5],
        ["P-095", 2.1]
      ],
      at: "E2",
      result: [
        [4.5]
      ],
      fmt: {
        B: "eur2",
        E: "eur2"
      },
      note: ["Trouvé au 2e essai", "Found on the 2nd try"],
      noteAt: "E4"
    }
  ],
  "NETWORKDAYS.INTL": [
    {
      rows: [
        [["Début", "Start"], ["Fin", "End"], ["Jours ouvrés", "Working days"]],
        ["2026-12-01", "2026-12-18"]
      ],
      at: "C2",
      result: [
        [13]
      ],
      fmt: {
        A: "date",
        B: "date"
      },
      note: ["14 avec un week-end samedi-dimanche", "14 with a Saturday-Sunday weekend"],
      noteAt: "C4"
    },
    {
      rows: [
        [["Début", "Start"], ["Fin", "End"], ["Jours d'ouverture", "Opening days"]],
        ["2026-12-01", "2026-12-31"]
      ],
      at: "C2",
      result: [
        [27]
      ],
      fmt: {
        A: "date",
        B: "date"
      },
      note: ["31 jours, moins 4 dimanches", "31 days, minus 4 Sundays"],
      noteAt: "C4"
    },
    {
      rows: [
        [["Début", "Start"], ["Fin", "End"], ["Jours travaillés", "Days worked"], null, ["Jours fériés", "Holidays"]],
        ["2026-12-01", "2026-12-31", null, null, "2026-12-25"],
        [null, null, null, null, "2026-12-30"]
      ],
      at: "C2",
      result: [
        [13]
      ],
      fmt: {
        A: "date",
        B: "date",
        E: "date"
      },
      note: ["Du lundi au mercredi", "Monday to Wednesday"],
      noteAt: "B5"
    }
  ],
  ISNUMBER: [
    {
      rows: [
        [["Montant saisi", "Amount as typed"], ["Vrai nombre ?", "Real number?"]],
        [1200],
        ["850 €", false],
        [950, true],
        ["1500 FCFA", false]
      ],
      at: "B2",
      result: [
        [true]
      ],
      note: ["Du texte qui ressemble à un nombre", "Text that looks like a number"],
      noteAt: "C3"
    },
    {
      rows: [
        [["Commentaire", "Comment"], ["Urgent ?", "Urgent?"]],
        [["Livraison urgente", "Urgent delivery"]],
        ["RAS", false],
        [["URGENT : stock bas", "URGENT: low stock"], true]
      ],
      at: "B2",
      result: [
        [true]
      ]
    },
    {
      rows: [
        [["Montant", "Amount"], ["TVA 18 %", "VAT 18%"]],
        [1200],
        ["850 €", ["À corriger", "To fix"]],
        [950, 171]
      ],
      at: "B2",
      result: [
        [216]
      ],
      fmt: {
        A: "eur",
        B: "eur"
      }
    }
  ],
  TRIM: [
    {
      rows: [
        [["Nom saisi", "Name as typed"], ["Nom propre", "Clean name"]],
        ["   Awa Diop"],
        ["Moussa   Ndiaye ", "Moussa Ndiaye"],
        [" Fatou  Sall", "Fatou Sall"],
        ["Cheikh Ba", "Cheikh Ba"]
      ],
      at: "B2",
      result: [
        ["Awa Diop"]
      ],
      note: ["Les espaces en double aussi", "Double spaces too"],
      noteAt: "C3"
    },
    {
      rows: [
        [["Nom saisi", "Name as typed"], ["Contrôle", "Check"]],
        ["Awa Diop"],
        ["Moussa   Ndiaye ", ["À nettoyer", "Needs cleaning"]],
        ["Fatou Sall", "OK"],
        [" Cheikh Ba", ["À nettoyer", "Needs cleaning"]]
      ],
      at: "B2",
      result: [
        ["OK"]
      ]
    },
    {
      rows: [
        [["Copié du web", "Copied from the web"], ["Nom propre", "Clean name"]],
        ["Awa\u00A0\u00A0Diop\u00A0"],
        ["Moussa\u00A0Ndiaye", "Moussa Ndiaye"],
        ["\u00A0Fatou Sall", "Fatou Sall"]
      ],
      at: "B2",
      result: [
        ["Awa Diop"]
      ],
      note: ["SUPPRESPACE seul ne suffit pas", "TRIM alone isn't enough"],
      noteAt: "C3"
    }
  ],
  SUBSTITUTE: [
    {
      rows: [
        [["Téléphone", "Phone"], ["Uniformisé", "Consistent"]],
        ["77-123-45-67"],
        ["76-555-12-34", "76 555 12 34"],
        ["70-987-65-43", "70 987 65 43"]
      ],
      at: "B2",
      result: [
        ["77 123 45 67"]
      ]
    },
    {
      rows: [
        [["Montant saisi", "Amount as typed"], ["Montant", "Amount"]],
        ["1250 FCFA"],
        ["300 FCFA", 300],
        ["15000 FCFA", 15000]
      ],
      at: "B2",
      result: [
        [1250]
      ],
      note: ["Un vrai nombre, aligné à droite", "A real number, right-aligned"],
      noteAt: "C3"
    },
    {
      rows: [
        [["Liste d'adresses", "Address list"], ["Nombre", "Count"]],
        ["awa@exemple.sn;moussa@mail.com;fatou@ecole.sn"]
      ],
      at: "B2",
      result: [
        [3]
      ]
    }
  ],
  LEFT: [
    {
      rows: [
        [["Code", "Code"], ["Ville", "City"]],
        ["DKR-2041-A"],
        ["THS-1187-B", "THS"],
        ["STL-0932-A", "STL"]
      ],
      at: "B2",
      result: [
        ["DKR"]
      ]
    },
    {
      rows: [
        [["Prénom", "First name"], ["Nom", "Last name"], ["Signature", "Signature"]],
        ["Awa", "Diallo"],
        ["Kofi", "Mensah", "K. Mensah"],
        ["Mariam", "Traoré", "M. Traoré"],
        ["Yao", "Kouassi", "Y. Kouassi"]
      ],
      at: "C2",
      result: [
        ["A. Diallo"]
      ]
    }
  ],
  MID: [
    {
      rows: [
        [["Code", "Code"], ["Numéro", "Number"]],
        ["DKR-2041-A"],
        ["THS-1187-B", "1187"],
        ["STL-0932-A", "0932"]
      ],
      at: "B2",
      result: [
        ["2041"]
      ]
    },
    {
      rows: [
        [["Libellé", "Label"], ["Article", "Item"]],
        [["Réf-Cahier A4", "Ref-A4 notebook"]],
        [["Lot-Stylos bleus", "Pack-Blue pens"], ["Stylos bleus", "Blue pens"]],
        [["Kit-Classeur", "Kit-Binder"], ["Classeur", "Binder"]]
      ],
      at: "B2",
      result: [
        [["Cahier A4", "A4 notebook"]]
      ]
    }
  ],
  PROPER: [
    {
      rows: [
        [["Saisie", "Entry"], ["Corrigé", "Fixed"]],
        ["awa diallo"],
        ["KOFI MENSAH", "Kofi Mensah"],
        ["mariam TRAORÉ", "Mariam Traoré"]
      ],
      at: "B2",
      result: [
        ["Awa Diallo"]
      ]
    },
    {
      rows: [
        [["Saisie", "Entry"], ["Corrigé", "Fixed"]],
        ["  awa   diallo "],
        [" KOFI  mensah", "Kofi Mensah"]
      ],
      at: "B2",
      result: [
        ["Awa Diallo"]
      ],
      note: ["Espaces en trop et majuscules corrigés", "Extra spaces and capitals fixed"],
      noteAt: "B5"
    }
  ],
  DATEDIF: [
    {
      rows: [
        [["Nom", "Name"], ["Né(e) le", "Born on"], ["Âge", "Age"]],
        ["Aminata Diop", "1990-05-14"],
        ["Moussa Ndiaye", "1985-11-30", 41],
        ["Awa Fall", "1998-01-08", 28]
      ],
      at: "C2",
      result: [
        [36]
      ],
      fmt: {
        B: "date"
      },
      note: ["Calculé le 19/12/2026", "Worked out on 12/19/2026"],
      noteAt: "E2"
    },
    {
      rows: [
        [["Embauche", "Hired"], ["Aujourd'hui", "Today"], ["Mois complets", "Full months"]],
        ["2019-02-15", "2026-12-19"]
      ],
      at: "C2",
      result: [
        [94]
      ],
      fmt: {
        A: "date",
        B: "date"
      },
      note: ["7 ans et 10 mois = 94 mois", "7 years 10 months = 94 months"],
      noteAt: "C4"
    },
    {
      rows: [
        [["Embauche", "Hired"], ["Aujourd'hui", "Today"], ["Ancienneté", "Service"]],
        ["2019-02-15", "2026-12-19"]
      ],
      at: "C2",
      result: [
        [["7 ans et 10 mois", "7 years and 10 months"]]
      ],
      fmt: {
        A: "date",
        B: "date"
      }
    }
  ],
  DATE: [
    {
      rows: [
        [["Année", "Year"], ["Mois", "Month"], ["Jour", "Day"], ["Date", "Date"]],
        [2026, 12, 18]
      ],
      at: "D2",
      result: [
        ["2026-12-18"]
      ],
      fmt: {
        D: "date"
      }
    },
    {
      rows: [
        [["Date", "Date"], ["1er du mois suivant", "1st of next month"]],
        ["2026-12-18"],
        ["2027-03-31", "2027-04-01"],
        ["2027-06-05", "2027-07-01"]
      ],
      at: "B2",
      result: [
        ["2027-01-01"]
      ],
      fmt: {
        A: "date",
        B: "date"
      },
      note: ["Décembre + 1 = janvier 2027", "December + 1 = January 2027"],
      noteAt: "D2"
    }
  ],
  LET: [
    {
      rows: [
        [["Poste", "Item"], ["Montant HT", "Amount excl. VAT"], null, ["Total TTC", "Total incl. VAT"]],
        [["Formation", "Training"], 100],
        [["Fournitures", "Supplies"], 250],
        [["Transport", "Transport"], 80],
        [["Repas", "Meals"], 170]
      ],
      at: "D2",
      result: [
        [720]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["600 € × 1,2", "€600 × 1.2"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Code", "Code"], ["Produit", "Product"], ["Prix", "Price"], null, ["Code cherché", "Code"], ["Prix", "Price"]],
        ["P-101", ["Cahier", "Notebook"], 1.5, null, "P-104"],
        ["P-102", ["Stylo bleu", "Blue pen"], 0.8],
        ["P-103", ["Classeur", "Binder"], 3.2],
        ["P-104", ["Calculatrice", "Calculator"], 12.9],
        ["P-105", ["Agrafeuse", "Stapler"], 6.5],
        ["P-106", ["Règle", "Ruler"], 1.2]
      ],
      at: "F2",
      result: [
        [12.9]
      ],
      fmt: {
        C: "eur2",
        F: "eur2"
      }
    }
  ],
  LAMBDA: [
    {
      rows: [
        [["Montant HT", "Excl. VAT"], ["TTC", "Incl. VAT"]],
        [100]
      ],
      at: "B2",
      result: [
        [120]
      ],
      fmt: {
        A: "eur",
        B: "eur"
      },
      check: false
    },
    {
      rows: [
        [["Montant HT", "Excl. VAT"], ["Taux", "Rate"], ["TTC", "Incl. VAT"]],
        [100, 0.2],
        [250, 0.1, 275],
        [80, 0.055, 84.4]
      ],
      at: "C2",
      result: [
        [120]
      ],
      fmt: {
        A: "eur",
        B: "pct",
        C: "eur2"
      },
      check: false
    }
  ],
  SEQUENCE: [
    {
      rows: [
        [["N°", "No."]]
      ],
      at: "A2",
      result: [
        [1],
        [2],
        [3],
        [4],
        [5]
      ],
      note: ["Une formule, cinq cellules", "One formula, five cells"],
      noteAt: "C3"
    },
    {
      rows: [
        [["Lundi", "Monday"], null, ["La semaine", "The week"]],
        ["2026-12-21"]
      ],
      at: "C2",
      result: [
        ["2026-12-21"],
        ["2026-12-22"],
        ["2026-12-23"],
        ["2026-12-24"],
        ["2026-12-25"],
        ["2026-12-26"],
        ["2026-12-27"]
      ],
      fmt: {
        A: "date",
        C: "date"
      }
    }
  ],
  TEXTSPLIT: [
    {
      rows: [
        [["Texte", "Text"], null, ["Ville 1", "City 1"], ["Ville 2", "City 2"], ["Ville 3", "City 3"]],
        ["Dakar;Thiès;Saint-Louis"]
      ],
      at: "C2",
      result: [
        ["Dakar", "Thiès", "Saint-Louis"]
      ],
      note: ["Un seul texte, trois cellules", "One text, three cells"],
      noteAt: "C4"
    },
    {
      rows: [
        [["Texte", "Text"], null, ["Nom", "Name"], ["Ville", "City"]],
        ["Awa,Dakar;Kofi,Thiès;Mariam,Saint-Louis"]
      ],
      at: "C2",
      result: [
        ["Awa", "Dakar"],
        ["Kofi", "Thiès"],
        ["Mariam", "Saint-Louis"]
      ],
      note: ["Un texte, un tableau de 3 lignes", "One text, a 3-row table"],
      noteAt: "C6"
    }
  ],
  PMT: [
    {
      rows: [
        [["Paramètre", "Setting"], ["Valeur", "Value"], null, ["Mensualité", "Monthly payment"]],
        [["Capital", "Capital"], 10000],
        [["Taux annuel", "Yearly rate"], 0.05],
        [["Durée (ans)", "Term (years)"], 5]
      ],
      at: "D2",
      result: [
        [188.7123364401099]
      ],
      fmt: {
        B2: "eur",
        B3: "pct",
        D: "eur2"
      },
      note: ["60 mensualités", "60 monthly payments"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Paramètre", "Setting"], ["Valeur", "Value"], null, ["Capital possible", "Possible capital"]],
        [["Mensualité", "Monthly payment"], 600],
        [["Taux annuel", "Yearly rate"], 0.04],
        [["Durée (ans)", "Term (years)"], 20]
      ],
      at: "D2",
      result: [
        [99013.11494610336]
      ],
      fmt: {
        B2: "eur",
        B3: "pct",
        D: "eur2"
      }
    }
  ],
  NPV: [
    {
      rows: [
        [["Année", "Year"], ["Flux", "Cash flow"], null, null, ["Taux", "Rate"], ["VAN", "NPV"]],
        [1, 1000, null, null, 0.08],
        [2, 1200],
        [3, 1300]
      ],
      at: "F2",
      result: [
        [2986.714423614286]
      ],
      fmt: {
        B: "eur",
        E: "pct",
        F: "eur2"
      },
      note: ["3 500 € reçus, 2 987 € aujourd'hui", "€3,500 received, €2,987 today"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Année", "Year"], ["Flux", "Cash flow"], null, null, ["Taux", "Rate"], ["VAN", "NPV"]],
        [0, -5000, null, null, 0.08],
        [1, 1000],
        [2, 1200],
        [3, 1300],
        [4, 1400],
        [5, 1500]
      ],
      at: "F2",
      result: [
        [36.63101307995021]
      ],
      fmt: {
        B: "eur",
        E: "pct",
        F: "eur2"
      },
      note: ["Positive : le projet rapporte plus de 8 %", "Positive: the project earns more than 8%"],
      noteAt: "E4"
    }
  ],
  MEDIAN: [
    {
      rows: [
        [["Nom", "Name"], ["Revenu", "Income"], null, ["Médiane", "Median"]],
        ["Awa", 1200],
        ["Kofi", 1500],
        ["Mariam", 1350],
        ["Ibrahima", 4800],
        ["Fatou", 1600],
        ["Yao", 1250],
        ["Aminata", 1400]
      ],
      at: "D2",
      result: [
        [1400]
      ],
      fmt: {
        B: "eur",
        D: "eur"
      },
      note: ["La moyenne, elle, fait 1 871 €", "The average is €1,871"],
      noteAt: "D4"
    },
    {
      rows: [
        [["Nom", "Name"], ["Statut", "Status"], ["Revenu", "Income"], null, ["Médiane des actifs", "Active median"]],
        ["Awa", ["Actif", "Active"], 1200],
        ["Kofi", ["Actif", "Active"], 1500],
        ["Mariam", ["Actif", "Active"], 1350],
        ["Ibrahima", ["Inactif", "Inactive"], 4800],
        ["Fatou", ["Inactif", "Inactive"], 1600],
        ["Yao", ["Actif", "Active"], 1250],
        ["Aminata", ["Actif", "Active"], 1400]
      ],
      at: "E2",
      result: [
        [1350]
      ],
      fmt: {
        C: "eur",
        E: "eur"
      }
    }
  ],
  CORREL: [
    {
      rows: [
        [["Mois", "Month"], ["Publicité", "Advertising"], ["Ventes", "Sales"], null, ["Corrélation", "Correlation"]],
        [["Janv.", "Jan"], 200, 2400],
        [["Févr.", "Feb"], 350, 3100],
        [["Mars", "Mar"], 150, 2100],
        [["Avr.", "Apr"], 400, 3500],
        [["Mai", "May"], 300, 2900],
        [["Juin", "Jun"], 250, 2600]
      ],
      at: "E2",
      result: [
        [0.9956524792248984]
      ],
      fmt: {
        B: "eur",
        C: "eur",
        E: "dec2"
      },
      note: ["Très forte relation positive", "Very strong positive link"],
      noteAt: "E4"
    },
    {
      rows: [
        [["Mois", "Month"], ["Publicité", "Advertising"], ["Jours de promo", "Promo days"], ["Ventes", "Sales"], null, ["Publicité", "Advertising"], ["Promo", "Promo"]],
        [["Janv.", "Jan"], 200, 3, 2400, null, null, -0.4397670822023902],
        [["Févr.", "Feb"], 350, 1, 3100],
        [["Mars", "Mar"], 150, 4, 2100],
        [["Avr.", "Apr"], 400, 2, 3500],
        [["Mai", "May"], 300, 5, 2900],
        [["Juin", "Jun"], 250, 2, 2600]
      ],
      at: "F2",
      copied: "F2:G2",
      result: [
        [0.9956524792248984]
      ],
      fmt: {
        B: "eur",
        D: "eur",
        F: "dec2",
        G: "dec2"
      },
      note: ["Proche de 0 : lien faible", "Close to 0: weak link"],
      noteAt: "F4"
    }
  ],
  "STDEV.S": [
    {
      rows: [
        [["Élève", "Student"], ["Note", "Grade"], null, ["Écart-type", "Std dev"]],
        ["Awa", 12],
        ["Kofi", 8.5],
        ["Mariam", 17],
        ["Ibrahima", 9],
        ["Fatou", 10],
        ["Yao", 14]
      ],
      at: "D2",
      result: [
        [3.2825295124339706]
      ],
      fmt: {
        D: "dec2"
      }
    },
    {
      rows: [
        [["Élève", "Student"], ["Note", "Grade"], null, ["Variation", "Variation"]],
        ["Awa", 12],
        ["Kofi", 8.5],
        ["Mariam", 17],
        ["Ibrahima", 9],
        ["Fatou", 10],
        ["Yao", 14]
      ],
      at: "D2",
      result: [
        [0.2793642138241677]
      ],
      fmt: {
        D: "pct1"
      }
    }
  ]
};
