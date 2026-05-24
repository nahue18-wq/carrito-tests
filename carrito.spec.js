const { test, expect } = require('@playwright/test');

test('agregar producto al carrito', async ({ page }) => {
  // Login primero
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  
  // Agrego una mochila al carrito
  await page.click('#add-to-cart-sauce-labs-backpack');
  
  // Voy al carrito
  await page.click('.shopping_cart_link');
  
  // Verifico que hay 1 producto
  const items = await page.locator('.cart_item');
  await expect(items).toHaveCount(1);
});

test('vaciar carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');
  await page.click('#remove-sauce-labs-backpack');
  
  await expect(page.locator('.cart_item')).toHaveCount(0);
});