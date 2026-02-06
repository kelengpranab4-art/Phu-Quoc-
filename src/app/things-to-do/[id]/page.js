import ActivityPageClient from "./ActivityPageClient";

// Generate static params for all activity pages (server-side)
export function generateStaticParams() {
    return [
        { id: 'island-hopping' },
        { id: 'vinwonders' },
        { id: 'sunset-sanato' },
        { id: 'night-market' },
        { id: 'cable-car' },
        { id: 'starfish-beach' },
        { id: 'symphony-of-the-sea' }
    ];
}

export default async function ActivityPage({ params }) {
    const { id } = await params;
    return <ActivityPageClient id={id} />;
}
