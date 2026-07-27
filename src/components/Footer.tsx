/**
 * Site footer with copyright and links.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-8 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Built with{" "}
          <a
            href="https://github.com/julianjohnson03-afk/saskit"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300"
          >
            SaaS Kit
          </a>
          . &copy; {year} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
