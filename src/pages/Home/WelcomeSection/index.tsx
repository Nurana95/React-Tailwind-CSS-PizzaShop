import RightPartBanner from "../../../components/Banner/Main/Right";

export default function WelcomeSection() {
    return (
        <section className="bg-mintCream px-[25px]">
            <div className={`grid flex-row-2  xl:pt-[100px] py-[40px] xl:pb-[132px] gap-[20px] md:gap-[0] sm:grid-cols-2 xl:grid-cols-[850px_433px] `}>
                {/*Image Section */}
                <div className={`relative h-[400px] d-flexCenter sm:h-full sm:order-1 order-2  w-full`} >
                    <div className={`bg-[url('/Home/Picture.png')] absolute bg-center  bg-contain  bg-no-repeat w-[380px] max-[380px]:left-[-15%] sm:left-0 sm:w-full h-full xl:h-[816px]`}>
                    </div>
                </div>
                {/*Description*/}
                <div className={` sm:order-2 order-1 md:py-[80px]  `}>
                    <RightPartBanner pr="" />
                </div>
            </div>
        </section >
    );
}
