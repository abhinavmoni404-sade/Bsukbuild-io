import React from 'react';
import { RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let readable = 'An unexpected error occurred while rendering this section.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string' && parsed.error.length <= 240) {
        readable = 'A data request could not be completed. Please try again or reload the page.';
      }
    } catch {
      if (error.message && !error.message.trim().startsWith('{') && error.message.length <= 180) {
        readable = 'An unexpected error interrupted this view. Please reload the page to continue.';
      }
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-6 py-24">
          <div className="max-w-lg w-full border border-[#D5E6F9] rounded-xl p-8 bg-[#F7FAFE]">
            <p className="text-xs font-semibold tracking-wider text-[#1677DF] uppercase mb-2">
              Unable to Display Page
            </p>
            <h1 className="text-2xl font-bold text-[#0A1E38] mb-3">
              Something interrupted this view.
            </h1>
            <p className="text-sm text-[#334E6F] leading-relaxed mb-6 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
