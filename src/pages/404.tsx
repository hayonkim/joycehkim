import Link from 'next/link';
import Layout from '@/components/Layout';
import { B } from '@/lib/i18n';

export default function NotFound() {
    return (
        <Layout title="Not found">
            <div className="shell notfound page-fade">
                <p className="label">404</p>
                <h1>
                    <B v={{ en: 'This page is not in the archive.', ko: '이 페이지는 아카이브에 없습니다.' }} />
                </h1>
                <p>
                    <Link href="/" className="text-link">
                        <B v={{ en: 'Back to the work', ko: '작업으로 돌아가기' }} />
                    </Link>
                </p>
            </div>
        </Layout>
    );
}
