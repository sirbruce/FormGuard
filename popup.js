document.addEventListener("DOMContentLoaded", () => {

    const button =
        document.getElementById("scanButton");

    const results =
        document.getElementById("results");

    button.addEventListener("click", async () => {

        try {

            const tabs =
                await chrome.tabs.query({
                    active: true,
                    currentWindow: true
                });

            const tab = tabs[0];

            const response =
                await chrome.tabs.sendMessage(
                    tab.id,
                    {
                        action: "scanForms"
                    }
                );

            results.innerHTML =
                response.report;

        }
        catch(error){

            console.error(error);

            results.innerHTML =
                "<p style='color:red'>No se pudo analizar esta página.</p>";

        }

    });

});