import { Switch, Route } from "wouter-preact";
import { routes } from "@data";
import styles from "./index.module.css";

export function Router() {
    return (
        <div className={styles.content}>
            <Switch>
                {routes.map(({ path, element }) => (
                    <Route path={path}>{element}</Route>
                ))}
            </Switch>
        </div>
    );
}
