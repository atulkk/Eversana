# Assignment 1 — User Registration Form

A simple React app with a registration form: validation, inline errors,
loading/success/error states, and a real API call.

## How to run

**1. Get a free reqres.in API key** (reqres.in now requires one on every
request — takes about 10 seconds, no card needed):
👉 https://reqres.in/signup

**2. Add the key to a `.env` file:**

```bash
cp .env.example .env
```

Then open `.env` and paste your key:

```
VITE_REQRES_API_KEY=your_actual_key_here
```

**3. Install and run:**

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

> If you forget step 1–2, the app won't crash — the form will just show a
> clear "Missing API key..." message when you submit, instead of a
> confusing network error. That's handled in `src/services/api.js`.

## Folder structure

```
src/
  components/
    RegistrationForm.jsx   <- the form UI + all form logic
    RegistrationForm.css   <- styling for the form
  services/
    api.js                 <- all fetch() calls live here
  utils/
    validation.js           <- validation rules, one function per field
  App.jsx                   <- renders <RegistrationForm />
  main.jsx                  <- React entry point (don't need to touch this)
```

Keeping things separated like this means:
- **validation.js** — pure functions, easy to test/reuse, no React inside them.
- **api.js** — the only file that knows about the network/API. If the API
  changes, you only edit this one file.
- **RegistrationForm.jsx** — only cares about the UI and wiring things together.

## How the form works (explain this flow)

1. **State** — `RegistrationForm.jsx` keeps 4 pieces of state:
   - `values` — what's typed in each input
   - `errors` — the error message under each field (empty string = no error)
   - `status` — `"idle" | "loading" | "success" | "error"`
   - `serverMessage` — the success/error text from the API

2. **Typing** — `handleChange` updates `values` on every keystroke, and
   clears that field's error as soon as the user edits it again.

3. **Submitting** — `handleSubmit`:
   - Runs `validateForm(values)` from `validation.js`
   - If there are any errors, it stops (form errors show inline, no API call)
   - If the form is valid, it sets `status` to `"loading"` and calls
     `registerUser()` from `api.js`
   - On success it shows a success message and clears the form
   - On failure it shows the error message returned by the API

## API used

`POST https://reqres.in/api/users` — registers a mock user and returns an
id. This is the free API given in the assignment brief.

## Notes

- Validation is all **client-side** (checked before the API call), which
  is what the assignment asks for.
- The form is fully **controlled** (React state drives every input value) —
  the standard React pattern for forms.
- Everything is **functional components + hooks** (`useState`), no classes.
