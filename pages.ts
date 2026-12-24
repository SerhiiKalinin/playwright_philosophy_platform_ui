/** Relative routes for pages used by the test suites. */
export const pages = {
    login: '/login',
    secure: '/secure',
    homepage: '/',
    registration: '/?register=1',
    overview: '/overview',
    thoughts: '/posts',
    settings: '/settings',
    schools: '/schools',
    search: (type?: 'philosophers' | 'schools') => type ? `/search?type=${type}` : '/search',
    dashboard: '/dashboard',
    not_found: '/404',
    server_error: '/servererror',
    philosopher: (id: string | number) => `/philosopher/${id}`,
    school: (id: string | number) => `/school/${id}`,
} as const;

export type PageName = Exclude<keyof typeof pages, 'philosopher' | 'school'>;