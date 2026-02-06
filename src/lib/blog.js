import { blogPosts as mockPosts } from "../data/posts";

const WORDPRESS_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

/**
 * Fetches posts from WordPress REST API
 * Falls back to mock data if WordPress is not configured or fails
 */
export async function getPosts() {
    // If WordPress API URL is not configured, use mock data
    if (!WORDPRESS_API_URL) {
        console.log("WordPress API URL missing, using mock data");
        return mockPosts;
    }

    try {
        const res = await fetch(
            `${WORDPRESS_API_URL}/wp-json/wp/v2/posts?_embed&per_page=10`,
            { next: { revalidate: 60 } } // Revalidate every 60 seconds
        );

        if (!res.ok) {
            throw new Error(`WordPress API returned ${res.status}`);
        }

        const posts = await res.json();

        // Transform WordPress response to match our format
        return posts.map(post => ({
            id: post.id,
            _id: post.id.toString(),
            title: post.title.rendered,
            slug: post.slug,
            excerpt: post.excerpt.rendered.replace(/<[^>]+>/g, '').trim().slice(0, 150) + '...',
            publishedAt: post.date,
            date: post.date,
            image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/images/hero/slide-2.jpg',
            author: post._embedded?.author?.[0]?.name || 'Admin',
            category: post._embedded?.['wp:term']?.[0]?.[0]?.name || 'Travel'
        }));

    } catch (error) {
        console.error("WordPress fetch failed:", error);
        return mockPosts;
    }
}

/**
 * Fetches a single post by slug from WordPress
 */
export async function getPost(slug) {
    if (!WORDPRESS_API_URL) {
        return mockPosts.find(p => p.slug === slug);
    }

    try {
        const res = await fetch(
            `${WORDPRESS_API_URL}/wp-json/wp/v2/posts?slug=${slug}&_embed`,
            { next: { revalidate: 60 } }
        );

        if (!res.ok) {
            throw new Error(`WordPress API returned ${res.status}`);
        }

        const posts = await res.json();
        const post = posts[0];

        if (!post) {
            return mockPosts.find(p => p.slug === slug);
        }

        return {
            id: post.id,
            _id: post.id.toString(),
            title: post.title.rendered,
            slug: post.slug,
            excerpt: post.excerpt.rendered.replace(/<[^>]+>/g, '').trim(),
            publishedAt: post.date,
            date: post.date,
            image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/images/hero/slide-2.jpg',
            author: post._embedded?.author?.[0]?.name || 'Admin',
            category: post._embedded?.['wp:term']?.[0]?.[0]?.name || 'Travel',
            body: post.content.rendered // WordPress content as HTML
        };

    } catch (error) {
        console.error("WordPress fetch failed for slug:", slug, error);
        return mockPosts.find(p => p.slug === slug);
    }
}

/**
 * Fetches all categories from WordPress
 */
export async function getCategories() {
    if (!WORDPRESS_API_URL) {
        return ['Beaches', 'Dining', 'Attractions', 'Travel Tips'];
    }

    try {
        const res = await fetch(
            `${WORDPRESS_API_URL}/wp-json/wp/v2/categories`,
            { next: { revalidate: 3600 } } // Revalidate every hour
        );

        if (!res.ok) return ['Travel'];

        const categories = await res.json();
        return categories.map(cat => cat.name);
    } catch (error) {
        return ['Travel'];
    }
}
