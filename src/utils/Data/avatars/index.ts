

export type avatarsProps = {

    img: string;
    border?: string;
    size: string;
    flex?: string;

};

export const avatars: avatarsProps[] = [
    { img: "/customers/1.png", size: " lg:flex lg:w-[66.33px] lg:h-[65.4px]", flex: 'items-start' },
    { img: "/customers/2.png", size: "w-[43.11px] h-[42.73px] lg:w-[105.57px] lg:h-[104.64px]", flex: 'items-start lg:pt-[80px]' },
    { img: "/customers/3.png", size: "w-[50.74px] h-[50.36px] lg:w-[124.26px] lg:h-[123.32px]", flex: 'items-start pt-[23px] lg:pt-[140px]' },
    {
        img: "/customers/0.png", border: 'border border-[10px] lg:border-[20px] rounded-full border-primaryLight',
        size: "h-[79.1px] w-[79.1px] lg:w-[193.7px] lg:h-[193.7px] border border-[10px] lg:border-[20px] border-orangeLight rounded-full", flex: 'items-end'
    },
    { img: "/customers/5.png", size: " w-[50.74px] h-[50.36px] lg:w-[124.32px] lg:h-[124.32px]", flex: 'items-start  pt-[23px] lg:pt-[140px]' },
    { img: "/customers/6.png", size: " w-[43.11px] h-[42.73px] lg:w-[104.64px] lg:h-[104.64px]", flex: 'items-start lg:pt-[80px]' },
    { img: "/customers/7.png", size: "hidden lg:block lg:w-[66.33px] lg:h-[65.4px]", flex: 'items-start' },



];





