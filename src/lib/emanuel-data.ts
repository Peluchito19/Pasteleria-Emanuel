// Datos completos del catálogo de Emanuel Gastronomía Urbana

export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: ProductCategory;
  emoji: string;
  image: string;
  bestseller?: boolean;
}

export type ProductCategory =
  | "pasteleria"
  | "porciones"
  | "panaderia"
  | "sandwiches"
  | "pizzas"
  | "dulceria"
  | "bebidas"
  | "promociones";

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  emoji: string;
  description: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "pasteleria",
    name: "Pastelería Criolla",
    emoji: "🍰",
    description: "Tortas tradicionales y de autor",
  },
  {
    id: "porciones",
    name: "Porciones y Postres",
    emoji: "🧁",
    description: "Porciones individuales y dulces",
  },
  {
    id: "panaderia",
    name: "Panadería de Autor",
    emoji: "🥖",
    description: "Pan artesanal de masa madre",
  },
  {
    id: "sandwiches",
    name: "Sándwiches Gourmet",
    emoji: "🥪",
    description: "Sándwiches con ingredientes premium",
  },
  {
    id: "pizzas",
    name: "Pizza Napolitana",
    emoji: "🍕",
    description: "Pizza estilo napolitana artesanal",
  },
  {
    id: "dulceria",
    name: "Dulcería",
    emoji: "🍬",
    description: "Dulces y queques",
  },
  {
    id: "bebidas",
    name: "Café y Bebidas",
    emoji: "☕",
    description: "Café de especialidad y bebidas",
  },
  {
    id: "promociones",
    name: "Promociones del Día",
    emoji: "🔥",
    description: "Combios especiales Lun-Vie 08:00-13:00",
  },
];

export const products: Product[] = [
  // ============================================
  // PASTELERÍA CRIOLLA
  // ============================================
  {
    id: "torta-mil-hojas",
    name: "Torta Mil Hojas",
    price: 15000,
    description: "Tradicional, manjar y chocolate",
    category: "pasteleria",
    emoji: "🍰",
    image: "/images/products/torta-mil-hojas.png",
    bestseller: true,
  },
  {
    id: "torta-tres-leches",
    name: "Torta Tres Leches",
    price: 15000,
    description: "Bizcocho vainilla, tres leches",
    category: "pasteleria",
    emoji: "🍰",
    image: "/images/products/torta-tres-leches.png",
    bestseller: true,
  },
  {
    id: "torta-selva-negra",
    name: "Torta Selva Negra",
    price: 18000,
    description: "Chocolate, frambuesa, chantilly",
    category: "pasteleria",
    emoji: "🍰",
    image: "/images/products/torta-selva-negra.png",
  },
  {
    id: "torta-hojarasca",
    name: "Torta Hojarasca",
    price: 18000,
    description: "Discos, manjar, crema pastelera",
    category: "pasteleria",
    emoji: "🍰",
    image: "/images/products/torta-hojarasca.png",
    bestseller: true,
  },
  {
    id: "kuchen-nuez",
    name: "Kuchen de Nuez",
    price: 15000,
    description: "Masa crujiente, nueces",
    category: "pasteleria",
    emoji: "🥧",
    image: "/images/products/kuchen-nuez.png",
  },
  {
    id: "kuchen-manzana",
    name: "Kuchen de Manzana",
    price: 15000,
    description: "Fruta fresca, canela",
    category: "pasteleria",
    emoji: "🥧",
    image: "/images/products/kuchen-manzana.png",
  },
  {
    id: "pie-limon",
    name: "Pie de Limón",
    price: 15000,
    description: "Merengue italiano, limón",
    category: "pasteleria",
    emoji: "🍋",
    image: "/images/products/pie-limon.png",
    bestseller: true,
  },

  // ============================================
  // PORCIONES Y POSTRES
  // ============================================
  {
    id: "porcion-mil-hojas",
    name: "Porción Mil Hojas",
    price: 2000,
    category: "porciones",
    emoji: "🧁",
    image: "/images/products/torta-mil-hojas.png",
    bestseller: true,
  },
  {
    id: "porcion-tres-leches",
    name: "Porción Tres Leches",
    price: 2500,
    category: "porciones",
    emoji: "🧁",
    image: "/images/products/torta-tres-leches.png",
  },
  {
    id: "porcion-selva-negra",
    name: "Porción Selva Negra",
    price: 2500,
    category: "porciones",
    emoji: "🧁",
    image: "/images/products/torta-selva-negra.png",
  },
  {
    id: "porcion-hojarasca",
    name: "Porción Hojarasca",
    price: 2000,
    category: "porciones",
    emoji: "🧁",
    image: "/images/products/torta-hojarasca.png",
  },
  {
    id: "porcion-pie-limon",
    name: "Pie de Limón (Porción)",
    price: 1500,
    category: "porciones",
    emoji: "🧁",
    image: "/images/products/pie-limon.png",
  },
  {
    id: "porcion-kuchen",
    name: "Kuchen (Porción)",
    price: 1800,
    category: "porciones",
    emoji: "🧁",
    image: "/images/products/kuchen-manzana.png",
  },
  {
    id: "alfajores-maicena",
    name: "Alfajores de Maicena",
    price: 1000,
    description: "Unidad",
    category: "porciones",
    emoji: "🍪",
    image: "/images/products/alfajores.png",
    bestseller: true,
  },
  {
    id: "mini-alfajores",
    name: "Mini Alfajores",
    price: 500,
    description: "Unidad",
    category: "porciones",
    emoji: "🍪",
    image: "/images/products/alfajores.png",
  },
  {
    id: "cachitos",
    name: "Cachitos",
    price: 500,
    category: "porciones",
    emoji: "🥐",
    image: "/images/products/cachitos.png",
  },
  {
    id: "chilenitos",
    name: "Chilenitos",
    price: 1200,
    category: "porciones",
    emoji: "🍪",
    image: "/images/products/chilenitos.png",
  },
  {
    id: "galletas-mantequilla",
    name: "Galletas Mantequilla",
    price: 350,
    description: "Unidad",
    category: "porciones",
    emoji: "🍪",
    image: "/images/products/galletas-mantequilla.png",
  },

  // ============================================
  // PANADERÍA DE AUTOR
  // ============================================
  {
    id: "pan-masa-madre",
    name: "Pan de Masa Madre",
    price: 3500,
    description: "Fermentación natural de 24 horas",
    category: "panaderia",
    emoji: "🥖",
    image: "/images/products/pan-masa-madre.png",
    bestseller: true,
  },
  {
    id: "pan-integral",
    name: "Pan Integral",
    price: 3000,
    category: "panaderia",
    emoji: "🍞",
    image: "/images/products/pan-integral.png",
  },
  {
    id: "pan-nueces",
    name: "Pan con Nueces",
    price: 3500,
    category: "panaderia",
    emoji: "🥖",
    image: "/images/products/pan-nueces.png",
  },
  {
    id: "pan-aceitunas",
    name: "Pan con Aceitunas",
    price: 3500,
    category: "panaderia",
    emoji: "🥖",
    image: "/images/products/pan-aceitunas.png",
  },
  {
    id: "baguette",
    name: "Baguette Tradicional",
    price: 2000,
    category: "panaderia",
    emoji: "🥖",
    image: "/images/products/baguette.png",
  },
  {
    id: "marraqueta",
    name: "Marraqueta",
    price: 800,
    category: "panaderia",
    emoji: "🍞",
    image: "/images/products/marraqueta.png",
  },

  // ============================================
  // SÁNDWICHES GOURMET
  // ============================================
  {
    id: "sandwich-aliado",
    name: "Sándwich Aliado",
    price: 1500,
    description: "Palta, tomate, mayonesa",
    category: "sandwiches",
    emoji: "🥪",
    image: "/images/products/sandwich-aliado.png",
    bestseller: true,
  },
  {
    id: "sandwich-ave-palta",
    name: "Sándwich Ave Palta",
    price: 2500,
    description: "Pollo, palta, vegetales",
    category: "sandwiches",
    emoji: "🥪",
    image: "/images/products/sandwich-ave-palta.png",
    bestseller: true,
  },
  {
    id: "sandwich-ave-pimenton",
    name: "Sándwich Ave Pimentón",
    price: 2000,
    description: "Pollo, pimentón, mayonesa",
    category: "sandwiches",
    emoji: "🥪",
    image: "/images/products/sandwich-ave-pimenton.png",
  },
  {
    id: "sandwich-queso-salame",
    name: "Sándwich Queso Salame",
    price: 1500,
    description: "Queso, salame, vegetales",
    category: "sandwiches",
    emoji: "🥪",
    image: "/images/products/sandwich-queso-salame.png",
  },
  {
    id: "sandwich-club",
    name: "Sándwich Club",
    price: 3500,
    description: "Triple, pollo, jamón, queso",
    category: "sandwiches",
    emoji: "🥪",
    image: "/images/products/sandwich-club.png",
  },
  {
    id: "sandwich-vegetariano",
    name: "Sándwich Vegetariano",
    price: 3000,
    description: "Vegetales asados, palta",
    category: "sandwiches",
    emoji: "🥪",
    image: "/images/products/sandwich-vegetariano.png",
  },

  // ============================================
  // PIZZAS ESTILO NAPOLITANA
  // ============================================
  {
    id: "pizza-margarita",
    name: "Pizza Margarita",
    price: 8900,
    description: "Tomate, mozzarella, albahaca",
    category: "pizzas",
    emoji: "🍕",
    image: "/images/products/pizza-margarita.png",
    bestseller: true,
  },
  {
    id: "pizza-pepperoni",
    name: "Pizza Pepperoni",
    price: 10900,
    description: "Salsa, mozzarella, pepperoni",
    category: "pizzas",
    emoji: "🍕",
    image: "/images/products/pizza-pepperoni.png",
    bestseller: true,
  },
  {
    id: "pizza-cuatro-quesos",
    name: "Pizza Cuatro Quesos",
    price: 11900,
    description: "Mozzarella, gorgonzola, parmesano",
    category: "pizzas",
    emoji: "🍕",
    image: "/images/products/pizza-cuatro-quesos.png",
  },
  {
    id: "pizza-prosciutto",
    name: "Pizza Prosciutto",
    price: 11900,
    description: "Jamón crudo, rúcula, parmesano",
    category: "pizzas",
    emoji: "🍕",
    image: "/images/products/pizza-prosciutto.png",
  },
  {
    id: "pizza-vegetariana",
    name: "Pizza Vegetariana",
    price: 10900,
    description: "Vegetales de estación",
    category: "pizzas",
    emoji: "🍕",
    image: "/images/products/pizza-vegetariana.png",
  },

  // ============================================
  // DULCERÍA
  // ============================================
  {
    id: "dulce-mil-hojas",
    name: "Dulce Mil Hojas",
    price: 1200,
    category: "dulceria",
    emoji: "🍬",
    image: "/images/products/torta-mil-hojas.png",
  },
  {
    id: "queque-vainilla",
    name: "Queque Vainilla",
    price: 800,
    category: "dulceria",
    emoji: "🧁",
    image: "/images/products/queque-vainilla.png",
  },
  {
    id: "queque-chocolate",
    name: "Queque Chocolate",
    price: 1000,
    category: "dulceria",
    emoji: "🧁",
    image: "/images/products/queque-chocolate.png",
  },
  {
    id: "brownies",
    name: "Brownies",
    price: 1500,
    category: "dulceria",
    emoji: "🍫",
    image: "/images/products/brownies.png",
    bestseller: true,
  },
  {
    id: "muffins",
    name: "Muffins",
    price: 1200,
    category: "dulceria",
    emoji: "🧁",
    image: "/images/products/muffins.png",
  },

  // ============================================
  // BEBIDAS
  // ============================================
  {
    id: "cafe-americano",
    name: "Café Americano",
    price: 1000,
    category: "bebidas",
    emoji: "☕",
    image: "/images/products/cafe-americano.png",
    bestseller: true,
  },
  {
    id: "capuccino-sabores",
    name: "Capuccino Sabores",
    price: 2000,
    description: "Vainilla, caramelo, avellana",
    category: "bebidas",
    emoji: "☕",
    image: "/images/products/capuccino-sabores.png",
  },
  {
    id: "chocolate-caliente",
    name: "Chocolate Caliente",
    price: 2000,
    category: "bebidas",
    emoji: "🍫",
    image: "/images/products/chocolate-caliente.png",
  },
  {
    id: "te-variedades",
    name: "Té (Variedades)",
    price: 1000,
    category: "bebidas",
    emoji: "🍵",
    image: "/images/products/te-variedades.png",
  },
  {
    id: "juego-watts",
    name: "Jugo Watt's",
    price: 1500,
    category: "bebidas",
    emoji: "🧃",
    image: "/images/products/jugo-watts.png",
  },
  {
    id: "bebidas",
    name: "Bebidas",
    price: 1000,
    category: "bebidas",
    emoji: "🥤",
    image: "/images/products/bebidas.png",
  },
  {
    id: "energetica",
    name: "Energética",
    price: 2000,
    category: "bebidas",
    emoji: "⚡",
    image: "/images/products/energetica.png",
  },
  {
    id: "agua-mineral",
    name: "Agua Mineral",
    price: 1000,
    category: "bebidas",
    emoji: "💧",
    image: "/images/products/agua-mineral.png",
  },

  // ============================================
  // PROMOCIONES DEL DÍA (Lun-Vie 08:00-13:00)
  // ============================================
  {
    id: "promo-torta-cafe",
    name: "Torta del Día + Café/Té",
    price: 3000,
    description: "Porción de torta del día + bebida caliente",
    category: "promociones",
    emoji: "🍰",
    image: "/images/products/torta-mil-hojas.png",
    bestseller: true,
  },
  {
    id: "promo-sandwich-jugo",
    name: "Sándwich Aliado + Jugo",
    price: 2500,
    description: "Sándwich Aliado + jugo de fruta",
    category: "promociones",
    emoji: "🥪",
    image: "/images/products/sandwich-aliado.png",
  },
  {
    id: "promo-queque-cafe",
    name: "Queque + Café/Té",
    price: 2000,
    description: "Queque de vainilla o chocolate + bebida caliente",
    category: "promociones",
    emoji: "🧁",
    image: "/images/products/cafe-americano.png",
  },
  {
    id: "promo-cafe-alfajores",
    name: "Café + 2 Alfajores",
    price: 2000,
    description: "Café americano + 2 alfajores de maicena",
    category: "promociones",
    emoji: "🍪",
    image: "/images/products/alfajores.png",
  },
  {
    id: "promo-porcion-bebida",
    name: "Porción Torta + Bebida",
    price: 3500,
    description: "Porción de torta a elección + bebida",
    category: "promociones",
    emoji: "🍰",
    image: "/images/products/torta-tres-leches.png",
  },
];

// Formatear precio en pesos chilenos
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(price);
}

// Verificar horario de atención
export function isOpen(): boolean {
  const now = new Date();
  // Zona horaria de Santiago, Chile
  const chileTime = new Date(
    now.toLocaleString("en-US", { timeZone: "America/Santiago" })
  );

  const day = chileTime.getDay(); // 0 = domingo, 1 = lunes, ..., 6 = sábado
  const hour = chileTime.getHours();
  const minute = chileTime.getMinutes();
  const timeInMinutes = hour * 60 + minute;

  // Lunes (1) a Sábado (6): 10:00 - 21:00
  if (day >= 1 && day <= 6) {
    return timeInMinutes >= 600 && timeInMinutes < 1260;
  }

  return false; // Domingo cerrado
}

// Verificar si las promociones están activas
export function arePromosActive(): boolean {
  const now = new Date();
  const chileTime = new Date(
    now.toLocaleString("en-US", { timeZone: "America/Santiago" })
  );

  const day = chileTime.getDay();
  const hour = chileTime.getHours();
  const minute = chileTime.getMinutes();
  const timeInMinutes = hour * 60 + minute;

  // Lunes (1) a Viernes (5): 08:00 - 13:00
  if (day >= 1 && day <= 5) {
    return timeInMinutes >= 480 && timeInMinutes < 780;
  }

  return false;
}

// Obtener minutos restantes hasta cierre de promociones
export function getPromoMinutesLeft(): number {
  const now = new Date();
  const chileTime = new Date(
    now.toLocaleString("en-US", { timeZone: "America/Santiago" })
  );

  const hour = chileTime.getHours();
  const minute = chileTime.getMinutes();
  const timeInMinutes = hour * 60 + minute;

  return Math.max(0, 780 - timeInMinutes); // 780 = 13:00 en minutos
}

// Generar mensaje de WhatsApp para pedido
export function generateWhatsAppMessage(
  cart: { name: string; price: number; quantity: number; emoji: string }[]
): string {
  const phone = "569XXXXXXXX"; // Reemplazar con número real
  const date = new Date().toLocaleDateString("es-CL", {
    timeZone: "America/Santiago",
  });
  const time = new Date().toLocaleTimeString("es-CL", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Santiago",
  });

  let message = `🍴 *Emanuel Gastronomía Urbana*\n`;
  message += `📅 ${date} ${time}\n\n`;
  message += `*MI PEDIDO:*\n\n`;

  cart.forEach((item) => {
    message += `${item.emoji} ${item.name} x${item.quantity}\n`;
    message += `   $${item.price.toLocaleString("es-CL")} c/u = $${(
      item.price * item.quantity
    ).toLocaleString("es-CL")}\n\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  message += `*TOTAL: $${total.toLocaleString("es-CL")}*\n\n`;
  message += `📍 ¿Delivery o retiro en local?`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
