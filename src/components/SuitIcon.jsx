export function SuitIcon({ suit, className = '' }) {
  switch (suit) {
    case 'spade':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2C9 6.2 4 9.6 4 13.7C4 16.5 6.2 18.5 8.8 18.5C10.1 18.5 11.2 17.9 11.8 17.1C11.6 18.9 10.9 20.4 9.5 21.5H14.5C13.1 20.4 12.4 18.9 12.2 17.1C12.8 17.9 13.9 18.5 15.2 18.5C17.8 18.5 20 16.5 20 13.7C20 9.6 15 6.2 12 2Z" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2.5L20 12L12 21.5L4 12L12 2.5Z" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 20.8C12 20.8 4 15.5 4 9.6C4 6.7 6.2 4.5 9 4.5C10.6 4.5 11.5 5.3 12 6.3C12.5 5.3 13.4 4.5 15 4.5C17.8 4.5 20 6.7 20 9.6C20 15.5 12 20.8 12 20.8Z" />
        </svg>
      );
    case 'club':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 3C9.9 3 8.2 4.7 8.2 6.8C8.2 8 8.8 9 9.7 9.7C9.1 9.5 8.5 9.3 7.8 9.3C5.7 9.3 4 11 4 13.1C4 15.2 5.7 16.9 7.8 16.9C9.4 16.9 10.8 15.9 11.4 14.5C11.2 17.1 10.5 19.3 9.3 21H14.7C13.5 19.3 12.8 17.1 12.6 14.5C13.2 15.9 14.6 16.9 16.2 16.9C18.3 16.9 20 15.2 20 13.1C20 11 18.3 9.3 16.2 9.3C15.5 9.3 14.9 9.5 14.3 9.7C15.2 9 15.8 8 15.8 6.8C15.8 4.7 14.1 3 12 3Z" />
        </svg>
      );
  }
}
