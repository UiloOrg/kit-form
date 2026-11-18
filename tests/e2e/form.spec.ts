import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('form：全字段与三种布局', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('form.u-form')).toHaveCount(3);
  await expect(page.locator('[data-demo="all"] .u-form-field')).toHaveCount(9);
  await expect(page.locator('[data-demo="left"] .u-form-field--left')).toHaveCount(3);
  await expect(page.locator('[data-demo="inline"] .u-form-field--inline')).toHaveCount(2);
  await captureStep(page, testInfo, '01-all-fields', { fullPage: true });
  await page.locator('[data-demo="all"] button[type="submit"]').click();
  await expect(page.locator('[data-demo="all"] .form-status')).toHaveText('已提交');
  await captureStep(page, testInfo, '02-submitted');
  expect(errors).toEqual([]);
});
