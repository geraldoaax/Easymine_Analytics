import * as React from 'react';

function PilhaEsteril(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 598 284"
      {...props}
    />
  );
}

export default React.memo(PilhaEsteril);
