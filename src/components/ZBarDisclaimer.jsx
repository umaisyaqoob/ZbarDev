// ZBarDisclaimer.jsx
'use client';

import React from "react";

const ZBarDisclaimer = () => {
  return (
    <div style={styles.container}>
      <p style={styles.text}>
        ZBar can make mistakes. By chatting you agree to our{" "}
        <a href="/terms" style={styles.link}>Terms</a> and{" "}
        <a href="/privacy" style={styles.link}>Privacy Policy</a>.
      </p>
    </div>
  );
};

const styles = {
  container: {
    padding: "10px 15px",
    borderRadius: "8px",
    textAlign: "center",
    fontSize: "14px",
    color: "#333",
    marginTop: "10px",
    position: "fixed",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1000,
  },
  text: {
    margin: 0
  },
  link: {
    textDecoration: "underline",

  }
};

export default ZBarDisclaimer;
