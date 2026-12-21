/* CGC – PDF request: keep calculations local until the visitor explicitly loads Zoho. */
(function () {
  "use strict";

  function create(frameId) {
    const frame = document.getElementById(frameId);
    const button = document.getElementById(frameId + "Request");
    const status = document.getElementById(frameId + "Status");
    if (!frame || !button || !status) return { prepare() {} };

    let preparedUrl = "";
    let loadedUrl = "";

    function updateButton(expanded) {
      button.disabled = expanded || !preparedUrl;
      button.setAttribute("aria-expanded", String(expanded));
      button.textContent = expanded ? "PDF-Formular geladen" : "Persönliche PDF-Auswertung anfordern";
    }

    button.addEventListener("click", function () {
      if (!preparedUrl || loadedUrl === preparedUrl) return;
      loadedUrl = preparedUrl;
      frame.src = loadedUrl;
      frame.style.display = "block";
      updateButton(true);
      status.textContent = "Bitte ergänzen Sie Ihre Kontaktdaten im Formular. Wenn Sie die Berechnung nachträglich ändern, müssen Sie das Formular erneut öffnen.";
    });

    return {
      prepare(url) {
        if (typeof url !== "string" || !url || preparedUrl === url) return;
        preparedUrl = url;

        // A new result invalidates the previously loaded form. Unload the frame
        // locally, without issuing another request to Zoho.
        if (loadedUrl) {
          frame.style.display = "none";
          frame.removeAttribute("src");
          loadedUrl = "";
          status.textContent = "Die Berechnung wurde geändert. Bitte fordern Sie die PDF-Auswertung erneut an. Vorherige Formulareingaben wurden verworfen.";
        }

        updateButton(false);
      }
    };
  }

  window.CGCCalculatorPdfGate = Object.freeze({ create });
}());
