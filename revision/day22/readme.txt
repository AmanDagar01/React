Day 22 – Error Boundaries and Robust UI (React)
Today's lesson focuses on making React applications more reliable by preventing a rendering error in one component from crashing the entire application.

Let's understand the concepts, implement them, and prepare for interview questions.

1. Detailed Theory
What is an Error Boundary?
An Error Boundary is a React class component that catches JavaScript errors in its child component tree during:

Rendering.

Lifecycle methods.

Constructors of descendant class components.

When an error occurs, the boundary can display fallback UI instead of allowing the affected part of the application to crash.

Without an error boundary:

A component throws an error during rendering.

React cannot render that component tree successfully.

The affected application UI may disappear.

With an error boundary:

The error is caught.

The boundary switches to fallback UI.

Other independent parts of the interface can continue working.


Why Are Error Boundaries Class Components?
The standard React Error Boundary API uses two class lifecycle methods:

static getDerivedStateFromError(error) – updates state to display fallback UI.

componentDidCatch(error, info) – captures error information for logging.

React does not provide an equivalent built-in function-component lifecycle API for defining error boundaries.


#########################################################
Where Should We Place Error Boundaries?
Consider a dashboard containing:

Header

Sidebar

Revenue Widget

User Widget

Analytics Widget

###########################################################33

2. Worked Code Example
Step 1: Create ErrorBoundary.jsx

jsx

import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, info) {
    console.error("UI Error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <h3>Something went wrong!</h3>
          <p>This section could not be displayed.</p>
          <button
            onClick={() =>
              this.setState({ hasError: false })
            }
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
Step 2: Create DashboardWidget.jsx

jsx

import React from "react";

function DashboardWidget() {
  return (
    <div>
      <h2>Dashboard Widget</h2>
      <p>Revenue: ₹50,000</p>
    </div>
  );
}

export default DashboardWidget;
Step 3: Wrap the Widget

jsx

import ErrorBoundary from "./ErrorBoundary";
import DashboardWidget from "./DashboardWidget";

function App() {
  return (
    <div>
      <h1>My Dashboard</h1>

      <ErrorBoundary>
        <DashboardWidget />
      </ErrorBoundary>

    </div>
  );
}

export default App;
Step 4: Create a Component That Intentionally Throws

jsx

import React from "react";

function BuggyComponent() {
  throw new Error("Intentional rendering error!");

  return <h2>This will never render</h2>;
}

export default BuggyComponent;
Now test it:


jsx

<ErrorBoundary>
  <BuggyComponent />
</ErrorBoundary>
Expected output:

Something went wrong!

This section could not be displayed.


##############################################################

5. Interview Questions and Answers
Q1. What is an Error Boundary?
An Error Boundary is a React class component that catches rendering-related errors in its descendant component tree and displays fallback UI instead of allowing the affected UI to crash.

Q2. Why are Error Boundaries class components?
The standard React API relies on class lifecycle methods:

getDerivedStateFromError()

componentDidCatch()

There is no built-in function-component equivalent for implementing an error boundary.

Q3. How do you handle asynchronous errors?
Use try...catch with async/await, handle rejected promises, and update component state to display an error message.

If necessary, pass the stored error to an error boundary by throwing it during rendering.

Q4. What is the difference between getDerivedStateFromError and componentDidCatch?
Method

Purpose

getDerivedStateFromError()

Updates state to show fallback UI

componentDidCatch()

Logs error details and component stack

Q5. Can an Error Boundary catch errors in another Error Boundary?
A boundary cannot catch errors thrown by itself. However, an ancestor error boundary can catch errors thrown by a descendant boundary.

Q6. How do you recover from an Error Boundary?
You can reset its error state, remount its children, or navigate to a safe route. For real applications, retrying should also reset any failed data-fetching or component state.

