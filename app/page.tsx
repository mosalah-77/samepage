import { cookies } from 'next/headers';
import { Portal } from '@/components/portal';
// The session cookie is HttpOnly, so only the server can tell a new visitor from a returning one.
// A new visitor gets the front page in the first HTML instead of a loading line that it then replaces.
export default async function Home() { return <Portal returning={(await cookies()).has('portal_session')} />; }
