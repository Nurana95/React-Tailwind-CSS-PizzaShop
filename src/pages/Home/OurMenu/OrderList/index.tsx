import { useCartContext } from "../../../../utils/Context/UseCart/useContext";
import { BasketIcon } from '../../../../assets/Svg/redBasket'
import { BsPlusLg } from "react-icons/bs";
import { FiMinus } from "react-icons/fi";
import DashedLine from "../../../../shared/dashed";
import { valyuta } from "../../../../utils/Data/products/product";
import { useState } from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link } from "react-router-dom";
export default function OrderList() {
    const { items, subtotal, taxFreeAmount, applyPromo, vouche, total,
        increaseQuantity, error, removeFromCart, decreaseQuantity } = useCartContext();

    const [input, setInput] = useState('');

    const Subtotal = [
        { label: 'Subtotal', value: subtotal },
        { label: 'Tax free', value: taxFreeAmount },
        { label: 'Voucher', value: vouche },
        { label: 'Total', value: total }
    ];
    return (

        <>

            <div className="shadow-2xl rounded-[20px] ">
                <div>
                    <div className=" lg:p-[20px]">
                        {/* OrderList */}
                        <div className="w-full mb-[60px]  lg:rounded-[20px] h-[80px] lg:h-[99px]  text-center bg-brand flex items-center justify-between px-[25px] ">
                            <Link to={'/Menu'} className="block lg:hidden d-flexCenter w-[30px] h-[30px] bg-white rounded-full"><GoChevronLeft size={25} /></Link>
                            <h4 className=" font-semibold  text-white text-[20px] lg:text-[30px] leading-[100%]">OrderList</h4>
                            <div></div>

                        </div>

                        {/* Product */}


                        {items.map((item, idx) => (

                            <div key={idx} className="mb-[50px] px-[25px] flex max-[350px]:gap-[0px] gap-[10px] items-center lg:p-0">
                                <div className={` block lg:hidden max-[350px]:w-full w-[182px] h-[140px] bg-center bg-cover max-[350px]:bg-contain  bg-no-repeat ${item.img}`}></div>
                                <div className="w-full">
                                    <div className="d-flexBetween mb-[30px]">
                                        <h4 className="titlePrimary !text-black ">{item.title}</h4>
                                        <button onClick={() => removeFromCart(item.id)} ><BasketIcon /></button>
                                    </div>
                                    <div className="d-flexBetween">
                                        <div className="flex gap-[17px] bg-light items-center w-[106.6px]  ">
                                            <div className="lg:w-[33.24px] w-[30px] h-[30px] d-flexCenter rounded-full  lg:h-[33.24px] text-error shadowRed bg-white" onClick={() => decreaseQuantity(item.id)}><FiMinus /></div>
                                            <span className="text-[16.62px] leading-[100%] font-normal">{item.quantity}</span>
                                            <div className="w-[33.24px] d-flexCenter rounded-full  h-[33.24px] text-secondaryLight shadowGreen bg-white" onClick={() => increaseQuantity(item.id)}><BsPlusLg /></div>
                                        </div>
                                        <div className=" text-primary text-[14px] lg:text-[25px] leading-[100%] lg:leading-[200%]  font-medium  ">
                                            <span>{valyuta}</span>
                                            <span>{item.price * item.quantity}</span>
                                        </div>
                                    </div></div>
                            </div>))}
                    </div>
                    {/* Voucher */}
                    <DashedLine>
                        <div className="p-[20px]">
                            <h5 className="h5">Voucher Code</h5>
                            <div className="d-flexBetween mt-[18px]">
                                <input
                                    type="text"
                                    placeholder="FREETOEAT"
                                    onChange={e => setInput(e.target.value)}

                                    className={`w-[255px] lg:w-[210px] placeholder:text-brandlight bg-light focus:outline-none focus:ring focus:ring-brandlight
                                    lg:rounded-[15px] placeholder:text-[14px] p lg:placeholder:text-[20px] placeholder:font-normal placeholder:leading-[100%]
                                     h-[50px] lg:h-[60px] text-center`}
                                />

                                <button onClick={() => applyPromo(input)}
                                    className=" d-flexCenter rounded-[15px] bg-brandlight  w-[50px] h-[50px] lg:w-[60px] lg:h-[60px]"><BsPlusLg size={40} className="text-white " /></button>
                            </div>
                            {error && <span className="text-error">Invalid code. Please try again.</span>}

                        </div></DashedLine>

                    {/* Total */}

                    <div className="p-[20px]">
                        {Subtotal.map((i, index) => (
                            <div key={index} className=" mt-[15px] d-flexBetween">

                                <h5 className={`h5 ${i.label === 'Total' && 'text-[20px] lg:text-[25px]'}`}>{i.label}</h5>
                                <h5 className={`font-medium text-[14px] leading-[200%] lg:text-[25px] ${i.label === 'Total' && 'lg:text-[25px] text-[20px] lg:font-medium font-semibold'} text-primary`}>
                                    <span>{valyuta}</span>
                                    <span>{i.value}</span>
                                </h5>
                            </div>))}

                        <div className=" mt-[60px] pb-[30px] d-flexCenter">
                            <Link to='/checkOut' className="font-semibold bg-secondaryLight text-[16px] lg:text-[25px] text-white rounded-[15px] w-[203px] h-[50px] lg:w-[283px] lg:h-[60px] d-flexCenter leading-[200%]">Checkout</Link>

                        </div>


                    </div>

                </div>
            </div>

        </>
    );
}


