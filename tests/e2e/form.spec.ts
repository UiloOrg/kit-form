import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('form：全字段与三种布局', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('form.u-form')).toHaveCount(4);
  await expect(page.locator('[data-demo="all"] .u-form-field')).toHaveCount(9);
  await expect(page.locator('[data-demo="left"] .u-form-field--left')).toHaveCount(3);
  await expect(page.locator('[data-demo="inline"] .u-form-field--inline')).toHaveCount(2);
  await captureStep(page, testInfo, '01-all-fields', { fullPage: true });
  await page.locator('[data-demo="all"] button[type="submit"]').click();
  await expect(page.locator('[data-demo="all"] .form-status')).toHaveText('已提交');
  await captureStep(page, testInfo, '02-submitted');

  const validation = page.locator('[data-demo="validation"]');
  const form = validation.locator('form');
  await expect(form).toHaveAttribute('name', 'profile');
  await expect(form).toHaveAttribute('autocomplete', 'off');
  await expect(form).toHaveAttribute('aria-label', '账号表单');
  const name = validation.locator('#validation-name');
  await validation.getByRole('button', { name: '校验' }).click();
  await expect(validation.locator('.form-status').first()).toHaveText('原生校验未通过');
  await expect(validation.locator('.form-status').nth(1)).toHaveText('invalid 1');
  await name.fill('abc');
  await validation.getByRole('button', { name: '校验' }).click();
  await expect(validation.locator('.form-status').first()).toHaveText('原生校验通过');
  await validation.getByRole('button', { name: '重置' }).click();
  await expect(name).toHaveValue('');
  await expect(validation.locator('.form-status').first()).toHaveText('已重置');
  await validation.getByRole('button', { name: '提交' }).click();
  await expect(validation.locator('.form-status').first()).toHaveText('已重置');
  await name.fill('abc');
  await validation.getByRole('button', { name: '提交' }).click();
  await expect(validation.locator('.form-status').first()).toHaveText('已提交');
  await captureStep(page, testInfo, '03-validation');

  expect(errors).toEqual([]);
});

test('form：invalid、提交重置事件与实例方法/根元素', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=coverage');
  await expect(page.locator('form.u-form')).toHaveCount(5);

  const coverage = page.locator('[data-demo="coverage"]');
  const events = coverage.locator('#form-coverage-events');
  const input = coverage.locator('#form-coverage-input');
  await coverage.locator('#form-coverage-native-submit').click();
  await expect(events).toHaveText('invalid');
  await captureStep(page, testInfo, '04-invalid', { selector: '[data-demo="coverage"]' });

  await input.fill('abc');
  await coverage.locator('#form-coverage-native-submit').click();
  await expect(events).toHaveText('invalid,submit');
  await coverage.locator('#form-coverage-native-reset').click();
  await expect(events).toHaveText('invalid,submit,reset');
  await expect(input).toHaveValue('');

  await input.fill('xyz');
  await coverage.locator('#form-coverage-submit').click();
  await expect(events).toHaveText('invalid,submit,reset,submit');
  await coverage.locator('#form-coverage-reset').click();
  await expect(events).toHaveText('invalid,submit,reset,submit,reset');
  await expect(input).toHaveValue('');
  await coverage.locator('#form-coverage-root').click();
  await expect(coverage.locator('#form-coverage-root-info')).toHaveText('FORM');
  await captureStep(page, testInfo, '05-instance-methods', {
    selector: '[data-demo="coverage"]',
  });

  expect(errors).toEqual([]);
});
