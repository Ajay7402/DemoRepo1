import {test, expect, Location, Locator} from '@playwright/test';
import { table } from 'node:console';
import { title } from 'node:process';

test("Flight Price test", async({page})=>{
    await page.goto("https://blazedemo.com/");

    //Getting into Flight page
    const DepartCity:Locator = await page.locator("[name='fromPort']");
    await DepartCity.selectOption({label: 'Paris'});

    const DestinationCity:Locator = await page.locator("[name='toPort']");
    await DestinationCity.selectOption({label: 'London'});

    await page.locator("input.btn-primary").click();

    const Flightrows = page.locator("table tbody tr");
    const rowCount = await Flightrows.count();

    let lowestPrice = Number.MAX_VALUE;
    let lowestPriceRowIndex = -1;

    for(let i=0; i<rowCount; i++){

        const PriceTest = await Flightrows.nth(i).locator('td').last().innerText();

        const Price = parseFloat(PriceTest.replace('$',''));
        
        if (Price<lowestPrice){
            lowestPrice=Price;
            lowestPriceRowIndex=i;
        }


    }

console.log("Lowest price found", lowestPrice);

await Flightrows.nth(lowestPriceRowIndex).locator('input.btn.btn-small').click();

await expect(page).toHaveTitle("BlazeDemo Purchase");

//Filling details
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Username');
  await page.getByRole('textbox', { name: 'Address' }).fill('123 Mainst');
  await page.getByRole('textbox', { name: 'City' }).fill('Paris');
  await page.getByRole('textbox', { name: 'State' }).fill('UK'); 
  await page.getByRole('textbox', { name: 'Zip Code' }).fill('25938');
  await page.locator('#cardType').selectOption('amex');
  await page.getByRole('textbox', { name: 'Credit Card Number' }).fill('1234567890');
  await page.locator('#creditCardMonth').fill('11');
  await page.locator('#creditCardYear').fill('2027');
  await page.locator('#nameOnCard').fill('UName');
  await page.locator('#rememberMe').setChecked;
  await page.locator('input.btn-primary').click();

  await page.waitForTimeout(5000);

  await expect(page).toHaveTitle('BlazeDemo Confirmation');




})

