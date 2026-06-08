export interface CatalogItem {
  id: string;
  name: string;
  description: string;
  category: "Luz e Purificação" | "Conexão e Proteção" | "Sagrado e Imagens" | "Força da Natureza";
  lineage: "Exus e Pombagiras (Guarda)" | "Oxalá e Iemanjá (Paz)" | "Caboclos e Ervas (Cura)" | "Ciganos e Prosperidade (Brilho)" | "Devocional e Universal";
  price: number;
  imageUrl: string;
  spiritualMeaning: string;
  popularUse: string;
  isPopular?: boolean;
}

export interface SpiritualCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  themeColor: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}
