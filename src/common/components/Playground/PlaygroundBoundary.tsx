import { Component, type ReactNode } from 'react'

export default class PlaygroundBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <p role="alert">The playground could not load. Your example is still available above. Check your connection and reload the page to retry.</p>
    }
    return this.props.children
  }
}
