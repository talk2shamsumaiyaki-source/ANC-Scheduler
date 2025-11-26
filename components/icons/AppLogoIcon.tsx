import React from 'react';

const AppLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(20, 184, 166)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(219, 39, 119)', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    {/* Abstract 'A' shape */}
    <path
      d="M 50 10 L 15 90 L 35 90 L 45 65 L 55 65 L 65 90 L 85 90 Z"
      stroke="url(#grad1)"
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Inner line */}
    <line
      x1="40"
      y1="50"
      x2="60"
      y2="50"
      stroke="url(#grad1)"
      strokeWidth="8"
      strokeLinecap="round"
    />
  </svg>
);

export default AppLogoIcon;
