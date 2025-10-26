
export enum Category {
  Food = "Food",
  Transport = "Transport",
  Entertainment = "Entertainment",
  Utilities = "Utilities",
  Health = "Health",
  Other = "Other",
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: Category;
  date: string;
}
