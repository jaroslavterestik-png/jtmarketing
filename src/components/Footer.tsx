export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center md:flex-row md:justify-between md:px-6 lg:px-8">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Jaroslav Tichý &mdash; JT Marketing
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/jaroslav-tichy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 transition-colors hover:text-primary"
          >
            LinkedIn
          </a>
          <a
            href="mailto:info@jtmarketing.cz"
            className="text-sm text-gray-500 transition-colors hover:text-primary"
          >
            info@jtmarketing.cz
          </a>
          <a
            href="https://www.levnekoreni.cz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 transition-colors hover:text-primary"
          >
            levnekoreni.cz
          </a>
        </div>
      </div>
    </footer>
  );
}
