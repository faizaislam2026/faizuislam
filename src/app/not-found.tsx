import Link from "next/link";
export default function NotFound() {
  return (<main className="min-h-screen grid place-items-center text-center px-6">
    <div><p className="text-gold tracking-widest text-sm">404</p>
    <h1 className="serif text-4xl mt-3">Page not found</h1>
    <Link href="/" className="inline-block mt-8 border border-gold text-gold px-6 py-3 rounded-full hover:bg-gold hover:text-black transition">Back home</Link></div></main>);
}
