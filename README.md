# Classbook — Student Information Web Application

This React JS practice project records a name, student ID and course for each student. You can view the roster, delete one entry or clear the whole list. The records live in memory and disappear when the page reloads or closes. Use fictional data for demonstrations.

## Run locally

Install Node.js 22 or 24 with npm. Open a terminal in the project folder and run

```sh
npm install
npm run dev
```

Visit [the local app](http://127.0.0.1:5173/) and keep the terminal open. Press Ctrl+C to stop. To create a static copy, run `npm run build` and open `dist/index.html`. esbuild bundles React, JSX and CSS into the dist folder.

## Demonstration

1. Start with an empty directory. Enter Ana Cruz, A-001 and Computer Science, then select **Add student**.
2. Try another record with ID a-001. Show that the app rejects the duplicate. Empty and whitespace-only values are rejected too.
3. Change the ID to A-002 and add the second student. The directory count should be two.
4. Delete the first entry. Only the second should remain.
5. Select **Clear all** and cancel. Verify the student remains. Repeat and confirm to return to an empty directory.

## Explain the code

- In `src/main.jsx`, App holds the students array in React state with `useState`. It passes data and callback functions to child components through props.
- StudentForm handles form submission, prevents page reload, trims the fields and checks for a matching ID. IDs are strings so leading zeros survive.
- StudentDirectory uses JSX and `map` to show each student with a unique key. Clicking Delete calls the parent function, which uses `filter` to keep the other students.
- Adding creates a new array with the spread operator. Clearing replaces the array with an empty one after confirmation. React renders the updated list after each state change.
- `src/style.css` uses a two-column grid that stacks on phones. `public/index.html` contains the root element where React mounts the app.
