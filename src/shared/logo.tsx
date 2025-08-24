
import { Link } from "react-router-dom";



interface LogoProps {
    className?: string;
}

const Logo = ({ className }: LogoProps) => {



    return (
        <Link to={'/'} className="flex items-center gap-[18px]">
            <h5 className={`w-51 text-[25px] font-semibold leading-[100%] text-white`}>
                D
            </h5>
            <span className={`${className} font-semibold`}>Deli<span className=" text-primary">zoso</span>
            </span></Link>

    );
};

export default Logo;
