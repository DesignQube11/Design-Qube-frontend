import type { Metadata } from "next";
import { FaDownload, FaFilePdf } from "react-icons/fa";
import { site } from "../../lib/site";
import styles from "./OurProfile.module.css";

const profileDescription =
  "Download the DesignQube company profile to learn about its interior design, fit-out and contracting services in Abu Dhabi, UAE.";

export const metadata: Metadata = {
  title: "Company Profile",
  description: profileDescription,
  alternates: {
    canonical: `${site.url}/our-profile`,
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: site.name,
    url: `${site.url}/our-profile`,
    title: "Company Profile | DesignQube",
    description: profileDescription,
    images: [
      {
        url: site.image,
        alt: "Completed Abu Dhabi villa interior by DesignQube",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Company Profile | DesignQube",
    description: profileDescription,
    images: [site.image],
  },
};

export default function OurProfilePage() {
  return (
    <main className={styles.page}>
      <section className={styles.profile} aria-labelledby="profile-title">
        <div className={styles.content}>
          <p className={styles.eyebrow}>DESIGNQUBE · COMPANY PROFILE</p>
          <h1 id="profile-title" className={styles.title}>Our Profile</h1>
          <p className={styles.description}>
            Explore DesignQube’s company profile and learn more about our interior design and fit-out services.
          </p>

          <a
            className={styles.downloadButton}
            href="/Designqube_Company_Profile.pdf"
            download="Designqube_Company_Profile.pdf"
          >
            <FaDownload aria-hidden="true" />
            Download Company Profile
            <span className={styles.fileType}>PDF</span>
          </a>

          <div className={styles.fileNote}>
            <FaFilePdf aria-hidden="true" />
            <span>Designqube_Company_Profile.pdf</span>
          </div>
        </div>
      </section>
    </main>
  );
}
