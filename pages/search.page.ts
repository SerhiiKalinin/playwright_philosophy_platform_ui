import { philosopher } from "./philosopher.page";

export const search = {
    page: 'public-search-page',
    skeleton: 'public-search-skeleton'
};

export const search_philosophers = {
    title: 'public-search-philosophers-title',
    philosopherLink: (cardNumber: number) => `public-search-philosopher-${cardNumber}-profile-link`,
    philosopherName: (cardIndex: number) => `public-search-philosopher-${cardIndex}-name`,
    schoolsFilter: 'public-search-school-filter-toggle',
    philosopherCardsGrid: 'public-search-philosopher-cards',
    philosopherSchool: (philosopherNumber: number, chipNumber: number = philosopherNumber) => `public-search-philosopher-${philosopherNumber}-school-${chipNumber}`
};

export const search_schools = {
    title: 'public-search-schools-title',
    schoolProfileLink: (schoolPosition: number) => `public-search-school-${schoolPosition}-profile-link`,
    philosophersLink: (schoolPosition: number) => `public-search-school-${schoolPosition}-philosophers-link`,
    schoolName: (schoolPosition: number) => `public-search-school-${schoolPosition}-name`,
    thoughtsStat: (position: number) => `public-search-school-${position}-thoughts-count`
};