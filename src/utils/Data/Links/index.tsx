import HomePage from '../../../pages/Home';
import type { ReactElement } from 'react';

type Link = {
  path: string;
  title: string;
  element?: ReactElement;
};

export const links: Link[] = [
  { path: "/", title: "Home", element: <HomePage /> },
  { path: "/menu", title: "Menu", },
  { path: "/about", title: "About us", },
  { path: "/CheckOut", title: "Order online", },
  { path: "/reservation", title: "Reservation", },
  { path: "/contact", title: "Contact us", },
];
