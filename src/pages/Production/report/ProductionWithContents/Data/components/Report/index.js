import React from 'react';
import styles from './index.less';
import './index.less';

export const Report = ({ url }) => {

  return (
    <iframe
      title="Report"
      src={url}
      style={{
        width: "100%",
        height: "800px",
        border: 0,
      }}
      sandbox="allow-scripts allow-popups allow-same-origin allow-forms"
      frameborder={0}
      seamless={true}
      allowTransparency={true}
    />
  )
}
