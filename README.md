# Star Water Oracle — waitlist page

One page. It collects email addresses for the deck launch.

## The one thing you have to do: connect Kit

Until this is done, the form shows the error message instead of signing anyone up.

1. Go to kit.com and make a free account.
2. In the left menu choose **Grow → Landing Pages & Forms**, then **New → Form → Inline**.
3. Pick any plain design and save it. Name it "Star Water Oracle waitlist".
4. Click **Publish**, then **Embed**, then the **HTML** tab.
5. In the code you see, find the web address that looks like this:
   `https://app.kit.com/forms/1234567/subscriptions`
6. Open `index.html`, search for `CHANGE-FORM-ADDRESS`, and paste that address
   between the quote marks after `action=`. Save.
7. In Kit, turn on the spam honeypot under the form's **Settings → Incentive /
   Spam** if it is offered. The page already sends a honeypot field called
   `ck_honeypot`.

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
