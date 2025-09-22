import { TextField } from "@components";
import styles from "./index.module.css";

export function Translator() {
    return (
        <>
            <section className={styles.translator}>
                <div className={styles.language_plates}>
                    <div>English</div>
                    <div>⇄</div>
                    <div>Avalian</div>
                </div>
                <div className={styles.translate_fields}>
                    <TextField>Type text here...</TextField>
                    <div />
                    <TextField avali>Type text here...</TextField>
                </div>
            </section>
        </>
    );
}
