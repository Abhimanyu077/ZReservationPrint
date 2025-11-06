sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
], (Controller,MessageBox) => {
    "use strict";

    return Controller.extend("zreservationprint.controller.FirstScreen", {
        onInit() {
        },
        onPrintButtonPress: async function (oEvent) {
            const ReservationNumber = this.getView().byId('idFirstScreensReservationNumberInput').getValue();
            const MainUrl = "/sap/bc/http/sap/ZRESERVATIONSLIP?sap-client=080" + "&ReservationNumber=" + ReservationNumber;
            const oBusyDialog = new sap.m.BusyDialog({ title: "Loading", text: "Please wait" });
            oBusyDialog.open();
            $.ajax({
                url: MainUrl,
                type: "GET",
                beforeSend: function (xhr) {
                    xhr.withCredentials = true;
                },
                success: function (result) {
                    if (result != "") {
                        var decodedPdfContent = atob(result);
                        var byteArray = new Uint8Array(decodedPdfContent.length);
                        for (var i = 0; i < decodedPdfContent.length; i++) {
                            byteArray[i] = decodedPdfContent.charCodeAt(i);
                        }
                        var blob = new Blob([byteArray.buffer], {
                            type: 'application/pdf'
                        });
                        var _pdfurl = URL.createObjectURL(blob);

                        if (!this._PDFViewer) {
                            this._PDFViewer = new sap.m.PDFViewer({
                                width: "auto",
                                source: _pdfurl
                            });
                            jQuery.sap.addUrlWhitelist("blob"); // register blob url as whitelist
                        } else {
                            this._PDFViewer = new sap.m.PDFViewer({
                                width: "auto",
                                source: _pdfurl
                            });
                            jQuery.sap.addUrlWhitelist("blob"); // register blob url as whitelist
                        }
                        oBusyDialog.close();
                        this._PDFViewer.open();
                    } else {
                        MessageBox.error("Print Not Found")
                        oBusyDialog.close();
                    }
                }.bind(this),
                error() {
                    MessageBox.error("Error")
                    oBusyDialog.close();
                }
            });

        },
    });
});