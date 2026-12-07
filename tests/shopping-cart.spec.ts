import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function openCart(page: Page, isMobile: boolean) {
  if (isMobile) await page.getByRole('button', { name: /^Buka keranjang/ }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders the catalog, local images, and responsive page without overflow', async ({
  page,
  isMobile,
}) => {
  await expect(
    page.getByRole('heading', { name: 'Gadget pilihan. Hari lebih mudah.' }),
  ).toBeVisible();
  await expect(page.locator('.product-card')).toHaveCount(6);
  await page.locator('img').evaluateAll((images) =>
    images.forEach((image) => {
      (image as HTMLImageElement).loading = 'eager';
    }),
  );
  await expect
    .poll(() =>
      page
        .locator('img')
        .evaluateAll((images) =>
          images.every(
            (image) =>
              (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({
    path: `test-results/catalog-${isMobile ? 'mobile' : 'desktop'}.png`,
    fullPage: true,
  });
});

test('searches, combines categories, shows no results, and resets', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Cari produk' }).fill('  PHONE  ');
  await expect(page.locator('.product-card')).toHaveCount(3);
  await page.getByRole('button', { name: 'HP', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(2);
  await page.getByRole('searchbox').fill('barang tidak ada');
  await expect(page.getByText('Belum ketemu yang kamu cari.')).toBeVisible();
  await page.getByRole('button', { name: 'Lihat semua produk' }).click();
  await expect(page.locator('.product-card')).toHaveCount(6);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await page.getByLabel('Urutkan produk').selectOption('price-asc');
  await expect(page.locator('.product-card').first()).toContainText('Speaker Mini');
});

test('adds repeatedly, notifies, updates multiples and persists on reload', async ({
  page,
  isMobile,
}) => {
  const add = page.getByRole('button', { name: 'Tambah Headphone Flow', exact: true });
  await add.click();
  await expect(page.getByRole('status').first()).toContainText('Masuk ke keranjang!');
  await add.click();
  await add.click();
  await expect(page.getByTestId('cart-count')).toHaveText('3');
  await openCart(page, isMobile);
  const quantity = page.getByRole('spinbutton', { name: 'Jumlah Headphone Flow' });
  await expect(quantity).toHaveValue('3');
  await quantity.fill('10');
  await quantity.press('Enter');
  await expect(page.getByTestId('cart-count')).toHaveText('10');
  await page
    .getByRole('button', { name: 'Tambah jumlah Headphone Flow' })
    .click({ clickCount: 2, delay: 50 });
  await expect(quantity).toHaveValue('12');
  await page.getByRole('button', { name: 'Kurangi Headphone Flow' }).click();
  await expect(quantity).toHaveValue('11');
  await expect(page.getByTestId('cart-total')).toHaveText(/9\.339\.000/);
  await page.reload();
  await expect(page.getByTestId('cart-count')).toHaveText('11');
  await openCart(page, isMobile);
  await expect(page.getByRole('spinbutton', { name: 'Jumlah Headphone Flow' })).toHaveValue('11');
});

test('validates quantity and enforces stock limits', async ({ page, isMobile }) => {
  await page.getByRole('button', { name: 'Tambah Tablet Air 10.9″', exact: true }).click();
  await openCart(page, isMobile);
  const quantity = page.getByRole('spinbutton', { name: 'Jumlah Tablet Air 10.9″' });
  await expect(page.getByRole('button', { name: 'Kurangi Tablet Air 10.9″' })).toBeDisabled();
  await quantity.fill('0');
  await quantity.press('Enter');
  await expect(quantity).toHaveValue('1');
  await quantity.fill('2.5');
  await quantity.press('Enter');
  await expect(quantity).toHaveValue('1');
  await quantity.fill('7');
  await quantity.press('Enter');
  await expect(quantity).toHaveValue('1');
  await quantity.fill('6');
  await quantity.press('Enter');
  await expect(page.getByRole('button', { name: 'Tambah jumlah Tablet Air 10.9″' })).toBeDisabled();
  await expect(page.getByTestId('cart-count')).toHaveText('6');
});

test('requires confirmation to remove, supports cancel and Escape', async ({ page, isMobile }) => {
  await page.getByRole('button', { name: 'Tambah Nova Phone 128 GB', exact: true }).click();
  await openCart(page, isMobile);
  await page.getByRole('button', { name: 'Hapus Nova Phone 128 GB' }).click();
  await expect(page.getByRole('dialog', { name: 'Lepas dari keranjang?' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Tetap simpan' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('cart-count')).toHaveText('1');
  await page.getByRole('button', { name: 'Hapus Nova Phone 128 GB' }).click();
  await page.getByRole('button', { name: 'Tetap simpan' }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
  await page.getByRole('button', { name: 'Hapus Nova Phone 128 GB' }).click();
  await page.getByRole('button', { name: 'Ya, hapus' }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('0');
  await expect(page.getByRole('button', { name: 'Checkout', exact: true })).toBeDisabled();
});

test('counts different products and only clears cart after checkout confirmation', async ({
  page,
  isMobile,
}) => {
  await page.getByRole('button', { name: 'Tambah Nova Phone 128 GB', exact: true }).click();
  await page.getByRole('button', { name: 'Tambah Nova Phone 128 GB', exact: true }).click();
  await page.getByRole('button', { name: 'Tambah Speaker Mini', exact: true }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('3');
  await openCart(page, isMobile);
  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Subtotal (3 barang)');
  await expect(page.getByRole('dialog')).toContainText('8.597.000');
  await page.getByRole('button', { name: 'Belanja lagi' }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('3');
  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
  await page.getByRole('button', { name: 'Konfirmasi checkout' }).click();
  await expect(page.getByRole('dialog')).toContainText('CHECKOUT DEMO SELESAI');
  await expect(page.getByRole('dialog')).toContainText('3 barang');
  await expect(page.getByTestId('cart-count')).toHaveText('0');
  await page.getByRole('button', { name: 'Kembali ke koleksi' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.reload();
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});
