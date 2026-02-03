export default function PaymentLogos() {
  return (
    <div className="flex items-center space-x-4">
      {/* Visa Logo */}
      <div className="bg-white rounded-lg p-2 shadow-sm">
        <svg viewBox="0 0 48 16" className="h-8 w-auto" fill="none">
          <path
            d="M19.5 1.5L17.2 14.5H14L16.3 1.5H19.5ZM32.5 9.5L34 4.9L34.8 9.5H32.5ZM35.7 14.5H38.5L36.1 1.5H33.4C32.7 1.5 32.1 1.9 31.8 2.5L26.5 14.5H30L30.7 12.5H34.8L35.7 14.5ZM28.5 10C28.5 6.2 23.2 6 23.2 4.2C23.2 3.6 23.8 3 25 3C26 3 26.8 3.2 27.4 3.5L28 1.2C27.3 0.9 26.4 0.7 25.2 0.7C22.2 0.7 20 2.4 20 4.9C20 6.7 21.6 7.7 22.8 8.3C24 8.9 24.4 9.3 24.4 9.9C24.4 10.8 23.3 11.1 22.3 11.1C21 11.1 20.1 10.8 19.4 10.5L18.8 12.9C19.6 13.2 20.8 13.5 22.2 13.5C25.4 13.5 28.5 11.9 28.5 10ZM15 1.5L10.8 14.5H7.4L5.2 3.8C5.1 3.3 4.9 3.1 4.5 2.9C3.8 2.5 2.6 2.2 1.5 2L1.6 1.5H7C7.8 1.5 8.5 2 8.6 2.9L10 10.5L13.3 1.5H15Z"
            fill="#1A1F71"
          />
        </svg>
      </div>

      {/* MasterCard Logo */}
      <div className="bg-white rounded-lg p-2 shadow-sm">
        <svg viewBox="0 0 48 30" className="h-8 w-auto" fill="none">
          <circle cx="18" cy="15" r="12" fill="#EB001B" />
          <circle cx="30" cy="15" r="12" fill="#F79E1B" />
          <path
            d="M24 5.5C26.8 7.7 28.5 11.1 28.5 15C28.5 18.9 26.8 22.3 24 24.5C21.2 22.3 19.5 18.9 19.5 15C19.5 11.1 21.2 7.7 24 5.5Z"
            fill="#FF5F00"
          />
        </svg>
      </div>

      {/* American Express Logo */}
      <div className="bg-white rounded-lg p-2 shadow-sm">
        <svg viewBox="0 0 48 30" className="h-8 w-auto" fill="none">
          <rect width="48" height="30" rx="4" fill="#016FD0" />
          <path
            d="M12 20H14L14.8 18H17.2L18 20H22V13H19.5L16 20L12.5 13H10V20H12ZM15.5 16.5L16 15.2L16.5 16.5H15.5Z"
            fill="white"
          />
          <path
            d="M23 20H28V18.5H25V17H28V15.5H25V14.5H28V13H23V20Z"
            fill="white"
          />
          <path
            d="M29 20H31.5L33.5 17L35.5 20H38L35 15.5L38 11H35.5L33.5 14L31.5 11H29L32 15.5L29 20Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  );
}
