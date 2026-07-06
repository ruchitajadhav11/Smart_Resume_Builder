import React from "react";
import resumeSvg from "../../assets/standout.svg";
import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <span className={styles.badge}>🚀 Smart Resume Builder</span>

        <h1 className={styles.heading}>
          Build a <span>Professional Resume</span> in Minutes
        </h1>

        <p className={styles.subHeading}>
          Create beautiful, ATS-friendly resumes with a live preview and
          PDF download—all in one place.
        </p>

        <div className={styles.buttons}>
          <button
            className={styles.primaryBtn}
            onClick={() =>
              document
                .getElementById("resume-builder")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Create Resume
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <img src={resumeSvg} alt="Resume Builder" />
      </div>
    </div>
  );
}

export default Header;