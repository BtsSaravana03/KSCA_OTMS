app.controller("HomeController", function ($scope, $rootScope, $http) {
    console.log($rootScope.path);
    $scope.pageLoad = function () {
        $scope.getAllForms();
        $scope.getAllFormsUser();
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    }
    var FormBuilder = angular.element('#form-build').formBuilder({
        // additional form action buttons- save, data, clear
        actionButtons: [],
        // enables/disables stage sorting
        allowStageSort: true,
        // append/prepend non-editable content to the form.
        append: false,
        prepend: false,
        // control order
        controlOrder: [
            'header',
            'autocomplete',
            'button',
            'checkbox-group',
            'checkbox',
            '<a href="https://www.jqueryscript.net/time-clock/">date</a>',
            'file',
            'hidden',
            'number',
            'paragraph',
            'radio-group',
            'select',
            'text',
            'textarea',
        ],

        // or left
        controlPosition: 'right',
        // or 'xml'
        dataType: 'json',
        // default fields
        defaultFields: [],
        // save, data, clear
        disabledActionButtons: ['data'],
        // disabled attributes
        disabledAttrs: ['access', 'description'],
        // disabled buttons
        disabledFieldButtons: { text: ['copy'], select: ['copy'] },
        // disabled subtypes
        disabledSubtypes: {},
        // disabled fields
        disableFields: ['autocomplete', 'file', 'hidden'],
        // disables html in field labels
        disableHTMLLabels: false,
        // removes the injected style
        disableInjectedStyle: false,
        // opens the edit panel on added field
        editOnAdd: false,
        // adds custom control configs
        fields: [],
        // warns user if before the remove a field from the stage
        fieldRemoveWarn: false,
        // DOM node or selector
        fieldEditContainer: null,
        // add groups of fields at a time
        inputSets: [],
        // custom notifications
        notify: {
            error: console.error,
            success: console.log,
            warning: console.warn,
        },
        // prevent clearAll from remove default fields
        persistDefaultFields: false,
        // callbakcs
        onAddField: (fieldData, fieldId) => fieldData,
        //onAddOption: () => null,
        onClearAll: () => {
            $scope.formName = null;
            angular.element('#FormName').val("");
        },
        onCloseFieldEdit: () => null,
        onOpenFieldEdit: () => null,
        onSave: (evt, formData) => {
            $scope.saveData(formData);
            //$scope.saveData(JSON.parse(formData));
            //window.sessionStorage.setItem('formData', JSON.stringify(formData));
        },
        // replaces an existing field by id.
        replaceFields: [],
        // user roles
        roles: {
            1: 'Administrator',
        },
        // smoothly scrolls to a field when its added to the stage
        scrollToFieldOnAdd: true,
        // shows action buttons
        showActionButtons: true,
        // sortable controls
        sortableControls: false,
        // sticky controls
        stickyControls: {
            enable: true,
            offset: {
                top: 5,
                bottom: 'auto',
                right: 'auto',
            },
        },
        // defines new types to be used with field base types such as button and input
        subtypes: {},
        // defines a custom output for new or existing fields.
        templates: {},
        // defines custom attributes for field types
        typeUserAttrs: {},
        // disabled attributes for specific field types
        typeUserDisabledAttrs: {},
        // adds functionality to existing and custom attributes using onclone and onadd events. Events return JavaScript DOM elements.
        typeUserEvents: {},
    });

    //var formRenderOptions = {
    //    formData: '[{"type":"header","subtype":"h1","label":"Test Form"},{"type":"text","required":false,"label":"Name","className":"form-control","name":"text-1678794809195-0","subtype":"text"},{"type":"radio-group","required":false,"label":"Gender","inline":false,"name":"radio-group-1678794784301-0","other":false,"values":[{"label":"Male","value":"option-1","selected":false},{"label":"Female","value":"option-2","selected":false}]}]'
    //}
    //var formRenderInstance = $('#form-render').formRender(formRenderOptions);
    //console.log(formRenderInstance.userData);

    $scope.saveData = function (json) {
        if ($scope.formName) {
            console.log(json);
            var data = new FormData();
            data.append('formdata', json);
            data.append('FormName', $scope.formName);
            var url = $rootScope.path + "Home/SaveForm";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                $scope.response = response.data;
                if (response.data == "Success") {
                    $scope.getAllForms();
                    alertify.success('Form Created Successfully')
                } else {
                    alertify.error('Error Creating Form')
                }
               
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }
        else {
            alertify.error('Enter Form name');
        }
    }
    $scope.getAllForms = function () {
        var url = $rootScope.path + "Home/getFormsForAdmin";
        $http.get(url).then(function mySuccess(response) {
            $scope.UserForms = response.data[0];
            console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getAllFormsUser = function () {
        var url = $rootScope.path + "Home/getFormsForUser";
        $http.get(url).then(function mySuccess(response) {
            $scope.FormsById = response.data[0];
            console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.loadForm = function () {
        var url = $rootScope.path + "Json/testForm.json?v=" + Math.random();
        $http.get(url).then(function mySuccess(response) {
            /*$scope.response2 = response.data;*/
            var jsonparse = JSON.parse(response.data);
            FormBuilder.actions.setData(jsonparse);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.openForm = function (name,data) {
        $scope.formName = name;
        var jsonparse = JSON.parse(data);
        FormBuilder.actions.setData(jsonparse);
    }
    //$scope.RenderForm = function (name, data) {
    //    var jsonparse = JSON.parse(data);
    //    console.log(data);
    //    var formRenderOptions = { formData: data };
    //    var formRenderInstance = $('#form-render').formRender(formRenderOptions);
    //}
});