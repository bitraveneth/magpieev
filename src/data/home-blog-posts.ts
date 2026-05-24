export const HOME_BLOG_POSTS = [
  {
    slug: "byd-seal-06-review",
    image: "/images/vehicles/byd-seal06.jpg",
    key: "post1",
  },
  {
    slug: "zeekr-001-export-review",
    image: "/images/vehicles/byd-han.jpg",
    key: "post2",
  },
  {
    slug: "lynk-co-900-phev-review",
    image: "/images/vehicles/lynk-900.jpg",
    key: "post3",
  },
] as const;

export type HomeBlogPostSlug = (typeof HOME_BLOG_POSTS)[number]["slug"];

export function getBlogPost(slug: string) {
  return HOME_BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogSlugs() {
  return HOME_BLOG_POSTS.map((post) => post.slug);
}
