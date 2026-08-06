import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Surface the real error in the console so it's easy to find with F12.
    console.error("Portfolio crashed while rendering:", error, info?.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0b0e11",
            color: "#e7e5df",
            fontFamily: "monospace",
            padding: "32px",
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <h1 style={{ color: "#e8a33d", fontSize: "1.3rem", marginBottom: 16 }}>
              Something broke while rendering the page
            </h1>
            <p style={{ color: "#8a8f98", marginBottom: 16, lineHeight: 1.6 }}>
              Open the browser console (F12 → Console tab) to see the full error.
              The message below is the short version:
            </p>
            <pre
              style={{
                background: "#12161b",
                border: "1px solid #1c2228",
                borderRadius: 8,
                padding: 16,
                whiteSpace: "pre-wrap",
                fontSize: "0.85rem",
                color: "#e7e5df",
              }}
            >
              {String(this.state.error?.message || this.state.error)}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
