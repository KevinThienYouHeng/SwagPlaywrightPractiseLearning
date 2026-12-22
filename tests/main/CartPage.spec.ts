//import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { Checkout } from '../../pages/CheckoutPage';
import { test } from '../../pages/index';

test('Verify cart page with 0 items', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(0);
    await cartPage.verifyCartIsEmpty();
    const cart = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${cart}`);
    await page.close();
})

test('Verify cart page with 1 items', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    //await inventoryPage.addOneRandomItemToCart();
    await inventoryPage.addProductFromDetailPage('Sauce Labs Backpack');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    const cartName = await cartPage.getItemNameByIndex(0);
    const cartPrice = await cartPage.getItemPriceByIndex(0);
    const cartDesc = await cartPage.getItemDescriptionByIndex(0);
    console.log(`Cart item name: ${cartName} & Cart item price: ${cartPrice}`);
    console.log(`Cart item description ${cartDesc}`);
    const cart = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${cart}`);
    await page.close();
    
})

test('Verify cart page with 1 items and continue shopping', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    //await inventoryPage.addOneRandomItemToCart();
    await inventoryPage.addProductFromDetailPage('Sauce Labs Backpack');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    await cartPage.continueShopping();
    await inventoryPage.verifyInventoryPageUrl();
    await page.close();
    
})

test('Verify cart page with specific items', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    //await inventoryPage.addOneRandomItemToCart();
    await inventoryPage.addProductFromDetailPage('Sauce Labs Backpack');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    await cartPage.verifyCartItemCount(1);
    await cartPage.verifyCartItem('Sauce Labs Backpack', '$29.99');
    await page.close();
    
})

test('Verify cart page with 1 items and checkout button', async ({loginPage, inventoryPage, cartPage, checkoutPage, page }) => {
   
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    //await inventoryPage.addOneRandomItemToCart();
    await inventoryPage.addProductFromDetailPage('Sauce Labs Backpack');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    await cartPage.proceedToCheckout();
    await checkoutPage.goToCheckoutStepOne();
    await page.close();
    
})

test('Verify cart page with 1 items and browser back button', async ({loginPage, inventoryPage, cartPage, page }) => {
   
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    //await inventoryPage.addOneRandomItemToCart();
    await inventoryPage.addProductFromDetailPage('Sauce Labs Backpack');
    await inventoryPage.goToCartPage();
    await page.reload(); // Reload or refresh the page
    await cartPage.verifyCartBadgeCount(1);
    await page.goBack();
    await page.close();
    
})

//Randomness causes test to fail sometimes, so we will use specific items instead of random items
test('Verify cart page with two number items', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
    //await inventoryPage.addRandomItemToCart(2);
    await inventoryPage.addProductFromInventoryPage('Sauce Labs Backpack');
    await inventoryPage.addProductFromInventoryPage('Sauce Labs Bike Light');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(2);
    await cartPage.getAllCurrentNamesInCart();
    await cartPage.getAllCurrentPricesInCart();
    await cartPage.getAllCurrentDescriptionsInCart();
    const cart = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${cart}`);
    await page.close();
    
})

test('Verify cart page with all items', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addMultiplyItemToCart();
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(6);
    const cart = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${cart}`);
    await cartPage.getAllCurrentNamesInCart();
    await cartPage.getAllCurrentPricesInCart();
    await cartPage.getAllCurrentDescriptionsInCart();
    await page.close();
    
})

test('Verify cart page with 1 items and Remove button', async ({ loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    //await inventoryPage.addOneRandomItemToCart();
    await inventoryPage.addProductFromDetailPage('Sauce Labs Backpack');
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    await cartPage.removeItemByIndex(0);
    await cartPage.verifyCartBadgeCount(0);
    await cartPage.verifyCartIsEmpty();
    await page.close();
    
})

test('Verify cart page with all items and remove all', async ({ loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
    await inventoryPage.addMultiplyItemToCart();
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(6);
    const cart = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${cart}`);
    await cartPage.getAllCurrentNamesInCart();
    await cartPage.getAllCurrentPricesInCart();
    await cartPage.getAllCurrentDescriptionsInCart();
    await cartPage.removeAllItemsFromCart();
    await cartPage.verifyCartBadgeCount(0);
    await cartPage.verifyCartIsEmpty();
    await page.close();
    
})

test('Verify cart page with all items and remove 3 items', async ({ loginPage, inventoryPage, cartPage, page }) => {
   
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
    await inventoryPage.addMultiplyItemToCart();
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(6);
    const cart = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${cart}`);
    await cartPage.getAllCurrentNamesInCart();
    await cartPage.getAllCurrentPricesInCart();
    await cartPage.getAllCurrentDescriptionsInCart();
    await cartPage.removeCertainNumberofItemsFromCart(3);
    await cartPage.verifyCartBadgeCount(3);
    await page.close();
    
})

test('Verify cart page with 1 items from detail page using name', async ({ loginPage, inventoryPage, cartPage, page }) => {
   
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
    //await inventoryPage.addItemToCartFromDetailPage();
    await inventoryPage.clickProductName();
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    const cartName = await cartPage.getItemNameByIndex(0);
    const cartPrice = await cartPage.getItemPriceByIndex(0);
    console.log(`Cart item name: ${cartName}`);
    console.log(`Cart item price: ${cartPrice}`);
    await page.close();
    
})

test('Verify cart page with 1 items from detail page using img', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
    //await inventoryPage.addItemToCartFromDetailPage();
    await inventoryPage.clickProductImg();
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(1);
    const cartName = await cartPage.getItemNameByIndex(0);
    const cartPrice = await cartPage.getItemPriceByIndex(0);
    console.log(`Cart item name: ${cartName}`);
    console.log(`Cart item price: ${cartPrice}`);
    await page.close();
    
})

test('Verify cart page with All items and remove one specific item with name', async ({loginPage, inventoryPage, cartPage, page }) => {
    
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
    //await inventoryPage.addItemToCartFromDetailPage();
    await inventoryPage.addMultiplyItemToCart();
    await inventoryPage.goToCartPage();
    await cartPage.verifyCartBadgeCount(6);
    await cartPage.removeSpecificItemFromCart('Sauce Labs Backpack');
    await cartPage.verifyCartBadgeCount(5);
    await page.close();
    
})
