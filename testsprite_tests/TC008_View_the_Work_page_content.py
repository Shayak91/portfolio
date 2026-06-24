import asyncio
import re
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",
                "--disable-dev-shm-usage",
                "--ipc=host",
                "--single-process"
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        # Wider default timeout to match the agent's DOM-stability budget;
        # auto-waiting Playwright APIs (expect, locator.wait_for) inherit this.
        context.set_default_timeout(15000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> navigate
        await page.goto("http://localhost:3000")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Click the 'Work' navigation link in the top navigation to open the Work page.
        # Work link
        elem = page.get_by_role('link', name='Work', exact=True)
        await elem.click(timeout=10000)
        
        # -> Click the 'Work' navigation link in the top navigation to open the Work page and load its content.
        # Work link
        elem = page.get_by_role('link', name='Work', exact=True)
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> Verify the Work page content is displayed
        # Assert: The current URL contains '/work', confirming the Work page is open.
        await expect(page).to_have_url(re.compile("/work"), timeout=15000), "The current URL contains '/work', confirming the Work page is open."
        # Assert: A project card titled 'neural_engine.v3' is visible on the Work page.
        await expect(page.locator("xpath=/html/body/main/div[2]/div/div[1]").nth(0)).to_contain_text("neural_engine.v3", timeout=15000), "A project card titled 'neural_engine.v3' is visible on the Work page."
        # Assert: The Work page's call-to-action section 'Seeking technical synergy?' is visible.
        await expect(page.locator("xpath=/html/body/main/div[2]/section").nth(0)).to_contain_text("Seeking technical synergy?", timeout=15000), "The Work page's call-to-action section 'Seeking technical synergy?' is visible."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    