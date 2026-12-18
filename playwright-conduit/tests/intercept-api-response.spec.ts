import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json';

test('Create article', async ({page, request}) => {
    await page.goto('https://conduit.bondaracademy.com');
    // await page.getByText('Sign in').click();
    // await page.getByRole('textbox', { name: 'Email' }).fill('test.userA@test.com');
    // await page.getByRole('textbox', { name: 'Password' }).fill('test1234');
    // await page.getByRole('button', { name: 'Sign in'}).click();

    await page.getByText('New Article').click();
    await page.getByRole('textbox', { name: 'Article Title' }).fill('Playwright is awsome');
    await page.getByRole('textbox', { name: 'What\'s this article about' }).fill('We can use API in Playwright');
    await page.getByRole('textbox', { name: 'Write your article (in markdown)' }).fill('Automate any web application in Playwright');
    await page.getByRole('button', { name: 'Publish Article'}).click();
    
    const createArticleResponse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/');
    const articleResponseJson = await createArticleResponse.json();
    const slugId = articleResponseJson.article.slug;

    await expect(page.locator('.article-page h1')).toContainText('Playwright is awsome');
    await page.getByText('Home').first().click();
    await expect(page.locator('.article-preview h1').first()).toContainText('Playwright is awsome');

     const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data: {
            "user": {
                "email": "test.userA@test.com",
                "password": "test1234"
            }
        }
    })

    expect(loginResponse.status()).toEqual(200);
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.user.token;
    console.log(token);

    const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
        headers: {
            Authorization: `Token ${token}`
        }
    })

    expect(deleteResponse.status()).toEqual(204);
});