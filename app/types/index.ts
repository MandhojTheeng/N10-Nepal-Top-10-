export type Top10Item = {
  id: number;
  title: string;
  description: string;
  items: Array<{
    rank: number;
    name: string;
    location: string;
    note: string;
  }>;
};