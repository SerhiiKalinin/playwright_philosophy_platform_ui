import { profile } from "node:console";

export const school = {
    page: 'public-school-page',
    name: 'public-school-title',
    profile: 'public-school-profile',
    description: 'public-school-description',
    follow: 'public-school-follow-button',
    following: 'public-school-following-button',
    readMore: 'public-school-read-more-button',
    readLess: 'public-school-read-less-button',
    philosopherLink: (postNumber: number) => `public-school-philosopher-${postNumber}-profile-link`,
    philosopherName: (postIndex: number) => `public-school-philosopher-${postIndex}-name`
};