import styles from "./index.module.css";

export function NotFound() {
    return (
        <>
            <div className={styles.notfound}>
                <div className={styles.error}>404</div>
                <div className={styles.description}>Page not found</div>
            </div>
        </>
    );
}
