import {test, expect} from '@playwright/test'

const ex_to_test = './ex2.html'

test('styling', async({page}) => {
    await page.goto(ex_to_test);
    let h1Elems = await page.locator("h1");
    await expect(h1Elems.nth(0)).toHaveCSS("color", "rgb(0, 128, 0)");
    await expect(h1Elems.nth(1)).toHaveCSS("text-align", "center");
    await expect(h1Elems.nth(2)).toHaveCSS("color", "rgb(0, 128, 0)");
    await expect(h1Elems.nth(2)).toHaveCSS("text-align", "center");
})