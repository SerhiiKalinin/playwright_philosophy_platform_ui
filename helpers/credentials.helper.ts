import { basename } from 'node:path';
import type { TestInfo } from '@playwright/test';

type Browser = 'chromium' | 'webkit';

type BrowserCredentials = Record<Browser, string>;

const credentials: Record<string, BrowserCredentials> = {
  'student_philosopher_following.spec.ts': {
    chromium: 'student_follow_philosopher_01@example.com',
    webkit: 'student_follow_philosopher_02@example.com',
  },
  'student_school_following.spec.ts': {
    chromium: 'student_school_following_01@example.com',
    webkit: 'student_school_following_02@example.com',   
  },
    'student_search_philosophers.spec.ts': {
    chromium: 'student_philosophers_01@example.com',
    webkit: 'student_philosophers_02@example.com',   
  },
    'student_search_schools.spec.ts': {
    chromium: 'student_schools_01@example.com',
    webkit: 'student_schools_02@example.com',   
  },
    'student_settings_validation.spec.ts': {
    chromium: 'student_settings_01@example.com',
    webkit: 'student_settings_02@example.com',   
  }
};

class CredentialsHelper {
  pickEmail(testInfo: TestInfo): string {
    const fileName = basename(testInfo.file);

    const projectName = String(
      testInfo.project.use.browserName ?? testInfo.project.name
    ).toLowerCase();

    let browser: Browser;

    if (
      projectName.includes('webkit') ||
      projectName.includes('safari')
    ) {
      browser = 'webkit';
    } else if (
      projectName.includes('chromium') ||
      projectName.includes('chrome')
    ) {
      browser = 'chromium';
    } else {
      throw new Error(`Unsupported browser: ${projectName}`);
    }

    const email = credentials[fileName]?.[browser];

    if (!email) {
      throw new Error(
        `No email configured for "${fileName}" in "${browser}"`
      );
    }

    return email;
  }
}

export default new CredentialsHelper();