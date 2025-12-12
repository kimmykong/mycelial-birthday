export function isAuthenticated(cookies: any): boolean {
  return cookies.get('authenticated') === 'true';
}

export function setAuthenticated(cookies: any, value: boolean): void {
  if (value) {
    cookies.set('authenticated', 'true', {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30 // 30 days
    });
  } else {
    cookies.delete('authenticated', { path: '/' });
  }
}
