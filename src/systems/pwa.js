export function registerPWA() {
    if (
        !import.meta.env.PROD ||
        !("serviceWorker" in navigator)
    ) {
        return;
    }

    window.addEventListener("load", async () => {
        try {
            const registration =
                await navigator.serviceWorker.register(
                    `${import.meta.env.BASE_URL}sw.js`,
                    {
                        updateViaCache: "none"
                    }
                );

            await registration.update();

            document.addEventListener(
                "visibilitychange",
                () => {
                    if (document.visibilityState === "visible") {
                        registration.update().catch(error => {
                            console.warn(
                                "Service Worker update failed:",
                                error
                            );
                        });
                    }
                }
            );

        } catch (error) {
            console.error(
                "Service Worker registration failed:",
                error
            );
        }
    });
}