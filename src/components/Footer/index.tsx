import styles from "./index.module.css";

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.license}>
                Font: "Avali Scratch" (
                <a href={"https://creativecommons.org/licenses/by-sa/3.0/"}>
                    CC BY-SA 3.0
                </a>
                ) by AikaDee
            </div>
            <div className={styles.repo}>
                <a href={"https://github.com/mirdukkkkk/avali-translate"}>
                    Source Code
                </a>{" "}
                (C) {new Date().getFullYear()} <span>mirdukkkkk</span>
            </div>
        </footer>
    );
}
