import HeroSub from "../../../components/HeroSub/HeroSub";
import styles from "./page.module.css";
import { getPost, getPosts } from "../../../lib/blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} - Phu Quoc Travel`,
        description: post.excerpt,
    };
}

export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPost({ params }) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        notFound();
    }

    // Handle image URL - could be WordPress URL or local path
    const imageUrl = typeof post.image === 'string'
        ? post.image
        : '/images/hero/slide-2.jpg';

    return (
        <main>
            <HeroSub
                title={post.title}
                subtitle={post.category}
                image={imageUrl}
            />

            <article className={`container section-padding ${styles.articleContainer}`}>
                <Link href="/blog" className={styles.backLink}>
                    <ArrowLeft size={20} /> Back to Journal
                </Link>

                <div className={styles.contentWrapper}>
                    <div className={styles.metaHeader}>
                        <span className={styles.date}>{new Date(post.publishedAt || post.date).toLocaleDateString()}</span>
                        <span className={styles.divider}>•</span>
                        <span className={styles.author}>by {post.author || 'Admin'}</span>
                    </div>

                    <div className={styles.body}>
                        {/* WordPress content comes as HTML string */}
                        {post.body && typeof post.body === 'string' ? (
                            <div
                                className={styles.wpContent}
                                dangerouslySetInnerHTML={{ __html: post.body }}
                            />
                        ) : post.content ? (
                            <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        ) : (
                            <p>{post.excerpt}</p>
                        )}
                    </div>

                    <div className={styles.shareSection}>
                        <h4>Share this story</h4>
                        <div className={styles.socialButtons}>
                            <button className={styles.socialBtn}>Facebook</button>
                            <button className={styles.socialBtn}>Twitter</button>
                            <button className={styles.socialBtn}>WhatsApp</button>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
}

