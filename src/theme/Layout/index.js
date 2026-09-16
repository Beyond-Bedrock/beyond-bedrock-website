import React from 'react';
import Layout from '@theme-original/Layout';
import ViewCounter from '@site/src/components/ViewCounter';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function LayoutWrapper(props) {
  const { pathname } = useLocation();
  const { siteConfig } = useDocusaurusContext();
  const baseUrl = siteConfig?.baseUrl || '/';

  // Strip baseUrl if present, then normalize multiple and trailing slashes
  const pathWithoutBase = pathname.startsWith(baseUrl)
    ? '/' + pathname.slice(baseUrl.length)
    : pathname;
  const normalizedPath = pathWithoutBase.replace(/\/+/g, '/').replace(/\/+$/, '');

  // Only show view counter on content pages under /guides/..., /maps/..., /resource-packs/..., /addons/...
  const isContentPage = /^\/(guides|maps|resource-packs|addons)\/.+/i.test(normalizedPath);

  return (
    <Layout {...props}>
        {props.children}
        {isContentPage && (
          <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--ifm-color-content-secondary)', textAlign: 'center', paddingBottom: '2rem' }}>
            <ViewCounter incrementOnMount={true} showLabel={true} />
          </div>
        )}
      </Layout>
  );
}

