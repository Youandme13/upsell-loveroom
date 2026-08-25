export const miniBarProducts = [
  {
    id: "coca",
    name: "Coca-Cola",
    price: 2,
    category: "boissons",
  },
  {
    id: "fanta",
    name: "Fanta",
    price: 2,
    category: "boissons",
  },
  {
    id: "oasis",
    name: "Oasis",
    price: 2,
    category: "boissons",
  },
  {
    id: "perrier",
    name: "Perrier",
    price: 2,
    category: "boissons",
  },
  {
    id: "jus-ananas",
    name: "Jus d'ananas",
    price: 2,
    category: "jus",
  },
  {
    id: "jus-pomme",
    name: "Jus de pomme",
    price: 2,
    category: "jus",
  },
  {
    id: "jus-mangue",
    name: "Jus de mangue",
    price: 2,
    category: "jus",
  },
  {
    id: "jus-peche",
    name: "Jus de pêche",
    price: 2,
    category: "jus",
  },
  {
    id: "jus-fraise",
    name: "Jus de fraise",
    price: 2,
    category: "jus",
  },
];

export const coffreProducts = [
  {
    id: "coffre-mystere",
    name: "Coffre mystère",
    price: 49,
    category: "coffre",
  },
];

export const departTardifProducts = [
  {
    id: "depart-1h",
    name: "Départ tardif - 1 heure",
    price: 30,
    category: "depart-tardif",
  },
  {
    id: "depart-2h",
    name: "Départ tardif - 2 heures",
    price: 50,
    category: "depart-tardif",
  },
];

export const allProducts = [
  ...miniBarProducts,
  ...coffreProducts,
  ...departTardifProducts,
];