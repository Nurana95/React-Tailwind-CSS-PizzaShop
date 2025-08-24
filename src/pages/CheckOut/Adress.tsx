import { useState } from "react";
import Logo from "../../shared/logo";
import Map from "./map";
import { IoCloseOutline } from "react-icons/io5";

export default function AddressModal() {
    const [open, setOpen] = useState(true);

    const button =
        "h-[50px] font-semibold text-white rounded-[133px] w-[112px]";
    if (!open) return null;

    return (
        <div className=" lg:fixed inset-0 bg-lightDark lg:z-[9999] lg:bg-[#554735]/90">
            <div className="lg:my-[76px] h-screen overflow-y-auto">
                <div className="container">
                    <div className="hidden lg:block">
                        <div className="d-flexCenter">
                            <button
                                onClick={() => setOpen(false)}
                                className="w-[80px] h-[80px] mb-[30px] bg-white rounded-full d-flexCenter"
                            >
                                <IoCloseOutline size={50} />
                            </button>
                        </div></div>

                    <div className="lg:bg-white lg:p-[60px]">
                        {/* Header */}
                        <div className="hidden lg:block">
                            <div className="d-flexBetween mb-[90px]">
                                <Logo />
                                <div className="flex gap-[15px]">
                                    <button className={`${button} bg-primary`}>Sign in</button>
                                    <button className={`${button} bg-secondary`}>Sign up</button>
                                </div>
                            </div></div>

                        <div className="flex justify-between items-center px-6 py-4 ">
                            <h4 className="h4">Shipping address</h4>
                        </div>

                        {/* Input + Search */}
                        <div className="grid gap-[10px] lg:gap-[32px] grid-cols-[auto_84px] h-[50px] lg:grid-cols-[auto_214px] lg:h-[100px]">
                            <input
                                className="input px-[50px] Radius"
                                type="text"
                                placeholder="Please type your address"
                            />
                            <button className="font-semibold text-[12px] lg:font-normal text-white lg:text-[25px] leading-[100%] lg:leading-[153%] bg-brandlight Radius d-flexCenter">
                                Change
                            </button>
                        </div>

                        <div className="px-[50px]  items-center
                         bg-light lg:h-[100px] 
                         h-[50px]  w-full
                         lg:max-w-[743px] mt-[40px] 
                         flex gap-[28px] Radius text-error">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 32 32"
                                fill="none"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M29.4683 5.30531C30.0046 3.59888 28.3999 1.99419 26.6935 2.53049L4.03135 9.65287C2.17142 10.2374 1.9213 12.7672 3.63076 13.7046L10.4779 17.4595C11.3403 17.9324 12.4114 17.7794 13.1069 17.0839L15.3634 14.8274C15.863 14.3278 16.673 14.3278 17.1726 14.8274C17.6722 15.327 17.6722 16.137 17.1726 16.6366L14.9157 18.8934C14.2202 19.5889 14.0672 20.66 14.5401 21.5224L18.2942 28.368C19.2316 30.0775 21.7614 29.8274 22.3459 27.9674L29.4683 5.30531Z"
                                    fill="#FF3838"
                                />
                            </svg>
                            <h4 className="input">Use your current location</h4>
                        </div>
                    </div>

                    <Map />
                </div>
            </div>
        </div>
    );
}
