import { redirect } from 'next/navigation';

export default async function PricingRedirectPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  redirect(`/${lang}/secure-payment`);
}

