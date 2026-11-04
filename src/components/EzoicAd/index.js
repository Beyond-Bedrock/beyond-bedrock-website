import React, { useEffect } from 'react';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

export default function EzoicAd({ id, style = {} }) {
  useEffect(() => {
    if (ExecutionEnvironment.canUseDOM && window.ezstandalone && id) {
      window.ezstandalone.cmd = window.ezstandalone.cmd || [];
      window.ezstandalone.cmd.push(function () {
        if (typeof window.ezstandalone.define === 'function') {
          window.ezstandalone.define(id);
        }
        if (typeof window.ezstandalone.enable === 'function') {
          window.ezstandalone.enable();
        }
        if (typeof window.ezstandalone.display === 'function') {
          window.ezstandalone.display(id);
        }
      });
    }
  }, [id]);

  if (!id) return null;

  return (
    <div
      className="ezoic-ad-wrapper"
      style={{
        minHeight: '100px',
        textAlign: 'center',
        margin: '1.5rem auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...style,
      }}
    >
      <div id={`ezoic-pub-ad-placeholder-${id}`} />
    </div>
  );
}

