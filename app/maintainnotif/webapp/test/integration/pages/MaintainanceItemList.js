sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'apnotification.ui.maintainnotif',
            componentId: 'MaintainanceItemList',
            contextPath: '/MaintainanceItem'
        },
        CustomPageDefinitions
    );
});