export interface Activity {
  time: string;
  description: string;
  location?: string;
  mapQuery?: string; // Query specific for Google Maps URL
  estimatedCost?: number;
}

export interface DayPlan {
  date: string;
  title: string;
  location: string;
  imageKeyword: string; // Keyword for fetching an image
  mapQuery?: string; // Query specific for Google Maps URL
  activities: Activity[];
  dailyTotal: number;
}

export interface CostCategory {
  category: string;
  amount: number;
  details: string;
}

export interface TripData {
  tripName: string;
  summary: string;
  days: DayPlan[];
  costBreakdown: CostCategory[];
  totalEstimatedCost: number;
  perPersonCost: number; // Assuming 4 friends by default, configurable
}