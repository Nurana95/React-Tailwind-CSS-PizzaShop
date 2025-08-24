import { Link } from "react-router-dom";
import Logo from "../../shared/logo";
import { socialLinks } from "../../utils/Data/SocialMedia";
import { footerContact, linksInformation, linksPage } from "../../utils/Data/footer";

const Footer = () => {
    return (
        <footer className="bg-dark text-light lg:pt-[150px] lg:pb-[70px] pt-[93px] pb-[52px] overflow-hidden w-[100%]">
            {/* === Container Wrapper === */}
            <div className="container">

                {/* === Main Grid: Logo + Pages + Info + Contact === */}
                <div className="flex flex-col lg:flex-row gap-[66px]">

                    {/* === 1. Logo, Description & Social Media Icons === */}
                    <div className="flex lg:w-[30%] flex-col gap-[40px] lg:gap-[44px]">
                        <Logo /> {/* Brand Logo */}
                        <h6 className="text-warmGray leading-[200%]">
                            Viverra gravida morbi egestas facilisis tortor netus non duis tempor.
                        </h6>

                        {/* Social Media Icons */}
                        <div className="flex gap-[30px]">
                            {socialLinks.map((item, index) => (
                                <div
                                    key={index}
                                    className="w-[40px] h-[40px] lg:w-[60px] lg:h-[60px] bg-light hover:bg-primary rounded-full d-flexCenter"
                                >
                                    <Link to={item.url} target="_blank" className="inline-block" rel="noopener noreferrer">
                                        {item.icon}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* === 2. Page Links Section === */}
                    <div className="lg:w-[18%]">
                        <h5 className=" titlePrimary mb-[25px]">{linksPage.title}</h5>
                        <div className="flex flex-col gap-[15px]">
                            {linksPage.items.map((item, index) => (
                                <Link key={index} to={item.path} className="inline-block">
                                    <h6 className="inline-block text-warmGray leading-[200%]">{item.title}</h6>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* === 3. Information Links Section === */}
                    <div>
                        <h5 className="titlePrimary mb-[25px]">{linksInformation.title}</h5>
                        <div className="flex flex-col gap-[15px]">
                            {linksInformation.items.map((item, index) => (
                                <Link key={index} to={item.path}>
                                    <h6 className="leading-[200%] text-warmGray">{item.title}</h6>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* === 4. Contact Information Section === */}
                    <div className="lg:w-[30%]">
                        <h5 className="titlePrimary mb-[25px]">{footerContact.title}</h5>
                        <div className="flex flex-col gap-[15px]">
                            {footerContact.items.map((item, index) => (
                                <h6 key={index} className={`text-warmGray ${index === 0 ? 'leading-[153%]' : 'leading-[200%]'}`}>
                                    {item}
                                </h6>
                            ))}
                        </div>
                    </div>

                </div>

                {/* === Copyright Footer Bottom === */}
                <div className="flex lg:justify-center mt-[93px]">
                    <div className="flex items-center gap-[5px] lg:gap-[8px]">
                        <h6>Copyright </h6>
                        <div className="lg:w-[19.27px] relative lg:h-[19.27px] w-[13.77px] h-[13.77px] rounded-full border-[1px] lg:border-[1.5px] border-white d-flexCenter">
                            <span className="lg:text-[14px] absolute flex  text-[12px] top-[-4px] left-[3px]  lg:top-[-4px] lg:left-[5px] text-center font-normal   ">
                                c
                            </span></div>

                        <h6> 2022 Delizioso</h6>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
