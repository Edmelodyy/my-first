import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Hello, my name is Edmelonie Nava</h1>

      <p>
        I am a student learning programming.
        I enjoy learning how to create websites.
      </p>

      <Link href="/projects">
        See my projects
      </Link>
    </main>
  );
}
