# joao-gaiosilva.github.io

# Personal Website — João Gaio e Silva

## Style Prompt for Future Interactive Apps
When building a new HTML app for this site, use the following prompt:

> Build this as a single-file HTML app. Match my personal website's minimal dark editorial aesthetic:
> - **Background:** `#0e1010` | **Cards/Surfaces:** `#141717` | **Borders:** `rgba(236, 234, 228, 0.11)`
> - **Text:** `#eceae4` (primary), `#989b99` (secondary), `#6b6e6c` (muted)
> - **Fonts:** `Newsreader` (serif) for headings, `Inter` (sans-serif) for body text.
> - Include a subtle `"← Back to Home"` link at the top pointing to `../../index.html`.

If you ever want it to be truly automatic

Whenever you have 2 or 3 apps and get tired of repeating the colors/fonts, we can move the <style> section out of index.html into a single style.css file in your repository. Then every app just includes one line—<link rel="stylesheet" href="../../style.css">—and if you ever change a color in style.css, your homepage and all your apps update automatically at once.
