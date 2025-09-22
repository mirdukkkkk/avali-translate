import type { TargetedEvent } from "preact";
import { useTranslateStore } from "@stores";
import styles from "./index.module.css";

export type TextFieldProps = {
    avali?: boolean;
    children: string;
};

export function TextField({ children, avali }: TextFieldProps) {
    const { content, setContent } = useTranslateStore();

    const onChange = (event: TargetedEvent<HTMLTextAreaElement>) => {
        setContent(event.currentTarget.value);
    };

    return (
        <textarea
            value={content}
            placeholder={children}
            onChange={onChange}
            className={styles.textarea}
            style={{ fontFamily: avali ? "Avali Scratch" : "Roboto" }}
        />
    );
}
