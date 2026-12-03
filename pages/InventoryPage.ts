import { Page, Locator, expect } from '@playwright/test';

export type NavigationType = 'name' | 'image';

export class InventoryPage {
    readonly page: Page;
    readonly inventoryItems: Locator;
    readonly addToCartButton: Locator;
    readonly detailAddToCartButton: Locator;
    readonly cartBadgeLink: Locator;
    readonly cartBadge: Locator;
    readonly burgerButton: Locator;
    readonly productSortContainer: Locator;
    readonly twitterIcon: Locator;
    readonly facebookIcon: Locator;
    readonly linkedinIcon: Locator;
    readonly logoutButton: Locator;
    readonly removeButton: Locator;
    readonly title: Locator;
    readonly backProduct: Locator;
    readonly resetAppStateButton: Locator;
    readonly logoutSideBarLink: Locator;
    readonly aboutSideBarLink: Locator;
    readonly allItemsSideBarLink: Locator;
    readonly closeSideBarLink: Locator;
    readonly inventoryButtons: Locator;
    //readonly checkoutButton: Locator;
    //readonly productNames: Locator;
    //readonly productPrices: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByText('Swag Labs');
        this.inventoryItems = page.locator('.inventory_item');
        this.addToCartButton = page.locator('button', { hasText: 'Add to cart' });
        this.detailAddToCartButton = page.locator('.inventory_details').getByRole('button', { name: 'Add to cart', exact: true });
        this.cartBadgeLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.burgerButton = page.getByRole('button', { name: 'Open Menu' });
        this.productSortContainer = page.locator('.product_sort_container');
        //this.twitterIcon = page.getByRole('link', { name: 'Twitter' });
        this.twitterIcon = page.locator('[data-test="social-x"]');
        this.facebookIcon = page.getByRole('link', { name: 'Facebook' });
        this.linkedinIcon = page.getByRole('link', { name: 'Linkedin' });
        this.logoutButton = page.locator('[data-test="logout-sidebar-link"]');
        this.removeButton = page.locator('[data-test^="remove"]');
        this.backProduct = page.locator('[data-test="back-to-products"]');
        this.resetAppStateButton = page.locator('[data-test="reset-sidebar-link"]');
        this.logoutSideBarLink = page.locator('[data-test="logout-sidebar-link"]');
        this.aboutSideBarLink = page.locator('[data-test="about-sidebar-link"]');
        this.allItemsSideBarLink = page.locator('[data-test="inventory-sidebar-link"]');
        this.closeSideBarLink = page.locator('#react-burger-cross-btn');
        this.inventoryButtons = page.locator('.btn_inventory');
        //this.checkoutButton = page.locator('[data-test="checkout"]');
        //this.productNames = page.locator('.inventory_item_name');
        //this.productPrices = page.locator('.inventory_item_price');
    }

    async addProductFromDetailPage(productName: string): Promise<void> {
        const product = this.inventoryItems.locator('.inventory_item_name', { hasText: productName });
        await expect(product).toBeVisible();
        await product.click();
        await this.detailAddToCartButton.click();
        await this.backProduct.click();
    }

    async addProductFromInventoryPage(productName: string): Promise<void> {
        const product = this.inventoryItems.filter({ hasText: productName });
        const addButton = product.getByRole('button', {
            name: 'Add to cart'
        });
        await addButton.click();
    }   
    async verifyCartCount(expectedCount: number) {
        if(expectedCount === 0){
            await expect(this.cartBadge).toHaveCount(0);
        }else{
            await expect(this.cartBadge).toBeVisible();
            await expect(this.cartBadge).toHaveText(expectedCount.toString());
        }
    }

    async verifyInventoryPage(){
    
        //await expect(this.addToCartButton).toBeVisible();
        await expect(this.title).toBeVisible();
        await expect(this.cartBadgeLink).toBeVisible();
        await expect(this.burgerButton).toBeVisible();
        await expect(this.productSortContainer).toBeVisible();
        await expect(this.twitterIcon).toBeVisible();
        await expect(this.facebookIcon).toBeVisible();
        await expect(this.linkedinIcon).toBeVisible();
        //await expect(this.checkoutButton).toBeVisible();
    }

    async verifyInventoryPageTwo(): Promise<void> {
        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(this.inventoryItems).toHaveCount(6);
    }

    //Function verify the six items
    async verifyInventoryPageItem(){
        
        const product =  this.inventoryItems;
        await expect(product).toHaveCount(6);
        const productCount = await product.count();
        //const allproduct = await product.all();

        for (let i = 0; i < productCount; i++) {
            const item = product.nth(i);

            await expect(item).toBeVisible();

            const name = item.locator('.inventory_item_name');
            const price = item.locator('.inventory_item_price');
            const description = item.locator('.inventory_item_desc');
            const image = item.locator('.inventory_item_img img');
            const addButton = item.getByRole('button', {
            name: 'Add to cart'
            });

            await expect(name).not.toBeEmpty();
            await expect(price).toHaveText(/^\$\d+\.\d{2}$/);
            await expect(description).not.toBeEmpty();
            await expect(image).toBeVisible();
            await expect(addButton).toBeVisible();

            console.log(`Verified product: ${await name.textContent()}`);
        }
    }

    async verifyImagePerItem(){

        const product = this.inventoryItems.locator('.inventory_item_img img');
        const imageAll = await product.count();

        for ( let i = 0 ; i< imageAll ; i++){
        
            const isLoaded = await product.nth(i).evaluate(img => {
            const image = img as HTMLImageElement;
            return image.complete && image.naturalWidth > 0;
        });
        
        const src = await product.nth(i).getAttribute('src');
        expect(isLoaded).toBe(true);
        console.log(`Verified product image: ${src}`);
      }

    }
    
    async logoutPage(){
        await this.burgerButton.click();
        await this.logoutButton.click();
    }

    async verifyProductSortContainerAZ(): Promise<void>{
        await expect(this.productSortContainer).toBeVisible();
        await this.productSortContainer.selectOption('az');

        const actualNames = await this.inventoryItems
            .locator('.inventory_item_name')
            .allTextContents();

        const expectedNames = [...actualNames].sort((a, b) =>
            a.localeCompare(b)
        );

        expect(actualNames).toEqual(expectedNames);
    }

    async verifyProductContainerZA(): Promise<void>{
        await expect(this.productSortContainer).toBeVisible();
        await this.productSortContainer.selectOption('za');

        const actualNames = await this.inventoryItems
            .locator('.inventory_item_name')
            .allTextContents();

        const expectedNames = [...actualNames]
            .sort((a, b) => a.localeCompare(b))
            .reverse();

        console.log(`Actual names: ${actualNames.join(', ')}`);
        console.log(`Expected names: ${expectedNames.join(', ')}`);
        expect(actualNames).toEqual(expectedNames);
    }

    async verifyProductContainerLowToHigh(){
        await expect(this.productSortContainer).toBeVisible();
        await this.productSortContainer.selectOption('lohi');

        const prices = await this.inventoryItems
            .locator('.inventory_item_price')
            .allTextContents();

        const actualPrices = prices.map(price =>
            parseFloat(price.replace('$', ''))
        );

        const expectedPrices = [...actualPrices].sort((a, b) => a - b);

        expect(actualPrices).toEqual(expectedPrices);
        
    }

    async verifyProductContainerHighToLow(){
        //second version with clean code
        await expect(this.productSortContainer).toBeVisible();
        await this.productSortContainer.selectOption('hilo');

        const items = this.inventoryItems;
        
        const priceLocator = items.locator('.inventory_item_price');
        const productPrices = await priceLocator.allTextContents();

        const parsePrice = (price: string): number => parseFloat(price.replace(/[^0-9.]/g, ''));

        const actualPrices = productPrices.map(parsePrice);
        const expectedPrices = [...actualPrices].sort((a, b) => b - a);

        console.log(`All product prices (sorted): ${actualPrices.join(', ')}`);
        console.log(`Expected product prices (sorted): ${expectedPrices.join(', ')}`);
        expect(actualPrices).toEqual(expectedPrices);
    }

    async addMultiplyItemToCart(): Promise<void>{

        await this.verifyInventoryPageTwo();
        
        const productCount = await this.inventoryItems.count();

        for (let i = 0; i < productCount; i++) {
            const item = this.inventoryItems.nth(i);
            const productName = item.locator('.inventory_item_name');
            const addButton = item.getByRole('button', {
            name: 'Add to cart'
            });

            await expect(productName).toBeVisible();
            await addButton.click();

            await expect(
            item.getByRole('button', { name: 'Remove' })
            ).toBeVisible();

            console.log(`Added product: ${await productName.textContent()}`);
        }

        await expect(this.cartBadge).toHaveText(productCount.toString());
        // const count = await this.addToCartButton.count();
        // const item = this.inventoryItems;

        // for ( let i = 0; i < count; i ++){

        //     await this.addToCartButton.first().click();
        //     await expect(this.cartBadge).toHaveText((i + 1).toString());
        //     const productName = await item.locator('.inventory_item_name').nth(i).textContent();
        //     console.log(`Added product ${i + 1} to cart: ${productName}`);
        //     await expect(this.removeButton.first()).toBeVisible();
        // }
    }

    async addOneRandomItemToCart(){

        const count = await this.addToCartButton.count();
        const randomIndex = Math.floor(Math.random() * count);
        await this.addToCartButton.nth(randomIndex).click();
        //await expect(this.cartBadge).toHaveText('1');
    }

    async addRandomItemToCart(numberOfItems: number){
        
        const count = await this.addToCartButton.count();

        if(numberOfItems > count){
            throw new Error(`Cannot add ${numberOfItems} items to cart. There are only ${count} items available.`);
        }

        const randomIndices: number[] = [];

        while(randomIndices.length < numberOfItems){
            const randomIndex = Math.floor(Math.random() * count);
            if(!randomIndices.includes(randomIndex)){
                randomIndices.push(randomIndex);
            }
        }

        for (const index of randomIndices) {
            const productName = await this.inventoryItems
                .locator('.inventory_item_name')
                .nth(index)
                .textContent();

            await this.addToCartButton.nth(index).click();
            //await expect(this.removeButton.nth(index)).toBeVisible();

            console.log(`Randomly added product: ${productName} (index: ${index})`);
        }

    }

    async removeOneItem(){

        const removeButton = this.removeButton.first();
        await removeButton.click();
        //console.log(`Current cart count: ${await this.cartBadge.textContent()}`);
        await expect(this.addToCartButton.first()).toBeVisible();
        //await expect(this.cartBadge).toHaveText('0');
    }

    async removeAllItem(){

        const removeButton = this.removeButton;
        const count = await removeButton.count();
        console.log(count);

        for( let i = 0; i < count; i++){
            await removeButton.first().click();
            const remainingCount = count - (i + 1);
            console.log(`Removed product ${i + 1} from cart. Remaining products: ${remainingCount}`);
            await expect(this.addToCartButton.first()).toBeVisible();
        }
    }

    //Just Grab the first one, not randomly
    async clickProductName(){

        const item = this.inventoryItems;
        const product = item.locator('.inventory_item_name').first();
        await product.click();
        await this.detailAddToCartButton.click();
        await this.backProduct.click();
    }

    //Just Grab the first one, not randomly
    async clickProductImg(){
        const item = this.inventoryItems;
        const product = item.locator('.inventory_item_img').first();
        await product.click();
        await this.detailAddToCartButton.click();
        await this.backProduct.click();
    }

    async addItemToCartFromDetailPage(){

        await this.verifyInventoryPageTwo();
        const productNameLocator = this.inventoryItems.locator('.inventory_item_name');
        const productCount = await productNameLocator.count();
        const productNames: string[] = [];

        for (let i = 0; i < productCount; i++) {
            const name = await productNameLocator.nth(i).textContent();
            productNames.push(name ?? '');
        }

        console.log(`Total products to add: ${productCount}`);
        console.log(`Products: ${productNames.join(', ')}`);

        for(let i = 0; i < productNames.length; i++){
            
            const productName = productNames[i];
            await this.inventoryItems
            .locator('.inventory_item_name', { hasText: productName })
            .click();
            //await this.waitForPageLoad();
            console.log(`Navigated to detail page: ${productName}`);
            await expect(this.detailAddToCartButton).toBeVisible();
            await this.detailAddToCartButton.click();
            console.log(`Added to cart from detail page: ${productName}`);
            await expect(this.removeButton).toBeVisible();
            await this.backProduct.click();
            console.log(`Returned to inventory. Item ${i + 1}/${productNames.length} done`);

        }

    }

    //Only clears the cart, not the entire app state.
    async resetAppState(){
        await this.burgerButton.click();
        await this.resetAppStateButton.click();
        await this.closeSideBarLink.click();
    }

    async addImgToCartFromDetailPageByImg(){

        const productNameLocator = this.inventoryItems.locator('.inventory_item_img img');
        const productCount = await productNameLocator.count();
        const productNames: string[] = [];

        for (let i = 0; i < productCount; i++) {
            const name = await productNameLocator.nth(i).textContent();
            productNames.push(name ?? '');
        }

        console.log(`Total products to add: ${productCount}`);
            console.log(`Products: ${productNames.join(', ')}`);

            for(let i = 0; i < productNames.length; i++){
                
                const productName = productNames[i];
                await this.inventoryItems
                .locator('.inventory_item_img img')
                .nth(i)
                .click();
                //await this.waitForPageLoad();
                console.log(`Navigated to detail page: ${productName}`);
                await this.detailAddToCartButton.click();
                console.log(`Added to cart from detail page: ${productName}`);
                await expect(this.removeButton).toBeVisible();
                await this.backProduct.click();
                console.log(`Returned to inventory. Item ${i + 1}/${productNames.length} done`);

            }

    }

    //Use this function when want to be flexible to click name or image for passing paramter
    async addAllItemsFromDetailPage(navigateBy: NavigationType = 'name'): Promise<void> {
        //const detailPage = new DetailPage(this.page);

        const productNameLocator = this.inventoryItems.locator('.inventory_item_name');
        const productCount = await productNameLocator.count();
        const productNames: string[] = [];

        for (let i = 0; i < productCount; i++) {
            const name = await productNameLocator.nth(i).textContent();
            productNames.push(name ?? '');
        }

        for (let i = 0; i < productNames.length; i++) {
            const productName = productNames[i];

            if (navigateBy === 'name') {
                await this.inventoryItems
                    .locator('.inventory_item_name', { hasText: productName })
                    .click();
            } else {
                await this.inventoryItems
                    .locator('.inventory_item_img img')
                    .nth(i)
                    .click();
            }

            //await this.waitForPageLoad();
            //await detailPage.addToCart();
            //await detailPage.goBackToInventory();
            await this.addToCartButton.click();
            await this.backProduct.click();

            await expect(this.cartBadge).toHaveText((i + 1).toString());
            console.log(`Done ${i + 1}/${productNames.length}: ${productName} (via ${navigateBy})`);
        }
    }

    async logoutSideBar(){
        await this.burgerButton.click();
        await this.logoutSideBarLink.click();
        await expect(this.page).toHaveURL('https://www.saucedemo.com/');
    }

    async aboutSideBar(){

        await this.burgerButton.click();
        await this.aboutSideBarLink.click();
        await expect(this.page).toHaveURL(/saucelabs.com/);
        await expect(this.page).toHaveTitle(/Sauce Labs/);

    }

    async middleClickForNewTabAboutSideBar(): Promise<Page> {

        await this.burgerButton.click();
        const [newTab] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.aboutSideBarLink.click({ button: 'middle' }),
        ]);
        await newTab.waitForLoadState('networkidle');
        console.log(`✅ New tab opened via middle click: ${newTab.url()}`);
        return newTab;
    }

    async goToCartPage(){
        await this.cartBadgeLink.click();
        await expect(this.page).toHaveURL(/.*cart.html/);
    }
    
    async verifyInventoryPageUrl(){
        await expect(this.page).toHaveURL(/.*inventory.html/);
    }

    async verifyItemsNameInCart(): Promise<void> {

        //const itemStartingName = 'Sauce Labs';
        const items = this.inventoryItems;
        const itemsName = await items.locator('.inventory_item_name').allInnerTexts();
        console.log(`Items in cart: ${itemsName.join(',')}`);

        for (const name of itemsName) {
            
            expect(name).toContain('Sauce Labs');
            console.log(`Verified ${name}`);
    
        }
        // expectedNames.forEach(expectedName => {
        //     const fullExpectedName = `${itemStartingName} ${expectedName}`;
        //     expect(itemsName).toContain(fullExpectedName);
        //     console.log(`Verified item in cart: ${fullExpectedName}`);
        // });

    }

    async verifyDifferentImagePerItem(): Promise<void> {
       
        const items = this.inventoryItems;
        const imageLocator = items.locator('.inventory_item_img img');
        const imageCount = await imageLocator.count();
        const srcList: string[] = [];

        for (let i = 0; i < imageCount; i++) {
            const src = await imageLocator.nth(i).getAttribute('src');

            const isLoaded = await imageLocator.nth(i).evaluate(img => {
            const image = img as HTMLImageElement;
            return image.complete && image.naturalWidth > 0;

            });
            expect(isLoaded).toBe(true);
            expect(src).not.toBeNull();
            expect(src).not.toBe('');

            expect(srcList).not.toContain(src);
            srcList.push(src ?? '');
            console.log(`Image ${i + 1} src: ${src}`);
        }

        console.log('Verified all items image have different src');
    }

    async verifyImageUniqueness(expectedUnique: boolean): Promise<void> {
        const images = this.inventoryItems.locator('.inventory_item_img img');

        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(images).toHaveCount(6);

        const sources: string[] = [];

        for (let i = 0; i < await images.count(); i++) {
            const image = images.nth(i);

            await expect(image).toBeVisible();

            const isLoaded = await image.evaluate((element) => {
            const img = element as HTMLImageElement;
            return img.complete && img.naturalWidth > 0;
            });

            // Every image must load, regardless of the user
            expect(isLoaded).toBe(true);

            const src = await image.getAttribute('src');
            expect(src).toBeTruthy();

            sources.push(src!);
        }

        const uniqueSourceCount = new Set(sources).size;
        const imagesAreUnique = uniqueSourceCount === sources.length;

        expect(imagesAreUnique).toBe(expectedUnique);
}

    async verifyRemoveButtonVisbilityAfterAddingToCart(): Promise<void> {

        const removeButtonCount = await this.removeButton.count();
        console.log(`Total remove buttons: ${removeButtonCount}`);

        for( let i = 0; i < removeButtonCount; i++){
            await expect(this.removeButton.nth(i)).toBeVisible();
        }

        //await expect(this.removeButton).toBeVisible();
    }

    async getItemThatDidNotGetAddedToCart(): Promise<void> {
        const items = this.inventoryItems;
        const itemCount = await items.count();
        const failedItemNames: string[] = [];
        const successItemNames: string[] = [];

        for (let i = 0; i < itemCount; i++) {
            
            const addToCartItem = await items.locator('.inventory_item_name').nth(i).innerText();
            
            //const addButton = this.addToCartButton.nth(i);;
            await this.addToCartButton.nth(i).click();
            const removeButton = this.removeButton.nth(i);
            const isRemoveVisible = await removeButton.isVisible();

            if(isRemoveVisible){
                successItemNames.push(addToCartItem);
                console.log(`Successfully added to cart: ${addToCartItem}`);
            } else {
                failedItemNames.push(addToCartItem);
                console.log(`Failed to add to cart: ${addToCartItem}`);
            }
        }

        successItemNames.forEach((name, index) => {
            console.log(`Successfully added item ${index + 1}: ${name}`);
        })

        failedItemNames.forEach((name, index) => {
            console.log(`Failed to add item ${index + 1}: ${name}`);
        })

    }

    //Compare only one
    async compareInventoryPageInfoAndDetailPageInfo(item: number): Promise<void> {

        const firstItem = this.inventoryItems.nth(item);
        const inventoryName = await firstItem.locator('.inventory_item_name').innerText();
        const inventoryPrice = await firstItem.locator('.inventory_item_price').innerText();
        const inventoryDesc = await firstItem.locator('.inventory_item_desc').innerText();

        await firstItem.locator('.inventory_item_name').click();

        const detailName = await this.page.locator('.inventory_details_name').innerText();
        const detailPrice = await this.page.locator('.inventory_details_price').innerText();
        const detailDesc = await this.page.locator('.inventory_details_desc').innerText();

        //const nameMatch = expect(inventoryName).toBe(detailName);
        // const priceMatch = expect(inventoryPrice).toBe(detailPrice);
        // const descMatch = expect(inventoryDesc).toBe(detailDesc);

        const nameMatch = inventoryName === detailName;
        const priceMatch = inventoryPrice === detailPrice;
        const descMatch = inventoryDesc === detailDesc;

        console.log( `Item: ${inventoryName} ${item + 1}`);
        console.log(` Name : ${nameMatch ? 'Match ' : 'Mismatch'}`);
        console.log(` Price : ${priceMatch ? 'Match ' : 'Mismatch'}`);
        console.log(` Description : ${descMatch ? 'Match ' : 'Mismatch'}`);
        console.log('----------------------------------------------------');

        await this.backProduct.click();
    }

    async VerifyProductSortZA(): Promise<void> {

        await expect(this.productSortContainer).toBeVisible();
        await this.productSortContainer.selectOption('za');

        const productNames = await this.inventoryItems.locator('.inventory_item_name').allTextContents();
        const expectedProductNames = [...productNames].sort((a,b) => b.localeCompare(a));

        productNames.forEach((name, index) => {
            console.log(` ${index + 1}: ${name}`);
        })

        console.log('--------------------------------------');
        expectedProductNames.forEach((name, index) => {
            console.log(` ${index + 1}: ${name}`);
        })

        try{
            expect(productNames).toEqual(expectedProductNames);
        }catch (error) {

            productNames.forEach((name, index) => {
            const matches = name === expectedProductNames[index];
            console.log(`   ${index + 1}. ${matches ? '✅' : '❌'} Actual: "${name}" | Expected: "${expectedProductNames[index]}"`);
            
            });

            throw error;
        }
    }

    async VerifyProductSortLOHI(): Promise<void> {

        await expect(this.productSortContainer).toBeVisible();
        await this.productSortContainer.selectOption('lohi');

        const productPrices = await this.inventoryItems.locator('.inventory_item_price').allTextContents();
        const expectedProductPrices = [...productPrices].sort((a,b) => b.localeCompare(a));

        productPrices.forEach((name, index) => {
            console.log(` ${index + 1}: ${name}`);
        })

        console.log('--------------------------------------');
        expectedProductPrices.forEach((name, index) => {
            console.log(` ${index + 1}: ${name}`);
        })

        try{
            expect(productPrices).toEqual(expectedProductPrices);
        }catch (error) {
            productPrices.forEach((name, index) => {
            const matches = name === expectedProductPrices[index];
            console.log(`   ${index + 1}. ${matches ? '✅' : '❌'} Actual: "${name}" | Expected: "${expectedProductPrices[index]}"`);
            
            });

            throw error;
        }
    }

    async goToInventoryPage(): Promise<void> {
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }

    async interceptImageRequests(): Promise<void> {
        await this.page.route('**/*.{jpg,jpeg,png,gif,svg,webp,src}', async route => {
                const url = route.request().url();
                console.log(`🖼️ Image request: ${url}`);
                await route.continue();
            });
        }
    
    async getAllItemsName(): Promise<string[]> {
        return await this.inventoryItems.locator('.inventory_item_name').allInnerTexts();
    }

    async getAllPricesName(): Promise<string[]> {
        return await this.inventoryItems.locator('.inventory_item_price').allInnerTexts();
    }

    async getAllDescriptionsName(): Promise<string[]> {
        return await this.inventoryItems.locator('.inventory_item_desc').allInnerTexts();
    }

    async displayAllItemsName(): Promise<void> {
        const itemsName = await this.getAllItemsName();
        itemsName.forEach((name, index) => {
            console.log(` ${index + 1}: ${name}`);
        });
    }

    async displayAllPricesName(): Promise<void> {
        const pricesName = await this.getAllPricesName();
        pricesName.forEach((price, index) => {
            console.log(` ${index + 1}: ${price}`);
            expect(price).toContain('$');
        });
    }

    async displayAllDescriptionsName(): Promise<void> {
        const descriptionsName = await this.getAllDescriptionsName();
        descriptionsName.forEach((desc, index) => {
            console.log(` ${index + 1}: ${desc}`);
        });
    }

    async stressUIaddProductToCart(productName: string, numberTimes: number) {
        const product = this.inventoryItems.locator('.inventory_item_name', { hasText: productName });
        await product.click();
        for(let i = 0; i < numberTimes ; i++){
            await this.detailAddToCartButton.click();
            await this.removeButton.click();
        }
        await this.backProduct.click();
        
    }

    async stressUIaddMultipleProductToCart(numberTimes: number){

        const buttons = await this.inventoryButtons.all();

       for (let i = 0; i < numberTimes; i++) {
                // Step 1: Loop forward and click every button to ADD all items
                for (const button of buttons) {
                await button.click();
                }

                // Step 2: Loop forward again and click every button to REMOVE all items
                for (const button of buttons) {
                await button.click();
                }
            }
        }



}