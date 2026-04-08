import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getLevelInfo = (points: number) => {
  if (points < 100) return { title: '农场新手', next: 100, current: points, min: 0 };
  if (points < 300) return { title: '熟练农夫', next: 300, current: points, min: 100 };
  if (points < 600) return { title: '种植达人', next: 600, current: points, min: 300 };
  if (points < 1000) return { title: '农场大亨', next: 1000, current: points, min: 600 };
  return { title: '传奇农场主', next: points, current: points, min: 1000 };
};
