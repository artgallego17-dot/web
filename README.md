# ClickSPCeans

A student-made directory of CSPC's official pages, offices and organizations.
Not an official CSPC website.

## Files

```
ClickSPCeans/
├── index.html        page structure
├── README.md         this file
├── images/
│   └── team/         team photos (transparent background, all 720×640)
├── css/
│   └── style.css     colors, layout, animations (contents list at the top)
└── js/
    ├── data.js       ⭐ EDIT THIS: Facebook links, announcement, cards
    └── main.js       behaviour: intro, search, filters, effects
```

## Common tasks

| I want to… | Open | Look for |
|---|---|---|
| Add a Facebook link | `js/data.js` | the page's block → `fb: ''` |
| Post an announcement | `js/data.js` | `ANNOUNCEMENT` (change `id` each time) |
| Add a new college / office / org | `js/data.js` | copy a whole `{ … },` block |
| Change board rules, flairs or the pinned post | `js/data.js` | `BOARD` (section 4) |
| Edit team names, roles or photos | `js/data.js` | `TEAM` (section 5) |
| Change the main colors | `css/style.css` | section 1, `:root` |
| Change page text (FAQ, hero) | `index.html` | the section's text |

## Run it

Open the folder in VS Code → open `index.html` → click **Go Live** (Live Server extension).

## Performance

Phones, tablets and slower computers automatically get **Lite mode** (no frosted-glass
blur, still background). Visitors can switch it on or off in the footer.

## Community board (demo)

The Reddit-style board saves posts, comments and votes **in each visitor's own browser**
(localStorage). Nobody else can see them yet. To make it a real shared board, connect a
database (for example Firebase or Supabase) and add moderation before going public.
