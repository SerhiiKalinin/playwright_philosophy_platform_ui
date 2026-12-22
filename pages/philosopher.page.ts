export const philosopher = {
    page: 'public-philosopher-page',
    name: 'public-philosopher-title',
    follow: 'public-philosopher-follow-button',
    following: 'public-philosopher-following-button',
    profile: 'public-philosopher-profile',
    portrait: 'public-philosopher-portrait',
    bio: 'public-philosopher-biography',
    readMore: 'public-philosopher-read-more-button',
    readLess: 'public-philosopher-read-less-button',
    postSchool: (postNumber: number, chipNumber: number = postNumber) => `public-philosopher-post-${postNumber}-school-${chipNumber}`,
    descriptionSchool: (chipNumber: number) => `public-philosopher-school-${chipNumber}`
};