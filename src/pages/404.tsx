import Link from 'next/link';
import Layout from '@/components/Layout';

export default function NotFound() {
    return (
        <Layout title="Not found">
            <div className="wrap notfound">
                <h1>404</h1>
                <p className="mono" style={{ marginTop: 16 }}>
                    This page isn’t part of the portfolio.
                </p>
                <Link href="/" className="text-link" style={{ justifySelf: 'center' }}>
                    Back to the work ↗
                </Link>
            </div>
        </Layout>
    );
}
