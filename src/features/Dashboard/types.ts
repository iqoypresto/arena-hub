export interface DashboardStat {
  title: string;
  value: number;
}

export interface Booking {
  id: number;
  venue: string;
  sport: string;
  date: string;
  status: "Upcoming" | "Completed";
}

export interface Activity {
  id: number;
  title: string;
  time: string;
}