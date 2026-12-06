export interface Farmer {
  id?: any,
  name?: string,
  phone: string,
  id_number: string,
  status_id?: any,
  created_at?: string,
  updated_at?: string,

  country_id: number,
  region_id: number,
  county_id: number,
  sub_county_id: number,
  ward_id: number,
}
