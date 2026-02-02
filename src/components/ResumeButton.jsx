import React from "react";

function ResumeButton() {
  return (
    <a
      href="/nagendra_resume.pdf"
      download
      className="fixed bottom-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl hover:bg-blue-700 transition-all"
    >
      📄 Download Resume
    </a>
  );
}

export default ResumeButton;
