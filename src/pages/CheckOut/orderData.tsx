import { useState } from "react";
import { BsChevronDown } from "react-icons/bs";
import { countries, fields } from "../../utils/Data/form/Checkout/intex";



export default function OrderData() {
    const [selected, setSelected] = useState("/Flaq/sp.png");
    const [open, setOpen] = useState(false);


    const FlagInput = ({ placeholder }: { placeholder: string }) => (
        <div className="flex  bg-light rounded-[10px] lg:rounded-[20px] px-[15px]  items-center w-full h-[50px] lg:h-[100px]">
            <div className="relative bg-white ">
                <button
                    onClick={() => setOpen(!open)}
                    type="button"
                    className="flex  items-center h-full justify-end gap-[10px] xl:w-[152px] bg-transparent rounded-lg"
                >
                    <img
                        src={selected}
                        alt="flag"
                        className="w-[22.57px] h-[22.57px] lg:w-[48px] lg:h-[48px] rounded-full object-cover"
                    />
                    <BsChevronDown

                        className={`${open && "rotate-180"} w-[15px] h-[15px] lg:w-[30px] lg:h-[30px] transition ease-in`}
                    />
                </button>

                {open && (
                    <div className="absolute  top-full mt-[10px] left-0 right-0 border border-gray-300 bg-white rounded-lg shadow z-10">
                        {countries.map((option, idx) => (
                            <div
                                key={idx}
                                className="py-1 cursor-pointer flex justify-center"
                                onClick={() => {
                                    setSelected(option.flag);
                                    setOpen(false);
                                }}
                            >
                                <img
                                    src={option.flag}
                                    alt={option.label}
                                    className="w-[22.57px] h-[22.57px] lg:w-[48px] lg:h-[48px] rounded-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <input
                className="input h-full pl-4 lg:pl-[60px] bg-transparent outline-none w-full"
                type="text"
                placeholder={placeholder}
            />
        </div>
    );

    return (
        <div className="mt-[100px]">
            <h4 className="h4 hidden xl:visible mb-[30px] lg:mb-[60px]">Order data</h4>
            <h4 className="h4 !font-semibold visible xl:hidden mb-[30px] lg:mb-[60px]">Data order</h4>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[19px] lg:gap-[32px]">
                {fields.map((field, index) => {
                    if (field.type === "phone") {
                        return (
                            <FlagInput key={index} placeholder={field.placeholder} />
                        );
                    }

                    if (field.type === "textarea") {

                        return (

                            <>
                                <div className="relative sm:hidden block">
                                    <select
                                        className="w-full h-[50px] lg:h-[100px]
                                         bg-light text-placheldor rounded-[10px] text-[11.93px]
                                          lg:rounded-[20px] px-4 lg:px-[20px] appearance-none outline-none"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>
                                            Select an occasion (optional)
                                        </option>
                                        <option value="birthday">Birthday</option>
                                        <option value="wedding">Wedding</option>
                                        <option value="other">Other</option>
                                    </select>

                                    <svg
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#5C4424]"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        fill="currentColor"
                                        viewBox="0 0 16 16"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                                        />
                                    </svg>
                                </div>

                                <textarea
                                    key={index}
                                    placeholder={field.placeholder}
                                    className="h-[194px] hidden lg:block lg:h-[277px] input rounded-[10px] 
                                     bg-light lg:rounded-[20px] px-4 lg:px-[78px] py-[15px] lg:py-[40px] col-span-1 lg:col-span-2"
                                />

                                <textarea
                                    placeholder={'Add a special request'}
                                    className="h-[194px]  lg:hidden block  lg:h-[277px] input rounded-[10px] 
                                     bg-light lg:rounded-[20px] px-[25px] lg:px-[20px] py-[10px] col-span-1 lg:col-span-2"
                                />
                            </>

                        );
                    }
                    return (
                        <input
                            key={index}
                            className="input h-[50px] lg:h-[100px] rounded-[10px] lg:rounded-[20px] px-[25px] lg:px-[78px]"
                            type={field.type}
                            placeholder={field.placeholder}
                        />

                    );
                })}
            </div>


        </div>
    );
}
