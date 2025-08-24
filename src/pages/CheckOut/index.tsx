import { GoChevronLeft } from "react-icons/go";
import { Link, } from "react-router-dom";
import OrderData from "./orderData";
import OrderTime from "./orderTime";
import Privacy from "./privacy";


export default function CheckOut() {


  return (
    <div className="relative overflow-hidden pb-[75px] lg:pb-[175px] bg-white">
      <div className="container">
        {/* TitlePage */}
        <div className="d-flexBetween">
          {/* Back Menu */}
          <Link
            to={"/menu"}
            className="rounded-full bg-dark d-flexCenter w-[30px] h-[30px] lg:w-[50px] lg:h-[50px]"
          >
            <GoChevronLeft className="text-white w-[15px] h-[15px] lg:w-[25px] lg:h-[25px]" />
          </Link>
          <h1 className="font-Tinos text-dark font-bold text-[30px] leading-[100%] lg:text-[80px] text-center">
            Checkout
          </h1>
          <div className="w-[50px]" />
        </div>

        {/* Shipping address*/}
        <div className="mt-[120px]">
          <h4 className="h4 mb-[60px]">Shipping address</h4>
          <div className="grid gap-[10px] lg:gap-[32px] grid-cols-[auto_84px] h-[50px] lg:grid-cols-[auto_214px] lg:h-[100px]">
            <input
              className="inputPrimary"
              type="text"
              placeholder="1131 Ogden Ave, Bronx, NY 10452, Amerika Serikat"
            />
            <button

              className="font-semibold text-[12px] lg:font-normal text-white lg:text-[25px] leading-[100%] lg:leading-[153%] bg-brandlight rounded-[10px] lg:rounded-[20px] d-flexCenter"
            >
              Change
            </button>
          </div>
        </div>

        {/* OrderData*/}
        <OrderData />
        <OrderTime />
        <Privacy />
        <div className="d-flexCenter">
          <button
            className="mt-[50px] lg:mt-[85px] w-[311px] h-[59.64px]
                     text-white lg:text-[30px] text-[16px]
                     font-semibold leading-[110%]
                      lg:w-[540px] 
                      lg:rounded-[20px] d-flexCenter rounded-[11.93px]
                       lg:h-[100px] bg-primary"
          >
            Order now
          </button>
        </div>
      </div>

      {/* 👉 Показываем модалку только на lg */}
    </div>
  );
}
