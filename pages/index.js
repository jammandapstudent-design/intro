import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        
        {/* Requirement 3: Q&A Section */}
        <div style={{ textAlign: 'left' }}>
          
          <h3>1. UI/UX vs. Logic?</h3>
          <p>
            I am definitely more drawn to how it works (databases, user authentication, and logic). While I appreciate a good design (especially styles like cyberpunk), I find the 'brain' of the application more fascinating. I like the challenge of structuring data and ensuring the backend works seamlessly. For me, a website has to function perfectly first; the aesthetics are the icing on the cake.
          </p>

          <h3>2. Technologies I am eager to learn</h3>
          <p>
            I am currently very eager to master Next.js and React. Since I have some experience with mobile development (React Native), I want to see how those concepts translate to the web to build faster, server-rendered applications. I'm also interested in learning Tailwind CSS to speed up my UI development process.
          </p>

          <h3>3. A feature I've always wondered about</h3>
          <p>
            I’ve always wondered how to build real-time features, like a live chat system or instant notifications that update without needing to refresh the page. It feels like magic when data appears instantly, and I really want to understand the technology (like WebSockets) that makes that possible.
          </p>
          
        </div>

        {/* Requirement 4: The Sample Text (Styled to match your image) */}
        <p style={{ 
            marginTop: '3rem', 
            fontSize: '1.2rem',     /* Larger size */
            fontFamily: 'Times New Roman, Times, serif', /* Serif font like the image */
            color: 'black'          /* Black text instead of gray */
        }}>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>

      </section>
    </Layout>
  );
}