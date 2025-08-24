import type { HeroProps } from "../../../utils/Types";

const Hero: React.FC<HeroProps> = ({
    label = 'Restauran',
    title = 'Italian Cuisine',
    description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sodales senectus dictum arcu sit tristique  donec eget.',
    imageUrl = "bg-[url('/Home/Illustration.png')]",
}) => {
    return (

        <section className={`grid flex-row-2 gap-[40px] md:gap-[0] sm:grid-cols-2 xl:grid-cols-[523px_auto] w-full `}>
            <div className={`mb-0 lg:mb-[80px] `}>
                <div className=" inline-block rounded-[126px] px-[34px] py-[10px] bg-primaryLight">
                    <span className="font-Raleway text-[18px] text-primary  font-normal leading-[110%]">{label}</span>
                </div>
                <h1 className={` mt-[23px] font-Raleway text-[60px] lg:text-[80px] text-dark font-bold leading-[100%] lg:leading-[110%]`}>{title}
                </h1>
                <p className=" mt-[20px] lg:mt-[30px] font-normal pr-[10px] lg:pr-[0] text-darkLight text-xs lg:text-xl leading-[200%]">{description}</p>
                <div className="flex gap-[20px] pb-[20px] lg:gap-[23px] mt-[40px] lg:mt-[77px]">
                    <button className="btnMain bg-primary">Order now</button>
                    <button className="btnMain bg-secondary">Reservation</button>
                </div>
            </div>
            <div className={`relative h-[335px] sm:h-full  w-full`} >
                <div className={`${imageUrl}
                    absolute left-[-15px] sm:left-0 bg-cover sm:bg-contain xl:bg-cover  bg-no-repeat
                 w-[368px] sm:w-full  xl:w-[700px] h-full`}>
                </div>
            </div>
        </section >
    );
};

export default Hero;
