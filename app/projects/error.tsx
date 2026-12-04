
"use client";

type Props = {
  error: Error & { digest?: string };
};

export default function ErrorPage({ error }: Props) {
  function retry() {
    window.location.reload();
  }

  return (
    <main>
      <h1>Oops! Something Went Wrong.</h1>

      <p>We could not load your project.</p>

      <p>{error.message}</p>

      <button onClick={retry}>
        Try Again
      </button>
    </main>
  );
}
