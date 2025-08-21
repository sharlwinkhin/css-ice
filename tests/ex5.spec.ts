import {test, expect} from '@playwright/test';
const ex_to_test = './ex5.html';

test('styling', async({page}) => {
    await page.goto(ex_to_test);
    
    // Check the first h1 element
    await expect(page.locator("h2")).toHaveCSS("color", "rgb(0, 0, 255)");
    await expect(page.locator("h3")).toHaveCSS("font-size", "15px");
    await expect(page.locator("h3")).toHaveCSS("font-style", "italic");
    await expect(page.locator("table")).toHaveCSS("border-collapse", "collapse");
    for (let elem of await page.locator("td").all()) {
        await expect(elem).toHaveCSS("padding", "5px");
        await expect(elem).toHaveCSS("border", "1px solid rgb(0, 0, 0)");
    }
    for (let elem of await page.locator("th").all()) {
        await expect(elem).toHaveCSS("padding", "5px");
    }
    
    const th1Width = await page.locator("th").nth(0).evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('width');
    });
    const thRestWidth = await page.locator("th").nth(2).evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('width');
    });
    const th1WidthPad = Math.round((parseFloat(th1Width) + 10) /10) * 10;
    const thRestWidthPad = Math.round((parseFloat(thRestWidth) + 10) * 4/10) * 10;
    expect(th1WidthPad).toEqual(thRestWidthPad);

    await expect(page.locator("td.redbox").nth(0)).toHaveCSS("background-color", "rgb(255, 200, 200)");
    await expect(page.locator("td.greenbox").nth(1)).toHaveCSS("background-color", "rgb(190, 254, 235)");
    await expect(page.locator("td.cellbold").nth(2)).toHaveCSS("font-weight", "700");
}); 