/**
 * Login feature - invalid login validation.
 * locked_out_user is stopped at the login page with a locked-out error.
 */

import { test, expect } from '@fixtures/test-base';
import { credentials } from '@config/credentials';
import { visualStep } from '@utils/visualSteps';

const LOCKED_OUT_USER = 'locked_out_user';

test.describe('@P0 @Regression E2E @Login Login Feature', () => {
    test('should reject login for a locked-out user', async ({ page, loginPage }) => {
        await visualStep(page, `Login page: ${LOCKED_OUT_USER} submits invalid credentials`, async () => {
            await loginPage.open();
            await loginPage.loginAs(LOCKED_OUT_USER, credentials.password);
        });

        await visualStep(page, `Login page: ${LOCKED_OUT_USER} sees locked-out error`, async () => {
            await loginPage.expectErrorContains('locked out');
            await expect(page).not.toHaveURL(/inventory/);
        });
    });
});
