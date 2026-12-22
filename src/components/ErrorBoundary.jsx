import React from 'react';
import { captureError } from '../utils/monitoring';

/**
 * Safety ErrorBoundary component for Zaayka (zaayka.in)
 * Catches any JavaScript runtime error in the child component tree,
 * logs the error, automatically recovers from stale Vite chunk failures,
 * and displays a user-friendly recovery card with a Reload button
 * instead of a blank screen.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null,
      isChunkError: false 
    };
  }

  static getDerivedStateFromError(error) {
    const msg = error?.message || '';
    const isChunkError =
      error?.name === 'ChunkLoadError' ||
      /failed to fetch dynamically imported module/i.test(msg) ||
      /loading chunk/i.test(msg) ||
      /failed to load module script/i.test(msg) ||
      /error loading dynamically imported module/i.test(msg);

    return { 
      hasError: true, 
      error,
      isChunkError 
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Zaayka ErrorBoundary caught a runtime error:', error, errorInfo);
    captureError(error, { type: 'react.errorBoundary', componentStack: errorInfo?.componentStack?.slice(0, 1000) });
    this.setState({ errorInfo });

    const msg = error?.message || '';
    const isChunkError =
      error?.name === 'ChunkLoadError' ||
      /failed to fetch dynamically imported module/i.test(msg) ||
      /loading chunk/i.test(msg) ||
      /failed to load module script/i.test(msg) ||
      /error loading dynamically imported module/i.test(msg);

    // Auto-recovery: If it's a chunk error from a fresh deployment, auto-refresh once
    if (isChunkError && typeof window !== 'undefined') {
      const alreadyRefreshed = window.sessionStorage.getItem('zaayka_eb_chunk_retry') === 'true';
      if (!alreadyRefreshed) {
        window.sessionStorage.setItem('zaayka_eb_chunk_retry', 'true');
        try {
          if ('caches' in window) {
            caches.keys().then((keys) => {
              Promise.all(keys.map((k) => caches.delete(k))).then(() => {
                window.location.reload();
              });
            });
            return;
          }
        } catch (_) {}
        window.location.reload();
      }
    }
  }

  handleHardRefresh = async () => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      sessionStorage.removeItem('zaayka_eb_chunk_retry');
      sessionStorage.removeItem('zaayka_chunk_retry');
    } catch (_) {}
    window.location.href = window.location.pathname || '/';
  };

  render() {
    if (this.state.hasError) {
      const isChunk = this.state.isChunkError;

      return (
        <div className="min-h-screen bg-[#FDF8F2] text-[#1F2937] flex flex-col items-center justify-center p-6 font-sans text-center">
          <div className="max-w-[520px] w-full bg-white rounded-3xl p-8 shadow-lg border border-[#F3E5D8]">
            <div className="text-5xl mb-3">{isChunk ? '🔄' : '🍲'}</div>
            <h1 className="text-xl font-black text-[#C2410C] mb-2">
              {isChunk ? 'New Version Available!' : 'Something went wrong loading Zaayka'}
            </h1>
            <p className="text-xs text-neutral-600 mb-5 leading-relaxed">
              {isChunk
                ? 'Zaayka has just been updated with new recipes and performance improvements. Click below to load the latest version.'
                : 'A temporary issue occurred while rendering this view. Tap below to reload the page or return home.'}
            </p>

            {this.state.error && !isChunk && (
              <div className="text-left bg-orange-50 text-orange-800 p-3 rounded-xl text-xs font-mono overflow-x-auto mb-5 border border-orange-200 max-h-36">
                {this.state.error.toString()}
              </div>
            )}

            <div className="flex gap-3 justify-center flex-wrap">
              <button
                type="button"
                onClick={this.handleHardRefresh}
                className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full px-6 py-3 text-xs font-bold shadow-md cursor-pointer min-h-[48px] inline-flex items-center transition active:scale-95"
              >
                {isChunk ? 'Update & Refresh Page' : 'Reload Zaayka Home'}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/';
                }}
                className="bg-[#FCEEE3] text-[#C2410C] border border-[#F5DDD0] rounded-full px-5 py-3 text-xs font-semibold cursor-pointer min-h-[48px] inline-flex items-center transition active:scale-95"
              >
                Go to Homepage
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
