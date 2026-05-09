export default function Footer() {
  return (
    <footer className="footer">

      {/* BACK TO TOP */}
      <div
        className="footer-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top
      </div>

      {/* MAIN FOOTER */}
      <div className="footer-main">

        <div className="footer-column">
          <h3>Get to Know Us</h3>
          <a href="https://www.amazon.jobs/">Careers</a>
          <a href="#">Blog</a>
          <a href="https://www.amazon.co.za/gp/browse.html?node=94802125031&ref_=navm_ftr_welcome">About Amazon</a>
          <a href="#">Investor Relations</a>
        </div>

        <div className="footer-column">
          <h3>Make Money with Us</h3>
          <a href="https://advertising.amazon.com/">Sell products</a>
          <a href="#">Affiliate Program</a>
          <a href="https://advertising.amazon.com/">Advertise Your Products</a>
          <a href="#">Self-Publish</a>
        </div>

        <div className="footer-column">
          <h3>Amazon Payment Products</h3>
          <a href="https://supply.amazon.com/?ref_=footer_sta&lang=en-ZA">Amazon Business Card</a>
          <a href="#">Shop with Points</a>
          <a href="https://www.amazon.co.za/gp/help/customer/display.html?nodeId=GPXYBCMDK83JYUXR&ref_=footer_payment_methods">Reload Your Balance</a>
        </div>

        <div className="footer-column">
          <h3>Let Us Help You</h3>
          <a href="https://www.amazon.co.za/gp/css/order-history?ref_=footer_hp_ss_comp_tmp">Your Account</a>
          <a href="#">Returns Centre</a>
          <a href="#">Shipping Rates</a>
          <a href="https://www.amazon.co.za/gp/help/customer/display.html?nodeId=508510&ref_=footer_gw_m_b_cs">Help</a>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 Amazon — Built by Shandre</p>
      </div>

    </footer>
  );
}