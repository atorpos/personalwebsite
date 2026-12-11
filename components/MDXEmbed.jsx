/**
 * A page of its own (an animated diagram, a demo…) inside a post, in a frame with the page's
 * proportions, e.g. <Embed src="/diagrams/three-products-one-backend/index.html" title="…"
 * width={1080} height={1350} />. Its scripts and styles stay inside the frame, and it only loads
 * when the reader scrolls near it. A link under it opens it on its own, full screen.
 */
const MDXEmbed = ({ src, title, width = 16, height = 9, caption }) => (
  <figure className="not-prose mx-auto my-8 w-full">
    <iframe
      src={src}
      title={title}
      loading="lazy"
      scrolling="no"
      className="block w-full overflow-hidden rounded-lg border-0 bg-white"
      style={{ aspectRatio: `${width} / ${height}` }}
    />
    <figcaption className="mt-3 text-center text-sm text-omega-400">
      {caption && <>{caption} · </>}
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="text-omega-300 underline hover:text-white"
      >
        Open full screen
      </a>
    </figcaption>
  </figure>
)

export default MDXEmbed
