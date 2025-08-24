import Left from "../../components/Banner/Main/Left";
import RightPartBanner from "../../components/Banner/Main/Right";
import Part2 from "./Part2";
import Part3 from "./Part3";

export default function Index() {
    return (
        <section className="bg-white w-full overflow-hidden">
            <div className="container">
                <div className={`grid pb-[50px] pt-[60px] sm:pt-[40px] 
                    xl:pt-[60px] xl:pb-[300px] flex-row grid-cols-1 justify-center gap-[60px] xl:justify-end xl:gap-[0] sm:grid-cols-2 xl:grid-cols-[453px] `}>
                    {/*Image Section */}
                    <h1 className={`font-Tinos block sm:hidden text-[35px] lg:text-[80px] mb-[25px] text-primary text-center font-bold leading-[100%] lg:leading-[110%]`}>Our <span className="text-dark"> restautant</span>
                    </h1>
                    <Left mainImage="/About/1.jpg" bg="bg-lightGray" littleImage={false} className="z-[-1] bg-light" />
                    {/*Description*/}
                    <div className={`w-full text-center sm:text-left`}>
                        <RightPartBanner
                            pr="lg:pr-[20px]"
                            title="Our"
                            colorH1="text-primary text-[30px] hidden sm:block"
                            colorspan="text-dark"
                            span=" Restaurant"
                            btnTrue={false}
                            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse. " />
                    </div>

                </div>


            </div>
            <Part2 />
            <Part3 />
        </section >
    );
}
