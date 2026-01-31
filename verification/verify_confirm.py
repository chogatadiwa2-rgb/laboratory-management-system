from playwright.sync_api import sync_playwright

def verify_confirm_button():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Go to app
        page.goto("http://localhost:5173/")

        # Wait for button
        delete_button = page.get_by_role("button", name="Delete Item")
        delete_button.wait_for()

        # Screenshot initial state
        page.screenshot(path="verification/initial_state.png")
        print("Captured initial state.")

        # Click once
        delete_button.click()

        # Wait for text change
        confirm_button = page.get_by_role("button", name="Confirm?")
        confirm_button.wait_for()

        # Screenshot confirm state
        page.screenshot(path="verification/confirm_state.png")
        print("Captured confirm state.")

        browser.close()

if __name__ == "__main__":
    verify_confirm_button()
