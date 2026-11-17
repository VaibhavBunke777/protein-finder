export type DietaryPreference = 'All' | 'Vegetarian' | 'Vegan' | 'Eggetarian' | 'Non-Veg';

export type ProductCategory = 
  | 'All'
  | 'Whole Foods' 
  | 'Whey Protein' 
  | 'Plant Protein' 
  | 'Dairy Beverage';

export type SortOption = 
  | 'price_per_gram_asc' 
  | 'price_per_gram_desc' 
  | 'protein_percentage_desc' 
  | 'price_inr_asc' 
  | 'biological_value_desc' 
  | 'calories_per_serving_asc'
  | 'rating_desc';

export interface LabDetails {
  tested_by: string;
  protein_claimed: string;
  protein_found: string;
  heavy_metals: string;
  amino_spiking: string;
}

export interface ProteinSource {
  id: string;
  name: string;
  brand: string;
  category: 'Whole Foods' | 'Whey Protein' | 'Plant Protein' | 'Dairy Beverage';
  subcategory: string;
  diet: 'Vegetarian' | 'Vegan' | 'Eggetarian' | 'Non-Veg';
  net_weight_g: number;
  price_inr: number;
  serving_size_g: number;
  protein_per_serving_g: number;
  protein_percentage: number;
  total_protein_g: number;
  price_per_gram_protein: number;
  calories_per_serving: number;
  carbs_per_serving_g: number;
  fat_per_serving_g: number;
  bcaa_per_serving_g: number;
  certification: string;
  trust_score: number;
  trustified_status: string;
  authenticity_guarantee: string;
  verification_method: string;
  pdcaas_score: number;
  biological_value: number;
  buy_url: string;
  image_url: string;
  pros: string[];
  cons: string[];
  in_stock: boolean;
  rating: number;
  reviews_count: number;
  lab_details?: LabDetails;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: ProductCategory;
  selectedDiet: DietaryPreference;
  certificationFilter: string; // 'all' | 'trustified' | 'informed_choice' | 'labdoor' | 'direct_dairy'
  maxBudget: number;
  maxPricePerGram: number;
  inStockOnly: boolean;
  sortBy: SortOption;
  viewMode: 'grid' | 'table';
}

export interface DailyDietItem {
  proteinSource: ProteinSource;
  servings: number;
}
