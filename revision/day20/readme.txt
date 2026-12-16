Debounce vs Throttle
Feature

Debounce

Throttle

Execution

After events stop

At controlled intervals

Best for

Search

Scroll

Frequency

After inactivity

Limited frequency

Example

Search API

Scroll handler

UX

Wait for user pause

Continuous updates



##########################################3

Easy interview trick:

Debounce = Wait until the user stops.

Throttle = Execute at controlled intervals.


###############################################

Interview questions and answers
Q1. How would you debounce an API search?
I would create a custom debounce hook using useState, useEffect, and setTimeout.

Whenever the input changes, I would clear the previous timeout and schedule a new one. Once the user stops typing for 400ms, I would trigger the API request.

Q2. Where is throttling useful?
Throttling is useful for continuous events such as:

Scroll events.

Window resizing.

Mouse movement.

Drag-and-drop interactions.

It prevents excessive function execution.

Q3. How do you prevent stale search results?
I would use AbortController to cancel previous fetch requests. Alternatively, I could use a request ID or cleanup flag to ignore outdated responses.

Q4. Why use a custom debounce hook?
A custom hook makes the logic reusable across multiple components and keeps the component code clean.

Q5. Should we debounce the input state?
No. The input state should update immediately. Only expensive side effects, such as API calls, should be debounced.