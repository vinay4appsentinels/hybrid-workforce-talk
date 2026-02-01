# Presentation Workflow

## Folder Structure

```
hybrid work force/
├── content/           # Source markdown files (EDIT HERE)
│   ├── 01-title.md
│   ├── 02-the-shift.md
│   ├── ...
│   └── 19-closing.md
├── slides/            # Generated HTML slides
│   ├── logo.png
│   └── slide*.html
├── hybrid-workforce.pptx   # Generated PowerPoint
├── hybrid-workforce.pdf    # Generated PDF
└── convert.js              # HTML to PPTX converter
```

## Slide Naming Convention

### Original Slides
```
01-title.md
02-the-shift.md
03-tool-vs-coworker.md
...
19-closing.md
```

### Adding New Slides Between Existing Ones

Use decimal notation to insert slides without renumbering:

```
02-the-shift.md       # Original slide 2
02.1-new-point.md     # New slide after 2
02.2-another-point.md # Another new slide after 2.1
03-tool-vs-coworker.md # Original slide 3
```

### Sorting Order

Slides are sorted numerically:
```
01 → 02 → 02.1 → 02.2 → 03 → 03.1 → 04 → ... → 19
```

## Markdown File Format

Each slide markdown file has:

```markdown
---
slide: 2
section: 1           # 1, 2, 3, or "title"/"closing"
template: quote      # template type
---

# Slide Title

> Quote text here

- Bullet point
- Another point

*Italicized tagline*
```

### Available Templates

| Template | Description |
|----------|-------------|
| `title` | Title slide with logo, title, subtitle |
| `quote` | Quote with accent bar |
| `quote-with-bullets` | Quote followed by bullet list |
| `quote-with-items` | Quote followed by item cards |
| `comparison` | Two-column comparison (## Left / ## Right) |
| `flow` | Process flow diagram |
| `closing` | Closing slide |

### Section Colors

| Section | Color | Slides |
|---------|-------|--------|
| 1 | Blue (#1e40af) | AI as Co-Worker |
| 2 | Amber (#92400e) | Management Mismatch |
| 3 | Green (#065f46) | Designing Hybrid Workforce |

## Conversion Pipeline

```
┌─────────────────┐
│  content/*.md   │  ← Edit these files
└────────┬────────┘
         │ 1. Parse markdown + frontmatter
         ▼
┌─────────────────┐
│  slides/*.html  │  ← Generated HTML
└────────┬────────┘
         │ 2. node convert.js
         ▼
┌─────────────────┐
│  .pptx file     │  ← PowerPoint output
└────────┬────────┘
         │ 3. soffice --convert-to pdf
         ▼
┌─────────────────┐
│  .pdf file      │  ← PDF output
└─────────────────┘
```

## Commands

### Full Build (Manual)

```bash
# 1. Generate HTML from markdown (TODO: automate)
# 2. Convert HTML to PPTX
cd "/home/vinay/workspace/hybrid work force"
node convert.js

# 3. Convert PPTX to PDF
soffice --headless --convert-to pdf hybrid-workforce.pptx
```

### Quick PDF Preview

```bash
soffice --headless --convert-to pdf hybrid-workforce.pptx
```

## Adding a New Slide

1. **Create markdown file** in `content/`:
   ```bash
   # Example: Add slide between 02 and 03
   touch content/02.1-my-new-slide.md
   ```

2. **Add content** with frontmatter:
   ```markdown
   ---
   slide: 2.1
   section: 1
   template: quote
   ---

   # My New Slide Title

   > Key message here

   *Supporting tagline*
   ```

3. **Generate HTML** (create corresponding slide HTML)

4. **Rebuild** PPTX and PDF

## Editing Existing Slides

1. Edit the markdown file in `content/`
2. Regenerate the corresponding HTML in `slides/`
3. Run `node convert.js`
4. Run `soffice --headless --convert-to pdf hybrid-workforce.pptx`

## Tips

- Keep quotes short (1-2 lines)
- Maximum 3-4 bullet points per slide
- Use `*italics*` for taglines/highlights
- Section number determines color scheme automatically
