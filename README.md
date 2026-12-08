# Star Water Oracle — waitlist page

One page. It collects email addresses for the deck launch.

## The one thing you have to do: connect Kit

Until this is done, the form shows the error message instead of signing anyone up.

1. Go to kit.com and make a free account.
2. In the left menu open **Audience growth → Landing Pages & Forms**.
3. Click **+ New**, choose **Form**, then choose **Inline**.
4. Pick any template. (Kit will not let you change the template later, but the
   look does not matter here — this page uses its own design. Only the address
   in step 7 is used.)
5. Click the form's name to rename it "Star Water Oracle waitlist".
6. Click **Save & Publish**, top right.
7. Click **Embed**, top right, then the **HTML** tab. In the code, find the bit
   that reads `action="..."`. The address inside the quote marks ends in
   `/subscriptions`.
8. Open `index.html`, search for `CHANGE-FORM-ADDRESS`, and paste that address
   between the quote marks after `action=`. Save. Do not paste the rest of
   Kit's code anywhere — only that one address is needed.

The page already sends a honeypot field called `ck_honeypot`, so robots that
fill it are dropped before anything is sent.

## Swapping the card pictures

1. Put the new picture in the `assets` folder.
2. Open `script.js`. The list called `CARDS` is at the very top.
3. Change the file name and the description. The description is what blind
   visitors hear, so describe what the card shows.

Nothing else in `script.js` needs touching. Keep it to three cards.

## Putting changes online

In Terminal, from this folder:

    git add -A && git commit -m "update" && git push

The live page updates about a minute later.

## The files

- `index.html` — the words, the share preview tags, and the drawn scene
- `styles.css` — colours, type and layout (the palette is at the top)
- `script.js` — the card list, the card lightbox, and the form
- `assets/` — card pictures, the favicon, and the share image
