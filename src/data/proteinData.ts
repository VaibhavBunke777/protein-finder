import { ProteinSource } from '../types/protein';
import rawData from '../../extracted_data/protein_sources.json';

export const PROTEIN_SOURCES: ProteinSource[] = rawData as ProteinSource[];

export const CATEGORIES = [
  { id: 'All', label: 'All Sources', count: PROTEIN_SOURCES.length },
  { id: 'Whole Foods', label: 'Whole Foods', count: PROTEIN_SOURCES.filter(p => p.category === 'Whole Foods').length },
  { id: 'Whey Protein', label: 'Whey Protein', count: PROTEIN_SOURCES.filter(p => p.category === 'Whey Protein').length },
  { id: 'Plant Protein', label: 'Plant Protein', count: PROTEIN_SOURCES.filter(p => p.category === 'Plant Protein').length },
  { id: 'Dairy Beverage', label: 'Dairy Beverages', count: PROTEIN_SOURCES.filter(p => p.category === 'Dairy Beverage').length },
] as const;

export const DIETS = [
  { id: 'All', label: 'All Diets' },
  { id: 'Vegetarian', label: 'Vegetarian 🌱' },
  { id: 'Vegan', label: 'Vegan 🌿' },
  { id: 'Eggetarian', label: 'Eggetarian 🥚' },
  { id: 'Non-Veg', label: 'Non-Veg 🍗' },
] as const;

export const CERTIFICATIONS = [
  { id: 'all', label: 'All Certifications' },
  { id: 'trustified', label: '✓ Trustified Certified' },
  { id: 'informed_choice', label: '★ Informed Choice UK' },
  { id: 'labdoor', label: '🔬 Labdoor USA Tested' },
  { id: 'direct_dairy', label: '🥛 Direct Dairy Federation' },
] as const;
