import { Star } from "../../../assets/Svg/star";
import { HiOutlinePlus } from "react-icons/hi2";
import type { ProductsProps } from "../../../utils/Types";
import { useCartContext } from "../../../utils/Context/UseCart/useContext";
import OrderList from "../../../pages/Home/OurMenu/OrderList";
import { valyuta } from "../../../utils/Data/products/product";
import { Link } from "react-router";

type ProductsBannerProps = {
    currentItems: ProductsProps[];
};

const ProductsBanner = ({ currentItems }: ProductsBannerProps) => {
    const { addToCart, total, count, items } = useCartContext()


    return (
        <>
            <div className={` ${items.length === 0 || "lg:grid lg:grid-cols-[auto_343px]  lg:gap-[47px]"}`}>
                <div className={`grid grid-cols-2  gap-[15px] justify-center ${items.length === 0 ? 'md:gap-[39px]' : ' md:gap-[30px]'}  sm:grid-cols-3`}>
                    {currentItems.map(item => (
                        <div key={item.id} className={`bg-light flex flex-col items-center max-[380px]:p-[5px] p-[15px] ${items.length === 0 ? 'lg:px-[28px]' : 'lg:px-[20px]'} text-center lg:py-[35px] rounded-[18.6px] ${items.length === 0 ? 'lg:rounded-[70px]' : 'lg:rounded-[44.93px]'} w-full`}>
                            <div className="flex flex-col items-center ">
                                <div className={`lg:max-w-[295px] max-w-[120px] w-full h-[120px] ${items.length === 0 ? 'lg:h-[295px]' : 'lg:h-[174px]'} bg-center bg-contain bg-no-repeat ${item.img}`}></div>

                                <h4 className={`text-[14px]  leading-[100%] tracking-normal ${items.length === 0 ? ' lg:text-[30px]' : 'lg:text-[20px]'} font-semibold xl:leading-[200%]`}>{item.title}</h4>
                                <div className={`d-flexCenter sm:my-[10px] mt-[5px] ${items.length === 0 ? 'lg:gap-[10px]' : 'lg:gap-[5px]'}  gap-[4px] `}>
                                    {[...Array(4)].map((_, index) => (
                                        <Star key={index} className={`${items.length === 0 ? 'lg:w-[24.7px] lg:h-[24.7px]' : 'lg:w-[20px] lg:h-[20px]'} flex w-[10px] h-[10px]  text-center`} />
                                    ))}
                                </div>
                                <p className={` text-brownLight 
                        tex-center ${items.length === 0 ? ' spanPrimary sm:line-clamp-none ' : 'leading-[120%]  text-[12px] lg:leading-[100%] truncate-multiline-3 '} 
                           line-clamp-2 w-[127px] sm:w-full`}>
                                    {window.innerWidth < 500 ? item.description.slice(0, 36) + "..."
                                        : items.length === 0 ? item.description : item.description.slice(0, 75)} </p>
                                <div className="mt-[30px] items-center justify-center flex gap-[34px]">
                                    <h5 className={`leading-[100%] text-primary lg:text-black text-[16px] ${items.length === 0 ? 'lg:text-[25px]' : 'lg:text-[18px]'} font-semibold`}> <span>{valyuta}</span>{item.price}</h5>
                                    <button onClick={() => addToCart(item)} className={`  ${items.length === 0 ? 'w-[157px] text-[16px] h-[55px]' : 'w-[101px] h-[35px] text-[12px]'} hidden lg:block text-white  rounded-[163px] font-semibold leading-[200%]   bg-primary`}>{item.btn}</button>
                                    <button onClick={() => addToCart(item)} className="w-[33.24px] flex justify-center items-center  lg:hidden text-white  rounded-full font-semibold leading-[200%] h-[33.24px] text-[16px] bg-primary"><HiOutlinePlus className="text-[25px]" /></button>

                                </div>

                            </div></div>

                    ))}
                </div >
                <div className={`${items.length === 0 ? 'hidden' : ' hidden lg:block'}`}><OrderList /></div>
                <div className={`${items.length === 0 ? 'hidden' : ' flex justify-between items-center mt-[30px] lg:hidden'}`}>
                    <div className="">
                        <span className="text-[16px] text-dark font-normal leading-[100%]">{count} Items</span>

                        <h4 className="text-[25px] font-semibold text-primary">{valyuta}{total}</h4></div>
                    <div className={`d-flexCenter`}>
                        <Link to="/orderList" className="font-semibold bg-secondaryLight text-[16px] text-white rounded-[10px] w-[184px] h-[58px] d-flexCenter leading-[100%]">Order now</Link>

                    </div></div>
            </div >
        </>
    );
};

export default ProductsBanner;
