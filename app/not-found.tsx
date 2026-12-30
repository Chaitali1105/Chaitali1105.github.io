import Link from "next/link";
export default function NotFound(){return <main className="not-found"><span className="mono accent">ERROR 404</span><h1>Page not found.</h1><p>The route you requested does not exist.</p><Link href="/" className="button primary">Return home</Link></main>}
