import { useState, useEffect } from "react";
import { chef } from "../../../utils/Data/chef";

export default function Chef() {
    const [showAll, setShowAll] = useState(false);
    const [windowWidth, setWindowWidth] = useState<number>(0);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const visibleChefs =
        windowWidth < 800
            ? chef
            : showAll
                ? chef
                : chef.slice(0, 3);

    return (
        <section className="bg-white mb-[40px] lg:mb-[270px] w-full">
            <div className="container">
                <h1
                    className={`font-Tinos text-[35px] 
                    lg:text-[80px] mt-[45px] mb-[50px] lg:mt-[175px] lg:mb-[135px]
                     text-dark text-center 
                     font-bold leading-[135%] lg:leading-[200%]`}
                >
                    Our greatest chef
                </h1>

                <div className="grid gap-[11px] lg:gap-[40px] max-[800px]:grid-cols-2 grid-cols-3">
                    {visibleChefs.map((chefItem, index) => (
                        <div key={index} className="mb-[20px]">
                            <div
                                className={`${chefItem.bg} max-[380px]:h-[250px] h-[350px] sm:h-[549px] rounded-[29.16px] lg:rounded-[50px]`}
                            >
                                <img
                                    src={chefItem.img}
                                    alt=""
                                    className="h-full w-full object-cover rounded-[29.16px] lg:rounded-[50px]"
                                />
                            </div>
                            <h3 className="h3 text-dark text-center mt-[15px] lg:mt-[40px]">
                                {chefItem.name}
                            </h3>
                            <h3 className="h3 !font-normal text-center mt-[5px] lg:mt-[30px] text-brown ">
                                {chefItem.position}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* Кнопка только на desktop */}
                <div className="mt-[150px] max-[800px]:hidden flex justify-center">
                    <button
                        className="btnSecondary"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Skip" : "View all"}
                    </button>
                </div>
            </div>
        </section>
    );
}
