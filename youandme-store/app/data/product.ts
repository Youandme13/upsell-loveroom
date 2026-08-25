export const miniBarProducts = [
  {
    id: "coca",
    name: "Coca-Cola",
    price: 2,
    category: "boissons",
    stock: 2,
  },
  {
    id: "fanta",
    name: "Fanta",
    price: 2,
    category: "boissons",
    stock: 2,
  },
  {
    id: "oasis",
    name: "Oasis",
    price: 2,
    category: "boissons",
    stock: 2,
  },
  {
    id: "perrier",
    name: "Perrier",
    price: 2,
    category: "boissons",
    stock: 2,
  },
  {
    id: "jus",
    name: "Jus de fruits",
    price: 2,
    category: "boissons",
    stock: 2,
  },
];

export const coffreProducts = [
  {
    id: "coffre-mystere",
    name: "Coffre mystère",
    price: 29,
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