export interface CoffeeDelivery {
  id?: string,
  number?:any,

  grower_id?:any,
  factory_id?:any,
  farmer_id?:any,
  plot_id?:any,
  coffee_species_id?:any,
  harvest_date?:any,
  harvest_season?:any,
  delivery_date?:any,
  number_of_bags?:any,
  weight?:any,
  price_per_kg?:any,

  batch_id?:any,
  recorded_by?:any,
  status_id?:any,

  created_at?: Date,
  updated_at?: Date,
}

