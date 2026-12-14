Day 18 – React and Browser Storage: localStorage and sessionStorage
Let's turn today's lesson into a practical React learning session with explanations, working code, hands-on exercises, and interview preparation.

1. Detailed theory
What is browser storage?
Browser storage allows a web application to save data in the user's browser instead of losing it when a page refreshes.

There are two commonly used storage mechanisms:

1. localStorage

Persistent storage
Data remains even after closing and reopening the browser.

Data is available to pages from the same origin.

Data stays until manually deleted or cleared by the application.

Useful for theme preferences and non-sensitive settings.

2. sessionStorage

Tab-scoped storage
Data survives page refreshes.

Data is scoped to a browser tab's page session.

Normally cleared when that tab or window session ends.

Useful for temporary form data and tab-specific UI state.



How to save data
Both storage mechanisms store values as strings.

Saving a string:


javascript
localStorage.setItem("username", "John");
Reading a value:


javascript
const username = localStorage.getItem("username");

console.log(username);
Removing a particular value:


javascript
localStorage.removeItem("username");
Removing all values for the origin:


javascript
localStorage.clear();
How to store JavaScript objects
JavaScript objects cannot be stored directly as objects.

We use:

JSON.stringify() – Converts JavaScript objects into JSON strings.

JSON.parse() – Converts JSON strings back into JavaScript values.




4. Security: Why should we not store secrets?
This is an important interview topic.

Avoid storing:

Authentication tokens that grant account access.

Passwords.

Sensitive personal information.

Private API credentials.

Why?

JavaScript running on the same origin can read localStorage.

Cross-site scripting (XSS) vulnerabilities can expose stored data.

Browser extensions and users with access to browser storage may inspect it.

Browser storage does not provide encryption or secure access controls by itself.

For authentication, consider secure server-managed sessions using appropriately configured HttpOnly, Secure, and SameSite cookies.




6. Interview questions and answers
Q1. How do you persist React state across page refreshes?

Answer: I use browser storage such as localStorage. I initialize React state from saved data using lazy initialization and synchronize state changes to storage using useEffect.

Q2. Why do we use JSON.stringify() and JSON.parse()?

Answer:

JSON.stringify() converts JavaScript objects into JSON strings.

JSON.parse() converts JSON strings back into JavaScript objects.

Q3. What are the security limitations of browser storage?

Answer: Browser storage is accessible to JavaScript running on the same origin. Therefore, XSS attacks can expose stored information. It should not be used to store sensitive secrets or authentication credentials without careful security consideration.

Q4. What happens if localStorage contains invalid JSON?

Answer: JSON.parse() throws a SyntaxError. We should use try/catch to prevent the application from crashing and provide a safe fallback value.

Q5. Why do we use useEffect for storage synchronization?

Answer: useEffect lets us synchronize React state with an external system such as browser storage after rendering.