"use client";
import { useMemo, useState } from "react";
import { product } from "../Data/products/product";
import { CategoryFilterContext } from "../Context/Filter/typeFilter";

type Props = {
    children: React.ReactNode;
};

export function CategoryFilterProvider({ children }: Props) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const setCategory = (category: string) => {
        setSelectedCategory(prev => (prev === category ? null : category));
    };

    const filteredProducts = useMemo(() => {
        if (selectedCategory === "All category" || !selectedCategory) {
            return product;
        }
        return product.filter((p) => p.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <CategoryFilterContext.Provider value={{ selectedCategory, filteredProducts, setCategory }}>
            {children}
        </CategoryFilterContext.Provider>
    );
}
