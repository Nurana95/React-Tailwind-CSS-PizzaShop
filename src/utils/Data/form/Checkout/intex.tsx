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
  { type: "phone", placeholder: "Phone number" },
  { type: "email", placeholder: "Email address" },
  { type: "textarea", placeholder: "Note", placeholder1: "Add a special request", fullWidth: true },
];

export const countries: Country[] = [
  { label: "Azerbaijan", flag: "/Flaq/fr.png" },
  { label: "USA", flag: "/Flaq/sp.png" },
  { label: "UK", flag: "/Flaq/us.png" },
];
type Option = {
  id: string;
  label: string;
  display?: string
};

export type RadioGroupProps = {
  name: string;
  options: Option[];
  value: string;
  onChange: (val: string) => void;
  layout?: "row" | "col";
  boxStyle?: boolean;
  gap?: string;

};

export const orderTimeOptions: Option[] = [
  { id: "now", label: "Order now" },
  { id: "later", label: "Order later" },
];

export const orderMethodOptions: Option[] = [
  { id: "delivery", label: "Delivery" },
  { id: "takeaway", label: "Take away" },
];

export const paymentOptions: Option[] = [
  { id: "cod", label: "Cash On Delivery" },
  { id: "bca", label: "BCA Virtual Account" },
  { id: "card", label: "Credit Card" },
  { id: "bank", label: "Transfer Bank", display: 'hidden lg:flex' },
];
