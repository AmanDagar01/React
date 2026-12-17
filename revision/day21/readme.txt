Day 21 – Performance: Profiling, Lazy Loading, and Code Splitting
Today's lesson focuses on making React applications faster by identifying performance bottlenecks and reducing the JavaScript required to load the initial screen.

1. Detailed Theory
A. Performance Profiling
Profiling means measuring your application's performance to identify slow components, unnecessary renders, and expensive operations.

Two important tools:

React DevTools Profiler: Identifies which React components render, how often they render, and how much time they take.

Chrome DevTools Performance: Helps identify long tasks, JavaScript execution time, network delays, and rendering bottlenecks.

Example:

Suppose your dashboard takes 5 seconds to become interactive. Profiling can help you determine whether the problem comes from:

Too many component renders.

Large JavaScript bundles.

Slow API requests.

Large images.

Expensive calculations.

Important: Measure first, optimize second.

B. Code Splitting
Code splitting divides your application's JavaScript into smaller bundles.

Instead of downloading all application code immediately, users download only the code needed for the current screen.

For example:

Without code splitting:

Home page code loads.

Reports page code loads.

Admin page code loads.

Settings page code loads.

With code splitting:

Home page loads first.

Reports code loads when the user visits Reports.

Admin code loads when the user visits Admin.

This reduces the initial JavaScript payload.


#############################################################3

C. React.lazy()
React provides React.lazy() to load components dynamically.

Example:


jsx
import React, { Suspense } from "react";

const ReportsPage = React.lazy(
  () => import("./ReportsPage")
);

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <ReportsPage />
    </Suspense>
  );
}

export default App;
How it works:

React.lazy() dynamically imports the component.

React waits for the import to resolve.

Suspense displays the fallback during loading.

Once loaded, React displays the actual component.

D. Suspense
Suspense displays fallback content while a lazy-loaded component is being downloaded.

Example:


jsx
<Suspense fallback={<h2>Loading...</h2>}>
  <ReportsPage />
</Suspense>
Possible fallbacks include:

Loading spinner.

Skeleton screen.

Loading message.

Progress indicator.

Remember Suspense does not itself perform code splitting. It provides the loading boundary for supported components and resources.


##################################################################

2. Worked Code Example
Let's build a React application that lazy-loads a Reports page.

App.jsx


jsx

import React, { Suspense, lazy } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

const ReportsPage = lazy(
  () => import("./ReportsPage")
);

function Home() {
  return <h1>Welcome to Dashboard</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/reports">Reports</Link>
      </nav>

      <Suspense
        fallback={<h2>Loading Reports Page...</h2>}
      >
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/reports"
            element={<ReportsPage />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
ReportsPage.jsx


jsx

function ReportsPage() {
  return (
    <div>
      <h1>Reports Dashboard</h1>
      <p>Your reports are ready.</p>
    </div>
  );
}

export default ReportsPage;
What happens?

Initially, the Home page loads.

ReportsPage is not required immediately.

When the user navigates to /reports, React loads its JavaScript chunk.

Suspense displays the loading message.

After downloading, ReportsPage renders.



####################################################################3

 Mentor Checkpoint – Answers
Q1. What problem does code splitting solve?

It reduces the amount of JavaScript loaded initially by splitting application code into smaller chunks that can be loaded when needed.

Q2. What does Suspense fallback display?

It displays temporary UI, such as a loading spinner or message, while a lazy component is loading.

Q3. Why should you profile before optimizing?

Because profiling identifies actual performance bottlenecks. Without measurement, we might optimize components that are not causing the problem.

5. Interview Questions and Answers
Q1. What is code splitting?
Code splitting is a technique for dividing a large JavaScript bundle into smaller chunks that can be loaded when required.

It improves initial loading performance.

Q2. How does React.lazy() work?
React.lazy() allows us to dynamically import a component.

It returns a lazy component that React loads when it is first rendered.

Example:


jsx
const Dashboard = React.lazy(
  () => import("./Dashboard")
);
It should be rendered inside a Suspense boundary.

Q3. How would you optimize a very large list?
I would:

Use list virtualization.

Render only visible items.

Avoid unnecessary component re-renders.

Use stable keys.

Avoid expensive calculations during rendering.

Profile scrolling and rendering performance.