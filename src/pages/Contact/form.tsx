import { fields } from "../../utils/Data/form/Contact";

export default function Form() {
    return (
        <div className="mt-[30px] lg:mt-[100px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[19px] lg:gap-[32px]">
                {fields.map((field, index) =>
                    field.placeholder === "Message" ? (
                        <textarea
                            key={index}
                            className="input col-span-1 bg-light sm:col-span-2  h-[194px] sm:h-[385px] Radius px-[25px] lg:px-[78px] py-[20px] lg:py-[60px] resize-none"
                            placeholder={field.placeholder}
                        />
                    ) : (
                        <input
                            key={index}
                            className="input h-[50px] lg:h-[100px] rounded-[10px] lg:rounded-[20px] px-[25px] lg:px-[78px]"
                            type={field.type}
                            placeholder={field.placeholder}
                        />
                    )
                )}
            </div>
        </div>
    );
}
