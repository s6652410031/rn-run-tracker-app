// TypeScript interfaces for Run data

export interface Run {
  id: string;
  location: string;
  distance: number;
  time_of_day: string;
  run_date: string;
  image_url: string;
}

export type TimeOfDay = 'เช้า' | 'เย็น';

export interface RunFormData {
  location: string;
  distance: string;
  time_of_day: TimeOfDay;
  run_date: string;
  image_url: string;
}

