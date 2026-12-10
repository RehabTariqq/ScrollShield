export type Category = 'social' | 'entertainment' | 'education' | 'communication'
export interface Entry { id: string; date: string; app: string; minutes: number; category: Category }
export interface AppData { name: string; targetMinutes: number; entries: Entry[] }
export const CATEGORIES: Category[] = ['social', 'entertainment', 'education', 'communication']
