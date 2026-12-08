class RegistrationHelper {
    /** Create an email address unique to this run. */
    public createUniqueEmail(): string {
        return `student_${Date.now()}@example.com`;
    }

    public createRandomPassword(length: number = 12): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
        return Array.from(
            { length },
            () => chars[Math.floor(Math.random() * chars.length)]
        ).join('');
    }
}

export default new RegistrationHelper();