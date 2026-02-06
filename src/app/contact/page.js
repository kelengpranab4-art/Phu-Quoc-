import HeroSub from "../../components/HeroSub/HeroSub";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import styles from "./page.module.css";

export const metadata = {
    title: "Contact Us | Plan Your Phu Quoc Trip",
    description: "Get in touch with our local experts to plan your perfect Phu Quoc holiday. Enquire via form or WhatsApp.",
};

export default function Contact() {
    return (
        <main>
            <HeroSub
                title="Get In Touch"
                subtitle="We're Here To Help"
                image="https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.wrapper}>
                    <div className={styles.info}>
                        <h2>Let's Plan Your Dream Trip</h2>
                        <p className={styles.intro}>
                            Have questions about our tour packages or need a custom itinerary?
                            Our local experts are ready to assist you.
                        </p>

                        <div className={styles.contactDetails}>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><Phone size={24} /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>094350 09519</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><Mail size={24} /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>agentbazar.in@gmail.com</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><MapPin size={24} /></div>
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>1st Floor, Jivitesh Manor, Sree Nagar Main Rd, Guwahati, Assam</p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.whatsappBox}>
                            <h3>Quick Chat?</h3>
                            <p>For the fastest response, chat with us on WhatsApp.</p>
                            <a href="https://wa.me/919435009519" className="btn btn-primary" style={{ backgroundColor: "#25D366" }}>
                                <MessageCircle size={20} style={{ marginRight: "8px" }} /> Chat Now
                            </a>
                        </div>
                    </div>

                    <div className={styles.formWrapper}>
                        <h3>Send us an Enquiry</h3>
                        <form className={styles.form}>
                            <div className={styles.group}>
                                <label>Name</label>
                                <input type="text" placeholder="Your Name" />
                            </div>
                            <div className={styles.group}>
                                <label>Email</label>
                                <input type="email" placeholder="Your Email" />
                            </div>
                            <div className={styles.group}>
                                <label>Phone / WhatsApp</label>
                                <input type="tel" placeholder="Your Number" />
                            </div>
                            <div className={styles.group}>
                                <label>Message</label>
                                <textarea rows="5" placeholder="Tell us about your trip plans..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">
                                Send Message <Send size={18} style={{ marginLeft: "8px" }} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
