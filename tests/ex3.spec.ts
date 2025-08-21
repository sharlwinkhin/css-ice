import {test, expect} from '@playwright/test'

const ex_to_test='./ex3.html';
test('styling', async({page})=> {
    await page.goto(ex_to_test);
    await expect(page.locator('h2')).toHaveCSS("color", "rgb(0, 0, 255)");
    const h3Elems = await page.locator('h3');
    for (let elem of await h3Elems.all()) {
        await expect(elem).toHaveCSS("color", "rgb(128, 0, 128)");
        await expect(elem).toHaveCSS("font-style", "italic");
    }
    const pElems = await page.locator('p');
    for (let elem of await pElems.all()) {
        await expect(elem).toHaveCSS("color", "rgb(255, 105, 180)");
    }
    const pBlock = await page.locator('p.block');
    await expect(pBlock).toHaveCSS("display", "block");
    const pInline = await page.locator('p.inline');
    await expect(pInline).toHaveCSS("display", "inline");
    const specialDiv = await page.locator('div#specialdiv');
    await expect(specialDiv).toHaveCSS("font-size", "10px");
    await expect(specialDiv).toHaveCSS("color", "rgb(255, 0, 0)");
    /* color:slateblue;
                font-family:'Times New Roman', Times, serif;
                font-size:20px;
                text-align: center;
                background-color: gold; */
    const newclassDiv = await page.locator('div.newclassdiv');
    for (let elem of await newclassDiv.all()) {
        await expect(elem).toHaveCSS("color", "rgb(106, 90, 205)");
        await expect(elem).toHaveCSS("font-size", "20px");
        await expect(elem).toHaveCSS("text-align", "center");
        await expect(elem).toHaveCSS("background-color", "rgb(255, 215, 0)"); // gold
    }
})