import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function ClientPage() {
  const [params] = useSearchParams();
  const username = params.get("username") || "";
  const review = params.get("review") || "";
  const logo = params.get("logo") || "/logo.jpg";

  const [showServices, setShowServices] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  const categories = [
    { title: "Men Solo Services", items: ["Hair Cut" ,"Hair Styling" ,"Hair Colour",
    ,"Hair Colour Application",
    "Beard Colour" ,
    ,"Beard Colour Application",
    ,"Shave & Trimming",
    ,"Head Wash",
    ,"Threading",
    ,"Hair Polish",
    ,"Body Trimmer",
    ,"Disposable Rasor",
    ,"Disposable Shoet",
    ,"Disposable Keratin",
    ,"hair Treatment" ] },
    { title: "Traditional Spa Special Therapist", items: ["Thai Massage", "Swedish", "Deep Tissue", "Manicure-Pedicure", "Body Scrub","Full Body Polisher", "Foot Massage","Head Massage","Back Massage","Shoulder Massage","Arm Massage","Head & Shoulder Massage","Leg Massage"] },
    { title: "Facials", items: ["Neutrogena","Kashee's", "Esteline", "Janssen", "Face Polisher", "Arm Polisher", "Nose Strip", "Hand Polisher", "Foot Polisher","Wax"] }
  ];

  function toggleCategory(i) {
    setOpenCategory(openCategory === i ? null : i);
  }

  function openInstagram() {
    if (!username) return alert("Instagram username not provided.");
    const app = `instagram://user?username=${username}`;
    const web = `https://instagram.com/${username}`;
    window.location.href = app;
    setTimeout(() => (window.location.href = web), 1200);
  }

  return (
    <div style={{
  minHeight: "100vh",
  background: "linear-gradient(135deg, #174567ff, #FFF8F3)",
  padding: "20px"
}}>
    <div style={{
      maxWidth: 520,
      margin: "40px auto",
      padding: 20,
      fontFamily: "Inter, system-ui, sans-serif",
      textAlign: "center",
      background: "linear-gradient(135deg,  #277bbbff, #FFF7F0)",
      borderRadius: 20,
      boxShadow: "0 10px 30px rgba(0,0,0,0.12)"
    }}>
      {logo && (
        <img
          src={logo}
          alt="Salon logo"
          style={{
            width: 130,
            height: 130,
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: 14,
            border: "4px solid #F7F5F2",
            boxShadow: "0 6px 18px rgba(0,0,0,0.25)"
          }}
        />
      )}

      <h1 style={{ margin: 0, fontSize: 26, fontWeight:"bolder", color: "#B7687A" }}>
        Thank You For Choosing US! 
      </h1>
      <p style={{ color: "#555", marginTop: 6, fontSize: 19, fontWeight:"bolder" }}>
        Follow us on Instagram and sprinkle a little love with a quick review ✨
      </p>

      {/* Instagram Button */}
      <button
        onClick={openInstagram}
        style={{
          background: "#4F8FC0",
          color: "white",
          padding: "12px 16px",
          fontSize: 18,
          borderRadius: 12,
          width: "100%",
          marginTop: 16,
          boxShadow: "0 4px 12px rgba(129, 97, 101, 0.45)",
          border: "none"
        }}
      >
        Follow us on Instagram {username ? `@${username}` : ""}
      </button>

      {/* Review Button */}
      <button
        onClick={() => review && window.open(review, "_blank")}
        style={{
          background: "#53D2DC",
          color: "white",
          padding: "12px 16px",
          fontSize: 18,
          borderRadius: 12,
          width: "100%",
          marginTop: 12,
          boxShadow: "0 4px 12px rgba(83, 108, 58, 0.45)",
          border: "none"
        }}
      >
        Leave a Google Review 
      </button>

      {/* Services Button */}
      <button
        onClick={() => setShowServices(true)}
        style={{
          background: "#c8b38eff",
          color: "white",
          padding: "12px 16px",
          fontSize: 18,
          borderRadius: 12,
          width: "100%",
          marginTop: 12,
          boxShadow: "0 4px 12px rgba(62, 52, 27, 0.45)",
          border: "none"
        }}
      >
        View Services
      </button>

      {/* Services Panel */}
      {showServices && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(209, 187, 187, 0.92)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
          zIndex: 50,
          overflowY: "auto"
        }}>
          <div style={{
            width: "100%",
            maxWidth: 500,
            borderRadius: 16,
            padding: 20,
            textAlign: "left",
            boxShadow: "0 8px 28px rgba(0,0,0,0.2)",
            background: "linear-gradient(135deg, #277bbbff, #9b9996ff)"
          }}>
            <h2 style={{ fontSize: 24, fontWeight: "bolder", textAlign:"center", color: "#eeecdf", marginBottom: 16 }}>
              AARA Salon — Services
            </h2>

            {/* Category Grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12
            }}>
              {categories.map((cat, i) => (
                <div key={i} style={{
                  borderRadius: 12,
                  background: "#F7EFE8",
                  padding: "12px 16px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  border: openCategory === i ? "2px solid #b4a18fff" : "1px solid #b4a18fff",
                
                }}
                  onClick={() => toggleCategory(i)}
                >
                  <div style={{ fontWeight: "bolder", fontSize: 16, display: "flex", justifyContent: "space-between" }}>
                    {cat.title}
                    <span>{openCategory === i ? "▲" : "▼"}</span>
                  </div>

                  {openCategory === i && (
                    <ul style={{ marginTop: 8, paddingLeft: 16, color: "#000000ff", fontSize: 14, }}>
                      {cat.items.map((item, x) => (
                        <li key={x} style={{ margin: "4px 0" }}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowServices(false)}
              style={{
                marginTop: 20,
                width: "100%",
                padding: "12px 16px",
                borderRadius: 12,
                background: "#ba845cff",
                color: "white",
                fontSize: 16,
                border: "none",
                boxShadow: "0 4px 12px rgba(193, 174, 146, 0.4)"
              }}
            >
              Close ✖
            </button>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
