import {test, expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'
import CategoryPage from '../../pageObjects/CategoryPage';

let pom: POManager
let homePage: any
let categoryPage: any
let categoryName: string

test.describe('Browse Products by Category', () => {

    test.beforeAll(async({browser}) => {

        const context = await browser.newContext()
        const page = await context.newPage()
        categoryName = 'Hand Tools'

        pom = new POManager(page)
        homePage = pom.getHomePage()
        categoryPage = pom.getCategoryPage()

        await homePage.navigateToHomePage()
        await homePage.clickCategories(categoryName)

    })

    test('AC1 - Category page is displayed', async() => {

        expect(await categoryPage.page.url()).toContain('/category')
        await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()

    })

    test('AC2 – Category title', async() => {

        await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
        expect(await categoryPage.page.title()).toContain(categoryName)
    })

    test('AC3 – Products from selected category',async() => {

        await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
        expect(await categoryPage.getTitle()).toContain(categoryName)

    })


})