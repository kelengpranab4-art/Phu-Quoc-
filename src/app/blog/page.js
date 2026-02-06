import HeroSub from "../../components/HeroSub/HeroSub";
import Link from "next/link";
import styles from "./page.module.css";
import { getPosts } from "../../lib/blog";
import { urlForImage } from "../../sanity/lib/image";
import { ArrowUpRight, Calendar, User } from "lucide-react";

export default async function Blog() {
    const blogPosts = await getPosts();

    return (
        <main>
            <HeroSub
                title="Journal & Stories"
                subtitle="Inspiration for your next journey"
                image="/images/hero/slide-1.jpg"
            />

            <section className={`container section-padding ${styles.blogSection}`}>
                <div className={styles.intro}>
                    <span className="text-gold" style={{ textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>The Blog</span>
                    <h2 className={styles.heading}>Latest from the Island</h2>
                    <p className={styles.subtext}>
                        Curated travel tips, hidden gems, and local stories to help you plan the perfect itinerary.
                    </p>
                </div>

                <div className={styles.grid}>
                    {blogPosts.map((post) => {
                        // If Sanity image exists, build URL. Else if mockImage exists (from local data), use that. Else fallback.
                        const imageUrl = post.image ? urlForImage(post.image)?.url() : post.image || '/images/hero/slide-2.jpg';

                        return (
                            <article key={post._id || post.id} className={`${styles.card} glass`}>
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={imageUrl}
                                        alt={post.title}
                                        className={styles.image}
                                    />
                                    <span className={`${styles.category} bg-gold`}>{post.category}</span>
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <span className={styles.metaItem}><Calendar size={14} /> {new Date(post.publishedAt || post.date).toLocaleDateString()}</span>
                                        <span className={styles.metaItem}><User size={14} /> {post.author}</span>
                                    </div>
                                    <h3 className={styles.title}>
                                        <Link href={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h3>
                                    <p className={styles.excerpt}>{post.excerpt}</p>
                                    <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                                        Read Story <ArrowUpRight size={18} />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
