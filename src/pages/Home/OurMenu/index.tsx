import ProductsBanner from "../../../components/Banner/products";
import { useCategoryFilterContext } from "../../../utils/Context/Filter/useContext";
import { useCartContext } from "../../../utils/Context/UseCart/useContext";
import { categories } from "../../../utils/Data/Catagory";
import { usePagination } from "../../../utils/hooks/Pagination";
import Pagination from "./pagination";


interface Props {

    title?: string;
    pt?: string;
}

export default function OurMenu({ pt = 'pt-[60px] lg:pt-[165px]', title = 'Our popular menu', }: Props) {
    const { setCategory, selectedCategory } = useCategoryFilterContext();
    const pagination = usePagination();
    const { items } = useCartContext()


    return (
        <>
            <div className={`relative overflow-visible ${items.length === 0 ? 'pb-[56px]' : 'pb-[30px]'}  lg:pb-[200px] `}>
                <div className="container">
                    <div className={pt}>
                        <h1 className="font-Tinos text-[35px] leading-[115%] text-dark lg:text-[80px] lg:leading-[200%] font-bold text-center">{title}</h1>
                    </div>
                    <div className=" overflow-x-auto   w-screen sm:w-full hide-scrollbar  sm:flex justify-between gap-[10px] lg:gap-[29px]  whitespace-nowrap mb-[30px] pt-[50px] lg:my-[60px] ">
                        {categories.map((cat, index) => (
                            <button key={index}
                                onClick={() => setCategory(cat)}
                                className={`h-[40px] lg:h-[74.44px]  lg:py-[17px] rounded-[52.12px] lg:rounded-[164px] lg:text-[20px] text-[12px] font-normal leading-[200%]  last:mr-0 mr-[10px]
                                ${(!selectedCategory && cat === "All category") || selectedCategory === cat ? "bg-dark w-[110px] lg:w-[232.44px] text-white !font-semibold" : "bg-light text-dark font-normal w-[83px] lg:w-[192.42px] "
                                    }

                                `}>
                                {cat}
                            </button>))}

                    </div>


                    <ProductsBanner currentItems={pagination.currentItems} />
                    <div className=" hidden md:flex w-full justify-center"><Pagination {...pagination} /></div>
                </div>
            </div>
        </>
    );
}


