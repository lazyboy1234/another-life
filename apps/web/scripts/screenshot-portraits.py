from playwright.sync_api import sync_playwright
import pathlib, sys

html = pathlib.Path(__file__).parent / "portrait-sheet.html"
out  = pathlib.Path(__file__).parent / "portrait-screenshots"
out.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1400, "height": 900})
    page.goto(f"file://{html}")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(600)

    # Full sheet
    page.screenshot(path=str(out / "all-portraits.png"), full_page=True)
    print("✓ all-portraits.png")

    # Each hair cell
    hair_cells = page.locator("#hair-grid .cell").all()
    for i, cell in enumerate(hair_cells):
        cell.screenshot(path=str(out / f"hair-{i}.png"))
    print(f"✓ hair-0..{len(hair_cells)-1}.png")

    # Each shirt cell
    shirt_cells = page.locator("#shirt-grid .cell").all()
    for i, cell in enumerate(shirt_cells):
        cell.screenshot(path=str(out / f"shirt-{i}.png"))
    print(f"✓ shirt-0..{len(shirt_cells)-1}.png")

    # Problem close-up (caesar + double bun)
    page.locator("#close-grid").screenshot(path=str(out / "problem-closeup.png"))
    print("✓ problem-closeup.png")

    browser.close()

print(f"\nSaved to: {out}")
