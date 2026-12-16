Day 19 – Async JavaScript for React: Promises and async/await


JavaScript normally executes code line by line. However, some operations take time:

Fetching data from an API.
Reading files.
Communicating with a server.
Waiting for a timer.
Loading external resources.

Instead of waiting for these operations to finish before doing anything else, JavaScript can handle them asynchronously.


Promise basics. A Promise represents a value that may be available now, later, or never because of failure. It can be pending, fulfilled, or rejected.

async and await. An async function always returns a Promise. await pauses that async function until the awaited Promise settles; it does not block the browser's main thread.


##############

Instead of chaining multiple .then() methods, you can write asynchronous code that looks more like normal JavaScript.

Without async/await:
javascript
function getUsers() {
  return fetch("/api/users")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.log(error));
}


With async/await:
javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");
    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

Remember:

An async function always returns a Promise.
await waits for a Promise to settle before continuing that async function.
await does not block the browser's main thread.
Use try/catch for error handling.


#####################################################

Promise.all vs Promise.allSettled
Feature

Promise.all

Promise.allSettled

1. Runs concurrently

Yes

Yes

2. One task fails

Rejects

Continues collecting outcomes

3. Returns all outcomes

No

Yes

4. Best for

All results required

Every result matters

######################################

Important: Promise.all rejects if any one of its Promises rejects.
It is useful when all results are required.

#######################################

async function loadDashboard() {
  try {
    const [profileResponse, ordersResponse] =
      await Promise.all([
        fetch("/api/profile"),
        fetch("/api/orders")
      ]);

    if (!profileResponse.ok || !ordersResponse.ok) {
      throw new Error("Dashboard request failed");
    }

    const [profile, orders] = await Promise.all([
      profileResponse.json(),
      ordersResponse.json()
    ]);

    return { profile, orders };

  } catch (error) {
    console.error(error);
    throw error;
  }
}


One important detail: fetch() does not automatically reject for HTTP errors such as 404 or 500. That's why we check response.ok.


##########################################################3

then()

Handles success

catch()

Handles errors

finally()

Always executes at settlement

Promise.all()

Waits for all; rejects if one rejects

Promise.allSettled()

Waits for all, regardless of outcome

Promise.race()

First settled Promise wins

Promise.any()

First fulfilled Promise wins

##########################################################################