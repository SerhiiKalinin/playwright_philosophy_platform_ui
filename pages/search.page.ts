export const search = {
    page: 'public-search-page'
};

export const search_philosophers = {
    title: 'public-search-philosophers-title',
    philosopherLink: (cardNumber: number) => `public-search-philosopher-${cardNumber}-profile-link`,
    philosopherName: (cardIndex: number) => `public-search-philosopher-${cardIndex}-name`,
    philosopherSchool: (philosopherNumber: number, chipNumber: number = philosopherNumber) => `public-search-philosopher-${philosopherNumber}-school-${chipNumber}`
};

export const search_schools = {
    title: 'public-search-schools-title',
    schoolProfileLink: (schoolPosition: number) => `public-search-school-${schoolPosition}-profile-link`,
    schoolName: (schoolPosition: number) => `public-search-school-${schoolPosition}-name`
};