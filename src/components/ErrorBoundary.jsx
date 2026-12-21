import { Component } from "react";
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }
  render() {
    if (this.state.failed)
      return (
        <main className="container section">
          <h1>Couldn’t load the portfolio</h1>
          <button className="btn" onClick={() => location.reload()}>
            Reload page
          </button>
        </main>
      );
    return this.props.children;
  }
}
