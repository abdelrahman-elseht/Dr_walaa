# Source HTML Intake

Place the full design HTML at:

`source/full-design.html`

Rules:
- Do not paste the full HTML into prompts.
- Use `rg "section|id=|class=" source/full-design.html` to locate sections.
- Extract one section at a time.
- Do not copy base64 images into React components unless explicitly required.
- Preserve visible layout, spacing, section order, colors, typography, and mobile behavior.
