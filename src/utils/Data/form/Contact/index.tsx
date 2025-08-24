
export type Field = {
    type: "text" | "phone" | "email" | "textarea";
    placeholder: string;
    placeholder1?: string;
    fullWidth?: boolean;
};

export type Country = {
    label: string;
    flag: string;
};

export const fields: Field[] = [
    { type: "text", placeholder: "First name" },
    { type: "text", placeholder: "Last name" },
    { type: "email", placeholder: "Email address" },
    { type: "phone", placeholder: "Subject" },
    { type: "textarea", placeholder: "Message", fullWidth: true },
];





