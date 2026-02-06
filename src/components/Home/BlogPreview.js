import Link from "next/link";
import styles from "./BlogPreview.module.css";
import { getPosts } from "../../lib/blog";
import { urlForImage } from "../../sanity/lib/image";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";

export default async function BlogPreview() {
    const allPosts = await getPosts();
    // Only show the latest 3 posts
    const posts = allPosts.slice(0, 3);

    return (
        <section className={`section-padding ${styles.blogPreview}`}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.headerText}>
                        <span className="text-gold" style={{ textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: '600', fontSize: '0.85rem' }}>Article / Travel Tips</span>
                        <h2 className={styles.title}>Blogs & Tips</h2>
                    </div>
                    <Link href="/blog" className={`btn btn-outline ${styles.viewAll}`}>
                        View All Stories
                    </Link>
                </div>

                <div className={styles.grid}>
                    {posts.map((post) => {
                        const imageUrl = post.image ? urlForImage(post.image)?.url() : post.image || '/images/hero/slide-2.jpg';

                        return (
                            <Link href={`/blog/${post.slug}`} key={post._id || post.id} className={`${styles.card} hologram-glass`}>
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={imageUrl}
                                        alt={post.title}
                                        className={styles.image}
                                    />
                                    <span className={styles.category}>{post.category}</span>
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <span className={styles.metaItem}><Calendar size={14} /> {new Date(post.publishedAt || post.date).toLocaleDateString()}</span>
                                        <span className={styles.categoryTag}><Tag size={12} /> {post.category}</span>
                                    </div>
                                    <h3 className={styles.postTitle}>{post.title}</h3>
                                    <p className={styles.excerpt}>{post.excerpt}</p>
                                    <div className={styles.readMore}>
                                        Read Story <ArrowUpRight size={18} />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

