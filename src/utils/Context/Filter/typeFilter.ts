import { createContext } from "react";
import type { ProductsProps } from "../../Types";

type CategoryFilterContextType = {
    selectedCategory: string | null;
    setCategory: (category: string) => void;
    filteredProducts: ProductsProps[];

};

export const CategoryFilterContext = createContext<CategoryFilterContextType | undefined>(undefined);
