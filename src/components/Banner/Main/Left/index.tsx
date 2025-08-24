import type { CircleBannerProps } from "../../../../utils/Types";

export default function CircleBanner({
    mainImage = '/Home/2.jpg',
    littleImage = true,
    className = "border border-darkSand border-solid",
    bg = 'by-sand',
    leftRight = 'left-0'

}: CircleBannerProps) {
    return (
        <div className={`relative xl:absolute  ${leftRight} z-1 d-flexCenter `}>
            {/* Основной круг */}
            <div className="relative z-1">
                <div className={`relative  
                    w-[320px] h-[320px] xl:w-[664px] xl:h-[664px] d-flexCenter rounded-full ${bg}`}>
                    <img
                        src={mainImage}
                        alt="Main"
                        className="xl:w-[526px] xl:h-[526px] w-[253px] h-[253px]  rounded-full object-cover"
                    />

                    {/* Малый круг - верхний правый */}
                    {littleImage &&
                        <div className="absolute z-1 -top-15 xl:-top-35 -right-0 w-[87px] h-[87px] xl:w-[181px] xl:h-[181px] rounded-full d-flexCenter bg-sand">
                            <img
                                src="/Home/3.jpg"
                                alt="Top small"
                                className="h-[69px] w-[69px] xl:w-[143px] xl:h-[143px] rounded-full object-cover"
                            />
                        </div>}
                    {littleImage &&

                        <div className="absolute z-1 -bottom-15 xl:-bottom-35 -left-0 w-[87px] h-[87px] xl:w-[181px] xl:h-[181px] rounded-full d-flexCenter bg-sand">
                            <img
                                src="/Home/4.jpg"
                                alt="Bottom small"
                                className="xl:w-[143px] xl:h-[143px] h-[69px] w-[69px] rounded-full object-cover"
                            />
                        </div>}
                </div></div>

            {/* Декоративный внешний круг */}
            <div className={`absolute rounded-full  w-[418px] h-[418px] xl:w-[880px] xl:h-[880px] ${className}`}></div>
        </div>



    );
}
