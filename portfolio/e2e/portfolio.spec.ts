import { expect, test } from '@playwright/test';

test('presents the professional profile and core expertise', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Engineering enterprise software',
  );
  await expect(page.locator('.hero-stack')).toContainText('Java 8');
  await expect(page.locator('.hero-stack')).toContainText('Spring Boot');
  await expect(page.locator('.hero-stack')).toContainText('Angular');
  await expect(page.locator('.expertise-group')).toHaveCount(4);
  await expect(page.locator('.experience-card')).toHaveCount(5);
});

test('keeps the skills section ahead of experience', async ({ page }) => {
  await page.goto('/');

  const sectionOrder = await page.locator('main > section').evaluateAll((sections) =>
    sections.map((section) => section.id),
  );

  expect(sectionOrder.indexOf('skills')).toBeLessThan(sectionOrder.indexOf('experience'));
});

test('switches the portfolio and CV to French', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'FR' }).click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Concevoir des logiciels',
  );
  await expect(page.locator('a[download]').first()).toHaveAttribute(
    'href',
    'FR-chaouki-naili.pdf',
  );
});

test('provides an accessible mobile navigation', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile navigation is only shown at the mobile breakpoint.');

  await page.goto('/');
  const menuButton = page.locator('.menu-button');

  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#primary-navigation a[href="#skills"]').click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
});


test('keeps the responsive layout within the viewport', async ({ page, isMobile }) => {
  await page.goto('/');

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  const heroCopy = await page.locator('.hero-copy').boundingBox();
  const expertisePanel = page.locator('.expertise-panel');
  const expertisePanelBox = await expertisePanel.boundingBox();
  const unnamedControls = await page.locator('a, button').evaluateAll((controls) =>
    controls.filter((control) => {
      const label = control.getAttribute('aria-label') ?? control.textContent;
      return !label?.trim();
    }).length,
  );

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);
  expect(heroCopy).not.toBeNull();
  expect(unnamedControls).toBe(0);

  if (isMobile) {
    await expect(expertisePanel).toBeHidden();
    expect(expertisePanelBox).toBeNull();
  } else {
    await expect(expertisePanel).toBeVisible();
    expect(expertisePanelBox?.x ?? 0).toBeGreaterThan(heroCopy?.x ?? 0);
  }
});
