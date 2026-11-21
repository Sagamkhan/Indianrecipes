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
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#FDF8F2',
          color: '#1F2937',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: 'Poppins, system-ui, sans-serif',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '520px',
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '32px 24px',
            boxShadow: '0 20px 25px -5px rgba(249, 115, 22, 0.1)',
            border: '1px solid #F3E5D8'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🍲</div>
            <h1 style={{ fontSize: '20px', fontWeight: 900, color: '#C2410C', marginBottom: '8px' }}>
              Something went wrong loading Zaayka
            </h1>
            <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '20px', lineHeight: 1.5 }}>
              A temporary issue occurred while rendering this view. Tap below to reload the homepage.
            </p>
            {this.state.error && (
              <div style={{
                textAlign: 'left',
                backgroundColor: '#FFF7ED',
                color: '#9A3412',
                padding: '12px',
                borderRadius: '12px',
                fontSize: '11px',
                fontFamily: 'monospace',
                overflowX: 'auto',
                marginBottom: '20px',
                border: '1px solid #FFEDD5',
                maxHeight: '140px'
              }}>
                {this.state.error.toString()}
              </div>
            )}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  window.location.hash = '/';
                  window.location.reload();
                }}
                style={{
                  backgroundColor: '#F97316',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '12px 24px',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)'
                }}
              >
                Reload Zaayka Home
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem('zaayka_dark_mode');
                  } catch (_) {}
                  window.location.hash = '/';
                  window.location.reload();
                }}
                style={{
                  backgroundColor: '#FCEEE3',
                  color: '#C2410C',
                  border: '1px solid #F5DDD0',
                  borderRadius: '9999px',
                  padding: '12px 20px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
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
