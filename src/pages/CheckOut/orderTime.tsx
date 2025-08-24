import { useState } from "react";
import { orderMethodOptions, orderTimeOptions, paymentOptions, type RadioGroupProps } from "../../utils/Data/form/Checkout/intex";

export default function OrderFormExact() {
    const [orderTime, setOrderTime] = useState("now");
    const [orderMethod, setOrderMethod] = useState("delivery");
    const [payment, setPayment] = useState("cod");

    const radioCircle = "accent-secondary  w-[24px] h-[24px] lg:w-[44px] lg:h-[44px]";
    return (
        <div className="mt-[100px]">
            {/* Order time */}
            <Section title="Order time">
                <RadioGroup
                    name="orderTime"
                    options={orderTimeOptions}
                    value={orderTime}
                    onChange={setOrderTime}
                    layout="row"
                    gap="gap-[60px] lg:gap-[80px]"
                />
            </Section>

            {/* Order method */}
            <Section title="Order method">
                <RadioGroup
                    name="orderMethod"
                    options={orderMethodOptions}
                    value={orderMethod}
                    onChange={setOrderMethod}
                    layout="row"
                    gap="gap-[80px] lg:gap-[111px]"
                />
            </Section>

            {/* Payment method */}
            <Section title="Payment method">
                <RadioGroup
                    name="payment"
                    options={paymentOptions}
                    value={payment}
                    onChange={setPayment}
                    layout="col"
                    boxStyle
                />
            </Section>
        </div>
    );


    function Section({ title, children }: { title: string; children: React.ReactNode }) {
        return (
            <div className="mt-[100px]">
                <h3 className="h4 mb-[60px] !font-semibold">{title}</h3>
                {children}
            </div>
        );
    }

    function RadioGroup({
        name,
        options,
        value,
        onChange,
        layout = "row",
        boxStyle,
        gap,
    }: RadioGroupProps) {
        const containerClass =
            layout === "row"
                ? `flex ${gap ?? "gap-[80px]"}`
                : "grid grid-cols-1 lg:grid-cols-2 gap-4";

        return (
            <div className={containerClass}>
                {options.map((opt) => (
                    <label
                        key={opt.id}
                        className={`flex items-center gap-[20px] cursor-pointer ${opt.display} ${boxStyle && "px-[55px] h-[100px] rounded-[20px] bg-light"
                            }`}
                    >
                        <input
                            type="radio"
                            name={name}
                            value={opt.id}
                            checked={value === opt.id}
                            onChange={() => onChange(opt.id)}
                            className={radioCircle}
                        />
                        <span className="label">{opt.label}</span>
                    </label>
                ))}
            </div>
        );
    }
}
