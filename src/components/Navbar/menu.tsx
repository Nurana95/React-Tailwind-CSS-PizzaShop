import { NavLink, } from "react-router-dom";
import { links } from "../../utils/Data/Links";


const MenuNavbar = () => {

    return (
        <>
            <div className="a d-flexBetween text-white lg:text-dark  h-full flex-col lg:flex-row ml-[10px] gap-[25px] lg:gap-[45px]">
                {links.map(({ path, title }) => {
                    return (
                        <NavLink
                            key={path}
                            to={path}
                             className={({ isActive }) =>
                        isActive
                            ? "text-primary" 
                            : " text-white sm:text-dark" 
                    }

                        >
                            {title}
                        </NavLink>
                    );
                })}
            </div>


        </>
    );
};

export default MenuNavbar;
