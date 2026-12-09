export function BrandLogo({ variant = 'dark' }) {
  const isLightText = variant === 'light';

  return (
    <span className={`brand-logo ${isLightText ? 'brand-logo--light' : ''}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-logo__mark"
      >
        <rect
          x="5"
          y="7"
          width="17"
          height="24"
          rx="3"
          transform="rotate(-8 5 7)"
          fill={isLightText ? '#272933' : '#F2ECE1'}
          stroke="#C49A45"
          strokeWidth="1.5"
        />
        <rect
          x="13"
          y="5"
          width="18"
          height="25"
          rx="3"
          fill={isLightText ? '#14151A' : '#FFFFFF'}
          stroke={isLightText ? '#E4C683' : '#17181C'}
          strokeWidth="1.5"
        />
        <path
          d="M22 12.2L26.2 17.5L22 22.8L17.8 17.5L22 12.2Z"
          fill="#B4232C"
        />
      </svg>
      <span className="brand-logo__text">
        <span className="brand-logo__name">A India Print House</span>
        <span className="brand-logo__sub">Custom Playing Cards</span>
      </span>
    </span>
  );
}
