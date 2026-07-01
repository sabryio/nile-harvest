// Domain type definition for Product entity
// DIP: Type defined in domain layer, independent of data source implementation

export interface Product {
  id: string; // Slug format: "heritage-raspberries"
  name: string;
  origin: string;
  price: string;
  image: string;
  description: string;
  specifications: {
    category: "Berries" | "Vegetables";
    seasonality: string;
    shelfLife: string;
    packagingOptions: string[];
  };
  nutritional?: {
    calories: string;
    fiber: string;
    vitaminC: string;
  };
}
