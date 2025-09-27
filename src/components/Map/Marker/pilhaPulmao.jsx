import * as React from 'react';

function PilhaPulmao(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 598 284"
      {...props}
    >
      <path d="M125.5 5.6C111.3 13 92.9 35.1 52 94c-4.8 7-11.1 14.2-18.9 21.7-8.2 7.9-11.2 11.3-10.1 11.7.8.3 100.7 35.7 221.9 78.6l220.4 77.9 13.1-12.7c21.4-20.7 48.3-42.2 71-56.7l10.7-6.8-2.3-2.5c-1.3-1.3-17.6-15.7-36.3-31.9-18.7-16.3-40-35-47.3-41.6L461 119.6l-81.3-28.7C198.6 27 132.6 4 130.6 4c-1.2 0-3.4.7-5.1 1.6z" />
    </svg>
  );
}

export default React.memo(PilhaPulmao);
