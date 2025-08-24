import HomePage from '../../../pages/Home';
import type { ReactElement } from 'react';

interface Link {
    path: string;
    title: string;
    element?: ReactElement;
}

interface FooterLinkSection {
    title: string;
    items: Link[];
}

export const linksPage: FooterLinkSection = {
    title: "Page",
    items: [
        { path: "/", title: "Home", element: <HomePage /> },
        { path: "/menu", title: "Menu" },
        { path: "/order", title: "Order online" },
        { path: "/reservation", title: "Catering" },
        { path: "/contact", title: "Reservation" }
    ]
};

export const linksInformation: FooterLinkSection = {
    title: "Information",
    items: [
        { path: "/order", title: "About us" },
        { path: "/reservation", title: "Testimonial" },
        { path: "/contact", title: "Event" }
    ]
};



interface FooterContact {
    title: string;
    items: string[];
}

export const footerContact: FooterContact = {
    title: "Get in touch",
    items: [
        "3247 Johnson Ave, Bronx, NY 10463, Amerika Serikat",
        "delizioso@gmail.com",
        "+123 4567 8901"
    ]
};


