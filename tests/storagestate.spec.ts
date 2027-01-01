import { Browser,chromium,  Page, expect, test } from '@playwright/test';

test.use({ storageState: './sessionstate.json' });

test('launch cart page test without login', async ({ page }) => {
    await page.pause();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart',
                {
        waitUntil : 'load' //best 
        }
    );
    await page.pause();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/account');
    await page.pause();


//networkidle : in the last 500 ms all the api network calls are settled or completed.
//domcontentloaded: elements are loaded in the DOM of the page but there is no gurantee that elements are
// visible on the page
//commit: element in there in the DOM, and css/js/images are still pending to be visible on the page
//load: DOM is loaded, css/js/apis/images/resources are loaded and visible on the page and page is ready now

//     When to consider operation succeeded, defaults to load. Events can be either:

// 'domcontentloaded' - consider operation to be finished when the DOMContentLoaded event is fired.
// 'load' - consider operation to be finished when the load event is fired.
// 'networkidle' - DISCOURAGED consider operation to be finished when there are no network connections for at least 500 ms. Don't use this method for testing, rely on web assertions to assess readiness instead.
// 'commit' - consider operation to be finished when network response is received and the document started loading.

//url/launching page with url ----> DOM loaded ---> page loaded (elements, JS, css, html)


});
