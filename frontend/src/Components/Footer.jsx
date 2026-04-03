import "../Style/style.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Bibhu’s Portfolio. All rights reserved.</p>
        <ul className="footer-links">
          <li><a href="mailto:abc@gmail.com">Email</a></li>
          <li><a href="https://www.instagram.com/abc_coder" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="https://www.linkedin.com/in/username" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;