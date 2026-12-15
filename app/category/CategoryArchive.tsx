export type CategoryPost = {
  title: string;
  excerpt: string;
  href: string;
  img: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Category archive template, cloned from the live plain theme archive
 * (hello-elementor .site-main/.page-content/.post): blue linked H2 title,
 * wide photo, grey excerpt. No hero/pill/sidebar/pagination/CTA on live.
 */
export default function CategoryArchive({ posts }: { posts: CategoryPost[] }) {
  return (
    <div className="catx-main">
      <div className="catx-content">
        {posts.map((post, i) => (
          <article className="catx-post" key={post.href}>
            <h2 className="catx-title">
              <a href={post.href}>{post.title}</a>
            </h2>
            <a href={post.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="catx-img"
                src={post.img}
                alt={post.alt}
                width={post.width}
                height={post.height}
                decoding="async"
                loading={i === 0 ? "eager" : "lazy"}
              />
            </a>
            <p className="catx-excerpt">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
