var app = angular.module("myApp", ['angular-linq', 'ngStorage', 'checklist-model','printoutService'])
    .run(function ($rootScope) {
        if (window.location.hostname.toLowerCase().includes('localhost')) {
            $rootScope.path = window.location.origin + '/';
            $rootScope.server = '';
        }  else if (window.location.hostname.toLowerCase().includes('cloud.cricket-21.com') && window.location.pathname.toLowerCase().includes('/ams')) {
            $rootScope.path = window.location.origin + '/AMS/';
            $rootScope.server = '/AMS/';
        } else if (window.location.hostname.toLowerCase().includes('cloud.cricket-21.com') && window.location.pathname.toLowerCase().includes('/tms23')) {
            $rootScope.path = window.location.origin + '/tms23/';
            $rootScope.server = '/tms23/';
        } else {
            $rootScope.path = window.location.origin + '/tms23/';
            $rootScope.server = '/tms23/';
        }
    })

app.filter('unique', function () {
    return function (collection, keyname) {
        var output = [],
            keys = [];

        angular.forEach(collection, function (item) {
            var key = item[keyname];
            if (keys.indexOf(key) === -1) {
                keys.push(key);
                output.push(item);
            }
        });

        return output;
    };
});

app.directive('sortableColumn', function () {
    return {
        scope: {
            sortableColumn: '@'
        },
        restrict: 'A',
        transclude: true,
        template: '<a href="" ng-click="setSorting(sortableColumn)" ng-transclude></a>',
        link: function (scope, element, attrs, ctrl) {
            scope.setSorting = function (column) {
                scope.$parent.setSorting(column);
            };
        }
    };
});

app.filter('to_trusted', ['$sce', function ($sce) {
    return function (text) {
        return $sce.trustAsHtml(text);
    };
}]);

app.filter("emptyToEnd", function () {
    
    return function (array, arrKey) {
        if (!angular.isArray(array)) return;
        var present = array.filter(function (item) {
            return item[key];
        });
        var empty = array.filter(function (item) {
            return !item[key]
        });
        return present.concat(empty);
    };
});
app.filter('customDateFormat', function () {
    return function (input) {
        var date = new Date(input);
        var day = date.getDate();
        var month = date.getMonth() + 1; // Month is zero-based
        var year = date.getFullYear();

        // Pad day and month with leading zeros if needed
        if (day < 10) {
            day = '0' + day;
        }
        if (month < 10) {
            month = '0' + month;
        }

        return day + month + year;
    };
});
app.filter('formatNumber', function () {
    return function (input) {
        if (input === null || input === undefined) {
            return '0';
        }
        var number = parseFloat(input);
        if (number !== 0) {
            return number.toFixed(1);
        }
        return '0';
    };
});
app.service("appService", function ($http) {
    this.getData = function (url) {
        var result = $http({
            method: "GET",
            url: url
        }).then(function mySuccess(response) {
            return response;
        }, function myError(response) {
            return "Error";
            console.log("ERROR!!!")
        });
        return result;
    }
    this.postData = function (url, data) {
        var result = $http({
            method: "POST",
            url: url,
            headers: { 'Content-Type': 'application/json' },
            params: data
        }).then(function mySuccess(response) {
            return response;
        }, function myError(response) {
            return response;
            console.log(url + " : ERROR on Post !!!")
        });

        return result;
    }

    this.postParams = function (url, data) {

        var result = $http({
            method: "POST",
            url: url,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            },
            params: $.params(data)
        }).then(function mySuccess(response) {
            return response;
        }, function myError(response) {
            return response;
            console.log(url + " : ERROR on Post !!!")
        });

        return result;
    }

    this.postAppend = function (url, data) {

        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            return response;
        }, function myError(response) {
            return "Error";
            console.log(url + " : ERROR on Post !!!")
        });
        return result;
    }
});

app.service('NotificationManager', function ($http, $rootScope) {
    this.sendNofication = function (Title,Message,UserId,Link) {
        let data = new FormData();
        data.append('title', Title);
        data.append('message', Message);
        data.append('user', UserId);
        data.append('link', Link);
        let url = $rootScope.path + 'Admin/SendNotification';
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                console.log("Notified Successfully");
            }
            else {
                console.error('Error Sending Notification');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    this.markAsRead = function (id,all) {
        let data = new FormData();
        data.append('ID', id);
        data.append('All', all);
        let url = $rootScope.path + 'Admin/MarkAsRead';
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                console.log("SuccessFully Read");
                $scope.getNotifications();
            }
            else {
                console.error('Error Reading Notification');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
})

app.service('FormBuilder', function ($http,$rootScope) {
    let service = this;
    let FormRender; let formRenderInstance; var FormName;
    console.log($rootScope.path)
    this.FormRender = function (id, autoid, formid) {
        var url = $rootScope.path + "/Coach/renderReportForm?fid=" + formid + "&id=" + autoid;
        $http.get(url).then(function successCallback(response) {
            var data = response.data;
            var formData = data[1][0].FORMDATA;
            if (formData) {
                FormRender = angular.element('#' + id);
                var formRenderOptions = { formData: formData };
                formRenderInstance = FormRender.formRender(formRenderOptions);
                if (data[0].length > 0) {
                    service.RenderFormData(data[1][0].FORMDATA, data[0]);
                }
            }
        });
        
    }
    this.getFormName = function (id, autoid, formid) {
        var url = $rootScope.path + "/Coach/renderReportForm?fid=" + formid + "&id=" + autoid;
        $http.get(url).then(function successCallback(response) {
            var data = response.data;
            FormName = data[1][0].NAME;
            document.getElementById(id).textContent = FormName;
        });
    }
    this.RenderFormData = function (json, data) {
        var Totaldata = data;
        var jsonparse = JSON.parse(json);
        var textField = [];
        var SelectField = [];
        var HeaderField = [];
        var NumberField = [];
        var RadioField = [];
        var TextAreaField = [];
        var DateField = [];
        var CheckBoxField = [];
        var RatingField = [];
        for (key in jsonparse) {
            if (jsonparse[key].type == 'text') {
                textField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'select') {
                SelectField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'header') {
                HeaderField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'number') {
                NumberField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'date') {
                DateField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'textarea') {
                TextAreaField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'checkbox-group') {
                CheckBoxField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'radio-group') {
                RadioField.push(jsonparse[key]);
            }
            else if (jsonparse[key].type == 'starRating') {
                RatingField.push(jsonparse[key]);
            }

        }

        if (textField.length > 0) {
            var count = 1;
            for (let i = 0; i < textField.length && count <= 50; i++) {
                var name = textField[i].name;
                //var field = ;
                //name.value = Totaldata[0].Form_Desc_V + count;
                var element = document.getElementsByName(name);
            element[0].value = Totaldata[0]['Form_Desc_V' + count];
                count++;
            }
        }
        if (NumberField.length > 0) {
            var count = 51;
            for (let i = 0; i < NumberField.length && count <= 100; i++) {
                var name = NumberField[i].name;
                //var field = ;
                //name.value = Totaldata[0].Form_Desc_V + count;
                var element = document.getElementsByName(name);
                element[0].value = Totaldata[0]['Form_Desc_V' + count];
                count++;
            }
        }
        if (DateField.length > 0) {
            var count = 101;
            for (let i = 0; i < DateField.length && count <= 125; i++) {
                var name = DateField[i].name;
                //var field = ;
                //name.value = Totaldata[0].Form_Desc_V + count;
                var element = document.getElementsByName(name);
                if (Totaldata[0]['Form_Desc_V' + count]) {
                    var num = Totaldata[0]['Form_Desc_V' + count].match(/\d+/g);
                    var date = new Date(parseFloat(num[0]));
                    var day = ("0" + date.getDate()).slice(-2);
                    var month = ("0" + (date.getMonth() + 1)).slice(-2);

                    var today = date.getFullYear() + "-" + (month) + "-" + (day);
                    //var dateString = date.getMonth() + 1  + "-" + date.getDate() + "-" + date.getFullYear();
                    element[0].value = today;
                }


                count++;
            }
        }
        if (SelectField.length > 0) {
            var count = 126;
            for (let i = 0; i < SelectField.length && count < 150; i++) {
                var name = SelectField[i].name;
                //var field = ;
                //name.value = Totaldata[0].Form_Desc_V + count;
                var element = document.getElementsByName(name)[0];
                for (var j = 0; j < element.length; j++) {
                    if (element.options[j].label == Totaldata[0]['Form_Desc_V' + count]) {
                        element.options[j].selected = true;
                    }
                }
                //element[0].value = Totaldata[0]['Form_Desc_V' + count];
                count++;
            }
        }
        if (RadioField.length > 0) {
            var count = 151;
            for (let i = 0; i < RadioField.length && count < 225; i++) {
                var name = RadioField[i].name;
                var element = document.getElementsByName(name);
                for (var j = 0; j < element.length; j++) {
                    var labeltext = $("label[for='" + element[j].id + "']").text()
                    if (labeltext == Totaldata[0]['Form_Desc_V' + count]) {
                        element[j].checked = true;
                    }
                }
                //element[0].value = Totaldata[0]['Form_Desc_V' + count];
                count++;
            }
        }
        if (CheckBoxField.length > 0) {
            var count = 226;
            for (let i = 0; i < CheckBoxField.length && count <= 250; i++) {
                var name = CheckBoxField[i].name;
                //var field = ;
                //name.value = Totaldata[0].Form_Desc_V + count;
                var element = document.getElementsByName(name + '[]');
                for (var j = 0; j < element.length; j++) {
                    element[j].checked = false;
                    if (Totaldata[0]['Form_Desc_V' + count]) {
                        var split = Totaldata[0]['Form_Desc_V' + count].split(',');
                        if (split.length > 0) {

                            for (let k = 0; k < split.length; k++) {
                                var labeltext = $("label[for='" + element[j].id + "']").text()
                                if (labeltext == split[k]) {
                                    element[j].checked = true;
                                }
                            }
                        }
                    } else {
                        element[j].checked = false;
                    }
                    //if (element[j].value == Totaldata[0]['Form_Desc_V' + count]) {
                    //    element[j].checked = true;
                    //}
                }
                //element[0].value = Totaldata[0]['Form_Desc_V' + count];
                count++;
            }
        }
        if (TextAreaField.length > 0) {
            var count = 251;
            for (let i = 0; i < TextAreaField.length && count <= 275; i++) {
                var name = TextAreaField[i].name;
                //var field = ;
                //name.value = Totaldata[0].Form_Desc_V + count;
                var element = document.getElementsByName(name);
                element[0].value = Totaldata[0]['Form_Desc_V' + count];
                count++;
            }
        }


        if (RatingField.length > 0) {
            var count = 276;
            for (let i = 0; i < RatingField.length && count <= 300; i++) {
                var name = RatingField[i].name;
                var $rateYo = $("#" + name).rateYo({
                    fullStar: true
                });
                //var field = ;
                //var value = ;
                $rateYo.rateYo("rating", Totaldata[0]['Form_Desc_V' + count]);
                count++;
            }

        }
    }
    this.clearEntries = function () {
        formRenderInstance.clear();
    }
    this.RenderFormByData = function (formdata, id) {
        FormRender = angular.element('#' + id);
        var formRenderOptions = { formData: formdata };
        formRenderInstance = FormRender.formRender(formRenderOptions);
    }
    this.GenerateQueryForInsert = function (SetShowStatus) {
        let DataSet = {};
        DataSet.status = false;
        formRenderInstance = FormRender.formRender("userData");
        var textField = [];
        var SelectField = [];
        var HeaderField = [];
        var NumberField = [];
        var RadioField = [];
        var TextAreaField = [];
        var DateField = [];
        var CheckBoxField = [];
        var RatingField = [];
        for (key in formRenderInstance) {
            if (formRenderInstance[key].type == 'text') {
                textField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'select') {
                SelectField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'header') {
                HeaderField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'number') {
                NumberField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'date') {
                DateField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'textarea') {
                TextAreaField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'checkbox-group') {
                CheckBoxField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'radio-group') {
                RadioField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'starRating') {
                RatingField.push(formRenderInstance[key]);
            }
            // code block to be executed
        }
        var data = '';
        var dataVal = '';
        var count = 1;
        for (let i = 0; i <= 50; i++) {
            if (count <= 50) {
                if (i < textField.length) {
                    if (textField[i].required && (textField[i].userData != undefined && textField[i].userData[0] != '') && SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        var text = textField[i].userData[0];
                        if (text.includes("'")) {
                            text = text.replaceAll("'", "''");
                        }
                        dataVal += "'" + text + "',";
                    }
                    else if (!textField[i].required || SetShowStatus == 0) {
                        data += 'Form_desc_V' + count + ",";
                        var text = textField[i].userData[0];
                        if (text.includes("'")) {
                            text = text.replaceAll("'", "''");
                        }
                        dataVal += "'" + text + "',";
                    }
                    else {
                        alertify.error(textField[i].label + " FIELD IS MANDATORY");
                        return;
                    }

                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

            }
            count++;
        }

        var count = 51;
        for (let i = 0; i <= 50; i++) {
            if (count <= 100) {

                if (i < NumberField.length) {
                    if (NumberField[i].required && (NumberField[i].userData != undefined && NumberField[i].userData[0] != '') && SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + NumberField[i].userData[0] + "',";
                    } else if (!NumberField[i].required || SetShowStatus == 0) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + NumberField[i].userData[0] + "',";
                    } else {
                        alertify.error(NumberField[i].label + " FIELD IS MANDATORY");
                        return;
                    }

                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }
        var count = 101;
        for (let i = 0; i <= 25; i++) {
            if (count <= 125) {

                if (i < DateField.length) {
                    if (DateField[i].required && (DateField[i].userData != undefined && DateField[i].userData[0] != '') && SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + DateField[i].userData[0] + "',";
                    } else if (!DateField[i].required || SetShowStatus == 0) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + DateField[i].userData[0] + "',";
                    } else {
                        alertify.error(DateField[i].label + " FIELD IS MANDATORY");
                        return;
                    }

                } else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }

        var count = 126;
        for (let i = 0; i <= 25; i++) {
            if (count <= 150) {
                //data.append('FormName', FormName);
                if (i < SelectField.length) {
                    if (SelectField[i].required && (SelectField[i].userData != undefined && SelectField[i].userData[0] != '') && SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        //dataVal += "'" + SelectField[i].userData[0] + "',";
                        var userdata = SelectField[i].userData;
                        if (userdata) {
                            userdata = userdata[0].replaceAll("'", "''");
                            for (let l = 0; l < SelectField[i].values.length; l++) {
                                if (SelectField[i].values[l].value == userdata) {
                                    dataVal += "'" + SelectField[i].values[l].label.replaceAll("'", "''") + "',";
                                }
                            }
                        } else {
                            dataVal += null + ",";
                        }
                    }
                    else if (!SelectField[i].required || SetShowStatus == 0) {
                        data += 'Form_desc_V' + count + ",";
                        //dataVal += "'" + SelectField[i].userData[0] + "',";
                        var userdata = SelectField[i].userData;
                        if (userdata.length>0) {
                            userdata = userdata[0].replaceAll("'", "''");
                            for (let l = 0; l < SelectField[i].values.length; l++) {
                                if (SelectField[i].values[l].value == userdata) {
                                    dataVal += "'" + SelectField[i].values[l].label.replaceAll("'", "''") + "',";
                                }
                            }
                        } else {
                            dataVal += null + ",";
                        }
                    }
                    else {
                        alertify.error(SelectField[i].label + " FIELD IS MANDATORY");
                        return;
                    }
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }
                count++;
            }

        }

        var count = 151;
        for (let i = 0; i <= 75; i++) {
            if (count <= 225) {
                if (i < RadioField.length) {
                    if (RadioField[i].required && (RadioField[i].userData.length>0 && RadioField[i].userData != undefined && RadioField[i].userData[0] != '') && SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        //dataVal += "'" + RadioField[i].userData[0] + "',";
                        var userdata = RadioField[i].userData;
                        if (userdata) {
                            userdata = userdata[0]
                            for (let l = 0; l < RadioField[i].values.length; l++) {
                                if (RadioField[i].values[l].value == userdata) {
                                    dataVal += "'" + RadioField[i].values[l].label + "',";
                                }
                            }
                        } else {
                            dataVal += null + ",";
                        }
                    }
                    else if (!RadioField[i].required || SetShowStatus == 0) {
                        data += 'Form_desc_V' + count + ",";
                        //dataVal += "'" + RadioField[i].userData[0] + "',";
                        var userdata = RadioField[i].userData;
                        if (userdata.length>0) {
                            userdata = userdata[0]
                            for (let l = 0; l < RadioField[i].values.length; l++) {
                                if (RadioField[i].values[l].value == userdata) {
                                    dataVal += "'" + RadioField[i].values[l].label + "',";
                                }
                            }
                        } else {
                            dataVal += null + ",";
                        }
                    }
                    else {
                        alertify.error(RadioField[i].label + " FIELD IS MANDATORY");
                        return;
                    }
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }
                count++;
            }

        }

        var count = 226;
        for (let i = 0; i <= 25; i++) {
            if (count <= 250) {

                if (i < CheckBoxField.length) {
                    if (CheckBoxField[i].required && (CheckBoxField[i].userData != undefined && CheckBoxField[i].userData[0] != '') && SetShowStatus == 1) {
                        var str = '';
                        for (var j = 0; j < CheckBoxField[i].values.length; j++) {
                            str += CheckBoxField[i].values[j].label + "|";
                            //console.log(str);
                        }
                        data += 'Form_desc_V' + count + ",";
                        //dataVal += "'" + CheckBoxField[i].userData[0] + "',";
                        var userdata = CheckBoxField[i].userData;
                        var str1 = '';
                        if (userdata.length>0) {
                            userdata = userdata[0];

                            if (CheckBoxField[i].userData) {
                                for (let k = 0; k < CheckBoxField[i].userData.length; k++) {
                                    for (let l = 0; l < CheckBoxField[i].values.length; l++) {
                                        if (CheckBoxField[i].userData[k] == CheckBoxField[i].values[l].value) {
                                            str1 += CheckBoxField[i].values[l].label + ',';
                                        }
                                    }
                                }
                                dataVal += "'" + str1.replaceAll("'", "''") + "',";
                            }
                        } else {
                            dataVal += null + ",";
                        }
                    }
                    else if (!CheckBoxField[i].required || SetShowStatus == 0) {
                        var str = '';
                        for (var j = 0; j < CheckBoxField[i].values.length; j++) {
                            str += CheckBoxField[i].values[j].label + "|";
                            //console.log(str);
                        }
                        data += 'Form_desc_V' + count + ",";
                        //dataVal += "'" + CheckBoxField[i].userData[0] + "',";
                        var userdata = CheckBoxField[i].userData;
                        var str1 = '';
                        if (userdata) {
                            userdata = userdata[0];

                            if (CheckBoxField[i].userData) {
                                for (let k = 0; k < CheckBoxField[i].userData.length; k++) {
                                    for (let l = 0; l < CheckBoxField[i].values.length; l++) {
                                        if (CheckBoxField[i].userData[k] == CheckBoxField[i].values[l].value) {
                                            str1 += CheckBoxField[i].values[l].label + ',';
                                        }
                                    }
                                }
                                dataVal += "'" + str1.replaceAll("'", "''") + "',";
                            }
                        } else {
                            dataVal += null + ",";
                        }
                    }
                    else {
                        alertify.error(CheckBoxField[i].label + " FIELD IS MANDATORY");
                        return;
                    }
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }


        var count = 251;
        for (let i = 0; i <= 25; i++) {
            if (count <= 275) {
                if (i < TextAreaField.length) {
                    if (TextAreaField[i].required && (TextAreaField[i].userData != undefined && TextAreaField[i].userData[0] != '') && SetShowStatus == 1) {
                        var Userdata = TextAreaField[i].userData[0];
                        Userdata = Userdata.replaceAll("'", "''");
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + Userdata.replaceAll("'", "''") + "',";
                    }
                    else if (!TextAreaField[i].required || SetShowStatus == 0) {
                        var Userdata = TextAreaField[i].userData[0];
                        Userdata = Userdata.replaceAll("'", "''");
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + Userdata.replaceAll("'", "''") + "',";
                    }
                    else {
                        alertify.error(TextAreaField[i].label + " FIELD IS MANDATORY");
                        return;
                    }
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }
        var count = 276;
        for (let i = 0; i <= 25; i++) {
            if (count <= 300) {
                if (i < RatingField.length) {
                    //var Userdata = RatingField[i].name;
                    var $rateYo = $("#" + RatingField[i].name).rateYo({
                        fullStar: true
                    });
                    var rating = $rateYo.rateYo("rating");
                    //Userdata = Userdata.replaceAll("'", "''");
                    data += 'Form_desc_V' + count + ",";
                    dataVal += "'" + rating + "',";
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }
                count++;
            }
            
        }
        DataSet.status = true;
        DataSet.data = data;
        DataSet.dataval = dataVal;
        return DataSet;
    }


    this.GenerateQueryForUpdate = function () {
        let DataSet = {};
        DataSet.status = false;
        formRenderInstance = FormRender.formRender("userData");
        var textField = [];
        var SelectField = [];
        var HeaderField = [];
        var NumberField = [];
        var RadioField = [];
        var TextAreaField = [];
        var DateField = [];
        var CheckBoxField = [];
        var RatingField = [];
        for (key in formRenderInstance) {
            if (formRenderInstance[key].type == 'text') {
                textField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'select') {
                SelectField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'header') {
                HeaderField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'number') {
                NumberField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'date') {
                DateField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'textarea') {
                TextAreaField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'checkbox-group') {
                CheckBoxField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'radio-group') {
                RadioField.push(formRenderInstance[key]);
            }
            else if (formRenderInstance[key].type == 'starRating') {
                RatingField.push(formRenderInstance[key]);
            }
            // code block to be executed
        }
        var dataVal = '';
        var count = 1;
        for (let i = 0; i <= 50; i++) {
            if (count <= 50) {
                if (i < textField.length) {
                    var text = textField[i].userData[0];
                    if (text.includes("'")) {
                        text = text.replaceAll("'", "''");
                    }
                    dataVal += 'Form_desc_V' + count + " = '" + text + "',";
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

            }
            count++;
        }

        var count = 51;
        for (let i = 0; i <= 50; i++) {
            if (count <= 100) {

                if (i < NumberField.length) {
                    dataVal += 'Form_desc_V' + count + " = '" + NumberField[i].userData[0] + "',";
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }
        var count = 101;
        for (let i = 0; i <= 25; i++) {
            if (count <= 125) {

                if (i < DateField.length) {
                    dataVal += 'Form_desc_V' + count + " = '" + DateField[i].userData[0] + "',";
                } else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }

        var count = 126;
        for (let i = 0; i <= 25; i++) {
            if (count <= 150) {
                if (i < SelectField.length) {
                    var userdata = SelectField[i].userData;
                    if (userdata) {
                        userdata = userdata[0];
                        for (let l = 0; l < SelectField[i].values.length; l++) {
                            if (SelectField[i].values[l].value == userdata) {
                                dataVal += 'Form_desc_V' + count + " = '" + SelectField[i].values[l].label.replaceAll("'", "''") + "',";
                            }
                        }
                    } else {
                        dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                    }
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }
                count++;
            }

        }




        var count = 151;
        for (let i = 0; i <= 75; i++) {
            if (count <= 225) {
                if (i < RadioField.length) {
                    var userdata = RadioField[i].userData;
                    if (userdata) {
                        userdata = userdata[0];
                        for (let l = 0; l < RadioField[i].values.length; l++) {
                            if (RadioField[i].values[l].value == userdata) {
                                dataVal += 'Form_desc_V' + count + " = '" + RadioField[i].values[l].label + "',";
                            }
                        }
                    } else {
                        dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                    }
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }
                count++;
            }

        }

        var count = 226;
        for (let i = 0; i <= 25; i++) {
            if (count <= 250) {

                if (i < CheckBoxField.length) {
                    var str1 = '';
                    var userdata = CheckBoxField[i].userData;
                    if (userdata) {
                        userdata = userdata[0];

                        if (CheckBoxField[i].userData) {
                            for (let k = 0; k < CheckBoxField[i].userData.length; k++) {
                                for (let l = 0; l < CheckBoxField[i].values.length; l++) {
                                    if (CheckBoxField[i].userData[k] == CheckBoxField[i].values[l].value) {
                                        str1 += CheckBoxField[i].values[l].label + ',';
                                    }
                                }
                            }
                            dataVal += 'Form_desc_V' + count + " = '" + str1 + "',";
                        }
                    } else {
                        dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                    }
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }


        var count = 251;
        for (let i = 0; i <= 25; i++) {
            if (count <= 275) {
                if (i < TextAreaField.length) {
                    var Userdata = TextAreaField[i].userData[0];
                    Userdata = Userdata.replaceAll("'", "''");
                    dataVal += 'Form_desc_V' + count + " = '" + Userdata + "',";
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }
        var count = 276;
        for (let i = 0; i <= 25; i++) {
            if (count <= 300) {
                if (i < RatingField.length) {
                    var $rateYo = $("#" + RatingField[i].name).rateYo({
                        fullStar: true
                    });
                    var rating = $rateYo.rateYo("rating");
                    RatingField[i].value = rating;
                    dataVal += 'Form_desc_V' + count + " = '" + rating + "',";
                }
                else {
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }
        }
        DataSet.status = true;
        DataSet.dataval = dataVal;
        return DataSet;
    }

})
angular.module('printoutService', [])
    .factory('printout', ['$window', function ($window) {
        return function (e, options) {
            let defaults = {
                pageTitle: $window.document.title,
                importCSS: true,
                inlineStyle: true,
                autoPrint: true,
                autoPrintDelay: 1000,
                closeAfterPrint: true,
                header: null,
                footer: null,
                noPrintClass: 'no-print',
                autoHide: true,
                printLayout: 'portrait',
                ignoreClasses: ['.ignore'] 
            };

            angular.element(e).removeClass('d-none');
            let config = angular.extend({}, defaults, options),
                element = null;
            const isDomEntity = entity => typeof entity === 'object' && entity.nodeType !== undefined;

            element = isDomEntity(e) ? e : $window.document.querySelector(e);

            // Add print layout class to body
            $window.document.body.classList.add('print-' + config.printLayout);

            // Add ignore classes to array
            let ignoreSelectors = config.ignoreClasses.join(',');

            // Hide elements with ignore classes
            let ignoreElements = element.querySelectorAll(ignoreSelectors);
            ignoreElements.forEach(el => {
                el.classList.add('ignore-print');
            });

            if (config.header != null) {
                config.header = `<div style="text-align:center">
    <img src="https://ksca.cricket-21.com/tms23/Content/images/kscalogo.png" style="width:100px;margin-bottom:20px">
      <div style="font-size: 24px; font-weight: 600; margin-bottom: 20px;color:#3d3d3d;text-decoration: underline;">${config.header}</div>
  </div>`;

            }

            if (config.footer != null && isDomEntity(config.footer)) {
                config.footer = config.footer.outerHTML;
            }

            let win = $window.open('', ''),
                head = '<meta charset="UTF-8"><title>' + config.pageTitle + '</title>';

            const getLink = (link) => {
                let clone = link.cloneNode(true);
                clone.href = (new $window.URL(clone.href, $window.location)).href;
                return clone.outerHTML;
            };

            if (config.importCSS) {
                let links = $window.document.querySelectorAll('link');
                for (let i = 0; i < links.length; i++) {
                    head += getLink(links[i]);
                }
            }

            if (config.inlineStyle) {
                let styles = $window.document.querySelectorAll('style');
                for (let i = 0; i < styles.length; i++) {
                    head += styles[i].outerHTML;
                }
            }

            win.document.documentElement.setAttribute('dir', $window.document.documentElement.getAttribute('dir'));
            win.document.head.innerHTML = head;
            win.document.body.innerHTML = config.header;

            element = element.cloneNode(true);

            // Remove ignore elements from clone
            let clonedIgnoreElements = element.querySelectorAll('.ignore-print');
            clonedIgnoreElements.forEach(el => {
                el.parentNode.removeChild(el);
            });

            win.document.body.appendChild(element);

            if (config.footer != null) {
                win.document.body.insertAdjacentHTML('beforeend', config.footer);
            }

            if (config.autoPrint) {
                win.setTimeout(() => {
                    win.print();
                    if (config.closeAfterPrint) {
                        win.close();
                    }
                }, config.autoPrintDelay);
            }
            setTimeout(() => {
                $window.document.body.classList.remove('print-' + config.printLayout);
            }, config.autoPrintDelay);

            if (config.autoHide) {
                angular.element(e).addClass('d-none');
            }
        };
    }]);

app.directive('contenteditable', ['$sce', function ($sce) {
    return {
        restrict: 'A', // only activate on element attribute
        require: '?ngModel', // get a hold of NgModelController
        link: function (scope, element, attrs, ngModel) {
            if (!ngModel) return; // do nothing if no ng-model

            // Specify how UI should be updated
            ngModel.$render = function () {
                // Trust the HTML content before setting it
                element.html($sce.trustAsHtml(ngModel.$viewValue || ''));
            };

            // Listen for change events to enable binding
            element.on('blur keyup change', function () {
                scope.$evalAsync(read);
            });
            read(); // initialize

            // Write data to the model
            function read() {
                var html = element.html();
                // When we clear the content editable the browser leaves a <br> behind
                // If strip-br attribute is provided then we strip this out
                if (attrs.stripBr && html == '<br>') {
                    html = '';
                }
                // Trust the HTML content before setting it to the model
                ngModel.$setViewValue($sce.trustAsHtml(html));
            }
        }
    };
    

}]);


