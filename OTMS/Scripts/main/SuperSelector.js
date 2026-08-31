
app.controller("SuperSelectorController", function ($scope, $rootScope, $http, $linq) {
    $scope.PageLoad = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.CurrPageSelector = classA;
        $scope.getAllFormsUser('Batting');
        $scope.getUserDetails();
        //$scope.loadReportData();
        //$scope.getAllFormsSelector();
        $scope.OpenTableEditAndView();
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    }
    $scope.PageLoadForms = function () {

        var url_string = window.location.href;
        var url = new URL(url_string);
        var Category = url.searchParams.get("Category");
        $scope.CategoryForHeader = Category;
        $scope.getFormsByCategory(Category);
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    };
    $scope.PageLoadViewPlayer = function () {
        $scope.toggleActiveSelector = 'SE-ViewPlayers';
        $scope.compid = "1";
        $scope.getPlayerStats();
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    }
    $scope.PageLoadPlayerDetails = function () {

        var url_string = window.location.href;
        var url = new URL(url_string);
        var pid = url.searchParams.get("pid");
        $scope.getNewStats(pid);
    }
    var formRenderOptions;
    var FormRenderViewOnly = angular.element('#form-render-readonly');

    angular.element("#calendar").evoCalendar({
        calendarEvents: [{
            id: 'bHay68s', // Event's ID (required)
            name: "New Year", // Event name (required)
            date: "January/1/2023", // Event date (required)
            type: "holiday", // Event type (required)
            everyYear: true // Same event every year (optional)
        },
        {
            name: " ",
            // badge: "02/13 - 02/15", // Event badge (optional)
            date: "May/12/2023", // Date range
            description: "U-16 League match - Team A v Team B", // Event description (optional)
            type: "event",
            color: "red" // Event custom color (optional)
        },
        {
            name: " ",
            // badge: "02/13 - 02/15", // Event badge (optional)
            date: "May/13/2023", // Date range
            description: "U-16 League match - Team A v Team B", // Event description (optional)
            type: "event",
            color: "red" // Event custom color (optional)
        },
        {
            name: " ",
            // badge: "02/13 - 02/15", // Event badge (optional)
            date: "May/14/2023", // Date range
            description: "U-16 League match - Team A v Team B", // Event description (optional)
            type: "event",
            color: "red" // Event custom color (optional)
        },
        {
            name: " ",
            // badge: "02/13 - 02/15", // Event badge (optional)
            date: "May/15/2023", // Date range
            description: "U-16 League match - Team A v Team B", // Event description (optional)
            type: "event",
            color: "red" // Event custom color (optional)
        }
        ]
    });
    $scope.openRenderForm = function () {
        $("#form-render-New").empty();
        $scope.ReviewForm = '';
        $scope.FormNameCoach_new = '';
        //$scope.CurrPageCoach = 'CH-LoadForm';
        //$scope.getAllFormsUser();
        //console.log(window.location);
    }
    $scope.loadReportData = function () {
        var url = $rootScope.path + "Coach/getreportNames";
        $http.get(url).then(function mySuccess(response) {
            $scope.ReportFormsName = response.data;
            //$scope.OpenReport($scope.ReportFormsName[0].formid)
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.OpenReport = function (fid) {
        $("#form-render").empty();
        $scope.FormNameCoach = "";
        //$scope.CurrPageCoach = 'CH-LoadReport';
        $scope.toggleActiveAdmin = 'CH-LoadReport';
        $scope.showRender = '';
        var url = $rootScope.path + "Coach/getreport?fid=" + fid;
        $http.get(url).then(function mySuccess(response) {
            $scope.ReviewForm = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }



    $scope.EditReportForm = function (id, fid) {
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + fid + "&id=" + id;
        $http.get(url).then(function mySuccess(response) {
            $scope.RenderReportForm = response.data;
            $scope.showRender = 'Show';
            $scope.resetbtn = true;
            //render(response.data[0][0].FormName, response.data[1][0].FORMDATA, response.data[0][0].FormID, response.data[0]);
            $scope.RenderFormNew(response.data[0][0].FormName, response.data[1][0].FORMDATA, response.data[0][0].FormID, id)
            //window.location.href = $rootScope.path + '/coach/loadform';
            console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.openReportloaction = function () {
        $("#form-render").empty();
        $scope.FormNameDD = "";
        //$scope.CurrPageCoach = 'CH-LoadReport';
        $scope.OpenReport($scope.ReportFormsName[0].formid)
        //console.log(window.location);
    }
    $scope.RenderFormNew = function (name, data, id, autoid) {
        $("#form-render-readonly").empty();
        $scope.FormAutoId = autoid;
        $scope.formId = id;
        $scope.FormNameDD = name;
        $scope.FormNameCoach_new = name;
        var jsonparse = JSON.parse(data);
        console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRenderNew.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + id + "&id=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            $scope.Totaldata = response.data[0];
            var jsonparse = JSON.parse(data);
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
                for (let i = 0; i < textField.length && count <= 25; i++) {
                    var name = textField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (NumberField.length > 0) {
                var count = 26;
                for (let i = 0; i < NumberField.length && count <= 50; i++) {
                    var name = NumberField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (DateField.length > 0) {
                var count = 51;
                for (let i = 0; i < DateField.length && count <= 75; i++) {
                    var name = DateField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    if ($scope.Totaldata[0]['Form_Desc_V' + count]) {
                        var num = $scope.Totaldata[0]['Form_Desc_V' + count].match(/\d+/g);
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
                var count = 76;
                for (let i = 0; i < SelectField.length && count < 100; i++) {
                    var name = SelectField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name)[0];
                    for (var j = 0; j < element.length; j++) {
                        if (element.options[j].label == $scope.Totaldata[0]['Form_Desc_V' + count]) {
                            element.options[j].selected = true;
                        }
                    }
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (RadioField.length > 0) {
                var count = 101;
                for (let i = 0; i < RadioField.length && count < 125; i++) {
                    var name = RadioField[i].name;
                    var element = document.getElementsByName(name);
                    for (var j = 0; j < element.length; j++) {
                        var labeltext = $("label[for='" + element[j].id + "']").text()
                        if (labeltext == $scope.Totaldata[0]['Form_Desc_V' + count]) {
                            element[j].checked = true;
                        }
                    }
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (CheckBoxField.length > 0) {
                var count = 126;
                for (let i = 0; i < CheckBoxField.length && count <= 150; i++) {
                    var name = CheckBoxField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name + '[]');
                    for (var j = 0; j < element.length; j++) {
                        element[j].checked = false;
                        if ($scope.Totaldata[0]['Form_Desc_V' + count]) {
                            var split = $scope.Totaldata[0]['Form_Desc_V' + count].split(',');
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
                        //if (element[j].value == $scope.Totaldata[0]['Form_Desc_V' + count]) {
                        //    element[j].checked = true;
                        //}
                    }
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (TextAreaField.length > 0) {
                var count = 151;
                for (let i = 0; i < TextAreaField.length && count <= 175; i++) {
                    var name = TextAreaField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }


            if (RatingField.length > 0) {
                var count = 176;
                for (let i = 0; i < RatingField.length && count <= 200; i++) {
                    var name = RatingField[i].name;
                    var $rateYo = $("#" + name).rateYo({
                        fullStar: true
                    });
                    //var field = ;
                    //var value = ;
                    $rateYo.rateYo("rating", $scope.Totaldata[0]['Form_Desc_V' + count]);
                    count++;
                }

            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }
    var FormRender = angular.element('#form-render');
    var FormRenderNew = angular.element('#form-render-New');
    $scope.RenderForm = function (name, data, id) {
        $scope.FormNameDD = name;
        $("#form-render-New").empty();
        $scope.ReviewForm = '';
        $scope.FormNameCoach_new = '';
        //$scope.CurrPageCoach = 'CH-LoadForm';
        $scope.toggleActiveAdmin = 'CH-LoadForm';
        $scope.formId = id;
        var jsonparse = JSON.parse(data);
        console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRender.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/getFormsForRender?formName='" + name + "'";
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }


    $scope.getAllFormsUser = function (category) {

    }


    $scope.UploadData = function () {
        var FormName = $scope.FormNameDD;
        var formData = new FormData();
        formData.append('FormName', FormName);
        const formRenderInstance = FormRender.formRender("userData");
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
        for (let i = 0; i <= 25; i++) {
            if (count <= 25) {
                if (i < textField.length) {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += "'" + textField[i].userData[0] + "',";
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

            }
            count++;
        }

        var count = 26;
        for (let i = 0; i <= 25; i++) {
            if (count <= 50) {

                if (i < NumberField.length) {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += "'" + NumberField[i].userData[0] + "',";
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }
        var count = 51;
        for (let i = 0; i <= 25; i++) {
            if (count <= 75) {

                if (i < DateField.length) {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += "'" + DateField[i].userData[0] + "',";
                } else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }

        var count = 76;
        for (let i = 0; i <= 25; i++) {
            if (count <= 100) {
                //data.append('FormName', FormName);
                if (i < SelectField.length) {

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
                if (i < RadioField.length) {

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
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }
                count++;
            }

        }

        var count = 126;
        for (let i = 0; i <= 25; i++) {
            if (count <= 150) {

                if (i < CheckBoxField.length) {
                    var str = '';
                    for (var j = 0; j < CheckBoxField[i].values.length; j++) {
                        str += CheckBoxField[i].values[j].label + "|";
                        console.log(str);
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
                                //if (CheckBoxField[i].userData[k])
                                //str1 += CheckBoxField[i].userData[k] + ',';
                            }
                            dataVal += "'" + str1.replaceAll("'", "''") + "',";
                        }
                    } else {
                        dataVal += null + ",";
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
        for (let i = 0; i <= 25; i++) {
            if (count <= 175) {
                if (i < TextAreaField.length) {

                    var Userdata = TextAreaField[i].userData[0];
                    Userdata = Userdata.replaceAll("'", "''");
                    data += 'Form_desc_V' + count + ",";
                    dataVal += "'" + Userdata.replaceAll("'", "''") + "',";
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }
        var count = 176;
        for (let i = 0; i <= 25; i++) {
            if (count <= 200) {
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

            }
            else {
                data += 'Form_desc_V' + count + ",";
                dataVal += null + ",";
            }

            count++;
        }

        formData.append('data', data);
        formData.append('dataVal', dataVal)
        formData.append('FORMID', $scope.formId)
        formData.append('category', $scope.CategoryName)
        console.log(data);
        var url = $rootScope.path + '/Selector/UploadTextFieldValues';
        var result = $http.post(
            url,
            formData, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                alertify.success('Form Submitted Successfully')
                formRenderOptions = { formData: $scope.formDataNew };
                var formRenderInstance = FormRender.formRender(formRenderOptions);
            } else {
                alertify.error('Error Submitting Form')
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.UploadDataNew = function () {
        var FormName = $scope.FormNameDD;
        var formData = new FormData();
        formData.append('FormName', FormName);
        const formRenderInstance = FormRenderNew.formRender("userData");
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
        for (let i = 0; i <= 25; i++) {
            if (count <= 25) {
                if (i < textField.length) {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + " = '" + textField[i].userData[0] + "',";
                }
                else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

            }
            count++;
        }

        var count = 26;
        for (let i = 0; i <= 25; i++) {
            if (count <= 50) {

                if (i < NumberField.length) {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + " = '" + NumberField[i].userData[0] + "',";
                }
                else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }
        var count = 51;
        for (let i = 0; i <= 25; i++) {
            if (count <= 75) {

                if (i < DateField.length) {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + " = '" + DateField[i].userData[0] + "',";
                } else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }

        var count = 76;
        for (let i = 0; i <= 25; i++) {
            if (count <= 100) {
                //data.append('FormName', FormName);
                if (i < SelectField.length) {

                    //data += 'Form_desc_V' + count + ",";
                    //dataVal += 'Form_desc_V' + count + " = '" + SelectField[i].userData[0] + "',";
                    var userdata = SelectField[i].userData;
                    if (userdata) {
                        userdata = userdata[0];
                        for (let l = 0; l < SelectField[i].values.length; l++) {
                            if (SelectField[i].values[l].value == userdata) {
                                //dataVal += "'" + SelectField[i].values[l].label + "',";
                                dataVal += 'Form_desc_V' + count + " = '" + SelectField[i].values[l].label.replaceAll("'", "''") + "',";
                            }
                        }
                    } else {
                        dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                    }
                }
                else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }
                count++;
            }

        }




        var count = 101;
        for (let i = 0; i <= 25; i++) {
            if (count <= 125) {
                if (i < RadioField.length) {

                    // data += 'Form_desc_V' + count + ",";
                    //dataVal += 'Form_desc_V' + count + " = '" + RadioField[i].userData[0] + "',";
                    var userdata = RadioField[i].userData;
                    if (userdata) {
                        userdata = userdata[0];
                        for (let l = 0; l < RadioField[i].values.length; l++) {
                            if (RadioField[i].values[l].value == userdata) {
                                //dataVal += "'" + RadioField[i].values[l].label + "',";
                                dataVal += 'Form_desc_V' + count + " = '" + RadioField[i].values[l].label + "',";
                            }
                        }
                    } else {
                        dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                    }
                }
                else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }
                count++;
            }

        }

        var count = 126;
        for (let i = 0; i <= 25; i++) {
            if (count <= 150) {

                if (i < CheckBoxField.length) {
                    //var str = '';
                    //for (var j = 0; j < CheckBoxField[i].values.length; j++) {
                    //    str += CheckBoxField[i].values[j].label + "|";
                    //    console.log(str);
                    //}
                    var str1 = '';
                    //if (CheckBoxField[i].userData) {
                    //    for (let k = 0; k < CheckBoxField[i].userData.length; k++) {
                    //        str1 += CheckBoxField[i].userData[k] + ',';
                    //    }
                    //}

                    //dataVal += 'Form_desc_V' + count + " = '" + str1 + "',";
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
                                //if (CheckBoxField[i].userData[k])
                                //str1 += CheckBoxField[i].userData[k] + ',';
                            }
                            dataVal += 'Form_desc_V' + count + " = '" + str1 + "',";
                        }
                    } else {
                        dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                    }
                }
                else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }


        var count = 151;
        for (let i = 0; i <= 25; i++) {
            if (count <= 175) {
                if (i < TextAreaField.length) {
                    //data += 'Form_desc_V' + count + ",";
                    var Userdata = TextAreaField[i].userData[0];
                    Userdata = Userdata.replaceAll("'", "''");
                    dataVal += 'Form_desc_V' + count + " = '" + Userdata + "',";
                }
                else {
                    //data += 'Form_desc_V' + count + ",";
                    dataVal += 'Form_desc_V' + count + ' = ' + null + ',';
                }

                count++;
            }

        }
        var count = 176;
        for (let i = 0; i <= 25; i++) {
            if (count <= 200) {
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
        //formData.append('data', data);
        formData.append('dataVal', dataVal)
        formData.append('FORMID', $scope.formId)
        formData.append('Autoid', $scope.FormAutoId)
        console.log(data);
        var url = $rootScope.path + '/Coach/UploadTextFieldValuesNew';
        var result = $http.post(
            url,
            formData, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                alertify.success('Form Submitted Successfully')
                $scope.showRender = '';
            } else {
                alertify.error('Error Submitting Form')
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    //$scope.OpenTableEditAndView = function (fid, name) {
    //    $scope.ReadonlyForm = false;
    //    $scope.FormNameDD = name;
    //    $scope.FormNameCoach = "";
    //    var url = $rootScope.path + "Selector/getreport?fid=" + fid;
    //    $http.get(url).then(function mySuccess(response) {
    //        if (response.data.length > 1) {
    //            $scope.showRender = '';
    //            $scope.ReviewForm = response.data;
    //        } else {
    //           /* $scope.showRender = 'show'*/
    //            $scope.ReviewForm = '';
    //        }

    //    }, function myError(response) {
    //        console.log(url + " : ERROR on Post !!!");
    //        return "Error";
    //    });
    //}

    $scope.RenderFormNewReadonly = function (name, data, id, autoid) {
        $("#form-render-New").empty();
        $scope.FormAutoId = autoid;
        $scope.formId = id;
        $scope.FormNameCoach = name;
        var jsonparse = JSON.parse(data);
        console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRenderViewOnly.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + id + "&id=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            $scope.Totaldata = response.data[0];
            var jsonparse = JSON.parse(data);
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
                for (let i = 0; i < textField.length && count <= 25; i++) {
                    var name = textField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].readOnly = true;
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (NumberField.length > 0) {
                var count = 26;
                for (let i = 0; i < textField.length && count <= 50; i++) {
                    var name = NumberField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].readOnly = true;
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (DateField.length > 0) {
                var count = 51;
                for (let i = 0; i < DateField.length && count <= 75; i++) {
                    var name = DateField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].readOnly = true;
                    if ($scope.Totaldata[0]['Form_Desc_V' + count]) {
                        var num = $scope.Totaldata[0]['Form_Desc_V' + count].match(/\d+/g);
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
                var count = 76;
                for (let i = 0; i < SelectField.length && count < 100; i++) {
                    var name = SelectField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name)[0];
                    element.disabled = true;
                    for (var j = 0; j < element.length; j++) {
                        if (element.options[j].label == $scope.Totaldata[0]['Form_Desc_V' + count]) {
                            element.options[j].selected = true;
                        }
                    }
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (RadioField.length > 0) {
                var count = 101;
                for (let i = 0; i < RadioField.length && count < 125; i++) {
                    var name = RadioField[i].name;
                    var element = document.getElementsByName(name);
                    for (var j = 0; j < element.length; j++) {
                        element[j].disabled = true;
                        var labeltext = $("label[for='" + element[j].id + "']").text()
                        if (labeltext == $scope.Totaldata[0]['Form_Desc_V' + count]) {
                            element[j].checked = true;

                        }
                    }
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (CheckBoxField.length > 0) {
                var count = 126;
                for (let i = 0; i < CheckBoxField.length && count <= 150; i++) {
                    var name = CheckBoxField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name + '[]');
                    for (var j = 0; j < element.length; j++) {
                        element[j].checked = false;
                        element[j].disabled = true;
                        if ($scope.Totaldata[0]['Form_Desc_V' + count]) {
                            var split = $scope.Totaldata[0]['Form_Desc_V' + count].split(',');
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
                        //if (element[j].value == $scope.Totaldata[0]['Form_Desc_V' + count]) {
                        //    element[j].checked = true;
                        //}
                    }
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (TextAreaField.length > 0) {
                var count = 151;
                for (let i = 0; i < TextAreaField.length && count <= 175; i++) {
                    var name = TextAreaField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].readOnly = true;
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }


            if (RatingField.length > 0) {
                var count = 176;
                for (let i = 0; i < RatingField.length && count <= 200; i++) {
                    //var name = RatingField[i].name;
                    var $rateYo = $("#" + RatingField[i].name).rateYo({
                        fullStar: true
                    });
                    RatingField[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    $rateYo.rateYo("rating", $scope.Totaldata[0]['Form_Desc_V' + count]);
                    $rateYo.rateYo("option", "readOnly", true);
                    //element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            //if (RatingField.length > 0) {
            //    var count = 51;
            //    var name = RatingField[0].name;
            //    RatingField[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
            //    $("#" + name).rateYo("rating", $scope.Totaldata[0]['Form_Desc_V' + count]);
            //    $("#" + name).rateYo("option", "readOnly", true);
            //    //$("#" + name).rateYo({
            //    //    rating: $scope.Totaldata[0]['Form_Desc_V' + count],
            //    //    readOnly: true
            //    //});
            //}
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }
    $scope.ViewReportFormReadonly = function (id, fid) {
        $scope.ReadonlyForm = false;
        $scope.resetbtn = true;
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + fid + "&id=" + id;
        $http.get(url).then(function mySuccess(response) {
            $scope.RenderReportForm = response.data;
            if (response.data.length > 0) {
                $scope.ReadonlyForm = true;
                $scope.resetbtn = true;
                $scope.RenderFormNewReadonly(response.data[0][0].FormName, response.data[1][0].FORMDATA, response.data[0][0].FormID, id)
            }

            console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    //$scope.getAllFormsSelector = function () {
    //    $scope.showRender = 'Hide';
    //    $scope.ReadonlyForm = false;
    //    $scope.currcategory = category;
    //    var url = $rootScope.path + "Selector/getFormsForSelector";
    //    $http.get(url).then(function mySuccess(response) {
    //        $scope.FormsById = response.data;
    //        console.log(response.data);
    //        if (response.data.length > 0) {

    //            $scope.FormNameDD = $scope.FormsById[0].NAME;
    //            $scope.OpenTableEditAndView($scope.FormsById[0].AUTOID, $scope.FormsById[0].NAME)
    //            //$scope.RenderForm($scope.FormsById[0].NAME, $scope.FormsById[0].FORMDATA, $scope.FormsById[0].AUTOID)
    //        } else {
    //            //$scope.showRender == 'show';
    //        }

    //    }, function myError(response) {
    //        console.log(url + " : ERROR on Post !!!");
    //        return "Error";
    //    });
    //}
    $scope.OpenTableEditAndView = function () {
        $scope.ReadonlyForm = false;
        $scope.FormNameDD = name;
        $scope.FormNameCoach = "";
        $scope.resetbtn = false;
        var url = $rootScope.path + "SuperSelector/getreportNew";
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            if (response.data.length > 0) {
                $scope.showRender = '';
                $scope.ReviewForm = response.data;
                $scope.playernamedd = [...new Map(response.data.map(item =>
                    [item['PLAYER_NAME'], item])).values()];
                $scope.categorydd = [...new Map(response.data.map(item =>
                    [item['CATEGORY'], item])).values()];
                $scope.usernamedd = [...new Map(response.data.map(item =>
                    [item['USERNAME'], item])).values()];
            } else {
                /* $scope.showRender = 'show'*/
                $scope.ReviewForm = '';
            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.ResetBack = function () {
        $scope.showRender = 'Hide';
        $scope.ReadonlyForm = false;
        $scope.resetbtn = false;
    }
    $scope.getFormsByCategory = function (Category) {
        $scope.CategoryName = Category;
        var url = $rootScope.path + "Selector/getFormsForSelector?Category=" + Category;
        $http.get(url).then(function mySuccess(response) {
            //$scope.FormsById = response.data;
            console.log(response.data);
            $scope.FormsById_New = response.data;
            if (response.data.length > 0) {
                $scope.FormNameCoach = response.data[0].NAME;
                $scope.RenderForm(response.data[0].NAME, response.data[0].FORMDATA, response.data[0].AUTOID)
            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getPlayerStats = function () {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/getotmsplayerstat?recordtype=all&compid="+$scope.compid;
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            $scope.ViewPlayerStats = response.data.Teams;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getNewStats = function (pid) {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetRecentMatches?playerid=" + pid;
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            $scope.BattingStats = response.data.Batting[0];
            if ($scope.BattingStats != undefined) {
                document.getElementById("provider-remote").value = $scope.BattingStats.Player;
            }
            $scope.FieldingStats = response.data.Fielding[0];
            $scope.BowlingStats = response.data.Bowling[0];
            $scope.RecentMatches = response.data.RecentMatch;
            $scope.RecentMatchesbowl = response.data.RecentMatchbowl;
            $scope.RecentMatchesfield = response.data.RecentMatchfield;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.PageLoadComparePlayers = function () {
        $scope.toggleActiveSelector = 'SE-ComparePlayers';
        $scope.getPlayerList();
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    }
    $scope.getPlayerList = function () {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetPlayerList";
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            $scope.ViewPlayerList = response.data.Players;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getPlayercompare = function () {
        var PlayerA = document.getElementById("PlayerA").value;
        var PlayerB = document.getElementById("PlayerB").value;
        var Category = document.getElementById("Category").value;
        $scope.Category = Category;
        if (Category) {
            if (PlayerA != PlayerB) {
                var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetPlayerCompare?playerid1=" + PlayerA + "&playerid2=" + PlayerB + "&category=" + Category;
                $http.get(url).then(function mySuccess(response) {
                    console.log(response.data);
                    $scope.player1 = response.data.Player1[0];
                    $scope.player2 = response.data.Player2[0];
                }, function myError(response) {
                    console.log(url + " : ERROR on Post !!!");
                    return "Error";
                });
            } else {
                alertify.error("Comparision Players Cannot be Same");
            }
        }
        else {
            alertify.error("Select Category");
        }


    }
    $scope.AddPlayersToList = function (playerid, playername) {
        $http({
            method: 'POST',
            url: $rootScope.path + "SuperSelector/AddToList",
            data: {
                playerid: playerid,
                playername: playername
            }
        }).then(function successCallback(response) {
            // This function will be called when the request is successful
            console.log(response.data);
            if (response.data == "Success") {
                alertify.success("Player Added To List");
            }
            else if (response.data == "Error") {
                alertify.error("Error Added to List");
            }
            else if (response.data == "Added") {
                alertify.success("Player Already Added");
            }
        }, function errorCallback(response) {
            // This function will be called when the request fails
            console.log(response.status);
        });
    }
    $scope.pageLoadFavorites = function () {
        $scope.toggleActiveSelector = 'SE-favorites';
        $scope.GetListFav();
    }
    $scope.GetListFav = function () {
        var url = $rootScope.path + "SuperSelector/getFavoritesFromList";
        $http.get(url).then(function mySuccess(response) {
            $scope.getFavorites = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.changecompetition = function () {
        $scope.getPlayerStats();
    }
    $scope.getUserDetails = function () {
        var url = $rootScope.path + "Login/GetUserDetails";
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data)
            $scope.UserID = response.data.UserId;
            $scope.RoleID = response.data.Role;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.ErrorAlert = function (msg) {
        alertify.error(msg);
    }

        $scope.options = {
            url: function (phrase) {
                return "https://cloud.cricket-21.com/cricketapi/api/otms/GetPlayernamelike?playername=" + phrase;
            },
            placeholder: "Search...",
            getValue: "PlayerName",
            list: {

                onClickEvent: function () {
                    $scope.selectedItemHJT = angular.element("#provider-remote").getSelectedItemData().Playerid;
                    window.location.href = $rootScope.path + 'SuperSelector/PlayerDetails?pid=' + $scope.selectedItemHJT;
                }
            }
        };
        angular.element("#provider-remote").easyAutocomplete($scope.options);
});