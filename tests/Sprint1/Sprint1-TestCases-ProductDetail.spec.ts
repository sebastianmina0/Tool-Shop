import { test, expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'

let pom: POManager
let homePage: any
let productDetailPage: any
let name: string

test.describe('Sprint 1 - Test Cases - Product Detail', () => {

    test.beforeAll(async ({ browser }) => {
    
    const context = await browser.newContext()
    const page = await context.newPage()

    pom = new POManager(page)
    homePage = pom.getHomePage()
    productDetailPage = pom.getProductDetailPage()

    await homePage.navigateToHomePage()
    expect(await homePage.productsGrid.isVisible()).toBeTruthy()
    name = await homePage.productName.last().textContent()

    await homePage.productCards.last().click()

    })

    test('AC1 – Product detail page is displayed', async () => {

        await expect(productDetailPage.getProductName()).toHaveText(name);

    })

    test('AC2 – Product information shown', async () => {

        await expect(productDetailPage.getProductName()).toBeVisible()
        await expect(productDetailPage.getProductPrice()).toBeVisible()
        await expect(productDetailPage.getProductImage()).toBeVisible()
        await expect(productDetailPage.getProductDescription()).toBeVisible()
        await expect(productDetailPage.getCategoryBadge()).toBeVisible()
        await expect(productDetailPage.getBrandBadge()).toBeVisible()
    })

    test('AC3 – Related products', async () => {

        await productDetailPage.verifyRelatedProductsInformation()
    })
})