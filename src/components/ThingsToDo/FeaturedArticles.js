import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./FeaturedArticles.module.css";

const articles = [
    {
        id: 1,
        title: "Bỏ túi bí kíp dành cho người mê câu cá ở Phú Quốc",
        excerpt: "Câu cá ở Phú Quốc là hoạt động ngày càng thu hút đông đảo du khách khi đến đảo Ngọc. Đây không chỉ là cơ hội thử sức với kỹ năng câu cá giữa đại dương...",
        image: "/images/hero/slide-1.jpg",
        href: "/blog/fishing-guide"
    },
    {
        id: 2,
        title: "Cẩm nang khám phá thủ phủ nghỉ dưỡng - giải trí Nam đảo Phú Quốc",
        excerpt: "Nam đảo Phú Quốc đang là thỏi nam châm hấp dẫn du khách trong và ngoài nước. Lý do là bởi, nơi đây có sự hòa quyện hoàn hảo giữa vẻ đẹp thiên nhiên biển đảo...",
        image: "/images/hero/slide-2.jpg",
        href: "/blog/south-island-guide"
    },
    {
        id: 3,
        title: "Cầu Hôn - cây cầu biểu tượng của Phú Quốc",
        excerpt: "Cầu Hôn - cây cầu biểu tượng tại Thị trấn Hoàng hôn Phú Quốc là điểm 'phải đến' trong lịch trình du lịch Phú Quốc của rất nhiều du khách trong và ngoài nước.",
        image: "/images/hero/slide-3.jpg",
        href: "/blog/kiss-bridge"
    },
    {
        id: 4,
        title: "Chùa Sư Muôn Phú Quốc: Tất tần tật những gì cần biết",
        excerpt: "Chùa Sư Muôn Phú Quốc còn gọi là Hùng Long Tự, là một trong những điểm đến tâm linh nổi bật tại đảo Ngọc. Với không gian thanh tịnh, kiến trúc cổ kính...",
        image: "/images/hero/slide-4.jpg",
        href: "/blog/su-muon-pagoda"
    }
];

export default function FeaturedArticles() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Featured Travel Guides</h2>
                    <p className={styles.subtitle}>Discover insider tips and hidden gems</p>
                </div>

                <div className={styles.grid}>
                    {articles.map((article) => (
                        <Link href={article.href} key={article.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className={styles.image}
                                />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.articleTitle}>{article.title}</h3>
                                <p className={styles.excerpt}>{article.excerpt}</p>
                                <div className={styles.readMore}>
                                    Read More <ArrowRight size={16} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
