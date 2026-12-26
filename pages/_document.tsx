import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en" className="scroll-smooth" suppressHydrationWarning>
        <Head>
          <meta charSet="utf-8" />
          <meta
            name="description"
            content="Pratap Solat — Software Developer & Full-Stack Engineer specializing in Java, Spring Boot, React, Next.js, TypeScript, Python, Docker, AWS, and Flutter."
          />
          <meta
            name="keywords"
            content="Pratap Solat, Software Developer, Full-Stack Engineer, Java Developer, Spring Boot, React, Next.js, Docker, AWS, Python, AI, Flutter, Pune, Portfolio"
          />
          <meta name="author" content="Pratap Solat" />
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
            rel="stylesheet"
          />
        </Head>
        <body className="bg-[#f6f8fc] dark:bg-[#070a13] text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden transition-colors duration-300">
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
