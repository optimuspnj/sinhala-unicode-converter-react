function NavFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="nav-container">
        <div className="footer-inner">
          <span className="footer-brand">&copy; sinhala.prabhashlk.com</span>
          <span className="footer-dot" aria-hidden="true">
            •
          </span>
          <span>All rights reserved (2019–{year})</span>
        </div>
      </div>
    </footer>
  );
}

export default NavFooter;
