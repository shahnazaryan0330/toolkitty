import LinkComponent from "@/components/LinkComponent/LinkComponent";
import { headers } from 'next/headers';

export const revalidate = 60;

export default async function page() {
    const host = headers().get('host');
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';

    const res = await fetch(`${protocol}://${host}/api/data`, {
        // кэш для серверного fetch (Next.js)
        next: { revalidate: 60 },
    });

    if (!res.ok) {
        throw new Error(`Failed to load /api/data: HTTP ${res.status}`);
    }

    const {documentations = []} = await res.json();
    
    return (
        <div className='page'>
            {
                documentations.map((item, index) => {
                    return <LinkComponent props={item} key={index} />
                })
            }
        </div>
    )
}