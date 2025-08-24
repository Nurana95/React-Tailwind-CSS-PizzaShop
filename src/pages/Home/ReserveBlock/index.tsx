import RightPartBanner from "../../../components/Banner/Main/Right";

export default function Index() {
    return (
        <section className="bg-lightSand overflow-hidden">
            <div className="container ">
                <div className={`grid pb-[100px] pt-[60px] sm:pt-[100px] xl:pt-[240px] xl:pb-[300px] flex-row grid-cols-1 justify-center gap-[80px] xl:justify-end xll:gap-[0] sm:grid-cols-2 xl:grid-cols-[453px] `}>
                    {/*Image Section */}
                    <div className="relative xl:absolute left-0 d-flexCenter order-2 lg:order-1 ">
                        {/* Основной круг */}
                        <div className="relative">
                            <div className="relative  w-[320px] h-[320px] xl:w-[664px] xl:h-[664px] d-flexCenter rounded-full bg-sand">
                                <img
                                    src="/Home/2.jpg"
                                    alt="Main"
                                    className="xl:w-[526px] xl:h-[526px] w-[253px] h-[253px]  rounded-full object-cover"
                                />

                                {/* Малый круг - верхний правый */}
                                <div className="absolute z-1 -top-15 xl:-top-35 -right-0 w-[87px] h-[87px] xl:w-[181px] xl:h-[181px] rounded-full d-flexCenter bg-sand">
                                    <img
                                        src="/Home/3.jpg"
                                        alt="Top small"
                                        className="h-[69px] w-[69px] xl:w-[143px] xl:h-[143px] rounded-full object-cover"
                                    />
                                </div>

                                {/* Малый круг - нижний левый */}
                                <div className="absolute z-1 -bottom-15 xl:-bottom-35 -left-0 w-[87px] h-[87px] xl:w-[181px] xl:h-[181px] rounded-full d-flexCenter bg-sand">
                                    <img
                                        src="/Home/4.jpg"
                                        alt="Bottom small"
                                        className="xl:w-[143px] xl:h-[143px] h-[69px] w-[69px] rounded-full object-cover"
                                    />
                                </div>
                            </div></div>

                        {/* Декоративный внешний круг */}
                        <div className="absolute rounded-full  w-[418px] h-[418px] xl:w-[880px] xl:h-[880px] border border-darkSand border-solid"></div>
                    </div>
                    {/*Description*/}
                    <div className={`w-full order-1 sm:order-2`}>
                        <RightPartBanner
                            pr="lg:pr-[20px] pr-[30px]"
                            title="Let's reserve"
                            primaryBtn="Reservation"
                            span=" a table"
                            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis ultricies at eleifend proin. Congue nibh nulla malesuada ultricies nec quam " />
                    </div>

                </div>
            </div>
        </section >
    );
}
