import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  // Arrange: открываем форму входа в новом гостевом контексте.
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLogin();

  // Act: отправляем форму без email и пароля.
  await loginPopup.submit();

  // Assert: проверяем обе ошибки обязательных полей.
  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API показывает email учебного аккаунта в профиле', async ({ authedPage }) => {
  // Arrange: фикстура выполнила вход через API и открыла главную страницу.
  const { email } = loadCredentials();
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);

  // Act: открываем профиль через меню пользователя.
  await mainPage.openProfile();

  // Assert: проверяем страницу профиля и email из локального .env.
  await expect(authedPage).toHaveURL(/\/my\/profile\/?$/);
  await expect(profilePage.heading).toBeVisible();
  await expect(profilePage.email).toBeVisible();
  await expect(profilePage.email).toHaveText(email);
});
