import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import appConfig, { site } from '@/config.json'
import { getAllCategories, getAllTags, getSortedPosts } from '@/utils/content'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts()
  const tags = await getAllTags()
  const categories = await getAllCategories()
  const specs = await getCollection('spec')

  const paths = new Set<string>(['/', '/archives/', '/tags/'])

  const totalPage = Math.max(1, Math.ceil(posts.length / appConfig.posts.perPage))
  for (let page = 2; page <= totalPage; page++) {
    paths.add(`/page/${page}/`)
  }

  for (const spec of specs) {
    paths.add(`/${spec.slug}/`)
  }

  for (const tag of tags) {
    paths.add(`/tags/${tag.slug}/`)
  }

  for (const category of categories) {
    paths.add(`/categories/${category.slug}/`)
  }

  for (const post of posts) {
    paths.add(`/posts/${post.slug}/`)
  }

  const urls = Array.from(paths)
    .map((path) => `  <url><loc>${escapeXml(new URL(path, site.url).href)}</loc></url>`)
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
