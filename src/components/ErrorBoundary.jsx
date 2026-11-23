import React from 'react';

/**
 * Safety ErrorBoundary component for Zaayka (zaayka.in)
 * Catches any JavaScript runtime error in the child component tree,
 * logs the error, and displays a user-friendly recovery card with a Reload button
 * instead of a blank white/cream screen.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Zaayka ErrorBoundary caught a runtime error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDF8F2] text-[#1F2937] flex flex-col items-center justify-center p-6 font-sans text-center">
          <div className="max-w-[520px] w-full bg-white rounded-3xl p-8 shadow-lg border border-[#F3E5D8]">
            <div className="text-5xl mb-3">🍲</div>
            <h1 className="text-xl font-black text-[#C2410C] mb-2">
              Something went wrong loading Zaayka
            </h1>
            <p className="text-xs text-neutral-500 mb-5 leading-relaxed">
              A temporary issue occurred while rendering this view. Tap below to reload the homepage.
            </p>
            {this.state.error && (
              <div className="text-left bg-orange-50 text-orange-800 p-3 rounded-xl text-xs font-mono overflow-x-auto mb-5 border border-orange-200 max-h-36">
                {this.state.error.toString()}
              </div>
            )}
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                type="button"
                onClick={async () => {
                  try {
                    if ('caches' in window) {
                      const keys = await caches.keys();
                      await Promise.all(keys.map(k => caches.delete(k)));
                    }
                  } catch (_) {}
                  window.location.href = '/';
                }}
                className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full px-6 py-3 text-xs font-bold shadow-md cursor-pointer min-h-[48px] inline-flex items-center"
              >
                Reload Zaayka Home
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    if ('caches' in window) {
                      const keys = await caches.keys();
                      await Promise.all(keys.map(k => caches.delete(k)));
                    }
                    if ('serviceWorker' in navigator) {
                      const regs = await navigator.serviceWorker.getRegistrations();
                      await Promise.all(regs.map(r => r.unregister()));
                    }
                    localStorage.removeItem('zaayka_dark_mode');
                  } catch (_) {}
                  window.location.href = '/';
                }}
                className="bg-[#FCEEE3] text-[#C2410C] border border-[#F5DDD0] rounded-full px-5 py-3 text-xs font-semibold cursor-pointer min-h-[48px] inline-flex items-center"
              >
                Reset & Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
