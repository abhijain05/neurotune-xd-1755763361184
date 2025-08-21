sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
	"use strict";

	return Controller.extend("converted.customizingrequestview.controller.CustomizingRequestView", {
		onInit: function() {
			// Create a JSON model for the form data
			const oFormData = new JSONModel({
				tableMaintenancePath: "/tjc/p00t", // Initial value from screenshot
				requestID: "IS4K901472", // Initial value from screenshot
				requestDescription: "Customizing request", // Initial value from screenshot
				shortDescription: "Do Not Transport" // Initial value from screenshot
			});
			this.getView().setModel(oFormData, "formData");


			// Load mock data (for future expansion, not used in this specific view)
			// This example demonstrates the structure for loading multiple models
      // var oCustomerModel = new JSONModel();
      // oCustomerModel.loadData("model/mockData/customers.json");
      // this.getView().setModel(oCustomerModel, "customers");

      // var oProductModel = new JSONModel();
      // oProductModel.loadData("model/mockData/products.json");
      // this.getView().setModel(oProductModel, "products");

      // var oOrderModel = new JSONModel();
      // oOrderModel.loadData("model/mockData/orders.json");
      // this.getView().setModel(oOrderModel, "orders");
		},

		onActionOwnRequests: function() {
			// TODO: Implement logic to display own requests.  This might involve
			//       fetching data from a backend service and displaying it in a new view.
			console.log("Own Requests button pressed");
		},

		onActionCancel: function() {
			// TODO: Implement logic to cancel the request and close the dialog.  This might
			//       involve discarding unsaved changes or navigating back to a previous view.
			console.log("Cancel button pressed");
		}
	});
});
