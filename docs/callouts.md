# Callouts

`.callout` sets a message apart from the text around it. Takes a palette color; its buttons go into a `.callout-actions` row at its end and, without a color of their own, take the same one, solid unless they have a fill (a neutral button would look like a hole in the tint). Text, headings and links share one color that meets WCAG AA on the tint (links are underlined), and a soft button sits on the page background so it stays visible (a hollow one is see-through anyway).

The palette classes are `primary`, `secondary`, `success`, `warning` and `alert` (the error variant; a wrong name silently falls back to the default). Do not override a callout's colors inline: the box then stops following the theme while its text still does.

```html example
<div class="callout">
    <h3>Default</h3>
    <p>Subdued, for a side note. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear" href="#">No thanks</a>
        <a class="button hollow" href="#">Later</a>
        <a class="button" href="#">Action</a>
    </div>
</div>
<div class="callout primary">
    <h3>Primary</h3>
    <p>Information the reader needs. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear primary" href="#">No thanks</a>
        <a class="button hollow primary" href="#">Later</a>
        <a class="button primary" href="#">Action</a>
    </div>
</div>
<div class="callout secondary">
    <h3>Secondary</h3>
    <p>Background the reader may want. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear secondary" href="#">No thanks</a>
        <a class="button hollow secondary" href="#">Later</a>
        <a class="button secondary" href="#">Action</a>
    </div>
</div>
<div class="callout brand">
    <h3>Brand</h3>
    <p>Something from this Space. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear brand" href="#">No thanks</a>
        <a class="button hollow brand" href="#">Later</a>
        <a class="button brand" href="#">Action</a>
    </div>
</div>
<div class="callout success">
    <h3>Success</h3>
    <p>Something worked. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear success" href="#">No thanks</a>
        <a class="button hollow success" href="#">Later</a>
        <a class="button success solid" href="#">Action</a>
    </div>
</div>
<div class="callout warning">
    <h3>Warning</h3>
    <p>Something needs attention. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear warning" href="#">No thanks</a>
        <a class="button hollow warning" href="#">Later</a>
        <a class="button warning solid" href="#">Action</a>
    </div>
</div>
<div class="callout alert">
    <h3>Alert</h3>
    <p>Something went wrong. <a href="#">A link</a>.</p>
    <div class="callout-actions">
        <a class="button clear alert" href="#">No thanks</a>
        <a class="button hollow alert" href="#">Later</a>
        <a class="button alert solid" href="#">Action</a>
    </div>
</div>
```

## Actions

`.callout-actions` is a row at the end of the callout, below the text, that wraps on a narrow screen; `.small` on its buttons makes them smaller. The main action comes last, at the edge, and is solid; a second choice before it is hollow or soft. A way out (no thanks, don't show again) is clear: a hollow button whose ring shows only on hover, underlined like the callout's links, since at rest it has no surface.

## Sizes

A form's status message is a `.callout.small` (`role="status"`); `.large` adds room.

```html example
<p class="callout small alert" role="status">Your answer could not be saved.</p>
<p class="callout small success" role="status">Saved.</p>
<div class="callout large primary"><p>A large callout.</p></div>
```

## Dismissible

`data-closable` on the callout and a `.close-button` with `data-close` inside it: a click removes the callout (`js/app.js`). With a key, `data-closable="<key>"`, it stays closed in this browser (localStorage), on every page and in markup added later: for a hint, with a button that says so.

```html example
<div class="callout warning" data-closable>
    <p>Dismiss me.</p>
    <button class="close-button" type="button" aria-label="Dismiss" data-close><span aria-hidden="true">&times;</span></button>
</div>
```

```html example
<div class="callout primary" data-closable="demo-hint">
    <p>A hint that is shown until it is dismissed.</p>
    <div class="callout-actions">
        <button class="button small clear" type="button" data-close>Don't show again</button>
    </div>
</div>
```
