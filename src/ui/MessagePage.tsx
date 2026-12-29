import { JSX } from 'react';
import Head from 'next/head';

type MessagePageProps = {
  title: string;
  heading: string;
};

const MessagePage = ({ title, heading }: MessagePageProps): JSX.Element => (
  <>
    <Head>
      <title>{title}</title>
    </Head>
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight">{heading}</h1>
    </main>
  </>
);

export default MessagePage;
