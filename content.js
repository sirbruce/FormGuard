chrome.runtime.onMessage.addListener(
    (request, sender, sendResponse) => {

        if (request.action !== "scanForms")
            return;

        const forms =
            document.querySelectorAll("form");

        if (forms.length === 0) {

            sendResponse({
                report:
                "<b>No se encontraron formularios.</b>"
            });

            return true;
        }

        let requiredFields = 0;
        let patternFields = 0;
        let disabledButtons = 0;

        forms.forEach(form => {

            requiredFields +=
                form.querySelectorAll(
                    "[required]"
                ).length;

            patternFields +=
                form.querySelectorAll(
                    "[pattern]"
                ).length;

            disabledButtons +=
                form.querySelectorAll(
                    "button[disabled],input[type=submit][disabled]"
                ).length;

        });

        let risk = "BAJO";

        if (
            requiredFields > 5 ||
            patternFields > 3
        ){
            risk = "MEDIO";
        }

        if (
            requiredFields > 10 ||
            patternFields > 8
        ){
            risk = "ALTO";
        }

        sendResponse({

            report: `
                <b>Formularios:</b> ${forms.length}<br>
                <b>Campos obligatorios:</b> ${requiredFields}<br>
                <b>Validaciones:</b> ${patternFields}<br>
                <b>Botones deshabilitados:</b> ${disabledButtons}<br><br>
                <b>Riesgo:</b> ${risk}
            `
        });

        return true;

});
