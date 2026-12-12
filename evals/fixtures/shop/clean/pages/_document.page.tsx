import Document, { Head, Html, Main, NextScript } from 'next/document';

export default class ShopDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
