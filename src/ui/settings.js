import { t } from "../i18n/i18n.js";

export class Settings {
    #dialog;
    #preferences;
    #onChange;

    constructor(preferences, onChange) {
        this.#dialog = document.querySelector("#settings-dialog");
        this.#preferences = preferences;
        this.#onChange = onChange;
    }

    open() {
        this.#render();
        this.#dialog.showModal();
    }

    close() {
        this.#dialog.close();
    }

    #update(key, value) {
        this.#preferences[key] = value;

        this.#onChange(this.#preferences);

        this.#dialog.querySelector("#settings-title").textContent =
            t("settings.title");

        this.#dialog.querySelector("#language-label").textContent =
            t("settings.language");

        this.#dialog.querySelector("#theme-label").textContent =
            t("settings.theme");

        this.#dialog.querySelector("#theme-light").textContent =
            t("settings.light");

        this.#dialog.querySelector("#theme-dark").textContent =
            t("settings.dark");

        this.#dialog.querySelector("#settings-close").textContent =
            t("settings.close");
    }

    #render() {
        this.#dialog.innerHTML = `
            <h2 id="settings-title">
                ${t("settings.title")}
            </h2>

            <div class="settings-field">
                <label
                    id="language-label"
                    for="settings-language"
                >
                    ${t("settings.language")}
                </label>

                <select id="settings-language">
                    <option value="pt-BR">
                        Português (Brasil)
                    </option>

                    <option value="en-US">
                        English (US)
                    </option>
                </select>
            </div>

            <div class="settings-field">
                <label
                    id="theme-label"
                    for="settings-theme"
                >
                    ${t("settings.theme")}
                </label>

                <select id="settings-theme">
                    <option id="theme-light" value="light">
                        ${t("settings.light")}
                    </option>

                    <option id="theme-dark" value="dark">
                        ${t("settings.dark")}
                    </option>
                </select>
            </div>

            <button
                id="settings-close"
                class="settings-close"
                type="button"
            >
                ${t("settings.close")}
            </button>
        `;

        const language = this.#dialog.querySelector(
            "#settings-language"
        );

        const theme = this.#dialog.querySelector(
            "#settings-theme"
        );

        const close = this.#dialog.querySelector(
            "#settings-close"
        );

        language.value = this.#preferences.language;
        theme.value = this.#preferences.theme;

        language.addEventListener("change", () => {
            this.#update("language", language.value);
        });

        theme.addEventListener("change", () => {
            this.#update("theme", theme.value);
        });

        close.addEventListener("click", () => {
            this.close();
        });
    }
}