# MedStar Care · Follow-ups (Needs attention)

A static prototype of the Follow-ups "Needs attention" screen. It uses plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Files

- `index.html` — page layout: sidebar, top bar, page header, tabs and the table shell
- `styles.css` — all styles. The layout rules are under "Only the table area scrolls".
- `app.js` — sample data, the suggested-next-action rules and table rendering

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Scrolling behaviour

- The page itself never scrolls (`body` and `.app` are fixed to the viewport height).
- The sidebar, top bar, page header and tabs stay in place.
- Only `.scroll` (inside `.card`) scrolls. The table header row is `position: sticky; top: 0`, so it stays visible while the patient rows scroll.

## Rules built in

- Follow-ups shows only Booked and Arrived appointments. Changing a row to Completed, Cancelled, Rescheduled or No-show removes it, and a group with no rows left is hidden.
- Suggested next action:
  - Arrived → Update appointment status
  - A past appointment, a confirmation, or a cancel or reschedule request → Update appointment status
  - Not contacted → Call patient if it starts within 3 hours, otherwise Send WhatsApp reminder
  - Already contacted → Call patient
- "Starts in…" turns red within 60 minutes of the start time.

## Deploy

Drag the folder into Vercel or Netlify, or push it to a Git repository and import it there. No build settings are needed.

## Using it with Claude Code

Open this folder in Claude Code and ask for the next step, for example: "Convert this to React + Vite with components for the sidebar, tabs and table" or "Add the Today's appointments tab using the same table".
