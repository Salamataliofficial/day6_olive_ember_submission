# The Olive Ember — Day 6: Interactive Menu Filter

The Day 5 restaurant homepage now includes a JavaScript menu filter. The original layout, footer, six dishes, descriptions, prices and brand colours are preserved.

## Open the website
Extract the ZIP and open index.html in a browser. Keep css/style.css and js/main.js in their respective folders. No install, build step or external library is needed.

## How it works
- Each category button contains a data-filter value; each menu card has a data-category value.
- A click calls the applyFilter function. It shows cards with matching categories and hides the others using the hidden property. All always restores the full menu.
- aria-pressed identifies the selected button, and CSS gives it a distinct olive-green highlight.
- The visible dish count updates in an accessible status message.
- Controls are hidden until JavaScript initializes. Without JavaScript, all dishes remain readable.
- CSS uses a two-by-two button arrangement on phones and an inline arrangement on wider screens. The original menu's one-, two- and three-column layouts remain intact.

## Categories
| Filter | Visible dishes |
| --- | --- |
| All | All six dishes |
| Starters | Roasted Garden Bowl, Citrus Feta Salad |
| Mains | Garden Herb Pasta, Ember-Grilled Chicken, Smoky Beef Sliders |
| Desserts | Honey Citrus Tart |

## Testing
Run the included dependency-free automated test with Node.js:
```sh
node tests/filter.test.js
```
The test executes the actual js/main.js using a simulated DOM populated from index.html. It verifies the initial state, exact visible dishes, active button, status count, all four categories clicked twice, and repeat clicks. All tests passed. It does not replace final visual browser testing.

Manual browser check: Open index.html. Use All → Starters → Mains → Desserts → All, then repeat. Confirm counts 6 → 2 → 3 → 1 → 6, the active highlight follows the selection, and the page does not reload. Check the filters at 360px as well.

## Files
- index.html — page and category attributes
- css/style.css — mobile-first styling and active button styles
- js/main.js — click listeners and filtering logic
- explanation.txt — plain-language submission note
- tests/filter.test.js — repeat-click test
