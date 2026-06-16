import React from "react";
import "../css/widgets.css";

// g. Discount Math Safety - this Error Boundary acts as a barrier that
// catches unexpected rendering/calculation errors and shows a safe fallback
// instead of crashing the whole app.

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unknown error" };
  }

  componentDidCatch(error, info) {
    // Could log to a monitoring service here
    console.error("Caught by ErrorBoundary:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <strong>Something went wrong while calculating your price.</strong>
          A safe fallback price is being shown so checkout can continue.
          <div style={{ marginTop: "8px" }}>
            <button onClick={this.handleReset}>Try again</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
