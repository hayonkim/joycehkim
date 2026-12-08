import Document, { Html, Head, Main, NextScript, DocumentContext } from 'next/document';

const langBoot = `try{var l=localStorage.getItem('jhkim-lang');document.documentElement.setAttribute('data-lang',l==='ko'?'ko':'en')}catch(e){document.documentElement.setAttribute('data-lang','en')}`;

class MyDocument extends Document {
    static async getInitialProps(ctx: DocumentContext) {
        const initialProps = await Document.getInitialProps(ctx);
        return { ...initialProps };
    }

    render() {
        return (
            <Html lang="en" data-lang="en">
                <Head>
                    <script dangerouslySetInnerHTML={{ __html: langBoot }} />
                    <link
                        rel="preload"
                        href="/fonts/InterTight-400.woff2"
                        as="font"
                        type="font/woff2"
                        crossOrigin="anonymous"
                    />
                    <link
                        rel="preload"
                        href="/fonts/Pretendard-Regular.woff2"
                        as="font"
                        type="font/woff2"
                        crossOrigin="anonymous"
                    />
                </Head>
                <body id="top">
                    <Main />
                    <NextScript />
                </body>
            </Html>
        );
    }
}

export default MyDocument;
