import {test, expect} from '@playwright/test'

test("E2E TEST ON E-COMMERCE", async({page})=>{

  await page.goto('https://www.saucedemo.com/');

  await expect(page).toHaveTitle('Swag Labs');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  //Inventory page
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  //or await page.selectOption('.product_sort_container', 'lohi');

  const AllPrices = await page.locator('.inventory_item_price').allTextContents();

  console.log(AllPrices);



  await page.waitForTimeout(5000);







});