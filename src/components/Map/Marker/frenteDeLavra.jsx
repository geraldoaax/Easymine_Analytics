import * as React from 'react';

function FrenteDeLavra(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 598 284"
      {...props}
    >
      <path d="M167 14.6l-52.5 6.3-7 7.3C96.1 40 89 49.1 87.9 53.5 86.7 58 79.1 71 69.7 84.9l-6.5 9.4 120 82.4c66 45.3 120.8 82.7 121.7 83.2 1.5.7 221.6-25.1 222.6-26.1.6-.6-8.9-89.6-9.5-90.1C516 142.1 222.6 8 221.3 8.1c-1 .1-25.4 3-54.3 6.5z" />
    </svg>
  );
}

export default React.memo(FrenteDeLavra);
