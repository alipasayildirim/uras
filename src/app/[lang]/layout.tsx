import { getDictionary } from '@/lib/getDictionary';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'tr' }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as 'en' | 'tr');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar lang={lang} dictionary={dictionary} />
      <main className="flex-grow">{children}</main>
      <Footer lang={lang} dictionary={dictionary} />
    </div>
  );
}
