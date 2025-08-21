sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device"
], function(UIComponent, Device) {
	"use strict";

	return UIComponent.extend("converted.customizingrequestview.Component", {
		metadata: {
			manifest: "json"
		},

		init: function() {
			// Call the base component's init function
			UIComponent.prototype.init.apply(this, arguments);

			// set the device model
			this.setModel(new sap.ui.model.json.JSONModel(Device), "device");

			// initialize the router
			this.getRouter().initialize();
		}
	});
});
