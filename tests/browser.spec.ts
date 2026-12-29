
import { Browser, firefox,Page, test } from '@playwright/test'

test('title test 1st tc',
    async ({ page }
    ) => {
        await page.goto('https://www.google.com/');
        let page_title = await page.title();
        console.log(page_title);
        let page_url = page.url();
        console.log(`page url is ${page_url}`);

        await page.pause();
    }
)


test.skip('firefox test',
    async () => {
        let browser1: Browser = await firefox.launch({ headless: false });
        let page1: Page = await browser1.newPage();
        await page1.goto('https://www.google.com/');
        let title1: string = await page1.title();
        console.log(title1);
        let page_url1 = page1.url();
        console.log(`page url is ${page_url1}`);

        await page1.pause();

    }
)