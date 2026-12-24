export const overview = {
    page: 'overview-page',
    title: 'overview-title',
    postsGrid: 'overview-posts',
    emptyStateQuote: 'overview-empty-quote',
    emptyStateCta: 'overview-empty-action',
    philosopherLinks: '[data-testid*="-philosopher-link"]',
    postAuthor: (postNumber: number) => `overview-post-${postNumber}-author`,
    postSchool: (postNuber: number, chipNumber: number = postNuber) => `overview-post-${postNuber}-school-${chipNumber}`,
    philosopherLink: (postNumber: number) => `overview-post-${postNumber}-philosopher-link`,
    philosopherName: (postIndex: number) => `overview-post-${postIndex}-philosopher-name`,
    postAuthors: '[data-testid^="overview-post-"][data-testid$="-author"]',
    overviewSkeleton: 'overview-skeleton',
    schoolFilterToggle: 'overview-school-filter-toggle',
    schoolFilterOptions: 'overview-school-options',
    firstPhilosopherCardInGrid: 'overview-post-1-philosopher-link'
};