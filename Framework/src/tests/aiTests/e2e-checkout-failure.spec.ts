/**
 * End-to-end checkout flow (deliberately failing) — demonstrates the AI layer:
 *   1. generateCheckoutCustomer() attaches AI-generated data to the AI Data tab.
 *   2. A wrong assertion forces a failure, which the RCA agent turns into an
 *      AI Verdict shown in the AI Verdict tab.
 */

import { test, expect } from '@fixtures/test-base';
import { credentials } from '@config/credentials';
import { createLogger } from '@utils/logger';
import { generateCheckoutCustomer } from '@ai/agents/testDataAgent';
import { visualStep } from '@utils/visualSteps';

const FIRST_ITEM_ID = 'test-allthethings-tshirt-red';
const log = createLogger('e2e-checkout-failure');

test.describe('@P0 @Regression E2E @Checkout Checkout Feature (Failure)', () => {
    test.beforeEach(async ({ page, loginPage }) => {
        await visualStep(page, 'Login page: sign in as standard user', async () => {
            log.info(`Step 1: logging in as ${credentials.standardUser}`);
            await loginPage.open();
            await loginPage.loginAs(credentials.standardUser, credentials.password);
        });
    });

    test('should fail checkout deliberately to trigger the AI verdict', async ({
        page,
        inventoryPage,
        cartPage,
        checkoutStepOnePage,
        checkoutStepTwoPage,
        checkoutCompletePage,
    }) => {
        // Attaches the generated customer as 'ai-data' → AI Data tab.
        const customer = await generateCheckoutCustomer();

        await visualStep(page, 'Inventory page: add first item to cart', async () => {
            await inventoryPage.open();
            await inventoryPage.addToCart(FIRST_ITEM_ID);
        });

        // Deliberate failure: only one item was added, but we assert two.
        await visualStep(page, 'Cart page: verify wrong item count (deliberate failure)', async () => {
            await cartPage.open();
            expect(await cartPage.rowCount()).toBe(2);
        });

        await visualStep(page, 'Checkout step one: enter customer details', async () => {
            await cartPage.checkout();
            await checkoutStepOnePage.assertLoaded();
            await checkoutStepOnePage.fillGuest(customer);
        });

        await visualStep(page, 'Checkout step two: review order overview', async () => {
            await checkoutStepOnePage.continue();
            await checkoutStepTwoPage.assertLoaded();
        });

        await visualStep(page, 'Checkout complete: finish and verify confirmation', async () => {
            await checkoutStepTwoPage.finish();
            await checkoutCompletePage.assertOrderComplete();
        });
    });
});
