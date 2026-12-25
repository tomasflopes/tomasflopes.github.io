export default function NotFound() {
  return (
    <main className="wrap not-found">
      <p className="contact-kicker">404</p>
      <h1>Nothing here.</h1>
      <p className="lede">
        That page doesn&rsquo;t exist, or it did on the old version of this
        site.
      </p>
      <a className="inline" href="/">
        Back to the homepage
      </a>
    </main>
  );
}
