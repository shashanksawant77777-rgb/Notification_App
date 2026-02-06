sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"apnotification/ui/maintainnotif/test/integration/pages/MaintainanceItemList",
	"apnotification/ui/maintainnotif/test/integration/pages/MaintainanceItemObjectPage"
], function (JourneyRunner, MaintainanceItemList, MaintainanceItemObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('apnotification/ui/maintainnotif') + '/test/flp.html#app-preview',
        pages: {
			onTheMaintainanceItemList: MaintainanceItemList,
			onTheMaintainanceItemObjectPage: MaintainanceItemObjectPage
        },
        async: true
    });

    return runner;
});

