# Assignment 2 — Performance Optimization (5000 items)

Renders a list of 5000 items with a search/filter box, kept smooth using
memoization and list virtualization.

## How to run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Folder structure

```
src/
  components/
    SearchableList.jsx   <- search box + the list, main logic lives here
    SearchableList.css
    ListRow.jsx           <- one row of the list, wrapped in React.memo
    ListRow.css (inline in SearchableList.css)
  data/
    generateItems.js      <- creates the 5000 fake items
  hooks/
    useDebouncedValue.js  <- custom hook, delays fast typing
  App.jsx
  main.jsx
```

## The performance problem, and how each technique fixes it

**Problem 1: Typing in search re-filters 5000 items on every keystroke.**
→ Fixed with **debouncing** (`useDebouncedValue.js`). The filter only runs
250ms after the user stops typing, not on every single key press.

**Problem 2: Re-filtering the array on every render, even when the search
term hasn't changed.**
→ Fixed with **`useMemo`** in `SearchableList.jsx`. `filteredItems` is only
recalculated when `debouncedSearchTerm` actually changes.

**Problem 3: Rendering all 5000 rows to the DOM at once is slow, even if
filtering itself is fast.**
→ Fixed with **list virtualization** (`react-window`'s `<List>`). It only
renders the rows currently visible in the scroll area (plus a small buffer),
so the DOM only ever holds a few dozen row elements — not 5000.

**Problem 4: Every re-render of the parent could re-render every row.**
→ Fixed with **`React.memo`** on `ListRow.jsx`. A row only re-renders if its
own props actually changed.

**Problem 5: Passing a brand-new function/object to children on every render
defeats memoization.**
→ Fixed with **`useCallback`** for the search input's change handler, and
`useMemo` for the `rowProps` object passed to the virtualized list — both
keep a stable reference across renders.

## How to explain the flow in an interview

1. `generateItems(5000)` builds the fake dataset once, outside the component
   (`ALL_ITEMS`), so it's never regenerated on re-render.
2. User types → `searchTerm` state updates immediately (input stays responsive).
3. `useDebouncedValue` waits 250ms of no typing → updates `debouncedSearchTerm`.
4. `useMemo` recalculates `filteredItems` only when `debouncedSearchTerm` changes.
5. `react-window`'s `<List>` only renders the rows currently on screen, using
   `filteredItems` as the data source.
6. Each visible row is a memoized `<ListRow>`, so unrelated re-renders don't
   touch rows whose data hasn't changed.

## Real API endpoints (per the assignment brief)

The assignment brief also lists these free endpoints, useful if you want to
swap the local `generateItems()` data for real API data:

- `GET https://dummyjson.com/products?limit=100`
- `GET https://dummyjson.com/products?limit=50&skip=0` (pagination)
- `GET https://dummyjson.com/products/search?q=phone` (search)

This project uses locally generated data instead, so the list is always
exactly 5000 items for testing performance — but swapping in a `fetch()`
call inside `src/data/generateItems.js` (or a `useEffect` in
`SearchableList.jsx`) would plug real data in with the same rendering logic.
