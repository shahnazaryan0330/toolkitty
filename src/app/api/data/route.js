import { NextResponse } from 'next/server';
import data from '@/data/data.json'; // импортируем JSON не из public

export async function GET() {
    return NextResponse.json(data, {
        headers: {
            'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
        },
    });
}