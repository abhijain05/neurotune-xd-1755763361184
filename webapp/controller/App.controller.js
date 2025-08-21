sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/UIComponent"
], function(Controller, UIComponent) {
	"use strict";

	return Controller.extend("converted.customizingrequestview.controller.App", {
		onInit: function() {
			// Get the router instance
			const oRouter = UIComponent.getRouterFor(this);

			if (oRouter) {
				// Add error handling for routing
				oRouter.attachBypassed(function(oEvent) {
					const sHash = oEvent.getParameter("hash");
					console.warn(`Route bypassed: ${sHash}`);
					// Handle the bypassed route, e.g., show a not found page
				});

				// Navigate to the main view if no hash is set
				if (!window.location.hash || window.location.hash === "#") {
          //Using setTimeout to allow the app to fully initialize before attempting navigation.
					setTimeout(() => {
						oRouter.navTo("RouteMain");
					}, 100);
				}
			} else {
				console.error("Router not found in App controller");
			}
		}
	});
});
