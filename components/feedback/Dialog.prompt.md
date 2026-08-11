One-line: modal for confirmations and short forms; scrim click closes.

```jsx
<Dialog open={open} eyebrow="Nomination" title="Submit for review?" onClose={close}
  footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button>Submit</Button></>}>
  Once submitted, the citation is locked for the review cycle.
</Dialog>
```
