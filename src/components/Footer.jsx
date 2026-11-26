export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-logo">{"SR"}</span>
            <span className="brand-name">{"Sushant Rawat"}</span>
          </a>
          <p>{"Web Developer"}</p>
        </div>
        <div className="footer-right">
          <div className="footer-socials" aria-label="Social links">
            <a href="https://github.com/Sushantrawat12" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18a2.65 2.65 0 0 0-1.11-1.46c-.91-.62.07-.61.07-.61a2.1 2.1 0 0 1 1.53 1.03 2.13 2.13 0 0 0 2.91.83 2.14 2.14 0 0 1 .63-1.34c-2.22-.25-4.56-1.11-4.56-4.95a3.88 3.88 0 0 1 1.03-2.69 3.6 3.6 0 0 1 .1-2.65s.84-.27 2.75 1.03A9.45 9.45 0 0 1 12 6c.85 0 1.7.11 2.5.34 1.9-1.3 2.74-1.03 2.74-1.03.37.84.4 1.79.1 2.65a3.87 3.87 0 0 1 1.03 2.69c0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/sushant-rawat-543504293" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 8.86H3.72V20h3.22V8.86ZM5.33 4a1.87 1.87 0 1 0 0 3.74 1.87 1.87 0 0 0 0-3.74ZM20.28 13.9c0-3.02-1.61-4.43-3.77-4.43a3.25 3.25 0 0 0-2.94 1.62h-.04V8.86h-3.09V20h3.22v-5.51c0-1.45.27-2.85 2.07-2.85 1.77 0 1.79 1.66 1.79 2.94V20h3.22l-.46-6.1Z" />
              </svg>
            </a>
            <a href="mailto:sushantrawat71@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <p>
            {"\u00a9 "}
            <span id="currentYear">2026</span>
            {" Sushant Rawat."}
            <br />
            {"All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
