import OrderSummaryClient from '@/components/OrderSummaryClient';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'tr' }];
}

export default async function OrderSummaryPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;

  return <OrderSummaryClient lang={lang} />;
}
