import {test, expect} from '@playwright/test';

const ex_to_test = './ex4.html';
test('styling', async({page}) => {
    await page.goto(ex_to_test);
    const box1 = await page.locator('.box1');
    await expect(box1).toHaveCSS("display", "block");
    await expect(box1).toHaveCSS("padding", "10px");
    await expect(box1).toHaveCSS("margin-top", "10px");
    await expect(box1).toHaveCSS("margin-left", "50px");
    const bWidth = await box1.evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('border-width');
    });
    expect(bWidth).toBe('5px');
    const imgWidth = await page.locator('.box1 img').evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('width');
    });
    expect(imgWidth).toBe('200px');
    const box2 = await page.locator('.box2');
    await expect(box2).toHaveCSS("display", "block");
    await expect(box2).toHaveCSS("padding", "5px");
    await expect(box2).toHaveCSS("margin-top", "10px");
    await expect(box2).toHaveCSS("margin-left", "10px");
    const bWidth2 = await box2.evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('border-width');
    });
    expect(bWidth2).toBe('5px');
    const img2Width = await page.locator('.box2 img').evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('width');
    });
    expect(img2Width).toBe('400px');
});