// Utility for Zaayka Hidden Admin Portal Authentication and Routing

export const ADMIN_BASE_ROUTE = '/zaayka-control-786';

export function isZaaykaAdminAuthenticated() {
  try {
    return sessionStorage.getItem('isZaaykaAdmin') === 'true';
  } catch (e) {
    return false;
  }
}

export function performZaaykaAdminLogout(onNavigate) {
  try {
    sessionStorage.removeItem('isZaaykaAdmin');
    sessionStorage.removeItem('zaaykaAdminUser');
  } catch (e) {}
  if (onNavigate) {
    onNavigate('/');
  } else {
    window.location.hash = '/';
  }
}
