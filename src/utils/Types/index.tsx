export interface RightBannerProps {
    title?: string;
    description?: string;
    primaryBtn?: string;
    span?: string;
    pr?: string;
    colorH1?: string;
    colorspan?: string;
    btnTrue?: boolean;
    h1?: boolean
    quote?: boolean
    pTrue?: boolean;


}
export interface HeroProps {
    label?: string;
    title?: string;
    description?: string;
    imageUrl?: string;


}
export interface ProductsProps {
    id: string;
    img: string;
    title: string;
    description: string;
    btn: string;
    price: number;
    alt: string;
    category: string;


}
export type PaginationProps = {
    currentPage: number;
    totalPages: number;
    goToPage: (page: number) => void;
    nextPage: () => void;
    prevPage: () => void;
};
export interface CircleBannerProps {
    mainImage: string;
    className?: string;
    bg?: string;
    littleImage?: boolean;
    leftRight?: string;
}

