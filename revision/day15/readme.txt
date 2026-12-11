10. Interview questions and answers
Q1. Explain reconciliation in React.
Answer:

Reconciliation is the process React uses to compare the previous and next element trees. Based on element types, positions, and keys, React determines which components and DOM elements can be reused, updated, removed, or created.

Q2. What is component identity?
Answer:

Component identity is how React determines whether a component in the new render represents the same component instance as before.

Identity helps React decide whether to preserve the component's local state or create a new instance.

Q3. How do keys affect state preservation?
Answer:

Keys help React identify elements among siblings. When a component retains the same key and type in the same position among its siblings, React can preserve its state. When the key changes, React treats it as a new component identity and resets its local state.

Q4. Does rendering mean the entire DOM is recreated?
Answer:

No. Rendering means React calculates the next UI description. During reconciliation, React determines the necessary changes and applies them during the commit phase.

Q5. Why should we avoid random keys?
Answer:

Random keys change on every render. React then treats list items as new components, causing unnecessary unmounting and mounting, losing local state, and potentially hurting performance.

Bad:


jsx
<Item key={Math.random()} />
Good:


jsx
<Item key={item.id} />
11. Common mistakes and best practices
Common mistake

Best practice

Thinking every render updates the DOM

Understand render and commit separately

Thinking child renders only when props change

Remember parent renders can trigger child renders

Using array indexes for dynamic lists

Prefer stable unique IDs

Using random keys

Use consistent keys

Thinking changing props always resets state

Understand component identity

Using useMemo to solve every performance issue

Understand component structure and rendering first

12. Final revision – Remember these concepts
Rendering
React calls a component to calculate the next UI.
Reconciliation
React compares the previous and next UI descriptions.
Commit
React applies necessary changes to the DOM.
Component Identity
Determines whether React preserves an existing component instance and its state.
Keys
Help React identify list items and control component identity.
Changing a key
Creates a new component identity and resets its local state.
One important interview statement to memorize:

"React rendering is the process of calculating the next UI, while reconciliation compares the previous and next element trees. React uses component type, position, and keys to determine whether to preserve component identity and state or create a new instance. Finally, during the commit phase, React applies only the necessary DOM changes."