import Svg from "./svg";

export default function Time() {
    return (
        <section className="relative  bg-white py-[230px] lg:py-[235px]">
            <div className=" max-[1200px]:px-[25px] ">

                <div className="d-flexCenter relative  ">
                    <div className="absolute xl:bg-[0%_60%] bg-[0%]
                bg-no-repeat xl:bg-[length:160%] bg-[length:200%]
                 rounded-[50px] bg-[url('/0.jpg')]
                  lg:[border-radius:80px_/_40%] 
                  w-full max-w-[1150px] h-full  "/>
                    <div className=" absolute
    lg:[border-radius:80px_80px_/_40%] w-full max-w-[1150px]
    h-full rounded-[50px]
                bg-[radial-gradient(65.69%_65.69%_at_50.03%_34.31%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.72)_82.52%)] 
               "/>
                    <div className="container">

                        <div className="relative  z-10 text-center text-white ">
                            <div className="d-flexCenter max-[1000px]:pt-[28px]">
                                <h1 className="font-Tinos max-[380px]:w-[185px] text-[40px] text-center lg:text-[80px] text-white leading-[115%] lg:leading-[200%] font-bold">
                                    we are open from
                                </h1></div>

                            <p className="mt-[30px] lg:mt-0 text-[16px] lg:text-[40px] font-semibold leading-[100%] lg:leading-[200%]">Monday - Sunday</p>

                            <div className="d-flexCenter mt-[5px] mb-[25px] lg:mb-[50px]">
                                <div
                                    className=" w-[222px] text-right lg:w-[370px] text-[12px] lg:text-[20px] font-normal leading-[100%] lg:leading-[200%]">
                                    <p>Lunch: Mon - Sun, 11:00am - 02:00pm</p>
                                    <p className="my-[5px]">Dinner: Sunday, 04:00pm - 08:00pm</p>
                                    <p >04:00pm - 09:00pm</p>
                                </div></div>
                            <div className="flex pb-[36px] lg:pb-[80px] flex-col items-center justify-center lg:flex-row gap-[15px] lg:gap-[24px]">
                                <button className="btn bg-primary text-white">Order now</button>
                                <button className="btn  bg-white  !text-dark">Reservation</button>
                            </div>
                        </div>
                    </div>


                </div></div>  <Svg />
        </section >
    );
}
