One-line: the brand's action control — gold for the single affirmative action on a view, navy/outline/ghost for everything else, inverse for navy fields.

```jsx
<Button variant="primary" size="lg">Submit a nomination</Button>
<Button variant="outline">Read the criteria</Button>
<Button variant="inverse" as="a" href="#">View the class</Button>
```

Variants: `primary` (gold fill, ink text), `navy` (dark fill, cream text), `outline`,
`ghost`, `inverse` (for use on navy). Sizes `sm | md | lg`. Labels are sentence case and
verb-first. Hover changes color rather than opacity; press translates 1px down.
