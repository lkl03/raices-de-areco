export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="bg-[#4d352f] px-6 py-3 text-center text-[13px] text-white/82 sm:text-sm">
        Raíces de Areco · <span className="italic">proyecto familiar dedicado a la plantación de nueces pecan.</span>
      </div>
      <div className="bg-[#212121]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 py-2 sm:px-6 lg:px-8">
          <p className="footer-credit text-center text-xs text-white/80">
            ©{year} | diseñado y desarrollado por{' '}
            <a
              href="https://eterlab.co/"
              target="_blank"
              rel="noreferrer"
              className="italic text-white/90 transition-colors hover:text-white"
            >
              eterlab.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
