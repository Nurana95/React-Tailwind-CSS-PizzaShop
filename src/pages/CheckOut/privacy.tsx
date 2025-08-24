import { useState } from "react";
import { FaCheck } from "react-icons/fa6";

export default function TermsCheckbox() {
  const [checked, setChecked] = useState(false);

  return (
    <div
      className="flex items-center gap-[14px] lg:gap-[20px] mt-[35px] lg:mt-[150px] cursor-pointer"
      onClick={() => setChecked(!checked)}
    >
      <div
        className={`
          w-full h-6 max-w-6 lg:h-11 lg:max-w-11 flex items-center justify-center
          border border-dark rounded-[5px] lg:rounded-[10px] 
          ${checked ? "bg-dark" : "bg-white"}
        `}
      >
        {checked && <FaCheck className="text-white text-md lg:text-xl" />}
      </div>

      {/* Текст */}
      <span className="text-[14px] mr-[50px] lg:mr-[100px] lg:text-[30px] leading-[100%] font-normal text-dark">
        Choose to indicate that you have read and agree to our Terms of use & Privacy Policy.
      </span>
    </div>
  );
}
