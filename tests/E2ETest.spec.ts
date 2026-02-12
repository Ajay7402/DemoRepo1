import {test, expect, Location, Locator} from '@playwright/test';
import { table } from 'node:console';

test("EndToEnd web test", async({page})=>{
    await page.goto("https://blazedemo.com/");

    //Getting into Flight page
    const DepartCity:Locator = await page.locator("[name='fromPort']");
    await DepartCity.selectOption({label: 'Paris'});

    const DestinationCity:Locator = await page.locator("[name='toPort']");
    await DestinationCity.selectOption({label: 'London'});

    await page.locator("input.btn-primary").click();

    

    // //Reading the table
    // const Flightrows: Locator[] = await page.locator("table tbody tr").all(); //converting into Arrays
    // for(let row of Flightrows){
    //     console.log(await row.innerText());
    // } 


    //Process 1: Sorting the Price list
    const Flightrows = page.locator("table tbody tr");
    const rowCount = await Flightrows.count();

    let lowestPrice = Number.MAX_VALUE;
    let lowestPriceRowIndex = -1;

    for(let i=0; i<rowCount; i++){

        const PriceTest = await Flightrows.nth(i).locator('td').last().innerText();

        const Price = parseFloat(PriceTest.replace('$',''));

        console.log(Price);

    }






    // td:nth-child(7)



















 







})