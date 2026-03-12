export function Footer() {
  return (
    <footer className="w-full py-12 px-6 sm:px-12 mt-24 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-sm font-medium opacity-50">
        © {new Date().getFullYear()} Mapuarte Agency. All rights reserved.
      </div>
      
      <div className="flex items-center gap-6 text-sm font-medium">
        <a href="https://instagram.com/mapuarte" target="_blank" rel="noreferrer" className="opacity-50 hover:opacity-100 transition-opacity">
          Instagram
        </a>
        <a href="mailto:hello@mapuarte.com" className="opacity-50 hover:opacity-100 transition-opacity">
          Contact
        </a>
      </div>
    </footer>
  );
}
