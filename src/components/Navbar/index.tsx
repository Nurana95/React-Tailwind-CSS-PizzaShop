import { Disclosure, DisclosureButton, DisclosurePanel, Transition, } from '@headlessui/react'
import useScroll from "../../utils/hooks/navbarHook";
import MenuNavbar from "./menu";
import { XMarkIcon } from '@heroicons/react/24/outline';
import Logo from '../../shared/logo';
import { BasketIcon } from '../../assets/Svg/basket';
import { BarIcon } from '../../assets/Svg/bar';
import { Link } from 'react-router-dom';
import { useCartContext } from '../../utils/Context/UseCart/useContext';

const Navbar = () => {
    const { isScrolled } = useScroll();
    const { count } = useCartContext()

    return (
        <><header className='pb-[105px] lg:pb-[240px]' >
            <div className={` fixed w-[100%] z-[1300] ${isScrolled ? 'shadow-md bg-white' : 'shadow-none'}`}>

                <div className={`container w-full transition-all duration-300 z-50"
                    }`}>
                    <div className={` h-[100%]  d-flexBetween ${isScrolled ? 'py-[25px] h-[100%]' : 'py-[25px] lg:py-[50px]'}`} >
                        <Disclosure as="nav" className="d-flexBetween w-[100%]">
                            <>
                                <Logo />
                                <div className="hidden lg:flex"><MenuNavbar /></div>
                                <div className="flex items-center gap-[18px] lg:gap-[25px]  relative">
                                    <div className="relative d-flexCenter w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-full bg-light">
                                        <BasketIcon />

                                        <div className="badge top-0 lg:top-[7px] right-0 lg:right-[5px]">{count}</div>
                                    </div>
                                    <div className="flex lg:hidden">
                                        {/* === Mobile Menu Button === */}
                                        <DisclosureButton className="lg:hidden p-2 rounded-md text-gray-700 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2">
                                            <BarIcon />
                                        </DisclosureButton>



                                    </div>
                                    <Link to='/logIn' target="_blank" className=" font-semibold hidden lg:flex text-sm py-[15px] rounded-[133px]
                         px-[35px] text-white bg-secondary">Log in</Link>

                                </div>

                                {/* === Mobile Menu Panel === */}
                                <Transition
                                    enter="transition duration-300 transform"
                                    enterFrom="-translate-x-full"
                                    enterTo="translate-x-0"
                                    leave="transition duration-300 transform"
                                    leaveFrom="translate-x-0"
                                    leaveTo="-translate-x-full"
                                >
                                    <DisclosurePanel className="lg:hidden flex items-start justify-between text-center bg-dark p-[20px] w-60 absolute top-0 left-0 ">
                                        <div className='h-full'>
                                            <MenuNavbar />
                                            <Link to='logIn' target="_blank" className=" block font-semibold mt-[20px] lg:flex text-sm py-[15px] rounded-[133px]
                         px-[35px] text-white bg-secondary">Log in</Link>

                                        </div>
                                        <DisclosureButton>
                                            <XMarkIcon className="w-6 h-6 text-white" />
                                        </DisclosureButton>
                                    </DisclosurePanel>
                                </Transition>
                            </>
                        </Disclosure >
                    </div ></div></div>
        </header >
        </>
    );
};

export default Navbar;
