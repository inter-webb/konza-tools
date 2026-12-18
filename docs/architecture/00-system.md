# How Konza works

```
Phone browser                                   Server
┌───────────────────────────────────┐
│ Next.js pages (all static)        │
│ Tool: choose file → work in       │   only for jobs a browser cannot do
│ memory → download                 │ ─────────────────────────────▶ Go API (no database)
└───────────────────────────────────┘                                 │
                                                                      └─▶ payment provider
```

## Data

| Where          | What may go there                                            | Gone when          |
| -------------- | ------------------------------------------------------------ | ------------------ |
| Memory         | Files, form input, results                                   | The page closes    |
| `localStorage` | Small details the user would retype, such as a business name | The user clears it |
| Server         | Nothing                                                      | Never stored       |

There are no accounts, sessions or cookies, and no database. PostgreSQL was in the first plan and
was dropped on 2026-12-18, because there is nothing to store. Add one only if a feature cannot work
without it.

Free object URLs (`URL.revokeObjectURL`) when a tool closes, and process files one at a time: phones
run out of memory quickly.

## Backend

Go with Fiber, in layers: `routes/` registers paths, `handlers/` deals with HTTP. Business logic
will go in `services/` when there is some. Today it only answers `GET /health`.

## Payment (not built)

The plan: the user runs the tool, pays with mobile money, then downloads. The Go API starts the
charge and asks the provider whether it was paid. The provider keeps the payment record, so Konza
does not need to.

To decide before building:

1. **Which provider,** and whether it lets us check a payment by reference without storing anything
   ourselves.
2. **What happens when the phone closes the tab.** The user may leave the browser to approve the
   payment, and cheap phones then often drop the page, along with the file. Someone could pay and
   lose the result. One option is to take payment first and keep only the payment reference in
   `localStorage`, so the paid use is still there when the user comes back and picks the file again.
3. **How strict the lock is.** The result is made on the user's own device, so a technical person
   can skip payment. Stopping that means uploading files, which breaks the "keep nothing" promise.
   Accepting it is the simple choice.
