import { FadeIn, Tag, Field, Btn } from "../components/UI";
import Footer from "../components/Footer";

export default function Contact({ setPage }) {
  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 1000, margin: "0 auto" }}>
        <FadeIn><Tag>Contact</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#0A0A0A", margin: "1rem 0 2.5rem" }}>
            Get in touch.
          </h1>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#C8B89A", borderRadius: 4, overflow: "hidden" }}>
          {/* Info */}
          <div style={{ background: "#FDFAF5", padding: "3rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {[
                ["ti-map-pin", "Address", "House 12, Road 5, Block C\nBashundhara R/A\nDhaka 1229, Bangladesh"],
                ["ti-phone", "Phone", "+880 1712-345678\n+880 1812-345678"],
                ["ti-mail", "Email", "info@globalbd.trade\nsupport@globalbd.trade"],
                ["ti-clock", "Hours", "Sun–Thu: 9am–6pm\nFri: 9am–1pm"],
              ].map(([ic, title, detail]) => (
                <div key={title} style={{ display: "flex", gap: "1rem" }}>
                  <div style={{ width: 36, height: 36, background: "#E8E3D8", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={`ti ${ic}`} style={{ fontSize: 16, color: "#C44B2B" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13, color: "#0A0A0A", marginBottom: 3 }}>{title}</div>
                    <div style={{ fontSize: 12, color: "#9B9186", lineHeight: 1.7, whiteSpace: "pre-line" }}>{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message form */}
          <div style={{ background: "#E8E3D8", padding: "3rem" }}>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#0A0A0A", marginBottom: "1.5rem" }}>Send a message</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Field placeholder="Full Name" />
              <Field type="email" placeholder="Email Address" />
              <Field type="tel" placeholder="Phone Number" />
              <Field type="textarea" placeholder="Your message..." />
              <Btn variant="filled">
                <i className="ti ti-send" />Send Message
              </Btn>
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
