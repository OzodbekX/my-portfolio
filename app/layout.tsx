import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';

export default async function LocaleLayout({
  children,
  params: {lng}
}: {
  children: React.ReactNode;
  params: {lng: string};
}) {
  const messages = await getMessages();

  return (
    <html lang={lng}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}