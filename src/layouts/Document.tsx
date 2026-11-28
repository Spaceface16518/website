import type { JSX } from '@solidjs/web';
import { profile } from '../data/profile.ts';

interface DocumentProps {
  title: string;
  css: string;
  favicon: string;
  children: JSX.Element;
}

export default function Document(props: DocumentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={profile.intro} />
        <meta name="theme-color" content="#233e35" />
        <meta property="og:title" content={props.title} />
        <meta property="og:description" content={profile.intro} />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/svg+xml" href={props.favicon} />
        <title>{props.title}</title>
        <style innerHTML={props.css} />
      </head>
      <body>
        <a class="skip-link" href="#main">
          Skip to content
        </a>
        {props.children}
      </body>
    </html>
  );
}
