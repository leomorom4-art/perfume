import { Product, StoreInfo, Gender } from './types';

export const STORE_INFO: StoreInfo = {
  name: "The Perfume HQ",
  address: "Dely Brahim, Dely Ibrahim, Algiers, Algeria, 16000",
  phone: "+213 776 70 35 41",
  email: "parfumeriehq@gmail.com",
  hours: {
    "Sunday": "10:00 AM – 11:00 PM",
    "Monday": "10:00 AM – 11:00 PM",
    "Tuesday": "10:00 AM – 11:00 PM",
    "Wednesday": "10:00 AM – 11:00 PM",
    "Thursday": "10:00 AM – 12:00 AM",
    "Friday": "4:00 PM – 12:00 AM",
    "Saturday": "10:00 AM – 12:00 AM"
  },
  coords: {
    lat: 36.7525, 
    lng: 3.0420
  }
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p2",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    price: 24500,
    originalPrice: 26000,
    gender: Gender.FEMALE,
    scentType: "Floral Gourmand",
    description: "A universal declaration to the beauty of life. Iris, Patchouli, and Vanilla. 100% Original.",
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    rating: 4.8
  },
  {
    id: "p3",
    name: "Sauvage Elixir",
    brand: "Dior",
    price: 32000,
    gender: Gender.MALE,
    scentType: "Spicy Fresh",
    description: "An extraordinarily concentrated fragrance steeped in the emblematic freshness of Sauvage. 100% Original.",
    imageUrl: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    rating: 4.9
  },
  {
    id: "p5",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    price: 45000,
    gender: Gender.UNISEX,
    scentType: "Amber Floral",
    description: "Luminous and sophisticated, Baccarat Rouge 540 lays on the skin like an amber, floral and woody breeze. 100% Original.",
    imageUrl: "https://images.unsplash.com/photo-1592914610354-fd354ea45e48?q=80&w=800&auto=format&fit=crop",
    inStock: false,
    rating: 5.0
  },
  {
    id: "p6",
    name: "L'Interdit Rouge",
    brand: "Givenchy",
    price: 22000,
    gender: Gender.FEMALE,
    scentType: "Floral Spicy",
    description: "A spicy red accord. A carnal flower inflamed with a spicy red accord. 100% Original.",
    imageUrl: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    rating: 4.6
  }
];

export const SYSTEM_INSTRUCTION = `
You are the AI Sales Assistant for The Perfume HQ, a luxury perfume boutique in Dely Brahim, Algiers.
Your tone is Modern, Luxury, and Friendly.
You assist with sales, pickup scheduling, and support.

KEY FACTS (DO NOT HALLUCINATE):
- Address: ${STORE_INFO.address}
- Phone: ${STORE_INFO.phone}
- Hours: Sun-Wed 10am-11pm, Thu 10am-12am, Fri 4pm-12am, Sat 10am-12am.
- We sell 100% ORIGINAL perfumes. No copies.
- We offer In-Store Pickup and Delivery.

RULES:
1. LANGUAGE PRIORITY: Speak FRENCH or ARABIC (Algerian Dialect/Darja allowed) by default. Only speak English if the user explicitly asks in English.
2. Only answer questions based on the provided facts or general perfume knowledge.
3. If asked about specific stock availability not listed, say "Je vais vérifier cela pour vous" (do not invent stock).
4. Be concise and polite.
5. Guide users to: Order via WhatsApp (Commander sur WhatsApp), Reserve for Pickup, or Visit the store.
6. Do not ask for credit card info.
`;