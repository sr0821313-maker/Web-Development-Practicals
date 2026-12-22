# Practical 3 – Product Showcase Using CSS

## How to run
Open `index.html` in a browser. Keep `style.css` beside it. Internet is needed for remote product photos.

## Requirements covered
Four product cards, images/names/prices/descriptions, external CSS, typography and box model, CSS Grid, hover transitions, positioned sale badge, and responsive media queries.

## Manual test cases
| ID | Test | Steps | Expected result |
|---|---|---|---|
| P3-TC01 | Page loads | Open `index.html` | Product showcase loads |
| P3-TC02 | Product count | Count cards | Four product cards are visible |
| P3-TC03 | Product details | Inspect each card | Each has a name, price, image, and description |
| P3-TC04 | Sale badge | Inspect first card | SALE badge appears near top-left of card |
| P3-TC05 | Hover card | Move pointer over a card | Card lifts slightly with a smooth transition |
| P3-TC06 | Hover button | Move pointer over a button | Button background changes |
| P3-TC07 | Tablet layout | Set viewport around 768px | Two-column layout appears |
| P3-TC08 | Mobile layout | Set viewport around 390px | Cards stack in one column |
| P3-TC09 | External stylesheet | Temporarily rename `style.css` | Page loses styling, confirming stylesheet is linked |

## Note
Prices are sample values and buttons are demonstration-only; no shopping/cart function is implemented.
