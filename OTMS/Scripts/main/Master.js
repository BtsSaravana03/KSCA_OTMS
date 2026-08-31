app.controller("ViewFormController", function ($scope, $rootScope, $http, $window) {
    var fid;
    $scope.pageloadviewform = function () {
        var url_string = window.location.href;
        var url = new URL(url_string);
        var aid = url.searchParams.get("aid");
        fid = url.searchParams.get("fid");
        $scope.ViewReportFormReadonly(aid, fid);
        $scope.RoleID = $window.localStorage.getItem('RoleID');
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

            //console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    var FormRenderViewOnly = angular.element('#form-render-readonly');
    $scope.RenderFormNewReadonly = function (name, data, id, autoid) {
        $("#form-render-New").empty();
        $scope.FormAutoId = autoid;
        $scope.formId = id;
        $scope.FormNameCoach = name;

        var jsonparse = JSON.parse(data);
        //console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRenderViewOnly.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + id + "&id=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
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
                for (let i = 0; i < textField.length && count <= 50; i++) {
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
                var count = 51;
                for (let i = 0; i < NumberField.length && count <= 100; i++) {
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
                var count = 101;
                for (let i = 0; i < DateField.length && count <= 125; i++) {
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
                var count = 126;
                for (let i = 0; i < SelectField.length && count < 150; i++) {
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
                var count = 151;
                for (let i = 0; i < RadioField.length && count < 225; i++) {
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
                var count = 226;
                for (let i = 0; i < CheckBoxField.length && count <= 250; i++) {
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
                var count = 251;
                for (let i = 0; i < TextAreaField.length && count <= 275; i++) {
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
                var count = 276;
                for (let i = 0; i < RatingField.length && count <= 300; i++) {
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
            if ($scope.RoleID !== "11") {
                if (fid == "23") {

                    var selected = angular.element("input[type='radio'][name='Rarefoot-Pronation-Left']:checked");
                    if (selected.length > 0) {
                        var selector = 'label[for=' + selected[0].id + ']';
                        var label = document.querySelector(selector);
                        //var selectedVal = selected.val();
                        var hidden = document.getElementById('hidden-Rarefoot-Left');
                        hidden.setAttribute('type', 'text');
                        hidden.setAttribute('disabled', true);
                        hidden.classList.add('form-control')
                        hidden.style.width = "570px";
                        hidden.classList.add('my-4')
                        hidden.value += " " + label.textContent;
                    }
                    var selected1 = angular.element("input[type='radio'][name='Rarefoot-Pronation-Right']:checked");
                    if (selected1.length > 0) {
                        var selector = 'label[for=' + selected1[0].id + ']';
                        var label = document.querySelector(selector);
                        //var selectedVal = selected.val();
                        var hidden = document.getElementById('hidden-Rarefoot-Right');
                        hidden.setAttribute('type', 'text');
                        hidden.setAttribute('disabled', true);
                        hidden.classList.add('form-control')
                        hidden.style.width = "570px";
                        hidden.classList.add('my-4')
                        hidden.value += " " + label.textContent;
                    }
                    var selected2 = angular.element("input[type='radio'][name='Midfoot-Pronation-Left']:checked");
                    if (selected2.length > 0) {
                        var selector = 'label[for=' + selected2[0].id + ']';
                        var label = document.querySelector(selector);
                        //var selectedVal = selected.val();
                        var hidden = document.getElementById('hidden-Midfoot-Left');
                        hidden.setAttribute('type', 'text');
                        hidden.setAttribute('disabled', true);
                        hidden.classList.add('form-control')
                        hidden.style.width = "570px";
                        hidden.classList.add('my-4')
                        hidden.value += " " + label.textContent;
                    }
                    var selected3 = angular.element("input[type='radio'][name='Midfoot-Pronation-Right']:checked");
                    if (selected3.length > 0) {
                        var selector = 'label[for=' + selected3[0].id + ']';
                        var label = document.querySelector(selector);
                        //var selectedVal = selected.val();
                        var hidden = document.getElementById('hidden-Midfoot-Right');
                        hidden.setAttribute('type', 'text');
                        hidden.setAttribute('disabled', true);
                        hidden.classList.add('form-control')
                        hidden.style.width = "570px";
                        hidden.classList.add('my-4')
                        hidden.value += " " + label.textContent;
                    }
                }


                var elements = document.getElementsByClassName('col-sm-12');
                for (let i = 0; i < elements.length; i++) {
                    elements[i].classList.add('d-none');
                }


            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }
    $scope.demoFromHTML = function () {
        document.getElementById('ReportWrap').classList.add('d-none');

        if (fid == "23") {

            var selected = angular.element("input[type='radio'][name='Rarefoot-Pronation-Left']:checked");
            if (selected.length > 0) {
                var selector = 'label[for=' + selected[0].id + ']';
                var label = document.querySelector(selector);
                //var selectedVal = selected.val();
                var hidden = document.getElementById('hidden-Rarefoot-Left');
                hidden.setAttribute('type', 'text');
                hidden.setAttribute('disabled', true);
                hidden.classList.add('form-control')
                hidden.style.width = "100%";
                hidden.classList.add('my-4')
                hidden.value += " " + label.textContent;
            }
            var selected1 = angular.element("input[type='radio'][name='Rarefoot-Pronation-Right']:checked");
            if (selected1.length > 0) {
                var selector = 'label[for=' + selected1[0].id + ']';
                var label = document.querySelector(selector);
                //var selectedVal = selected.val();
                var hidden = document.getElementById('hidden-Rarefoot-Right');
                hidden.setAttribute('type', 'text');
                hidden.setAttribute('disabled', true);
                hidden.classList.add('form-control')
                hidden.style.width = "100%";
                hidden.classList.add('my-4')
                hidden.value += " " + label.textContent;
            }
            var selected2 = angular.element("input[type='radio'][name='Midfoot-Pronation-Left']:checked");
            if (selected2.length > 0) {
                var selector = 'label[for=' + selected2[0].id + ']';
                var label = document.querySelector(selector);
                //var selectedVal = selected.val();
                var hidden = document.getElementById('hidden-Midfoot-Left');
                hidden.setAttribute('type', 'text');
                hidden.setAttribute('disabled', true);
                hidden.classList.add('form-control')
                hidden.style.width = "100%";
                hidden.classList.add('my-4')
                hidden.value += " " + label.textContent;
            }
            var selected3 = angular.element("input[type='radio'][name='Midfoot-Pronation-Right']:checked");
            if (selected3.length > 0) {
                var selector = 'label[for=' + selected3[0].id + ']';
                var label = document.querySelector(selector);
                //var selectedVal = selected.val();
                var hidden = document.getElementById('hidden-Midfoot-Right');
                hidden.setAttribute('type', 'text');
                hidden.setAttribute('disabled', true);
                hidden.classList.add('form-control')
                hidden.style.width = "100%";
                hidden.classList.add('my-4')
                hidden.value += " " + label.textContent;
            }
        }


        var elements = document.getElementsByClassName('col-sm-12');
        for (let i = 0; i < elements.length; i++) {
            elements[i].classList.add('d-none');
        }
        window.print();
        if ($scope.RoleID === "11") {
            for (let i = 0; i < elements.length; i++) {
                elements[i].classList.remove('d-none');
            }
            if (fid == "23") {
                var elementsHidden = ["hidden-Rarefoot-Left", "hidden-Rarefoot-Right", "hidden-Midfoot-Left", "hidden-Midfoot-Right"];
                elementsHidden.forEach(r => {
                    var e = document.getElementById(r);
                    e.setAttribute("type", "hidden");
                })
            }
        }

        document.getElementById('ReportWrap').classList.remove('d-none');
    }
});

app.controller("EditFormController", function ($scope, $rootScope, $http, FormBuilder) {
    alertify.set('notifier', 'position', 'top-right');
    alertify.set('notifier', 'delay', 2);
    var FormRenderNew = angular.element('#form-render-New');
    var url_string = window.location.href;
    var url = new URL(url_string);
    $scope.aid = url.searchParams.get("aid");
    $scope.fid = url.searchParams.get("fid");
    FormBuilder.FormRender('form-render-New', $scope.aid, $scope.fid);
    FormBuilder.getFormName('FormName', $scope.aid, $scope.fid);
    $scope.UpdateForm = function (func) {
        if (func == 'Save') {
            $scope.SetShowStatus = 0;
        } else if (func == 'Submit') {
            $scope.SetShowStatus = 1;
        }
        var DataObject = FormBuilder.GenerateQueryForUpdate();
        if (DataObject) {
            if (DataObject.status == true) {
                var formData = new FormData();
                formData.append('dataVal', DataObject.dataval)
                formData.append('FORMID', $scope.fid)
                formData.append('Autoid', $scope.aid)
                formData.append('Showstatus', $scope.SetShowStatus)
                var url = $rootScope.path + '/Selector/UploadTextFieldValuesNew';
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
                        window.setTimeout(window.close, 1500);
                        //window.close();
                    } else {
                        alertify.error('Error Submitting Form')
                    }
                }, function myError(response) {
                    console.log(url + " : ERROR on Post !!!");
                    return "Error";
                });
            }

        }
    }
});

app.controller("MasterController", function ($scope, $rootScope, $http, $sessionStorage, $timeout, appService, $window, $filter, printout,NotificationManager) {

    alertify.set('notifier', 'position', 'top-right');
    alertify.set('notifier', 'delay', 2);
    setnavColor();
    function isMobile() {
        // Regular expression to check for various mobile devices
        const mobileRegex = /Mobi|Android|iPhone|iPod|Opera Mini|IEMobile|WPDesktop/i;

        // Check for mobile devices using navigator.userAgent and navigator.platform
        return mobileRegex.test(navigator.userAgent) ||
            (navigator.userAgent.includes("iPad") ||
                navigator.platform === "iPad" ||
                (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
                navigator.userAgent.includes("iPhone"));
    }
    $scope.isMobile = isMobile();
    $scope.printPdf = function (id, options) {
        printout('#' + id, options);
    };
    $scope.LoadMaster = function () {
        var dateFilter = $filter('date');
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = yyyy + '-' + mm + '-' + dd;
        $scope.getUserDetails();
        $scope.getRole();
        //$scope.GetCalendarEvents();
        date = new Date($scope.todayDate)
        $scope.dateString = dateFilter(date, 'MMM dd yyyy');
        $scope.getNotifications();
    }
    $scope.getUserDetails = function () {
        var url = $rootScope.path + "Login/GetUserDetails";
        appService.getData(url).then(function mySuccess(response) {
            //console.log(response.data);
            if (response.data.ERROR) {
                return window.location.href = $rootScope.path + '/';
            }
            $scope.UserID = response.data.UserId;
            $sessionStorage.UserID = response.data.UserId;
            $scope.RoleID = response.data.Role;
            $scope.ROLENAME = response.data.RoleName;
            $sessionStorage.RoleID = response.data.Role;
            $sessionStorage.UID = response.data.UID;
            $scope.PlayerUID_New = response.data.UID;
            $sessionStorage.FullName = response.data.FULLNAME;
            $sessionStorage.Gender = response.data.Gender;
            $scope.Gender = response.data.Gender;
            $sessionStorage.AgeCategory = response.data.AgeCategory;
            $window.localStorage.setItem('RoleID', response.data.Role);
            $window.localStorage.setItem('UID', response.data.UID);
            $window.localStorage.setItem('FullName', response.data.FULLNAME);
            $window.localStorage.setItem('Gender', response.data.Gender);
            if (response.data.FULLNAME != 'null' && response.data.FULLNAME) {
                $scope.USERNAME = response.data.FULLNAME;
            } else {
                $scope.USERNAME = response.data.USERNAME;
            }
            $sessionStorage.DisplayName = $scope.USERNAME;
            if ($scope.RoleID == '2') {
                $scope.MasterLayout = "Admin";
            }
            else if ($scope.RoleID == '3') {
                $scope.MasterLayout = "Coach";
            }
            else if ($scope.RoleID == '4') {
                $scope.MasterLayout = "Player";
            }
            else if ($scope.RoleID == '5') {
                $scope.MasterLayout = "Selector";
            }
            else if ($scope.RoleID == '6') {
                $scope.MasterLayout = "SuperSelector";
            }
            else if ($scope.RoleID == '7') {
                $scope.MasterLayout = "CheifSelector";
            }
            else if ($scope.RoleID == '8') {
                $scope.MasterLayout = "Management";
            }
            else if ($scope.RoleID == '9') {
                $scope.MasterLayout = "Medic";
            }
            else if ($scope.RoleID == '10') {
                $scope.MasterLayout = "S&CCoach";
            }
            else if ($scope.RoleID == '11') {
                $scope.MasterLayout = "Physio";
            }
            else if ($scope.RoleID == '12') {
                $scope.MasterLayout = "V-Analyst";
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.ChangePassword_Layout = function () {
        if ($scope.OldPassword && $scope.NewPassword && $scope.NewConfirmPassword) {
            if ($scope.NewPassword === $scope.NewConfirmPassword) {
                var data = new FormData();
                data.append('OldPassword', $scope.OldPassword.trim());
                data.append('NewPassword', $scope.NewPassword.trim());
                var url = $rootScope.path + "Login/ChangePassword";
                var result = $http.post(
                    url,
                    data, {
                    transformRequest: angular.identity,
                    headers: {
                        'Content-Type': undefined
                    }
                }).then(function mySuccess(response) {
                    if (response.data.Result == 'Success') {
                        alertify.success('Password Updated Successfully');
                        document.getElementById('ChangePasswordModal_close').click();
                        $scope.OldPassword = '';
                        $scope.NewPassword = '';
                        $scope.NewConfirmPassword = '';
                    }
                    else if (response.data.Result == 'PassError') {
                        alertify.error('Password Mismatch');
                    }
                    else {
                        alertify.error('Error Updating Password');
                    }
                }, function myError(response) {
                    console.log(url + " : ERROR on Post !!!");
                    return "Error";
                });
            }
            else {
                alertify.error("Confirm Password Did Not Match");
            }
        }
    }
    $scope.getNotifications = function () {
        appService.getData($rootScope.path + 'Admin/GetNotifications').then(res => {
            $scope.notifications = res.data;
            $scope.newNotification = false;
            $scope.notifications.forEach(r => {
                if (!r.Read) {
                    $scope.newNotification = true;
                }
            })
        })
    }
    $scope.redirectToLink = function (link, Id, all) {
        NotificationManager.markAsRead(Id, all);
        if (link === '#') {
            return;
        }
        window.open($rootScope.path + link, '_blank');
    }
    //setInterval(function () {
    //    $scope.getNotifications();
    //},10000)
    //$scope.GetCalendarEvents = function () {
    //    let url = $rootScope.path + 'Home/GetCalendarEvents';
    //    appService.getData(url).then(res => {
    //        //console.log(res.data);
    //        var calendar = [];
    //        var data = res.data;
    //        data = data.filter(i => {
    //            if (i.Autoid) {
    //                let arr = { id: i.Autoid, date: i.Date, name: i.Activity, type: i.type, color: i.Color, status: i.Status, Formid: i.Formid, Campid: i.Campid, Zone: i.Zone };
    //                calendar.push(arr);
    //            }
    //        })
    //        angular.element("#calendar").evoCalendar({
    //            calendarEvents: calendar,
    //            'sidebarDisplayDefault': false,
    //            'eventDisplayDefault': false
    //        });
    //        //angular.element("#calendar").evoCalendar('addCalendarEvent', calendar);
    //    })
    //}
    //angular.element('#calendar').on('selectEvent', function (event, activeEvent) {
    //    var date = angular.element('#calendar').evoCalendar('getActiveDate');
    //    date = date.split('/');
    //    date = date[2] + "-" + date[0] + "-" + date[1];
    //    //console.log(date, activeEvent);
    //    if (activeEvent.status == "1") {
    //        window.location.href = $rootScope.path + "Admin/ViewDailyReport?id=" + activeEvent.Formid;
    //    } else {
    //        window.location.href = $rootScope.path + 'Coach/DailyActivityReport?d=' + date + "&c=" + activeEvent.Campid + "&z=" + activeEvent.Zone;
    //    }

    //});
    $scope.onthemeChange = function () {
        appService.getData($rootScope.path + 'Login/ThemeChange?color=' + $scope.darkTheme).then(res => {
            if (res.data === 'Success') {
                $scope.themeChange();
            }
        })
    }
    $scope.themeChange = function () {
        document.querySelector('body').classList.remove('dark');
        document.querySelector('body').classList.remove('light');
        appService.getData($rootScope.path + 'Content/JSON/settings.json?v=' + Math.random()).then(res => {
            $scope.darkTheme = res.data.Mode;
            window.localStorage.setItem('Theme', res.data.Mode);
            document.querySelector('body').classList.add(res.data.Mode);
        })
    }
    $scope.themeChange();
    //CALENDAR VIEW
    $scope.onPageLoadCalendar = function (classA) {
        $scope.toggleActiveAdmin = classA;
    }

    //ADMIN JS/

    //FORM FUNCTION START/

    function generateQuery(json) {
        var values = [];
        var json = JSON.parse(json);
        var textField = [];
        var SelectField = [];
        var HeaderField = [];
        var NumberField = [];
        var RadioField = [];
        var TextAreaField = [];
        var DateField = [];
        var CheckBoxField = [];
        var RatingField = [];
        for (key in json) {
            if (json[key].type == 'text') {
                textField.push(json[key]);
            }
            else if (json[key].type == 'select') {
                SelectField.push(json[key]);
            }
            else if (json[key].type == 'header') {
                HeaderField.push(json[key]);
            }
            else if (json[key].type == 'number') {
                NumberField.push(json[key]);
            }
            else if (json[key].type == 'date') {
                DateField.push(json[key]);
            }
            else if (json[key].type == 'textarea') {
                TextAreaField.push(json[key]);
            }
            else if (json[key].type == 'checkbox-group') {
                CheckBoxField.push(json[key]);
            }
            else if (json[key].type == 'radio-group') {
                RadioField.push(json[key]);
            }
            else if (json[key].type == 'starRating') {
                RatingField.push(json[key]);
            }
            // code block to be executed
        }
        var data = '';
        var dataVal = '';
        var dataQuery = '';
        var count = 1;
        for (let i = 0; i <= 50; i++) {
            if (count <= 50) {
                if (i < textField.length) {
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + textField[i].label + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + textField[i].label + "',";
                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }

            }
            count++;
        }

        var count = 51;
        for (let i = 0; i <= 50; i++) {
            if (count <= 100) {

                if (i < NumberField.length) {
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + NumberField[i].label + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + NumberField[i].label + "',";
                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }

                count++;
            }

        }
        var count = 101;
        for (let i = 0; i <= 25; i++) {
            if (count <= 125) {

                if (i < DateField.length) {
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + DateField[i].label + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + DateField[i].label + "',";
                } else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }

                count++;
            }

        }

        var count = 126;
        for (let i = 0; i <= 25; i++) {
            if (count <= 150) {
                //data.append('FormName', FormName);
                if (i < SelectField.length) {
                    var str = '';
                    for (var j = 0; j < SelectField[i].values.length; j++) {
                        str += SelectField[i].values[j].label + "|";
                        //console.log(str);
                    }
                    str = str.replaceAll("'", "''");
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + SelectField[i].label.replaceAll("'", "''") + "(" + str + ")" + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + SelectField[i].label.replaceAll("'", "''") + "(" + str + ")" + "',";
                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }
                count++;
            }

        }




        var count = 151;
        for (let i = 0; i <= 75; i++) {
            if (count <= 225) {
                if (i < RadioField.length) {
                    var str = '';
                    for (var j = 0; j < RadioField[i].values.length; j++) {
                        str += RadioField[i].values[j].label + "|";
                        //console.log(str);
                    }
                    str = str.replaceAll("'", "''");
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + RadioField[i].label.replaceAll("'", "''") + "(" + str + ")" + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + RadioField[i].label.replaceAll("'", "''") + "(" + str + ")" + "',";

                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }
                count++;
            }

        }

        var count = 226;
        for (let i = 0; i <= 25; i++) {
            if (count <= 250) {

                if (i < CheckBoxField.length) {
                    var str = '';
                    for (var j = 0; j < CheckBoxField[i].values.length; j++) {
                        str += CheckBoxField[i].values[j].label + "|";
                        //console.log(str);
                    }
                    str = str.replaceAll("'", "''");
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + CheckBoxField[i].label.replaceAll("'", "''") + "(" + str + ")" + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + CheckBoxField[i].label.replaceAll("'", "''") + "(" + str + ")" + "',";
                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }

                count++;
            }

        }


        var count = 251;
        for (let i = 0; i <= 25; i++) {
            if (count <= 275) {
                if (i < TextAreaField.length) {
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + TextAreaField[i].label.replaceAll("'", "''") + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + TextAreaField[i].label.replaceAll("'", "''") + "',";
                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }

                count++;
            }

        }
        var count = 276;
        for (let i = 0; i <= 25; i++) {
            if (count <= 300) {
                if (i < RatingField.length) {
                    data += 'Form_desc_' + count + ",";
                    dataVal += "'" + RatingField[i].label + "',";
                    dataQuery += 'Form_desc_' + count + " = '" + RatingField[i].label + "',";
                }
                else {
                    data += 'Form_desc_' + count + ",";
                    dataVal += null + ",";
                    dataQuery += 'Form_desc_' + count + ' = ' + null + ',';
                }
                count++;
            }
        }

        values.push(data);
        values.push(dataVal);
        values.push(dataQuery);
        return values;
    }
    $scope.RenderFormNew = function (name, data, id, autoid) {
        $("#form-render-readonly").empty();
        $scope.FormAutoId = autoid;
        $scope.formId = id;
        $scope.FormNameDD = name;
        $scope.FormNameCoach_new = name;
        var jsonparse = JSON.parse(data);
        //console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRenderNew.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + id + "&id=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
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
                for (let i = 0; i < textField.length && count <= 50; i++) {
                    var name = textField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (NumberField.length > 0) {
                var count = 51;
                for (let i = 0; i < NumberField.length && count <= 100; i++) {
                    var name = NumberField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
                    count++;
                }
            }
            if (DateField.length > 0) {
                var count = 101;
                for (let i = 0; i < DateField.length && count <= 125; i++) {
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
                var count = 126;
                for (let i = 0; i < SelectField.length && count < 150; i++) {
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
                var count = 151;
                for (let i = 0; i < RadioField.length && count < 225; i++) {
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
                var count = 226;
                for (let i = 0; i < CheckBoxField.length && count <= 250; i++) {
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
                var count = 251;
                for (let i = 0; i < TextAreaField.length && count <= 275; i++) {
                    var name = TextAreaField[i].name;
                    //var field = ;
                    //name.value = $scope.Totaldata[0].Form_Desc_V + count;
                    var element = document.getElementsByName(name);
                    element[0].value = $scope.Totaldata[0]['Form_Desc_V' + count];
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
                    $rateYo.rateYo("rating", $scope.Totaldata[0]['Form_Desc_V' + count]);
                    count++;
                }

            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }
    $scope.UploadData = function (func) {
        if (!$scope.KSCAIdForPlayer_Selector) return alertify.error("Enter KSCA UID")
        if (func == 'Save') {
            $scope.SetShowStatus = 0;
        }
        else if (func == 'Submit') {
            $scope.SetShowStatus = 1;
        }
        $scope.FormType_Trdo = '';
        $scope.Extended_Message = "This Form WIll Not Be Visible To Selector's."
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
        for (let i = 0; i <= 50; i++) {
            if (count <= 50) {
                if (i < textField.length) {
                    if (textField[i].required && (textField[i].userData != undefined && textField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + textField[i].userData[0] + "',";
                    }
                    else if (!textField[i].required || $scope.SetShowStatus == 0) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + textField[i].userData[0] + "',";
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
                    if (NumberField[i].required && (NumberField[i].userData != undefined && NumberField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + NumberField[i].userData[0] + "',";
                    } else if (!NumberField[i].required || $scope.SetShowStatus == 0) {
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
                    if (DateField[i].required && (DateField[i].userData != undefined && DateField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + DateField[i].userData[0] + "',";
                    } else if (!DateField[i].required || $scope.SetShowStatus == 0) {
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
                    if (SelectField[i].required && (SelectField[i].userData != undefined && SelectField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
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
                    else if (!SelectField[i].required || $scope.SetShowStatus == 0) {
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
                    if (RadioField[i].required && (RadioField[i].userData != undefined && RadioField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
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
                    else if (!RadioField[i].required || $scope.SetShowStatus == 0) {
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
                    if (CheckBoxField[i].required && (CheckBoxField[i].userData != undefined && CheckBoxField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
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
                    else if (!CheckBoxField[i].required || $scope.SetShowStatus == 0) {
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
                    if (TextAreaField[i].required && (TextAreaField[i].userData != undefined && TextAreaField[i].userData[0] != '') && $scope.SetShowStatus == 1) {
                        var Userdata = TextAreaField[i].userData[0];
                        Userdata = Userdata.replaceAll("'", "''");
                        data += 'Form_desc_V' + count + ",";
                        dataVal += "'" + Userdata.replaceAll("'", "''") + "',";
                    }
                    else if (!TextAreaField[i].required || $scope.SetShowStatus == 0) {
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
        //alertify.success("DONE!!");
        formData.append('data', data);
        formData.append('dataVal', dataVal)
        formData.append('FORMID', $scope.formId)
        formData.append('category', $scope.CategoryName)
        formData.append('ShowStatus', $scope.SetShowStatus)
        formData.append('KscaUid', $scope.KSCAIdForPlayer_Selector)
        formData.append('MatchId', $scope.GetFormsMatchId_Trdo)
        //console.log(data);
        var url = $rootScope.path + '/Selector/UploadTextFieldValues';
        var result = $http.post(
            url,
            formData, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data.Result == 'Success') {
                if (func == 'Save') {
                    $scope.FormType_Trdo = 'Saved';
                    $scope.Extended_Message = "This Form WIll Not Be Visible To Selector's."
                }
                else if (func == 'Submit') {
                    $scope.FormType_Trdo = 'Submitted';
                    $scope.Extended_Message = ""
                }
                $scope.SuccessPage_TRDO = true;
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
    $scope.UploadDataNew = function (func) {
        if (func == 'Save') {
            $scope.UploadDataNewSaveSubmit = 0;
        } else if (func == 'Submit') {
            $scope.UploadDataNewSaveSubmit = 1;
        }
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
        for (let i = 0; i <= 50; i++) {
            if (count <= 50) {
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

        var count = 51;
        for (let i = 0; i <= 50; i++) {
            if (count <= 100) {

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
        var count = 101;
        for (let i = 0; i <= 25; i++) {
            if (count <= 125) {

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

        var count = 126;
        for (let i = 0; i <= 25; i++) {
            if (count <= 150) {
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




        var count = 151;
        for (let i = 0; i <= 75; i++) {
            if (count <= 225) {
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

        var count = 226;
        for (let i = 0; i <= 25; i++) {
            if (count <= 250) {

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


        var count = 251;
        for (let i = 0; i <= 25; i++) {
            if (count <= 275) {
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
        //formData.append('data', data);
        formData.append('dataVal', dataVal)
        formData.append('FORMID', $scope.formId)
        formData.append('Autoid', $scope.FormAutoId)
        formData.append('Showstatus', $scope.UploadDataNewSaveSubmit)
        //console.log(data);
        var url = $rootScope.path + '/Selector/UploadTextFieldValuesNew';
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
    $scope.RenderFormNewReadonly = function (name, data, id, autoid) {
        $("#form-render-New").empty();
        $scope.FormAutoId = autoid;
        $scope.formId = id;
        $scope.FormNameCoach = name;
        var jsonparse = JSON.parse(data);
        //console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRenderViewOnly.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + id + "&id=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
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
                for (let i = 0; i < textField.length && count <= 50; i++) {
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
                var count = 51;
                for (let i = 0; i < textField.length && count <= 100; i++) {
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
                var count = 101;
                for (let i = 0; i < DateField.length && count <= 125; i++) {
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
                var count = 126;
                for (let i = 0; i < SelectField.length && count < 150; i++) {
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
                var count = 151;
                for (let i = 0; i < RadioField.length && count < 225; i++) {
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
                var count = 226;
                for (let i = 0; i < CheckBoxField.length && count <= 250; i++) {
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
                var count = 251;
                for (let i = 0; i < TextAreaField.length && count <= 275; i++) {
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
                var count = 276;
                for (let i = 0; i < RatingField.length && count <= 300; i++) {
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
    $scope.RenderFormNew_Player = function (name, data, id, autoid) {
        $scope.FormAutoId = autoid;
        $scope.formId = id;
        $scope.FormNameCoach = name;
        var jsonparse = JSON.parse(data);
        //console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRender_Player.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + id + "&id=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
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
                for (let i = 0; i < textField.length && count <= 50; i++) {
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
                var count = 51;
                for (let i = 0; i < textField.length && count <= 100; i++) {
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
                var count = 101;
                for (let i = 0; i < DateField.length && count <= 125; i++) {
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
                var count = 126;
                for (let i = 0; i < SelectField.length && count < 150; i++) {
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
                var count = 151;
                for (let i = 0; i < RadioField.length && count < 225; i++) {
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
                var count = 226;
                for (let i = 0; i < CheckBoxField.length && count <= 250; i++) {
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
                var count = 251;
                for (let i = 0; i < TextAreaField.length && count <= 275; i++) {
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
                var count = 276;
                for (let i = 0; i < RatingField.length && count <= 300; i++) {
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
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }


    //FORM FUNCTION END/

    //CREATE EVENT START//

    $scope.createEventAdmin = function (event, type) {
        if (!$scope.Event_Name) return alertify.error('Please Enter Event Name');
        if ($scope.Event_type == "0") return alertify.error('Please Enter Event Type');
        if (!$scope.Event_StartDate) return alertify.error('Please Enter Event Start Date');
        if (!$scope.Event_EndDate) return alertify.error('Please Enter Event End Date');
        var sdate = document.getElementById('StartDate').value;
        var edate = document.getElementById('EndDate').value;
        var data = new FormData();
        data.append('name', event);
        data.append('type', type);
        data.append('s_date', sdate);
        data.append('e_date', edate);
        var url = $rootScope.path + "/Admin/InsertEvent";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Event Created Successfully");
                $scope.loadAllEvent();
                $scope.Event_Name = "";
                $scope.Event_type = "0";
                document.getElementById("StartDate").value = "";
                document.getElementById("EndDate").value = "";
            }
        })
    }
    $scope.editCreateEventAdmin = function (Autoid, EventName, EventType, StartDate, EndDate) {
        $scope.SelectedEvent_Auto_ID = (Autoid === null) ? '' : Autoid;
        $scope.SelectedEvent_Name = (EventName === null) ? '' : EventName;
        $scope.SelectedEvent_Type = (EventType === null) ? '0' : EventType.toString();
        document.getElementById("SelectedStart_Date").value = (StartDate === null) ? '' : new Date(StartDate).toISOString().substring(0, 10);
        document.getElementById("SelectedEnd_Date").value = (EndDate === null) ? '' : new Date(EndDate).toISOString().substring(0, 10);
        //$scope.SelectedEvent_Assigned_To                                = (AssignedTo === null) ? '0' : AssignedTo.toString();
    }
    $scope.saveChangesCreateEventAdmin = function (selectedauto_id, selectedevent_name, selectedevent_type) {
        if (!$scope.SelectedEvent_Name) return alertify.error('Please Enter Event Name');
        if ($scope.SelectedEvent_Type == "0") return alertify.error('Please Enter Event Type');
        //if (!$scope.Event_SelectedStart_Date) return alertify.error('Please Enter Event Start Date');
        //if (!$scope.Event_SelectedEnd_Date) return alertify.error('Please Enter Event End Date');
        //if ($scope.SelectedEvent_Assigned_To == "0") return alertify.error('Please Enter Event Assigned To');
        var selectedevent_startdate = document.getElementById("SelectedStart_Date").value;
        var selectedevent_enddate = document.getElementById("SelectedEnd_Date").value;
        var data = new FormData();
        data.append('auto_id', selectedauto_id);
        data.append('event_name', selectedevent_name);
        data.append('event_type', selectedevent_type);
        //data.append('assigned_to',          selectedassigned_to);
        data.append('event_startdate', selectedevent_startdate);
        data.append('event_enddate', selectedevent_enddate);

        var url = $rootScope.path + "/Admin/UpdateEventDetails";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Event Details Updated Successfully");
                $scope.loadAllEvent();
                angular.element('#EventEditModal_close').click();
            }
        })
    }
    $scope.loadAllEvent = function () {
        var url = $rootScope.path + "/Admin/getAllEvent";
        $http.get(url).then(function mySuccess(response) {
            $scope.CreateEvents_Admin = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.pageLoadCreateEvent = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.Event_type = "0";
        $scope.loadAllEvent();
    }
    $scope.showInternal = function () {

        var data = [...$scope.UserDetails_Admin];
        var temp = data;
        if ($scope.internalClientCheck) {
            data = data.filter(i => {
                return i.INTERNALCLIENT === true;
            });
            //$scope.UserDetails_Admin = data;
        }
        $scope.loadUserTable(data);
    }

    //CREATE EVENT END//
    $scope.getBowlingMaster = function () {
        var url = $rootScope.path + "/Admin/getBowlingTypeMaster";
        appService.getData(url).then(res => {
            $scope.BowlingMaster = res.data;
        })
    }
    $scope.deleteRegisterPlayersAdmin = function (pid) {
        let result = confirm("Are You Sure you want to delete?")
        if (result) {
            let url = $rootScope.path + 'Admin/DeleteRegisteredPlayer?playerid=' + pid;
            appService.getData(url).then(res => {
                if (res.data === 'Success') {
                    alertify.success("Player Deleted Successfully");
                    $scope.onTeamFilter();
                }
            })
        }

    }
    //CREATE CAMP START//

    $scope.createCampAdmin = function (camptype) {


        if ((!$scope.Camp_EventName)) return alertify.error("Mandatory Fields are Empty!");
        if (!$scope.Camp_Player_UID) return alertify.error("Player must be Selected");
        if (!$scope.Camp_EventAssigned_To) return alertify.error("Support Role must be Selected");
        if (!$scope.Camp_StaffUsers) return alertify.error("Support Staff must be Selected");
        if ($scope.createSessions) {
            if (!$scope.enddate_model || !$scope.startdate_model) {
                document.getElementById('CreateCampModalClose').click();
                return alertify.error('Start and End Date is Mandatory for Dynamic Session Creation');
            }
        }
        $scope.loaderCss = true;
        var eventname = angular.element("#Camp_Event_Name option:selected").text();
        var data = new FormData();
        data.append('event_camptype', camptype ? camptype : '');
        data.append('event_campname', $scope.Camp_EventName ? $scope.Camp_EventName : '');
        data.append('venuename', $scope.ModelCamp_Venue ? $scope.ModelCamp_Venue : '');
        data.append('zoneid', $scope.ModelCamp_Zone ? $scope.ModelCamp_Zone : '');
        data.append('agecategory', $scope.AgeCategoryFilter.length > 0 ? $scope.AgeCategoryFilter : '');
        //data.append('event_name', eventname);
        //data.append('event_campassignedto', campassignedto);
        data.append('support_role', $scope.Camp_EventAssigned_To);
        data.append('staffs', $scope.Camp_StaffUsers);
        data.append('event_playeruid', $scope.Camp_Player_UID);

        let campstartdate = document.getElementById('startdate').value;
        //campstartdate = campstartdate.replaceAll("T", " ");
        data.append('startdate', campstartdate);

        let campenddate = document.getElementById('enddate').value;
        //campenddate = campstartdate.replaceAll("T", " ");
        data.append('enddate', campenddate);
        data.append('centre', $scope.ModelCamp_Centre);
        data.append('location', $scope.ModelCamp_Location);
        data.append('Gender', $scope.playerGender);
        data.append('createSessions', $scope.createSessions);
        var url = $rootScope.path + "/Admin/InsertCamp";
        appService.postAppend(url, data).then(res => {

            if (res.data.Result1 == "Error") {
                console.info("Player Insert Error");
                $scope.loaderCss = false;
                return alertify.error("Something Went Wrong");
            } else {
                console.info("Player Insert Success");
            }
            if (res.data.Result == 'Success') {
                $scope.loaderCss = false;
                document.getElementById('CreateCampModalClose').click();
                alertify.success("Camp Created Successfully");
                $scope.loadAllCamps();
                $scope.Camp_Eventtype = "";
                $scope.Camp_EventName = "";
                $scope.Camp_Player_UID = "";
                $scope.ModelCamp_Zone = "";
                $scope.AgeCategoryFilter = "";
                $scope.ModelCamp_Venue = "";
                document.getElementById('startdate').value = "";
                document.getElementById('enddate').value = "";
                $scope.ModelCamp_Centre = '';
                $scope.ModelCamp_Location = '';
                $timeout(function () {
                    angular.element('option', angular.element('#FilterMultipleSelect-Player')).each(function (element) {
                        angular.element(this).removeAttr('selected').prop('selected', false);
                    });
                    angular.element('#FilterMultipleSelect-Player').multiselect('refresh');
                    //angular.element("#FilterMultipleSelect-Player").multiselect('clearSelection');
                    angular.element('#FilterMultipleSelect-AgeCategory').val(null);
                    angular.element('#FilterMultipleSelect-AgeCategory').trigger('change');
                    angular.element('#FilterMultipleSelectRole').val(null);
                    angular.element('#FilterMultipleSelectRole').trigger('change');
                    angular.element('#FilterMultipleSelectStaff').val(null);
                    angular.element('#FilterMultipleSelectStaff').trigger('change');
                }, 0);
            }
            else {
                $scope.loaderCss = false;
                alertify.error("Error Creating Camp");
            }
        }).catch(err => {
            $scope.loaderCss = false;
            alertify.error("Error Creating Camp");
            console.error(err);
        })
    }
    $scope.editCampDetailsAdmin = function (campid, campname, zone, venue, UID, role, staff, center, location, sdate, edate, gender) {
        $scope.SelectedCamp_ID_Admin = campid;
        $scope.SelectedCamp_Name_Admin = campname;
        $scope.SelectedCamp_Player_UID = UID;
        if (zone) {
            $scope.SelectedCamp_Zone = zone.toString();
            $scope.getCentreEdit();
        }
        $scope.SelectedCamp_Venue = venue;
        $scope.SelectedSupport_Roles = role;
        $scope.SelectedSupport_Staff = staff;
        $scope.SelectedCamp_Centre = center;
        $scope.SelectedCamp_Location = location;
        $scope.genderSelected = gender ? gender.toString() : "";
        $scope.PlayersSelect = [];
        document.getElementById('startdate_edit').value = sdate;
        document.getElementById('enddate_edit').value = edate;
        var url = $rootScope.path + '/Admin/getPlayersForEditCamps'
        var data = new FormData();
        data.append('campid', campid);
        appService.postAppend(url, data).then(res => {
            $scope.EditCampPart = res.data;
            var data = [...$scope.EditCampPart];
            data.forEach(i => {
                $scope.PlayersSelect.push(i.Player_UID)
            })
            angular.element('#FilterMultipleSelectRole_New').select2({
                dropdownParent: $("#UserEditModal"),
                placeholder: "Select Role",
                allowClear: true,
                width: '100%',
            });

            $scope.EditRoleChange(role, staff);
            if (role && staff) {
                role = role.split(",");
                staff = staff.split(",");
            }

            $timeout(function () {
                angular.element('#FilterMultipleSelect_new').val($scope.PlayersSelect);
                angular.element('#FilterMultipleSelect_new').triggerHandler('change');
                angular.element('#FilterMultipleSelectRole_New').val(role);
                angular.element('#FilterMultipleSelectRole_New').triggerHandler('change');
                angular.element('#FilterMultipleSelectStaff_New').val(staff);
                angular.element('#FilterMultipleSelectStaff_New').triggerHandler('change');
            }, 100);
        })
    }
    $scope.saveChangesCampDetailsAdmin = function (selectedplayer_uid) {
        if (!$scope.SelectedCamp_ID_Admin) return alertify.error('Mandatory Fields are empty');
        if ($scope.SelectedCamp_Player_UID === null || $scope.SelectedCamp_Player_UID === undefined || $scope.SelectedCamp_Player_UID.length === 0) return alertify.error("Player must be Selected");
        if ($scope.SelectedSupport_Roles === null || $scope.SelectedSupport_Roles === undefined || $scope.SelectedSupport_Roles.length === 0) return alertify.error("Support Role must be Selected");
        if ($scope.SelectedSupport_Staff === null || $scope.SelectedSupport_Staff === undefined || $scope.SelectedSupport_Staff.length === 0) return alertify.error("Support Staff must be Selected");
        var data = new FormData();
        let campstartdate = document.getElementById('startdate_edit').value;
        let campenddate = document.getElementById('enddate_edit').value;
        data.append('camp_id', $scope.SelectedCamp_ID_Admin);
        data.append('player_uid', $scope.SelectedCamp_Player_UID);
        data.append('role', $scope.SelectedSupport_Roles);
        data.append('staff', $scope.SelectedSupport_Staff);
        data.append('venuename', $scope.SelectedCamp_Venue);
        data.append('zoneid', $scope.SelectedCamp_Zone);
        data.append('center', $scope.SelectedCamp_Centre);
        data.append('location', $scope.SelectedCamp_Location);
        data.append('sdate', campstartdate);
        data.append('edate', campenddate);
        data.append('campname', $scope.SelectedCamp_Name_Admin);
        data.append('Gender', $scope.genderSelected);
        var url = $rootScope.path + "/Admin/UpdateCampDetails";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Camp Details Updated Successfully");
                $scope.loadAllCamps();
                angular.element('#CampEditModal_close').click();
            }
        })
    }
    $scope.sessionSync = function (id) {
        $scope.loaderCss = true;
        let data = new FormData();
        data.append('camp', id);
        let url = $rootScope.path + 'Admin/syncSessions';
        appService.postAppend(url, data).then(res => {
            if (res.data === 'Success') {
                $scope.loaderCss = false;
                alertify.success("Sync Successful");

            } else {
                $scope.loaderCss = false;
                alertify.error(res.data);
            }
        })
    }
    $scope.loadAllCamps = function () {
        $scope.loaderCss = true;
        var url = $rootScope.path + "/Admin/getAllCamps";
        $http.get(url).then(function mySuccess(response) {
            $scope.CreateCamps_Admin = response.data;
            $scope.CreateCamps_Unchanged = response.data;
            $scope.loaderCss = false;
            $scope.CampFilter();
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.CampFilter = function () {
        var url = $rootScope.path + 'Admin/GetCampFilters';
        appService.getData(url).then(res => {
            $scope.CampsFilter = res.data[0];
            $scope.UserFilter = res.data[1];
            $scope.CategoryFilter = res.data[2];
        })
    }
    $scope.campSelected = '';
    $scope.userSelected = '';
    $scope.categorySelected = '';
    $scope.applyCampFilter = function () {
        var data = [...$scope.CreateCamps_Unchanged];
        if ($scope.campSelected !== '') {
            data = data.filter(i => {
                return i.CampId == $scope.campSelected;
            });
        }
        if ($scope.userSelected !== '') {
            data = data.filter(i => {
                return i.SupportStaff.includes($scope.userSelected);
            })
        }
        if ($scope.categorySelected !== '') {
            data = data.filter(i => {
                return i.AgeCategory.includes($scope.categorySelected);

            })
        }
        if ($scope.seasonSelected) {
            data = data.filter(i => {
                return i.SeasonId == $scope.seasonSelected;

            })
        }
        $scope.CreateCamps_Admin = data;
    }
    $scope.loadAllPlayers = function () {
        var url = $rootScope.path + "/Admin/getAllPlayerNames";
        $http.get(url).then(function mySuccess(response) {
            $scope.Camp_Events_Tbl = response.data[0];
            //console.log(response.data);
            $scope.Camp_playerprofile_Tbl = response.data[1];
            $scope.DivisonMaster = response.data[5];
            $scope.StadiumMaster = response.data[6];
            // console.log(response.data)
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.pageLoadCreateCamp = function (classA) {
        $scope.Section = 'Camp';
        $scope.UserId = $sessionStorage.UserID;
        $scope.toggleActiveAdmin = classA;
        $scope.playerGender = "1";
        $scope.loadSeasons();
        $scope.loadAllPlayers();
        $scope.loadAllCamps();
        $scope.getRole();
    }
    $scope.currSeason;
    $scope.loadSeasons = function () {
        let url = $rootScope.path + 'Home/getSeason';
        appService.getData(url).then(res => {
            $scope.Season = res.data;
            $scope.currSeason = [...$scope.Season].filter(i => {
                if (i.IsCurrentSeason === true) {
                    return i.Id;
                }

            });
            if ($scope.currSeason.length > 0) {
                $scope.currSeason = $scope.currSeason[0].Id.toString();
            }
            $scope.seasonSelected = $scope.currSeason;
            if ($scope.CreateCamps_Unchanged) {
                $scope.applyCampFilter();
            }
            
        })
    }
    $scope.EventChange_Camp = function () {
        var data = [...$scope.Camp_Events_Tbl]
        $scope.Camp_Events_Filtered = data.filter(i => {
            return i.Event_Type == $scope.Camp_Eventtype;
        })
    }
    $scope.EditRoleChange = function (Role, staff) {
        let url = $rootScope.path + "/Admin/GetCampRoles";
        let data = new FormData();
        data.append('Role', Role)
        appService.postAppend(url, data).then(res => {

            $scope.AllStaffUsers_Edit = res.data;

        })
    }
    $scope.RoleChange = function () {
        let url = $rootScope.path + "/Admin/GetCampRoles";
        let data = new FormData();
        data.append('Role', $scope.Camp_EventAssigned_To)
        appService.postAppend(url, data).then(res => {
            $scope.AllStaffUsers = res.data;

            //$timeout(function () {
            //    angular.element('#FilterMultipleSelectStaff').val($scope.PlayersSelect);
            //    angular.element('#FilterMultipleSelectStaff').triggerHandler('change');
            //}, 0);
        })
    }
    $scope.AgeCategoryChange = function () {
        //var data = [...$scope.Camp_playerprofile_Tbl]
        //$scope.Camp_Playerprofile_Filtered = data.filter(i => {
        //    if ($scope.AgeCategoryFilter == "All") {
        //        return i
        //    } else {
        //        return i.AgeCategory == $scope.AgeCategoryFilter;
        //    }

        //})
        let url = $rootScope.path + '/Admin/PlayerDetails?Age=' + $scope.AgeCategoryFilter + "&Gender=" + $scope.playerGender;
        appService.getData(url).then(res => {
            $scope.Camp_Playerprofile_Filtered = res.data;
            angular.element('#FilterMultipleSelect-Player').empty();
            for (let i = 0; i < $scope.Camp_Playerprofile_Filtered.length; i++) {
                var newOption = angular.element("<option value='" + $scope.Camp_Playerprofile_Filtered[i].UID + "'>" + $scope.Camp_Playerprofile_Filtered[i].PlayerName + "</option>");
                angular.element('#FilterMultipleSelect-Player').append(newOption);
            }
            angular.element('#FilterMultipleSelect-Player').multiselect('rebuild');
            document.getElementById("FilterMultipleSelect-Player").selectedIndex = -1;
            angular.element('#FilterMultipleSelect-Player').multiselect('refresh');
        });
    }

    $scope.deleteCreateCampAdmin = function (id) {
        if (confirm("Are you sure, You want to delete this Camp and Session containing this Camp?")) {
            var url = $rootScope.path + '/Admin/DeleteCamp';
            var data = new FormData();
            data.append('id', id);
            appService.postAppend(url, data).then(res => {
                if (res.data === "Success") {
                    alertify.success("Camp Deleted Successfully");
                    $scope.loadAllCamps()
                }
                else {
                    alertify.error("Error Deleting Camp");
                }
            });
        }
    }
    $scope.viewSessions = function (m) {
        $scope.Section = 'Session';
        $scope.$broadcast('SessionEvent', { data: m });
    }

    //************************************************* CREATE CAMP END *************************************************//

    //************************************************* INSERT FIXTURE ***************************************************//
    $scope.showFixtues = function () {
        var table = $('#Table').DataTable().destroy();
        var url = $rootScope.path + "/Admin/ShowFixtures";
        //var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetClubsStadium";
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            $scope.showFixtues_new = response.data[0];
            //$scope.clubNames = response.data[1];
            $scope.StadiumName = response.data[2];
            $scope.CompName = response.data[3];
            $scope.Matchtypes = response.data[4];
            $timeout(() => {
                var historiektable = $('#Table').DataTable({
                    "order": [[1, 'desc']],
                });
            }, 0);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.onCompSelectedFixture = function () {
        let url = $rootScope.path + 'Admin/getCompetitionTeams?compid=' + $scope.CompId_Admin;
        appService.getData(url).then(res => {
            $scope.clubNames = res.data;
        })
    }
    $scope.insertFixtures = function () {
        var data = new FormData();
        //data.append('matchid', $scope.MatchId_Admin);
        data.append('compid', $scope.CompId_Admin);
        data.append('date', document.getElementById('model_Date').value);
        data.append('time', document.getElementById('model_Time').value);
        data.append('teamAid', $scope.ClubA_Admin);
        var teamA_name = angular.element("#ClubA_Admin01 option:selected").text();
        data.append('teamAname', teamA_name);
        data.append('teamBid', $scope.ClubB_Admin);
        var teamB_name = angular.element("#ClubB_Admin01 option:selected").text();
        data.append('teamBname', teamB_name);
        data.append('stadiumid', $scope.StadiumName_Admin);
        var staium_name = angular.element("#StadiumName_Admin02 option:selected").text();
        data.append('stadiumName', staium_name);
        data.append('matchtypeid', $scope.matchtype_Admin);
        var mathctype = angular.element("#matchtype_Admin01 option:selected").text();
        data.append('matchtype', mathctype);
        data.append('matchstatus', $scope.MatchStatus_Admin);
        var url = $rootScope.path + "Admin/InsertNewFixtures";
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                alertify.success('Inserted Successfully');
                $scope.CompId_Admin = '';
                document.getElementById('model_Date').value = '';
                document.getElementById('model_Time').value = '';
                $scope.ClubA_Admin = '';
                $scope.ClubB_Admin = '';
                $scope.StadiumName_Admin = '';
                $scope.matchtype_Admin = '';
                $scope.MatchStatus_Admin = '';
                $scope.showFixtues();
            }
            else {
                alertify.error('Error Inserting!');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";

        });
    }
    $scope.editInsertFixtures = function (item) {
        let data = [...$scope.clubNames];
        $scope.clubnameFiltered = data.filter(i => {
            if (item.CompetitionID) {
                return item.CompetitionID === i.Compid;
            } else {
                return i.Compid;
            }

        })
        //console.log(item);
        $scope.SelectedMatchId_Admin = item.MatchID;
        $scope.SelectedClubA_Admin = item.ClubAID.toString();
        $scope.SelectedClubB_Admin = item.ClubBID.toString();
        $scope.SelectedStadiumName_Admin = item.StadiumID.toString();
        $scope.SelectedCompID_Admin = item.CompetitionID.toString();
        $scope.SelectedMatchtype_Admin = item.MatchTypeID.toString();
        $scope.SelectedMatchStatus_Admin = item.MatchStatus.toString();
        var convert = condate(item.Converteddate)
        document.getElementById('Date_modal').value = convert;
        document.getElementById('Time_modal').value = item.MatchTime;
    }
    function condate(json) {
        if (!json) return '';
        var num = json.match(/\d+/g); //regex to extract numbers
        var date = new Date(parseInt(num));
        return date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2) + '-' + ('0' + date.getDate()).slice(-2);

    }
    $scope.saveChangesInsertFixtures = function () {
        var data = new FormData();
        data.append('matchid', $scope.SelectedMatchId_Admin);
        data.append('compid', $scope.SelectedCompID_Admin);
        data.append('date', document.getElementById('Date_modal').value);
        data.append('time', document.getElementById('Time_modal').value);
        data.append('teamAid', $scope.SelectedClubA_Admin);
        var teamA_name = angular.element("#clubAid01 option:selected").text();
        data.append('teamAname', teamA_name);
        data.append('teamBid', $scope.SelectedClubB_Admin);
        var teamB_name = angular.element("#clubBid01 option:selected").text();
        data.append('teamBname', teamB_name);
        data.append('stadiumid', $scope.SelectedStadiumName_Admin);
        var staium_name = angular.element("#stadiumid01 option:selected").text();
        data.append('stadiumName', staium_name);
        data.append('matchtypeid', $scope.SelectedMatchtype_Admin);
        var mathctype = angular.element("#matchtype01 option:selected").text();
        data.append('matchtype', mathctype);
        data.append('Status', $scope.SelectedMatchStatus_Admin)
        var url = $rootScope.path + "Admin/UpdateFixturesInsert";
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == "Success") {
                alertify.success('Updated Successfully');
                $scope.showFixtues();
                angular.element('#EditModal_close').click();
            }
            else {
                alertify.error('Error Updating User');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.pageLoadInsertFixture = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.showFixtues();
    }

    //************************************************* END INSERT FIXTURE ***************************************************//

    //************************************************* START ADD FSAPlayerList ***************************************************//

    $scope.getFsaList = function () {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/Getfsaplayerlist?compid=" + $scope.selectedCompid;
        $http.get(url).then(function mySuccess(response) {
            $scope.fsaPlayerList = response.data.Playerdata;
            $scope.Teams = [...new Map(response.data.Playerdata.map(item =>
                [item['ClubID'], item])).values()];
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.addFSAPlayerListAdmin = function (FSA_ID, Playername, Battingtype, BowlingType, Role) {
        $scope.FSA_Id_Admin = FSA_ID;
        $scope.Player_Name_Admin = Playername;
        $scope.Role_Admin = (Role === "") ? "0" : Role;

        if (Battingtype === "Right Hand Batsman") {
            $scope.Batting_Style_ID_Admin = "1";
        } else if (Battingtype === "Left Hand Batsman") {
            $scope.Batting_Style_ID_Admin = "2";
        } else {
            $scope.Batting_Style_ID_Admin = "0";
        }

        switch (BowlingType) {
            case "Right Arm Fast Medium":
                $scope.Bowling_Style_ID_Admin = "1";
                break;
            case "Right Arm Medium Pace":
                $scope.Bowling_Style_ID_Admin = "2";
                break;
            case "Left Arm Fast Medium":
                $scope.Bowling_Style_ID_Admin = "3";
                break;
            case "Left Arm Medium Pace":
                $scope.Bowling_Style_ID_Admin = "4";
                break;
            case "Right Arm Off Spinner":
                $scope.Bowling_Style_ID_Admin = "5";
                break;
            case "Left Arm Off Spinner":
                $scope.Bowling_Style_ID_Admin = "6";
                break;
            case "Left Arm Orthodox":
                $scope.Bowling_Style_ID_Admin = "7";
                break;
            case "Right Arm Leg Spinner":
                $scope.Bowling_Style_ID_Admin = "8";
                break;
            case "Left Arm Chinaman":
                $scope.Bowling_Style_ID_Admin = "9";
                break;
            case "Left Arm Leg Spinner":
                $scope.Bowling_Style_ID_Admin = "10";
                break;
            default:
                $scope.Bowling_Style_ID_Admin = "0";
        }
        window.location.href = $rootScope.path + "/Admin/RegisterPlayers?fid=" + $scope.FSA_Id_Admin + "&pname=" + $scope.Player_Name_Admin + "&r=" + $scope.Role_Admin + "&bat=" + $scope.Batting_Style_ID_Admin + "&bowl=" + $scope.Bowling_Style_ID_Admin;
    }
    $scope.pageLoadFSAPlayerList = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.showcompetition();

        $scope.selectedCompid = "1";
        $scope.getFsaList();
    }

    //************************************************* END ADD FSAPlayerList ***************************************************//
    $scope.pageLoad_Admin = function (classA) {
        if (classA == 'A-CreateUser') {
            $scope.editModalUser = new bootstrap.Modal(document.getElementById('userEdit-Modal'));
        }
        $scope.toggleActiveAdmin = classA;
        $scope.UserId = $sessionStorage.UserID;
        $scope.getAllForms_admin();
        $scope.loadUserTable();
        $scope.Role_Admin = '0';
        $scope.Event_type = '0';
        $scope.Uid_Admin = '';
        $scope.SelectedUID_Admin = '';
        something();
        $scope.Gender = 1;
    }
    $scope.redirectPage = function () {
        if ($sessionStorage.UserID === '58' || $sessionStorage.UserID === '59' || $sessionStorage.UserID === '60') {

        } else {
            window.location.href = $rootScope.path + 'Admin/ViewAssignedMatches';
        }
    }
    $scope.PageLoadAdminViewSelector = function () {
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 5);
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.Status = url.searchParams.get("status");
    }
    $scope.pageLoad_AdminFixtures = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.getSeason()
        $scope.getTournamentDetails_Admin();
        $scope.getAllTrdo_fixtures();
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 5);
    }
    $scope.PageloadAssignedMatches = function () {
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 5);
        $scope.getSeason()
        $scope.getUserAssignedmatches();


    }
    $scope.getTournamentDetails_Admin = function () {
        var url = $rootScope.path + "Selector/GetTournamentNames";
        $http.get(url).then(function successCallback(response) {
            $scope.CompetitionNames_Trdo = response.data;
            $scope.TourneySelect_fixtures = response.data[0].CompId.toString();
            $scope.TourneySelect_fixturesChange();
        }, function errorCallback(response) {
            // This function will be called when the request fails
            //console.log(response.status);
        });
    }
    $scope.getTournamentsFixtures_Admin = function (compid) {
        var url = $rootScope.path + "Admin/GetFixture?compid=" + compid;
        $http.get(url).then(function mySuccess(response) {
            var data = response.data;
            $scope.AdminFixturesdata = data;
            //console.log(data);
            $scope.getAllFixturesAssigned_Admin();

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getAllTrdo_fixtures = function () {
        var url = $rootScope.path + "/Admin/GetAllTrdo";
        $http.get(url).then(function mySuccess(response) {
            $scope.AdminTrdoData = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.TourneySelect_fixturesChange = function () {

        $scope.getTournamentsFixtures_Admin($scope.TourneySelect_fixtures);
        var slides = document.getElementsByClassName("AssignUserSelect");
        for (var i = 0; i < slides.length; i++) {
            slides[i].value = '';
        }

    }
    $scope.userAssignFixture_Admin = function () {
        if ($scope.AssignTo_Fixture) {
            var UserAssigned = $scope.AssignTo_Fixture.join();
            $http({
                method: 'POST',
                url: $rootScope.path + "Admin/AddToAssignedFixture",
                data: {
                    compid: $scope.AssignedCompid_Admin,
                    matchid: $scope.AssignedMatchId_Admin,
                    matchname: $scope.AssignedMatchName_Admin,
                    assignedto: UserAssigned,
                    teama: $scope.AssignedTeamA_Admin,
                    teamb: $scope.AssignedTeamB_Admin,
                    date: $scope.AssignedDate_Admin,
                    time: $scope.AssignedTime_Admin,
                    ground: $scope.AssignedGround_Admin
                    //role: $scope.AssignToRole
                }
            }).then(function successCallback(response) {
                // This function will be called when the request is successful
                //console.log(response.data);
                if (response.data == 'Success') {
                    alertify.success("User Assigned Successfully");
                    $scope.getTournamentsFixtures_Admin($scope.TourneySelect_fixtures)
                    document.getElementById('AssignUserFixtureModal_close').click();
                    $scope.AssignedCompid_Admin = '';
                    $scope.AssignedMatchId_Admin = '';
                    $scope.AssignedTeamA_Admin = '';
                    $scope.AssignedTeamB_Admin = '';
                    $scope.AssignedDate_Admin = '';
                    $scope.AssignedTime_Admin = '';
                    $scope.AssignedGround_Admin = '';
                    $scope.AssignedMatchName_Admin = '';
                    $scope.AssignTo_Fixture = '';
                    $scope.AssignToRole = '';
                    angular.element('#FilterMultipleSelect').select2("val", "");
                }
                else {
                    alertify.error("Error Adding User");
                    angular.element('#FilterMultipleSelect').select2("val", "");
                }
            }, function errorCallback(response) {
                // This function will be called when the request fails
                console.log(response.status);
            });
        } else {
            alertify.error('Select User To Assign');
        }
    }
    $scope.UserAssignToFixture = function (compid, matchid, matchname, teama, teamb, date, time, ground, role, User) {
        //if (role) { $scope.AssignToRole = role.toString(); }
        //else { $scope.AssignToRole = ''; }

        $scope.AssignedCompid_Admin = compid;
        $scope.AssignedMatchId_Admin = matchid;
        $scope.AssignedTeamA_Admin = teama;
        $scope.AssignedTeamB_Admin = teamb;
        $scope.AssignedDate_Admin = date;
        $scope.AssignedTime_Admin = time;
        $scope.AssignedGround_Admin = ground;
        $scope.AssignedMatchName_Admin = matchname;
        if (!User) {
            $scope.fixturebtn = "ASSIGN USER";
        }
        if (User) {
            $scope.fixturebtn = "UPDATE USER";
            $scope.AssignTo_Fixture = User.toString();
            $scope.AssignTo_Fixture = User.split(',')
        }
        else { $scope.AssignTo_Fixture = ''; }
        $timeout(function () {
            angular.element('#FilterMultipleSelect').val($scope.AssignTo_Fixture);
            angular.element('#FilterMultipleSelect').triggerHandler('change');
        }, 0);
    }
    $scope.getAllFixturesAssigned_Admin = function () {
        var url = $rootScope.path + "/Admin/GetAllFixturesAssigned";
        $http.get(url).then(function mySuccess(response) {
            $scope.AdminFixturesData = response.data;
            //console.log(response.data)
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.$watch('EditAssignToRole', function () {
        $scope.getAllTrdo_fixtures($scope.EditAssignToRole);
    });
    var textField = new Array();
    var dateField = new Array();
    var SelectField = new Array();
    var NumberField = new Array();
    var RadioField = new Array();
    var CheckField = new Array();
    var textAreaField = new Array();
    var something = (function () {
        var executed = false;
        return function () {
            if (!executed) {
                executed = true;
                $scope.FormBuilder = angular.element('#Adminform-build').formBuilder({
                    allowStageSort: true,
                    // append/prepend non-editable content to the form.
                    append: false,
                    prepend: false,
                    // control order
                    controlOrder: [
                        'header',
                        'autocomplete',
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
                    //disabledAttrs: ['access', 'description', 'multiple', 'value', 'other', 'subtype'],
                    disabledAttrs: ['access',
                        'description',
                        'max',
                        'maxlength',
                        'min',
                        'multiple',
                        'other',
                        'step',
                        'style',
                        'subtype',
                        'toggle'],
                    // disabled buttons
                    disabledFieldButtons: {},
                    // disabled subtypes
                    disabledSubtypes: {},
                    // disabled fields
                    disableFields: ['autocomplete', 'file', 'button'],
                    // disables html in field labels
                    disableHTMLLabels: false,
                    // removes the injected style
                    disableInjectedStyle: false,
                    // opens the edit panel on added field
                    editOnAdd: true,
                    // adds custom control configs
                    fields: [
                        {
                            label: 'Rating',
                            attrs: {
                                type: 'starRating'
                            },
                            icon: '<i class="fa-regular fa-star"></i>'
                        },
                    ],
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
                    onAddField: (fieldData, fieldId) => {
                        $scope.onAddingField(fieldData, fieldId);
                        //fieldData;
                        //console.log(fieldData, fieldId)

                        //formBuilder.actions.removeField();
                    },
                    //onAddOption: (fieldId) => {
                    //    console.log(fieldId);
                    //},
                    onAddOption: (optionTemplate, optionIndex) => {
                        //optionTemplate.label = `Option ${optionIndex.index + 1}`
                        optionTemplate.value = `option-${optionIndex.index + 1}`
                        return optionTemplate
                    },
                    onClearAll: () => {

                        $scope.formName = null;
                        $scope.CurrentFormId = null;
                        angular.element('#FormName').val("");
                        textField = new Array();
                        dateField = new Array();
                        SelectField = new Array();
                        NumberField = new Array();
                        RadioField = new Array();
                        CheckField = new Array();
                        textAreaField = new Array();
                    },
                    onCloseFieldEdit: () => {
                        //console.log('Here')
                    },
                    onOpenFieldEdit: () => null,
                    onSave: (evt, formData) => {
                        $scope.saveForm(formData);
                        textField = new Array();
                        dateField = new Array();
                        SelectField = new Array();
                        NumberField = new Array();
                        RadioField = new Array();
                        CheckField = new Array();
                        textAreaField = new Array();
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
                    sortableControls: true,
                    // sticky controls
                    stickyControls: {
                        enable: true,
                        offset: {
                            top: 80,
                            bottom: 'auto',
                            right: 'auto',
                        },
                    },
                    // defines new types to be used with field base types such as button and input
                    subtypes: {},
                    // defines a custom output for new or existing fields.
                    templates: {
                        starRating: function (fieldData) {
                            return {
                                field: '<span id="' + fieldData.name + '">',
                                onRender: function () {
                                    $(document.getElementById(fieldData.name)).rateYo({ rating: 1, fullStar: true });
                                }
                            };
                        },
                    },
                    // defines custom attributes for field types
                    typeUserAttrs: {},
                    // disabled attributes for specific field types
                    typeUserDisabledAttrs: {},
                    // adds functionality to existing and custom attributes using onclone and onadd events. Events return JavaScript DOM elements.
                    typeUserEvents: {},
                });
            }
        };
    })();
    $scope.onAddingField = function (fieldData, fieldId) {
        //if (fieldId.type == 'header') {
        //    fieldId.className = 'text-center h1';
        //}
        //var d = [];
        //var elements = $('#Adminform-build .form-wrap ul')[0].id;
        //elements = $('#' + elements + ' li').each(function () {
        //    d.push($(this).attr('rel'));
        //});
        //console.log(d);
        if (fieldId.type == 'text') {
            textField.push(fieldData);
            if (textField.length > 51) {
                alertify.error('Max Limit Reached!');
                textField.pop();
                document.getElementById(fieldData).remove()
            }
        }
        if (fieldId.type == 'select') {
            SelectField.push(fieldId);
            if (SelectField.length > 26) {
                alertify.error('Max Limit Reached!');
                document.getElementById(fieldData).remove()
                //document.getElementsByName(fieldId.name)[0].remove()
            }
        }
        if (fieldId.type == 'number') {
            NumberField.push(fieldId);
            if (NumberField.length > 51) {
                alertify.error('Max Limit Reached!');
                document.getElementById(fieldData).remove()
                //document.getElementsByName(fieldId.name)[0].remove()
            }
        }
        if (fieldId.type == 'textarea') {
            textAreaField.push(fieldId);
            if (textAreaField.length > 26) {
                alertify.error('Max Limit Reached!');
                document.getElementById(fieldData).remove()
                //document.getElementsByName(fieldId.name)[0].remove()
            }
        }
        if (fieldId.type == 'checkbox-group') {
            CheckField.push(fieldId);
            if (CheckField.length > 26) {
                alertify.error('Max Limit Reached!');
                document.getElementById(fieldData).remove()
                //document.getElementsByName(fieldId.name)[0].remove()
            }
        }
        if (fieldId.type == 'radio-group') {
            RadioField.push(fieldId);
            if (RadioField.length > 76) {
                alertify.error('Max Limit Reached!');
                document.getElementById(fieldData).remove()
                //document.getElementsByName(fieldId.name)[0].remove()
            }
        }
        if (fieldId.type == 'date') {
            dateField.push(fieldId);
            if (dateField.length > 26) {
                alertify.error('Max Limit Reached!');
                document.getElementById(fieldData).remove()
                //document.getElementsByName(fieldId.name)[0].remove()
            }
        }
    }
    $scope.getAllForms_admin = function () {
        var url = $rootScope.path + "Admin/getFormsForAdmin";
        $http.get(url).then(function mySuccess(response) {
            $scope.AdminUserForms = response.data;
            // console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.saveForm = function (json) {
        var UserToAssign = document.getElementById('SelectUserAdminForm').value;
        var CategoryToAssign = document.getElementById('SelectUserCategoryForm').value;
        if (CategoryToAssign != '0') {
            if ($scope.formName) {
                if (UserToAssign != 0) {
                    var totVal = generateQuery(json);
                    //console.log(json);
                    var data = new FormData();
                    data.append('formdata', json.replaceAll("'", "''"));
                    data.append('FormName', $scope.formName);
                    data.append('key', totVal[0]);
                    data.append('value', totVal[1]);
                    data.append('updateQuery', totVal[2]);
                    data.append('Assignto', UserToAssign);
                    data.append('Category', CategoryToAssign);
                    var url = $rootScope.path + "Admin/SaveForm";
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
                            $scope.getAllForms_admin();
                            alertify.success('Form Created Successfully')
                        } else {
                            alertify.error('Error Creating Form')
                        }

                    }, function myError(response) {
                        console.log(url + " : ERROR on Post !!!");
                        return "Error";
                    });
                } else {
                    alertify.error('Select User To Assign');
                }

            }
            else {
                alertify.error('Enter Form name');
            }
        } else {
            alertify.error('Please Select Category');
        }
    }
    $scope.openForm = function (name, data, id, Assign, category) {
        textField = new Array();
        dateField = new Array();
        SelectField = new Array();
        NumberField = new Array();
        RadioField = new Array();
        CheckField = new Array();
        textAreaField = new Array();
        $scope.formName = name;
        $scope.CurrentFormId = id;
        if (Assign) {
            document.getElementById("SelectUserAdminForm").value = Assign;
        } else {
            document.getElementById("SelectUserAdminForm").value = 0;
        }

        if (category) {
            document.getElementById("SelectUserCategoryForm").value = category;
        } else {
            document.getElementById("SelectUserCategoryForm").value = 0;
        }
        //document.getElementById("SelectUserCategoryForm").value = category;

        var jsonparse = JSON.parse(data);
        $scope.FormBuilder.actions.setData(jsonparse);
        $timeout(function () {
            if ($scope.UserId != '1') {
                document.getElementsByClassName('pull-right')[0].classList.add('d-none');
            }
        }, 1000)
    }
    $scope.CopyForm = function () {
        if ($scope.formName) {
            $http({
                method: 'POST',
                url: $rootScope.path + '/Admin/CopyFormFunction',
                data: {
                    formName: $scope.formName
                }
            }).then(function successCallback(response) {
                //console.log(response.data);
                if (response.data.Result == "Success") {
                    $scope.formName = "Copy of " + $scope.formName;
                    alertify.success("Template Copied Successfully");
                } else {
                    alertify.error("Error Copying Template");
                }
            }, function errorCallback(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }
        else {
            alertify.error("Atleast Select One Form");
        }

    }
    $scope.deleteForm = function () {
        if ($scope.CurrentFormId) {
            var Confirm = confirm("Are you sure you Want to delete " + $scope.formName + "?");
            if (Confirm) {
                $http({
                    method: 'POST',
                    url: $rootScope.path + '/Admin/DeleteFormValues',
                    data: {
                        formId: $scope.CurrentFormId
                    }
                }).then(function successCallback(response) {
                    //console.log(response.data);
                    if (response.data.Form == "A") {
                        if (response.data.Result == "Success") {
                            alertify.success("Form Deleted Successfully");
                            $scope.CurrentFormId = null;
                            $scope.formName = null;
                            $scope.getAllForms_admin();
                            $scope.FormBuilder.actions.clearFields();
                        } else {
                            $scope.CurrentFormId = null;
                            $scope.formName = null;
                            $scope.getAllForms_admin();
                            $scope.FormBuilder.actions.clearFields();
                            alertify.error("Error Deleting Form");
                        }
                    } else {
                        alertify.error("Form Not Available");
                    }

                }, function errorCallback(response) {
                    console.log($rootScope.path + '/Admin/DeleteFormValues' + " : ERROR on Post !!!");
                    return "Error";
                });
            }

        } else {
            alertify.error("Error Deleting Form");
        }
    }
    function showPreview() {
        var formData = $scope.FormBuilder.actions.getData('xml')
        let formRenderOpts = {
            dataType: 'xml',
            formData
        };
        let $renderContainer = $('<form/>');
        $renderContainer.formRender(formRenderOpts);
        let html = `<!doctype html><title>Form Preview</title><body class="container"><h1>Preview</h1><hr>${$renderContainer.html()}</body></html>`;
        var formPreviewWindow = window.open('', 'formPreview', 'height=480,width=640,toolbar=no,scrollbars=yes');
        formPreviewWindow.document.write(html);
        var style = document.createElement('link');
        style.setAttribute('href', 'https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/css/bootstrap.min.css');
        style.setAttribute('rel', 'stylesheet');
        style.setAttribute('type', 'text/css');
        formPreviewWindow.document.head.appendChild(style);
    }
    $scope.exportToPdf = function () {
        //window.jsPDF = window.jspdf.jsPDF;

        var formData = $scope.FormBuilder.actions.getData('xml')
        let formRenderOpts = {
            dataType: 'xml',
            formData
        };
        let $renderContainer = $('<form/>');
        $renderContainer.formRender(formRenderOpts);
        let html = `<!doctype html><head><link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/5.2.3/css/bootstrap.min.css" /><title>Form Preview</title></head><body class="container"><h1>${$scope.formName}</h1><hr>${$renderContainer.html()}</body></html>`;
        //var formPreviewWindow = window.open('', 'formPreview', 'height=480,width=640,toolbar=no,scrollbars=yes');
        //formPreviewWindow.document.write(html);
        //var style = document.createElement('link');
        //style.setAttribute('href', 'https://maxcdn.bootstrapcdn.com/bootstrap/5.2.3/css/bootstrap.min.css');
        //style.setAttribute('rel', 'stylesheet');
        //style.setAttribute('type', 'text/css');
        //formPreviewWindow.document.head.appendChild(style);
        html.getPdf();
    }
    $scope.createUserAdmin = function () {
        var data = new FormData();
        if (!$scope.Gender) return alertify.error("Gender is not specified");
        if ($scope.Role_Admin == '4' && !$scope.Uid_Admin) return alertify.error("UID Is Mandatory");
        if ($scope.Username_Admin) {
            if ($scope.Password_Admin) {
                if (!$scope.UserAccess) return alertify.error("Select User Access");
                if ($scope.Role_Admin != '0') {
                    var val = [];
                    $('.ageCategory:checked').each(function (i) {
                        val[i] = $(this).val();
                    });
                    if (val.length > 0) {
                        val = val.join();

                        if ($scope.Email_Admin == undefined) {
                            $scope.Email_Admin = '';
                        }
                        if ($scope.FullName_Admin == undefined) {
                            $scope.FullName_Admin = '';
                        }
                        data.append('Username', $scope.Username_Admin.trim());
                        data.append('Password', $scope.Password_Admin.trim());
                        data.append('Role', $scope.Role_Admin);
                        data.append('Email', $scope.Email_Admin);
                        data.append('FullName', $scope.FullName_Admin);
                        data.append('AgeGroup', val);
                        data.append('UserAccess', $scope.UserAccess);
                        data.append('UID', $scope.Uid_Admin.toUpperCase());
                        data.append('Gender', $scope.Gender);
                        data.append('ShowInjury', $scope.ShowInjury);
                        var url = $rootScope.path + "Admin/CreateNewUser";
                        var result = $http.post(
                            url,
                            data, {
                            transformRequest: angular.identity,
                            headers: {
                                'Content-Type': undefined
                            }
                        }).then(function mySuccess(response) {
                            if (response.data.Result == 'Success' && response.data.Form != 'Exist') {
                                alertify.success('User Created Successfully');
                                document.querySelectorAll('input[type=checkbox]').forEach(el => el.checked = false);
                                $scope.Username_Admin = '';
                                $scope.Password_Admin = '';
                                $scope.Role_Admin = '0';
                                $scope.Email_Admin = '';
                                $scope.FullName_Admin = '';
                                $scope.UserAccess = '';
                                $scope.Uid_Admin = '';
                                $scope.ShowInjury = '0';
                                $scope.loadUser_Admin();
                            } else if (response.data.Form == 'Exist') {
                                alertify.error('Username Already Exist Please Choose another');
                            }
                            else {
                                alertify.error('Error Creating User');
                            }
                        }, function myError(response) {
                            console.log(url + " : ERROR on Post !!!");
                            return "Error";
                        });
                    } else {
                        alertify.error("Please Choose Age Category");
                    }
                } else {
                    alertify.error("Please Select Role");
                }
            }
            else {
                alertify.error("Password Cannot be Empty");
            }

        } else {
            alertify.error("Username Cannot be Empty");
        }

    }

    function initTable() {
        angular.element(function () {
            $scope.dttable = $('#dataTable').DataTable({
                "data": $scope.UserDetails_Admin,
                "columns": [
                    { "data": "USERNAME" },
                    { "data": "FULLNAME" },
                    { "data": "ROLENAME" },
                    { "data": "AGECATEGORY_FULL" },
                    { "data": "EMAIL" },
                    {
                        "data": null,
                        "render": function (data, type, m) {
                            return `<i class="fa-duotone fa-pen"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, m) {
                            return `<i class="fa-solid fa-copy"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, row) {
                            if (row.ACTIVE === true) {
                                return `<i class="fa-duotone fa-ban fa-lg text-danger" title="Disable User"></i>`;
                            } else {
                                return `<i class="fa-duotone fa-circle-check fa-lg text-success" title="Enable User"></></i>`;
                            }

                        }
                    }
                ],
                "columnDefs": [
                    {
                        "targets": -1, // Target the last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                if (m.ACTIVE === true) {
                                    $scope.DeleteUserDetailsAdmin(m.USERID, m.USERNAME);
                                }
                                else {
                                    $scope.EnableUserDetailsAdmin(m.USERID);
                                }
                            });
                        }
                    },
                    {
                        "targets": -2, // Target the second-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                $scope.CopyDetails(m.USERNAME, m.PASSWORD, $rootScope.path);
                            });
                        }
                    },
                    {
                        "targets": -3, // Target the second-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                $scope.editUserDetailsAdmin(m.USERNAME, m.PASSWORD, m.ROLE, m.EMAIL, m.ACTIVE, m.USERID, m.FULLNAME, m.AGECATEGORY, m.UserAccess, m.INTERNALCLIENT, m.UID, m);
                            });
                        }
                    }
                ]

            });
        });
    };

    $scope.CopyDetails = function (User_Name, User_passWord, link) {
        let copieddata = `Link: ${link}\nUsername: ${User_Name}\nPassword: ${User_passWord}`;

        navigator.clipboard.writeText(copieddata)
            .then(function () {
                $scope.$apply(function () {
                    $scope.copySuccess = true;
                });
                alert('Copied to clipboard');
            })
            .catch(function (err) {
                $scope.$apply(function () {
                    $scope.copySuccess = false;
                });
                alert('Failed to copy text to clipboard: ' + err);
            });
    };

    $scope.EnableUserDetailsAdmin = function (id) {
        let url = $rootScope.path + 'Admin/EnableUser';
        let data = new FormData();
        data.append('id', id);
        appService.postAppend(url, data).then(res => {
            if (res.data === 'Success') {
                alertify.success("User Enabled");
                $scope.loadUserTable();
            } else {
                alertify.error("Error!");
            }
        })
    }
    $scope.loadUserTable = function (data) {
        if (data) {
            $scope.dttable.clear();
            $scope.dttable.rows.add(data);
            $scope.dttable.draw();
        } else {
            var url = $rootScope.path + "Admin/getAllUser";
            appService.getData(url).then(res => {
                $scope.UserDetails_Admin = res.data;
                if (!$scope.dttable) {
                    initTable();
                } else {
                    $scope.dttable.clear();
                    $scope.dttable.rows.add($scope.UserDetails_Admin);
                    $scope.dttable.draw();
                }
            })
        }


        //var url = $rootScope.path + "Admin/getAllUser";
        //$http.get(url).then(function mySuccess(response) {
        //    var tables = $.fn.dataTable.fnTables(true);
        //    $(tables).each(function () {
        //        $(this).dataTable().fnDestroy();
        //    });
        //    $scope.UserDetails_Admin = response.data;
        //    //console.log($scope.UserDetails_Admin);
        //    $timeout(() => {
        //        var historiektable = $('.sotable-table').DataTable({
        //            "paging": true,
        //            "bFilter": true,
        //            "info": true
        //        });
        //    }, 0);
        //}, function myError(response) {
        //    console.log(url + " : ERROR on Post !!!");
        //    return "Error";
        //});
    }
    $scope.editUserDetailsAdmin = function (username, password, role, email, active, userid, fullname, age, access, client, uid, Item) {
        document.querySelectorAll('input[type=checkbox]').forEach(el => el.checked = false);
        $scope.SelectedUsername_Admin = username;
        $scope.Selectedpassword_Admin = password;
        $scope.Selectedrole_Admin = role.toString();
        $scope.Selectedemail_Admin = email;
        $scope.Selectedactive_Admin = active.toString();
        $scope.Selecteduserid_userid = userid;
        $scope.Selectedfullname_Admin = fullname;
        $scope.SelectedUID_Admin = uid;
        $scope.Edit_UserAccess = access.toString();
        $scope.EditGender = Item.Gender;
        $scope.Edit_ShowInjury = Item.ShowInjury
        if (Item.ShowInjury) {
            document.getElementById('Edit_ShowInjury').checked = true;
        } else {
            document.getElementById('Edit_ShowInjury').checked = false;
        }

        if (client) {
            $scope.Edit_InternalClient = 1;
        } else {
            $scope.Edit_InternalClient = 0;
        }

        val = age;
        if (val) {
            if (val.includes(',')) {
                val = val.split(',');
                $(val).each(function (i) {
                    document.getElementById('ModalCheckbox' + val[i]).checked = true;
                });
            } else {
                document.getElementById('ModalCheckbox' + val).checked = true;
            }
        }
        $timeout(function () {
            $scope.editModalUser.show();
        }, 0)

    }
    $scope.saveChangesUserAdmin = function () {
        if (!$scope.EditGender) return alertify.error("Gender is not specified");
        if ($scope.Selectedrole_Admin == '4' && !$scope.SelectedUID_Admin) {
            return alertify.error("UID is Mandatory");
        }
        var val = [];
        $('.ageCategoryModal:checked').each(function (i) {
            val[i] = $(this).val();
        });
        if (val.length > 0) {
            val = val.join();
            if ($scope.Selectedemail_Admin == undefined) {
                $scope.Selectedemail_Admin = '';
            }
            if ($scope.Selectedfullname_Admin == undefined || !$scope.Selectedfullname_Admin) {
                $scope.Selectedemail_Admin = '';
            }
            var data = new FormData();
            data.append('Username', $scope.SelectedUsername_Admin.trim());
            data.append('Password', $scope.Selectedpassword_Admin.trim());
            data.append('Role', $scope.Selectedrole_Admin);
            data.append('Email', $scope.Selectedemail_Admin);
            data.append('Active', $scope.Selectedactive_Admin);
            data.append('userid', $scope.Selecteduserid_userid);
            data.append('AgeGroup', val);
            data.append('FullName', $scope.Selectedfullname_Admin);
            data.append('UserAccess', $scope.Edit_UserAccess);
            data.append('Client', $scope.Edit_InternalClient);
            data.append('UID', $scope.SelectedUID_Admin);
            data.append('Gender', $scope.EditGender);
            data.append('ShowInjury', $scope.Edit_ShowInjury);
            var url = $rootScope.path + "Admin/UpdateUserDetails";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data.Result == 'Success') {
                    alertify.success('User Details Updated Successfully');
                    $scope.loadUserTable();
                    $scope.editModalUser.hide()
                }
                else {
                    alertify.error('Error Updating User');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        } else {
            alertify.error('Please Select Atleast 1 Age category')
        }

    }
    $scope.DeleteUserDetailsAdmin = function (id, name) {
        if (confirm("Are You Sure You Want To Disable " + name)) {
            var data = new FormData();
            data.append('id', id);
            var url = $rootScope.path + "Admin/DeleteUserDetails";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data.Result == 'Success') {
                    alertify.success('User Disabled');
                    $scope.loadUserTable();
                }
                else {
                    alertify.error('Error');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }

    }
    $scope.getUserAssignedmatches = function () {
        $scope.loaderCss = true;
        var url = $rootScope.path + "Admin/GetAssignedMatchUser";
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            $scope.UserAssignedToDetails_Admin = response.data;
            $scope.matchNamedd = [...new Map(response.data.map(item =>
                [item['MatchName'], item])).values()];
            $scope.fullnamedd = [...new Map(response.data.map(item =>
                [item['FULLNAME'], item])).values()];
            $scope.compnamedd = [...new Map(response.data.map(item =>
                [item['COMPNAME'], item])).values()];
            $scope.loaderCss = false;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getDahboardStats = function () {
        if ($scope.fullname_assignedfixture) {
            var url = $rootScope.path + 'Admin/getDashboardSelector?id=' + $scope.fullname_assignedfixture;
            appService.getData(url).then(res => {
                $scope.filterData = res.data;
            })
        }
    }
    $scope.editAssignedUserDetailsAdmin = function (matchname, assign, role, id) {
        $scope.AssignedAutoId = id;
        $scope.EditAssignedMatchName_Admin = matchname;
        $scope.EditAssignTo_Fixture = assign.toString();
        $scope.EditAssignToRole = role.toString();
    }
    $scope.EdituserAssignFixture_Admin = function () {
        if ($scope.AssignedAutoId) {
            var data = new FormData();
            data.append('id', $scope.AssignedAutoId);
            data.append('assign', $scope.EditAssignTo_Fixture);
            data.append('role', $scope.EditAssignToRole);
            var url = $rootScope.path + "Admin/UpdateAssignedUserDetails";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data == 'Success') {
                    alertify.success('User Updated Successfully');
                    $scope.getUserAssignedmatches();
                    document.getElementById('AssignUserViewModal_close').click();
                    $scope.AssignedAutoId = '';
                    $scope.EditAssignedMatchName_Admin = '';
                    $scope.EditAssignTo_Fixture = '';
                    $scope.EditAssignToRole = '';
                }
                else {
                    alertify.error('Error Updating User');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }
    }
    $scope.DeleteUserAssignedFixture = function (id) {
        if (confirm("Are You Sure You Want To Delete")) {
            var data = new FormData();
            data.append('id', id);
            var url = $rootScope.path + "Admin/DeleteUserAssignedFixture";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data.Result == 'Success') {
                    alertify.success('Fixture Details Deleted Successfully');
                    $scope.getUserAssignedmatches();
                }
                else {
                    alertify.error('Error Updating User');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }

    }
    $scope.DeleteForm_SelectorForm = function (id) {
        if (confirm("Are You Sure You Want To Delete")) {
            var data = new FormData();
            data.append('id', id);
            var url = $rootScope.path + "Admin/DeleteFormValue";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data.Result == 'Success') {
                    alertify.success('User Deleted Successfully');
                    setTimeout(loadPage, 500)

                }
                else {
                    alertify.error('Error Updating User');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }
    }
    $scope.SubmitForm_SelectorForm = function (id) {
        if (confirm("Are You Sure You Want To Submit")) {
            var data = new FormData();
            data.append('id', id);
            var url = $rootScope.path + "Admin/SubmitFormValue";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data.Result == 'Success') {
                    alertify.success('Form Submitted Successfully');
                    setTimeout(loadPage, 500)

                }
                else {
                    alertify.error('Error Updating Form');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }
    }
    function loadPage() {
        location.reload()
    }
    $scope.SetFixturetoLock = function (compid, matchid, status) {
        var data = new FormData();
        data.append('Compid', compid);
        data.append('Matchid', matchid);
        data.append('status', status);
        var url = $rootScope.path + '/Admin/LockMatchFixture'
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                if (status == '1') {
                    alertify.success("Match Lock Success");

                } else if (status == '0') {
                    alertify.success("Match UnLock Success");
                }

                $scope.getTournamentsFixtures_Admin($scope.TourneySelect_fixtures)
            }
            else return alertify.error("Something Went Wrong!!");
        })
    }
    $scope.SetFixturetoLockForSelector = function (autoid, matchid, status, user) {
        var data = new FormData();
        data.append('autoid', autoid);
        data.append('Matchid', matchid);
        data.append('status', status);
        data.append('assignedto', user);
        var url = $rootScope.path + '/Admin/LockMatchFixtureForSelector'
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                if (status == '1') {
                    alertify.success("Match Lock Success");
                } else if (status == '0') {
                    alertify.success("Match UnLock Success");
                }
                $scope.getUserAssignedmatches();
                $scope.getTournamentsFixtures_Admin($scope.TourneySelect_fixtures)
            }
            else return alertify.error("Something Went Wrong!!");
        })
    }
    $scope.PageLoadBuilder = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.getRole();
        $scope.getTestEntries();
    }
    $scope.parameterArray = ['PLAYER NAME'];
    $scope.NewParamsGroup = [{ Params: 'PLAYER NAME', Group: '', Benchmark: '' }];
    $scope.NewDerivativeParamsGroup = [];
    $scope.addParameter = function () {
        if (!$scope.parameter) return alertify.error('Parameter is Empty!');
        $scope.parameterArray.push($scope.parameter.toUpperCase());
        $scope.NewParamsGroup.push({ Params: $scope.parameter.toUpperCase(), Group: '', Benchmark: '' })
        $scope.parameter = '';
    }
    $scope.removeParameter = function (index) {
        if (index == 0) return;
        $scope.parameterArray.splice(index, 1);
        $scope.NewParamsGroup.splice(index, 1);
    }
    $scope.getRole = function () {
        var url = $rootScope.path + '/Admin/GetRoleMaster';
        appService.getData(url).then(res => {
            $scope.Rolemaster = res.data;
        })
    }
    $scope.getTestEntries = function () {
        var url = $rootScope.path + '/Admin/GetTestEntry'
        appService.getData(url).then(res => {
            $scope.TestEntry = res.data;
        }).catch(error => {
            throw error;
        })
    }
    $scope.SelectedParams = ['PLAYER NAME'];
    $scope.EditTest = function (item) {
        let url = $rootScope.path + 'Admin/getTestItem?id=' + item.FormId;
        appService.getData(url).then(res => {
            let i = res.data[0];
            $scope.testNameUpdateArr = [];
            $scope.currTestid = i.FormId;
            $scope.FormName_Selected = i.Formname;
            $scope.AssignTo_Selected = i.Assign_to;
            $scope.SelectedParams = i.Parameters.split(',');
            $scope.Derivative_Selected = i.DerivativeColumns;
            if ($scope.Derivative_Selected) {
                $scope.EditDerivativeNameNewCh();
            }
            $scope.Formula_Selected = i.Formula;
            $scope.EditSummaryField = i.SummaryField
            $scope.EditGroupContain = i.IsGroup;
            $scope.EditOrder = i.IsOrder;
            $scope.ParamsGroup = new Array();
            $scope.DerivativeParamsGroup = [];
            var grpName = [];
            var Bench = [];
            var Orders = [];
            if (i.DbColumns) { Orders = i.DbColumns.split(',') }
            if (i.IsGroup) { grpName = i.GroupName.split(','); }
            if (i.BenchmarkTitle) {
                Bench = i.BenchmarkTitle.split(',');
            }
            var derLength = $scope.SelectedParams.length;
            for (let j = 0; j < $scope.SelectedParams.length; j++) {
                if (j === 0) {
                    $scope.ParamsGroup.push({ Params: $scope.SelectedParams[j], Group: grpName.length > 0 && grpName[j] !== undefined && grpName[j].length > 0 && grpName[j].includes('|') ? grpName[j].replaceAll('|', ',') : null, Benchmark: Bench[j] && Bench.length > 0 ? Bench[j] : null, Orderid: '1' });
                } else {
                    $scope.ParamsGroup.push({ Params: $scope.SelectedParams[j], Group: grpName.length > 0 && grpName[j] !== undefined && grpName[j].length > 0 && grpName[j].includes('|') ? grpName[j].replaceAll('|', ',') : null, Benchmark: Bench[j] && Bench.length > 0 ? Bench[j] : null, Orderid: Orders[j] && Orders[j].length > 0 ? Orders[j].replaceAll('|', ',') : null });
                }
            }
            var derSplit = [];
            if ($scope.Derivative_Selected && typeof $scope.Derivative_Selected === 'string') {
                derSplit = $scope.Derivative_Selected.split(',');
            }

            for (let j = 0; j < derSplit.length; j++) {
                $scope.DerivativeParamsGroup.push({ Params: derSplit[j], Group: grpName.length > 0 && grpName[derLength + j] !== undefined && grpName[derLength + j].length > 0 && grpName[derLength + j].includes('|') ? grpName[derLength + j].replaceAll('|', ',') : null, Benchmark: Bench[derLength + j] && Bench.length > 0 ? Bench[derLength + j] : null, Orderid: Orders[derLength + j] && Orders.length > 0 ? Orders[derLength + j].replaceAll('|', ',') : null });
            }
            $scope.EditReportField = i.ReportColumn;

        });
    }
    $scope.AddTrials = function (item) {
        $scope.modalItem = item;
        $scope.SelectedFormid = item.FormId;
        $scope.ParamsList = item.Parameters ? item.Parameters : "";
        if ($scope.ParamsList.includes(',')) {
            $scope.ParamsList = $scope.ParamsList.split(',');
        } else {
            $scope.ParamsList = [$scope.ParamsList];
        }
        $scope.getTrials();
        $scope.TrialsCount = 0;
    }
    $scope.getTrials = function () {
        var url = $rootScope.path + 'Admin/getTestTrials?formid=' + $scope.SelectedFormid;
        appService.getData(url).then(res => {
            $scope.Trialsdata = res.data;

        })
    }
    $scope.bindDataTestModal = function () {
        if ($scope.Trialsdata.length > 0) {
            var temp = [];
            var data = [...$scope.Trialsdata];
            data.forEach(r => {
                var Group = $scope.GroupSelectedModal ? $scope.GroupSelectedModal : '';
                var ColWG = $scope.ParamsSelectedModal + Group;
                if ((r.FormId == $scope.SelectedFormid) && (r.ColumnWithGroup == ColWG)) {
                    temp.push(r);
                }
            })
            if (temp.length > 0) {
                $scope.ActionModal = temp[0].Action;
                $scope.TrialIncluded = temp[0].Trials;
                $scope.CheckboxIncluded = temp[0].Checkbox;
                $scope.CheckValues = temp[0].Value;
                $scope.LapIncluded = temp[0].Lap;
                $scope.TrialsCount = temp[0].TrialCount
                $scope.DisableColumn = temp[0].Disable
            }
            else {
                $scope.ActionModal = '';
                $scope.TrialIncluded = false;
                $scope.CheckboxIncluded = false;
                $scope.LapIncluded = false;
                $scope.CheckValues = '';
                $scope.TrialsCount = 0;
                $scope.DisableColumn = false
            }
        }
    }
    $scope.getGroups = function () {
        $scope.GroupSelectedModal = "";
        $scope.GroupList = [];
        $scope.ParamsContainGroup = false;
        var index = angular.element("select[name='ParamModal'] option:selected").index();
        var Groups = $scope.modalItem.GroupName ? $scope.modalItem.GroupName : "";
        if (Groups.includes(",")) {
            Groups = Groups.split(",");
            var Item = Groups[index];
            if (Item != "") {
                $scope.ParamsContainGroup = true;
                if (Item.includes('|')) {
                    Item = Item.split("|");
                    Item.forEach(i => {
                        $scope.GroupList.push(i);
                    })
                }
                else {
                    $scope.GroupList.push(Item);
                }
            }

        }
        $scope.bindDataTestModal();

    }
    $scope.saveTrail = function () {
        if ($scope.TrialsCount && $scope.TrialsCount !== 0) {
            if (parseInt($scope.TrialsCount) > 12) {
                return alertify.error("TRIALS COUNT CANNOT EXCEED 12");
            }
        }
        if (!$scope.SelectedFormid) {
            return alertify.error("Error Fetching Id");
        }
        if ($scope.GroupList.length > 0 && $scope.GroupSelectedModal == '') {
            return alertify.error("Group Must Be Selected");
        }
        var url = $rootScope.path + 'Admin/SaveTrial';
        var data = new FormData();
        data.append('Formid', $scope.SelectedFormid);
        data.append('Trials', $scope.TrialIncluded);
        data.append('Checkbox', $scope.CheckboxIncluded);
        data.append('Value', $scope.CheckValues ? $scope.CheckValues : "");
        data.append('Param', $scope.ParamsSelectedModal ? $scope.ParamsSelectedModal : "");
        data.append('Group', $scope.GroupSelectedModal ? $scope.GroupSelectedModal : "");
        data.append('Action', $scope.ActionModal ? $scope.ActionModal : "");
        data.append('Lap', $scope.LapIncluded);
        data.append('Count', $scope.TrialsCount);
        data.append('Disable', $scope.DisableColumn);
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                alertify.success("Updated Successfully");
                $scope.getTrials();
            } else {
                alertify.error("Error Updating");
            }
        })
    }
    $scope.EditaddParameter = function () {
        if (!$scope.Editparameter) return alertify.error('Parameter is Empty!');
        $scope.SelectedParams.push($scope.Editparameter.toUpperCase());
        $scope.ParamsGroup.push({ Params: $scope.Editparameter.toUpperCase(), Group: '', Benchmark: '', Orderid: '' })
        $scope.Editparameter = '';
    }
    $scope.EditremoveParameter = function (index) {
        if (index == 0) return;
        $scope.SelectedParams.splice(index, 1);
        $scope.ParamsGroup.splice(index, 1);
    }
    function containsDuplicates(array) {
        const seen = {};
        for (let i = 0; i < array.length; i++) {
            if (seen[array[i]]) {
                return true; // Found a duplicate
            }
            seen[array[i]] = true;
        }
        return false; // No duplicates found
    }
    $scope.UpdateTest = function () {
        if ($scope.SelectedParams.length < 2 || !$scope.AssignTo_Selected || !$scope.FormName_Selected) return alertify.error('Required Fields cannot Be Empty');
        if (containsDuplicates($scope.SelectedParams)) {
            return alertify.error("Parameters cannot be Duplicates");
        }
        var params = $scope.SelectedParams.join();
        var totalArr = [];
        $scope.ParamsGroup.forEach(j => {
            totalArr.push(j);
        })
        $scope.DerivativeParamsGroup.forEach(j => {
            totalArr.push(j);
        })

        var GroupNameStr = "", BenchMark = "", Orderids = "";
        for (let i = 0; i < totalArr.length; i++) {
            if (totalArr[i].Group !== null && totalArr[i].Group.includes(',')) {
                totalArr[i].Group = totalArr[i].Group.replaceAll(',', '|');
            }
            if (totalArr[i].Benchmark !== null && totalArr[i].Benchmark.includes(',')) {
                totalArr[i].Benchmark = totalArr[i].Benchmark.replaceAll(',', '|');
            }
            if ($scope.EditOrder) {
                if (totalArr[i].Orderid !== null && totalArr[i].Orderid.includes(',')) {
                    totalArr[i].Orderid = totalArr[i].Orderid.replaceAll(',', '|');
                }
                if (i === totalArr.length - 1) {
                    Orderids += totalArr[i].Orderid;
                } else {
                    Orderids += totalArr[i].Orderid + ",";
                }

            }
            if (i === totalArr.length - 1) {
                GroupNameStr += totalArr[i].Group;
                BenchMark += totalArr[i].Benchmark;
            } else {
                GroupNameStr += totalArr[i].Group + ",";
                BenchMark += totalArr[i].Benchmark + ",";
            }


        }
        if ($scope.EditOrder) {
            if (Orderids.includes('null') || Orderids.includes(',,')) {
                return alertify.error('Order contains Empty values');
            }
            var a = Orderids.replaceAll('|', ',').split(',');
            if ($scope.EditGroupContain) {
                var b = GroupNameStr.replaceAll('|', ',').split(',');
                if (a.length !== b.length) {
                    return alertify.error(`Order and Column Count doesn't Match`);
                }
            } else {
                var c = params.split(',');
                if (a.length !== c.length) {
                    return alertify.error(`Order and Column Count doesn't Match`);
                }
            }
        }
        var data = new FormData();
        data.append('Formname', $scope.FormName_Selected)
        data.append('Assignto', $scope.AssignTo_Selected)
        data.append('Params', params)
        data.append('Derivative', $scope.Derivative_Selected)
        data.append('Formula', $scope.Formula_Selected)
        if ($scope.EditSummaryField) {
            data.append('Summary', $scope.EditSummaryField)
        } else {
            data.append('Summary', '');
        }
        data.append('IsGroup', $scope.EditGroupContain)
        data.append('GroupName', GroupNameStr)
        data.append('BenchMark', BenchMark)
        data.append('Report', $scope.EditReportField)
        data.append('Columndb', Orderids)
        data.append('isOrder', $scope.EditOrder)
        var url = $rootScope.path + 'Admin/CreateTest';
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                if ($scope.testNameUpdateArr.length > 0) {
                    let url = $rootScope.path + '/Admin/UpdateTestCheckboxColumn';
                    let data = new FormData();
                    data.append('json', JSON.stringify($scope.testNameUpdateArr));
                    appService.postAppend(url, data).then(res => {
                        if (res.data === 'Success') {
                            console.log('data updated: ' + new Date());
                        } else {
                            console.error('Error Updating data');
                        }
                        alertify.success('Test Updated Successfully');
                        $scope.FormName_Selected = '';
                        $scope.AssignTo_Selected = '';
                        $scope.Derivative_Selected = '';
                        $scope.Formula_Selected = '';
                        $scope.EditSummaryField = '';
                        $scope.ParamsGroup = [{ Params: 'PLAYER NAME', Group: '', Benchmark: '', Orderid: '1' }];
                        $scope.DerivativeParamsGroup = [];
                        $scope.SelectedParams = ['PLAYER NAME'];
                        document.getElementById('UserEditModal_close').click();
                        $scope.getTestEntries();
                    })
                }
                else {
                    alertify.success('Test Updated Successfully');
                    $scope.FormName_Selected = '';
                    $scope.AssignTo_Selected = '';
                    $scope.Derivative_Selected = '';
                    $scope.Formula_Selected = '';
                    $scope.EditSummaryField = '';
                    $scope.ParamsGroup = [{ Params: 'PLAYER NAME', Group: '', Benchmark: '', Orderid: '1' }];
                    $scope.DerivativeParamsGroup = [];
                    $scope.SelectedParams = ['PLAYER NAME'];
                    document.getElementById('UserEditModal_close').click();
                    $scope.getTestEntries();
                }

            } else {
                alertify.error('Error Creating!!')
            }
        })
    }
    $scope.GenerateNewTest = function () {
        if ($scope.parameterArray.length < 2 || !$scope.selectedRole || !$scope.FormName_TestBuilder) return alertify.error('Required Fields cannot Be Empty');
        if (containsDuplicates($scope.parameterArray)) {
            return alertify.error("Parameters cannot be Duplicates");
        }
        var params = $scope.parameterArray.join();
        var totalArr = [];
        $scope.NewParamsGroup.forEach(j => {
            totalArr.push(j);
        })
        $scope.NewDerivativeParamsGroup.forEach(j => {
            totalArr.push(j);
        })

        var GroupNameStr = "", BenchMark = "";
        for (let i = 0; i < totalArr.length; i++) {
            if (totalArr[i].Group !== null && totalArr[i].Group.includes(',')) {
                totalArr[i].Group = totalArr[i].Group.replaceAll(',', '|');
            }
            if (totalArr[i].Benchmark !== null && totalArr[i].Benchmark.includes(',')) {
                totalArr[i].Benchmark = totalArr[i].Benchmark.replaceAll(',', '|');
            }
            GroupNameStr += totalArr[i].Group + ",";
            BenchMark += totalArr[i].Benchmark + ",";
        }
        var data = new FormData();
        data.append('Formname', $scope.FormName_TestBuilder)
        data.append('Assignto', $scope.selectedRole)
        data.append('Params', params)
        if ($scope.IsDerivative) {
            if (($scope.Derivative_Name !== undefined && $scope.Derivative_Name.length > 0) && ($scope.Derivative_Name !== undefined && $scope.Der_Formula.length > 0)) {
                data.append('Derivative', $scope.Derivative_Name.toUpperCase())
                data.append('Formula', $scope.Der_Formula.toUpperCase())
            } else {
                return alertify.error("Derivative and Formula Cannot be empty!!");
            }


        } else {
            data.append('Derivative', '')
            data.append('Formula', '')
        }
        if ($scope.SummaryField) {
            data.append('Summary', $scope.SummaryField)
        } else {
            data.append('Summary', '');
        }

        data.append('IsGroup', $scope.NewGroupContain)
        data.append('GroupName', GroupNameStr)
        data.append('BenchMark', BenchMark)
        data.append('Report', $scope.ReportField)
        var url = $rootScope.path + 'Admin/CreateTest';
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success('Form created Successfully');
                $scope.clearTest()
                $scope.getTestEntries();
            } else {
                alertify.error('Error Creating!!')
            }
        })
    }
    $scope.clearTest = function () {
        $scope.FormName_TestBuilder = '';
        $scope.selectedRole = '';
        $scope.Derivative_Name = '';
        $scope.Der_Formula = '';
        $scope.SummaryField = '';
        $scope.NewParamsGroup = [{ Params: 'PLAYER NAME', Group: '', Benchmark: '' }];
        $scope.NewDerivativeParamsGroup = [];
        $scope.parameterArray = ['PLAYER NAME'];
    }
    $scope.CopyTest = function (item) {
        let d = new Date();
        d = d.getDate() + '-' + d.getMonth() + '-' + d.getFullYear();
        $scope.FormName_TestBuilder = item.Formname + " (" + d + ")";
        $scope.selectedRole = item.Assign_to.toString();
        $scope.Derivative_Name = item.DerivativeColumns;
        if ($scope.Derivative_Name) {
            $scope.IsDerivative = true;
        } else {
            $scope.IsDerivative = false;
        }
        $scope.Der_Formula = item.Formula;
        $scope.SummaryField = item.SummaryField;
        $scope.parameterArray = item.Parameters.toUpperCase().split(',');
        $scope.NewGroupContain = item.IsGroup;
        $scope.NewParamsGroup = [];
        $scope.NewDerivativeParamsGroup = [];
        var grpName = [];
        var Bench = [];
        if (item.IsGroup) { grpName = item.GroupName.split(','); }
        if (item.Benchmark) {
            Bench = item.Benchmark.split(',');
        }
        var derLength = $scope.parameterArray.length;
        for (let j = 0; j < $scope.parameterArray.length; j++) {
            $scope.NewParamsGroup.push({ Params: $scope.parameterArray[j], Group: grpName.length > 0 && grpName[j] !== undefined && grpName[j].length > 0 && grpName[j].includes('|') ? grpName[j].replaceAll('|', ',') : null, Benchmark: Bench[j] && Bench.length > 0 ? Bench[j] : null });
        }
        var derSplit = [];
        if ($scope.Derivative_Name) {
            derSplit = $scope.Derivative_Name.split(',');
        }

        for (let j = 0; j < derSplit.length; j++) {
            $scope.NewDerivativeParamsGroup.push({ Params: derSplit[j], Group: grpName.length > 0 && grpName[derLength + j] !== undefined && grpName[derLength + j].length > 0 && grpName[derLength + j].includes('|') ? grpName[derLength + j].replaceAll('|', ',') : null, Benchmark: Bench[derLength + j] && Bench.length > 0 ? Bench[derLength + j] : null });
        }
        $scope.ReportField = item.ReportColumn;
        alertify.success(`Test copied Successful. Click on Create New Test`);
    }
    $scope.deleteTest = function (item) {
        if (confirm("Are You Sure You Want To Delete This Test and All the Datas Belongs to this Test?")) {
            var url = $rootScope.path + '/Admin/DeleteTestEntry?id=' + item.FormId;
            appService.getData(url).then(res => {
                if (res.data.Result === "Success") {
                    alertify.success("Test Deleted Successfully");
                    $scope.getTestEntries();
                } else {
                    alertify.error("Error Deleting Test");
                }
            })
        }

    }
    $scope.setUpdateParam = function (item, index) {
        $scope.testNameUpdateArr.push({ id: $scope.currTestid, oldName: item, newName: '' })
        $scope.currParamIndex = index;
        $scope.currItemParam = item;
    }
    $scope.updateParam = function (p) {
        if (p.trim().length > 0) {
            $scope.SelectedParams.splice($scope.currParamIndex, 1, p);
            for (var i = 0; i < $scope.testNameUpdateArr.length; i++) {
                if ($scope.testNameUpdateArr[i].id === $scope.currTestid) {
                    $scope.testNameUpdateArr[i].newName = p;
                    break;
                }
            }
        } else {
            return alertify.error("Parameter cannot be Empty");
        }

    }
    $scope.addParamKeyPress = function (event) {

        if (event.which === 13) {
            $scope.addParameter();
        }

    }
    $scope.postTFPComment = function (id) {
        //var checkedValue = ('#checkbox-' + id + ':checked').val();
        let x = angular.element("#checkbox-" + id).is(":checked");
        if (x) {
            $scope.isExclude = 1;
        } else {
            $scope.isExclude = 0;
        }
        let text = angular.element('#text-' + id).val();
        if (!text) {
            text = '';
        }
        let data = new FormData();
        data.append('id', id);
        data.append('isExclude', $scope.isExclude);
        data.append('comments', text.replaceAll("'", "''"));
        let url = $rootScope.path + 'Admin/PostCommentTFR';
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                alertify.success("Inserted Successfully");
            } else {
                alertify.error("Error Inserting");
            }
        })
    }

    $scope.getCentre = function () {
        let url = $rootScope.path + '/Admin/GetCentre?id=' + $scope.ModelCamp_Zone;
        appService.getData(url).then(res => {
            $scope.CentreMaster = res.data;
        });
    }
    $scope.getCentreEdit = function () {
        let url = $rootScope.path + '/Admin/GetCentre?id=' + $scope.SelectedCamp_Zone;
        appService.getData(url).then(res => {
            $scope.CentreMasterEdit = res.data;
        });
    }


    $scope.generateGroupcols = function (p, params, derivatives) {

        if (p === "edit") {
            params.forEach(i => {
                $scope.ParamsGroup.push({ Params: i });
            })
            if (derivatives) {
                var deriSp = derivatives.split(',');
                deriSp.forEach(i => {
                    $scope.DerivativeParamsGroup.push({ Params: i });
                })
            }
        }
    }
    $scope.changeSpanToInput = function (event, index, M) {

        var span, input, text;

        // Get the event (handle MS difference)
        event = event || window.event;

        // Get the root element of the event (handle MS difference)
        span = event.target || event.srcElement;

        // If it's a span...
        if (span && span.tagName.toUpperCase() === "TD") {
            // Hide it
            span.style.display = "none";

            // Get its text
            text = span.innerHTML;

            // Create an input
            input = document.createElement("input");
            input.type = "text";
            input.value = text;
            input.autocomplete = "off";
            //input.size = Math.max(text.length / 4 * 3, 4);
            input.style.width = "100%";
            span.parentNode.insertBefore(input, span);

            // Focus it, hook blur to undo
            input.focus();
            input.onblur = function () {
                // Remove the input
                span.parentNode.removeChild(input);

                // Update the span
                span.innerHTML = input.value == "" ? "" : input.value;

                // Show the span again
                span.style.display = "";
                $scope.tdUpdateToArr(index, M, input.value);
            };
        }

    }
    $scope.tdUpdateToArr = function (i, M, val) {
        if (M === "EG") {
            $scope.ParamsGroup[i].Group = val;
        }
        else if (M === "EB") {
            $scope.ParamsGroup[i].Benchmark = val;
        }
        else if (M === "EDG") {
            $scope.DerivativeParamsGroup[i].Group = val;
        }
        else if (M === "EDB") {
            $scope.DerivativeParamsGroup[i].Benchmark = val;
        }
        else if (M === "G") {
            $scope.NewParamsGroup[i].Group = val;
        }
        else if (M === "B") {
            $scope.NewParamsGroup[i].Benchmark = val;
        }
        else if (M === "DG") {
            $scope.NewDerivativeParamsGroup[i].Group = val;
        }
        else if (M === "DB") {
            $scope.NewDerivativeParamsGroup[i].Benchmark = val;
        }
        else if (M === "OI") {
            $scope.ParamsGroup[i].Orderid = val;
        }
        else if (M === "EDO") {
            $scope.DerivativeParamsGroup[i].Orderid = val;
        }
    }

    $scope.DerivativeNameNewCh = function () {

        var data = $scope.Derivative_Name;
        $scope.NewDerivativeParamsGroup = new Array();
        if (data.includes(',')) {
            data = data.split(',');
            data.forEach(i => {
                $scope.NewDerivativeParamsGroup.push({ Params: i.toUpperCase(), Group: null, Benchmark: null });
            })
        } else {
            $scope.NewDerivativeParamsGroup.push({ Params: data.toUpperCase(), Group: null, Benchmark: null });
        }
    }
    $scope.EditDerivativeNameNewCh = function () {

        var data = $scope.Derivative_Selected;
        if (data.trim().length === 0) {
            $scope.DerivativeParamsGroup.length = 0;
        } else {
            $scope.DerivativeParamsGroup = new Array();
            if (data.includes(',')) {
                data = data.split(',');
                data.forEach((i, index) => {
                    var existingIndex = $scope.DerivativeParamsGroup.findIndex(item => item.Params.toUpperCase() === i.trim().toUpperCase());
                    if (existingIndex !== -1) {
                        $scope.DerivativeParamsGroup[existingIndex].Params = i.trim().toUpperCase();
                    } else {
                        $scope.DerivativeParamsGroup.splice(index, 1, { Params: i.trim().toUpperCase(), Group: null, Benchmark: null, Orderid: null });
                    }
                });
            } else {
                $scope.DerivativeParamsGroup.push({ Params: data.toUpperCase(), Group: null, Benchmark: null, Orderid: null });
            }
        }

    }
    $scope.getIndexOnAdd = function (index) {
        $scope.getCurrIndexNew = index;
    }
    $scope.addNewItem = function (p) {
        if (p.trim().length > 0) {
            $scope.SelectedParams.splice($scope.getCurrIndexNew, 0, p);
            $scope.ParamsGroup.splice($scope.getCurrIndexNew, 0, { Params: p.toUpperCase(), Group: '', Benchmark: '', Orderid: '' })
            $scope.NewParamTest = '';
        } else {
            return alertify.error("Parameter cannot be Empty");
        }

    }
    /*SELECTOR JS*/

    $scope.PageLoadSelector = function (classA) {
        $scope.toggleActiveSelector = classA;
        $scope.CurrPageSelector = classA;
        $scope.OpenTableEditAndView();
        $scope.getAllFixturesAssigned_Trdo();
        if ($sessionStorage.RoleID == '7' || $sessionStorage.RoleID == '8') {
            $scope.toggleActiveChiefSelector = classA;
            $scope.getUserAssignedmatches();
        }
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.MatchIdForCategoryWise_selector = url.searchParams.get("mid");
        $scope.CompIdForCategoryWise_selector = url.searchParams.get("cid");
        $scope.MatchesStatus = 'false';
    }
    $scope.PageLoadForms = function () {
        $scope.SuccessPage_TRDO = false;
        var url_string = window.location.href;
        var url = new URL(url_string);
        var Category = url.searchParams.get("Category");
        //$scope.playerId_TRDO = url.searchParams.get("pid");
        $scope.TourneyID = url.searchParams.get("cid");
        $scope.matchid_Trdo = url.searchParams.get("mid");
        $scope.KSCAIdForPlayer_Selector = url.searchParams.get("uid");
        if ($scope.KSCAIdForPlayer_Selector) {
            alertify.success("KSCA Id Available");
        } else {
            alertify.error("KSCA Id Not Available");
            $scope.KSCAIdForPlayer_Selector = '';
        }
        if ($scope.matchid_Trdo) {
            $scope.GetFormsMatchId_Trdo = $scope.matchid_Trdo;
        } else {
            $scope.GetFormsMatchId_Trdo = '';
        }
        $scope.CategoryForHeader = Category;
        $scope.getFormsByCategory(Category);
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);

    };

    $scope.PageLoadPlayerDetails = function () {

        var url_string = window.location.href;
        var url = new URL(url_string);
        var pid = url.searchParams.get("pid");
        $scope.getNewStats(pid);
    }
    $scope.pageloadviewform = function () {
        var url_string = window.location.href;
        var url = new URL(url_string);
        var aid = url.searchParams.get("aid");
        var fid = url.searchParams.get("fid");
        $scope.ViewReportFormReadonly(aid, fid);
    }
    $scope.PageLoadComparePlayers = function () {
        $scope.toggleActiveSelector = 'SE-ComparePlayers';
        $scope.ComparePlayersFormatDD = "6";
        $scope.getPlayerList();
        $scope.ComparePlayersFormatDD_change();
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    }
    $scope.PageLoadCategoryWisePlayer = function () {
        var url_string = window.location.href;
        var url = new URL(url_string);

        $scope.Category = url.searchParams.get("Category");
        $scope.MatchIdForCategoryWise_selector = url.searchParams.get("mid");
        $scope.CompIdForCategoryWise_selector = url.searchParams.get("cid");
        //$scope.GetPlayersCategory($scope.category);
        //$scope.getTournamentDetails_TRDO();
        $scope.GetAssignedmatchesTourneyDD_Selector();
    }
    var formRenderOptions;
    var FormRenderViewOnly = angular.element('#form-render-readonly');

    $scope.openRenderForm = function () {
        $("#form-render-New").empty();
        $scope.ReviewForm = '';
        $scope.FormNameCoach_new = '';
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
            // console.log(response.data);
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
    var FormRender = angular.element('#form-render');
    var FormRenderNew = angular.element('#form-render-New');
    $scope.RenderForm = function (name, data, id) {
        $scope.FormNameDD = name;
        $("#form-render-New").empty();
        $scope.ReviewForm = '';
        $scope.FormNameCoach_new = '';
        $scope.toggleActiveAdmin = 'CH-LoadForm';
        $scope.formId = id;
        var jsonparse = JSON.parse(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRender.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/getFormsForRender?formName='" + name + "'";
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            //CALLED ON ONLY TRDO MODULE
            if ($scope.CategoryForHeader) {
                $scope.GetPlayerStats_TRDO($scope.KSCAIdForPlayer_Selector, $scope.TourneyID, $scope.matchid_Trdo, data);
            }
        }, function myError(response) {
            $scope.GetPlayerStats_TRDO($scope.KSCAIdForPlayer_Selector, $scope.TourneyID, $scope.matchid_Trdo, data);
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

            //console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.OpenTableEditAndView = function () {
        $scope.ReadonlyForm = false;
        $scope.FormNameDD = name;
        $scope.FormNameCoach = "";
        $scope.resetbtn = false;
        var url = $rootScope.path + "Selector/getreportNew";
        $http.get(url).then(function mySuccess(response) {
            if (response.data.length > 0) {
                if ($scope.RoleID) {
                    $scope.showRender = '';
                    $scope.ReviewForm = response.data;
                    $scope.playernamedd = [...new Map(response.data.map(item =>
                        [item['PLAYER_NAME'], item])).values()];
                    $scope.categorydd = [...new Map(response.data.map(item =>
                        [item['CATEGORY'], item])).values()];
                    $scope.usernamedd = [...new Map(response.data.map(item =>
                        [item['USERNAME'], item])).values()];
                }
            } else {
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
            //console.log(response.data);
            $scope.FormsById_TRDO = response.data;
            if (response.data.length > 0) {
                $scope.FormNameCoach = response.data[0].NAME;
                $scope.RenderForm(response.data[0].NAME, response.data[0].FORMDATA, response.data[0].AUTOID)
            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.getNewStats = function (pid) {
        //var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetRecentMatches?playerid=" + pid;
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetOTMSplayerstatBackup?playerid=" + pid;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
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
    $scope.getPlayerList = function () {
        if (!$scope.ComparePlayersTournamentDD) {
            $scope.ComparePlayersTournamentDD = null;
        }
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetPlayernameinComp?compid=" + $scope.ComparePlayersTournamentDD;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            $scope.ViewPlayerList = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getPlayercompare = function () {
        if (!$scope.ComparePlayersTournamentDD) {
            $scope.ComparePlayersTournamentDD = null;
        }
        var PlayerA = document.getElementById("PlayerA").value;
        var PlayerB = document.getElementById("PlayerB").value;
        var Category = document.getElementById("Category").value;
        var Format = document.getElementById("format").value;
        var Fromdate = document.getElementById("fromDate").value;
        var ToDate = document.getElementById("toDate").value;
        $scope.Category = Category;
        if (Category) {
            if (PlayerA != PlayerB) {
                //var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetPlayerCompare?playerid1=" + PlayerA + "&playerid2=" + PlayerB + "&category=" + Category + "&format=" + Format + "&compid=" + $scope.ComparePlayersTournamentDD + "&fromdate=" + Fromdate + "&todate=" + ToDate;
                var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetPlayerCompareBackup?playerid1=" + PlayerA + "&playerid2=" + PlayerB + "&category=" + Category + "&format=" + Format + "&compid=" + $scope.ComparePlayersTournamentDD + "&fromdate=" + Fromdate + "&todate=" + ToDate;
                $http.get(url).then(function mySuccess(response) {
                    //console.log(response.data);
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

    $scope.GetPlayerStats_TRDO = function (uid, cid, mid, jsonData) {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/Getplayervenue?compid=" + cid + "&matchid=" + mid + "&uid=" + uid;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data, jsonData);
            var data = response.data.venue;
            $scope.BindPlayerData_TRDO(data, jsonData);

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.BindPlayerData_TRDO = function (data, JsonData) {
        var jsonparse = JSON.parse(JsonData);
        //console.log(data, jsonparse)
        if ($scope.CategoryForHeader) {
            for (let i = 0; i < jsonparse.length; i++) {
                if (jsonparse[i].type == 'text') {
                    var label = jsonparse[i].label.toUpperCase();
                    if (label.includes('NAME')) {
                        document.getElementById(jsonparse[i].name).value = data[0].PlayerName;
                        if (data[0].PlayerName.length > 0) {
                            //document.getElementById(jsonparse[i].name).readOnly = true;
                        }

                    }
                    if (label.includes('GROUND')) {
                        document.getElementById(jsonparse[i].name).value = data[0].GroundName;
                        if (data[0].GroundName.length > 0) {
                            //document.getElementById(jsonparse[i].name).readOnly = true;
                        }

                    }
                    if (label.includes('MATCH')) {
                        document.getElementById(jsonparse[i].name).value = data[0].MatchName;
                        if (data[0].MatchName.length > 0) {
                            //document.getElementById(jsonparse[i].name).readOnly = true;
                        }

                    }
                    if (label.includes('AGE')) {
                        //document.getElementById(jsonparse[i].name).value = data[0].PlayerName;
                        //document.getElementById(jsonparse[i].name).value = data[0].AgeDiff;
                        //if (data[0].AgeDiff.length > 0) {
                        //    //document.getElementById(jsonparse[i].name).readOnly = true;
                        //}

                    }
                }
                if (jsonparse[i].type == 'radio-group') {
                    var label = jsonparse[i].label.toUpperCase();
                    if (label.includes('GENDER')) {
                        for (let j = 0; j < jsonparse[i].values.length; j++) {
                            var ele = document.getElementsByName(jsonparse[i].name)
                            //ele[j].disabled = true;
                            if (jsonparse[i].values[j].label.toUpperCase() == "MALE") {
                                ele[j].checked = true;
                            }
                        }

                    }
                    //if (label.includes('BATTER TYPE')) {
                    //    for (let j = 0; j < jsonparse[i].values.length; j++) {
                    //        var ele = document.getElementsByName(jsonparse[i].name)
                    //        //ele[j].disabled = true;
                    //        if (jsonparse[i].values[j].label.toUpperCase() == data[0].BattingStyle.toUpperCase()) {
                    //            ele[j].checked = true;
                    //        }
                    //    }

                    //}
                }
                if (jsonparse[i].type == 'select') {
                    var label = jsonparse[i].label.toUpperCase();
                    if (label.includes('TOURNAMENT NAME')) {
                        for (let j = 0; j < jsonparse[i].values.length; j++) {
                            var ele = document.getElementsByName(jsonparse[i].name)
                            //ele[j].disabled = true;
                            if (jsonparse[i].values[j].label.toUpperCase() == data[0].CompName) {
                                ele[0].options[j].selected = true;
                            }
                        }

                    }

                }
                //if (jsonparse[i].type == 'date') {
                //    var label = jsonparse[i].label.toUpperCase();
                //    if (label.includes('DATE')) {
                //        var Date = new Date(data[0].MatchDate);
                //        document.getElementById(jsonparse[i].name).value = Date.toDateString();
                //        if (data[0].MatchDate.length > 0) {
                //            //document.getElementById(jsonparse[i].name).readOnly = true;
                //        }

                //    }

                //}
            }
        }
    }
    $scope.getTournamentDetails_TRDO = function () {
        var url = $rootScope.path + "Selector/GetTournamentNames";
        $http.get(url).then(function successCallback(response) {
            $scope.CompetitionNames_Trdo = response.data;
            $scope.compid_Trdo = response.data[0].CompId.toString();
            $scope.GetPlayersCategory($scope.Category, $scope.compid_Trdo);
            $scope.SelectedCompName_Trdo = response.data[0].Name;
        }, function errorCallback(response) {
            // This function will be called when the request fails
            //console.log(response.status);
        });
    }
    $scope.GetPlayersCategory = function (category, compid) {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/Getplayerbycategory?compid=" + compid + "&CATEGORY=" + category;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            $scope.CategoryWisePlayerStats = response.data;

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.changecompetition_Trdo = function () {
        $scope.GetPlayersCategory($scope.Category, $scope.compid_Trdo);
        $scope.SelectedCompName_Trdo = angular.element("#inputGroupSelect01_Trdo option:selected").text();
        //console.log($scope.SelectedCompName_Trdo);
    }
    $scope.getAllFixturesAssigned_Trdo = function () {
        var url = $rootScope.path + "/Selector/GetAllFixturesAssigned";
        $http.get(url).then(function mySuccess(response) {
            $scope.TrdoFixturesData = response.data;
            //console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.GetAssignedmatchesTourneyDD_Selector = function () {
        var url = $rootScope.path + "Selector/GetAssignedMatches";
        $http.get(url).then(function successCallback(response) {
            $scope.CompetitionNames_categoryWise = [...new Map(response.data.map(item =>
                [item['Competitionid'], item])).values()];
            $scope.ParentCompId = $scope.CompetitionNames_categoryWise;
            $scope.parentArrGetAssignedmatchesDD = response.data;
            if ($scope.MatchIdForCategoryWise_selector && $scope.CompIdForCategoryWise_selector) {
                $scope.compidNew_Trdo = $scope.CompIdForCategoryWise_selector;
                $scope.matchIdNew_Trdo = $scope.MatchIdForCategoryWise_selector;
                $scope.TourneySelect_CompChange($scope.compidNew_Trdo);
                $scope.GETPlayerMapping_Trdo();
            }

            else {
                $scope.TourneySelect_CompChange(response.data[0].Competitionid);
            }

        }, function errorCallback(response) {
            // This function will be called when the request fails
            //console.log(response.status);
        });
    }
    $scope.TourneySelect_CompChange = function (comp) {
        var compdata = $scope.ParentCompId;
        $scope.SelectedCompName_TrdoNew = compdata.filter(function (x) {
            if (x.Competitionid == comp) {
                return x.COMPNAME;
            }
        });
        //console.log($scope.SelectedCompName_TrdoNew);
        var data = $scope.parentArrGetAssignedmatchesDD;
        $scope.MatchNames_categoryWise = data;
        $scope.MatchNames_categoryWise = $scope.MatchNames_categoryWise.filter(x => x.Competitionid == comp);
    }
    $scope.GETPlayerMapping_Trdo = function () {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetSquad?compid=" + $scope.compidNew_Trdo + "&matchid=" + $scope.matchIdNew_Trdo + "&category=" + $scope.Category;
        $http.get(url).then(function successCallback(response) {
            $scope.CategoryWisePlayerStats = response.data;
            //console.log(response.data);
            document.getElementById('inputGroupSelect02_DD').disabled = true;
            document.getElementById('inputGroupSelect01_DD').disabled = true;
        }, function errorCallback(response) {
            // This function will be called when the request fails
            console.log(response.status);
        });
    }
    $scope.ComparePlayersFormatDD_change = function () {
        $scope.GetCompetionByFormatAPI();
    }
    $scope.GetCompetionByFormatAPI = function () {
        var url = "https://cloud.cricket-21.com/cricketapi/api/otms/GetCompnameid?matchtype=" + $scope.ComparePlayersFormatDD;
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            $scope.ViewCompList = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.ComparePlayersTournamentDD_change = function () {
        $scope.getPlayerList();
    }
    $scope.$watch('PlayerAChange', function () {
        $scope.player1 = '';
    });
    $scope.$watch('PlayerBChange', function () {
        $scope.player2 = '';
    });

    $scope.PageLoadTFR = function (classA) {
        $scope.toggleActiveAdmin = classA;
        $scope.getSeason();
        $scope.showcompetition();
        var url_string = window.location.href;
        var url = new URL(url_string);
        var comp = url.searchParams.get("compid");
        var category = url.searchParams.get("category");
        var Age = url.searchParams.get("Age");
        if (comp && category) {
            $scope.SelectedCompetition = comp.toString();
            $scope.Selectedcategory = category.toString()
        }
        if (Age) {
            $scope.selectedAgeCategory = Age.toString();
        }
        $scope.loaderCss = false;
        //$scope.getTFReport();

    }
    $scope.showcompetition = function () {
        var url = $rootScope.path + "admin/showcompetition";
        $http.get(url).then(function mysuccess(response) {
            $scope.showcompetition_new = response.data;
            //console.log($scope.showcompetition_new);
        })
    }
    $scope.getTFReport = function () {
        let url = $rootScope.path + '/Admin/getTFPReport'
        appService.getData(url).then(res => {
            $scope.TFRData = res.data;
            //console.log(res.data)
        })
    }
    $scope.LoadPageTRFReport = function () {
        if ($scope.SelectedCompetition && $scope.Selectedcategory) {
            $scope.loaderCss = true;
            window.location.href = $rootScope.path + 'Admin/TFReport?compid=' + $scope.SelectedCompetition + '&category=' + $scope.Selectedcategory + '&Age=' + $scope.selectedAgeCategory;
        }
    }
    $scope.exportToExcel = function (type, fn, dl) {
        var elt = document.getElementById('tbl_exporttable_to_xls');
        var wb = XLSX.utils.table_to_book(elt, { sheet: "sheet1" });
        return dl ?
            XLSX.write(wb, { bookType: type, bookSST: true, type: 'base64' }) :
            XLSX.writeFile(wb, fn || ($scope.SelectedCompetition + '-' + $scope.Selectedcategory + '.' + (type || 'xlsx')));
    }


    /*SUPER SELECTOR JS*/

    $scope.pageLoadFavorites = function () {
        $scope.toggleActiveSelector = 'SE-favorites';
        $scope.GetListFav();
    }
    $scope.GetListFav = function () {
        var url = $rootScope.path + "Selector/getFavoritesFromList";
        $http.get(url).then(function mySuccess(response) {
            $scope.getFavorites = response.data;
            //console.log($scope.getFavorites)
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.RemovePlayersMySelection = function (id) {
        if (confirm("Are You Sure You Want To Delete")) {
            var data = new FormData();
            data.append('id', id);
            var url = $rootScope.path + "Selector/DeletePlayerMySelection";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data.Result == 'Success') {
                    alertify.success('Player Deleted Successfully');
                    $scope.GetListFav()

                }
                else {
                    alertify.error('Error Updating User');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        }
    }
    $scope.onKeyupSelection = function () {
        if ($scope.CreateNewSelectionSuperselector_Value && $scope.CreateNewSelectionSuperselector_Value.length > 0) {
            document.getElementById('SelectionNameDD_Value').disabled = true;
        } else {
            document.getElementById('SelectionNameDD_Value').disabled = false;
        }
    }
    $scope.ErrorAlert = function (msg) {
        alertify.error(msg);
    }




    /*CHEIF SELECTOR JS*/


    $scope.PageLoadCheifSelector = function (classA) {
        $scope.toggleActiveChiefSelector = classA;
    }
    $scope.PageLoadFeedback = function (classA) {
        $scope.toggleActiveChiefSelector = classA;
        $scope.LoadAllSelectors();
    }
    $scope.LoadAllSelectors = function () {
        var url = $rootScope.path + "/Selector/GetAllSelectorsFeedback";
        $http.get(url).then(function mySuccess(response) {
            //console.log(response.data);
            $scope.ProvideFeedback = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.PostComment = function (assign, comment) {
        if (!comment) return alertify.error("Comment Cannot Be Empty");
        var data = new FormData();
        data.append('assign', assign);
        data.append('comment', comment.replaceAll("'", "''"));
        var url = $rootScope.path + "/Selector/PostCommentFeedback";
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                alertify.success('Comment Added Successfully');
            } else {
                alertify.error('Error Adding Comment');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });


    }


    /*PLAYER JS*/

    $scope.pageLoadPlayer = function (classA) {
        /*$scope.AccordianView = classA;*/
        $scope.toggleActivePlayer = classA;
        $scope.CurrPageInPlayer = classA;
        $scope.loadReportData_Player();
        $scope.getAllPlaylist();
        $scope.currPageCh2 = classA;
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
    }
    var FormRender_Player = angular.element('#form-render-player');
    $scope.loadReportData_Player = function () {
        var url = $rootScope.path + "Coach/getreportNames";
        $http.get(url).then(function mySuccess(response) {
            $scope.PlayerReport = response.data;
            //console.log(response.data)
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.shareVideo = function (videoname, vidpath, autoid) {
        if (autoid) {
            var data = new FormData();
            data.append('videoname', videoname);
            data.append('vidpath', vidpath);
            data.append('autoid', autoid);
            var url = $rootScope.path + "player/ShareVideo";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data == 'Success') {
                    alertify.success('Video Shared Successfully');
                } else if (response.data == 'EXIST') {
                    alertify.success('Video Already Shared');
                } else {
                    alertify.error('Error Sharing');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        } else {
            alertify.error('Please Select Video');
        }


    }
    $scope.getAllPlaylist = function () {

        var url = $rootScope.path + "Player/getPlaylistVids";
        $http.get(url).then(function mySuccess(response) {
            $scope.PlaylistData = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.OpenReport_Player = function (fid) {
        $scope.currPageCh2 = '';
        $scope.showRender = '';
        var url = $rootScope.path + "Coach/getreport?fid=" + fid;
        $http.get(url).then(function mySuccess(response) {
            $scope.ReviewForm = response.data;

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.EditReportForm_Player = function (id, fid) {
        var url = $rootScope.path + "Coach/renderReportForm?fid=" + fid + "&id=" + id;
        $http.get(url).then(function mySuccess(response) {
            $scope.RenderReportForm = response.data;
            $scope.CurrPageInPlayer = 'P-ViewFormPlayer';
            $scope.RenderFormNew_Player(response.data[0][0].FormName, response.data[1][0].FORMDATA, response.data[0][0].FormID, id)
            //console.log(response.data);
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.loadVideo = function (id) {
        initCanvas();
        $scope.videoId = id;
        var vid = document.getElementById('VideoScreen')
        vid.src = '/Videos/Demo' + id + '.mp4';
        var url = $rootScope.path + "Coach/getVideoComments?fid=" + id;
        $http.get(url).then(function mySuccess(response) {
            $scope.commentsSection = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.addComment = function () {
        if ($scope.videoId) {
            var data = new FormData();
            data.append('vid', $scope.videoId);
            data.append('Comments', $scope.commentText);
            var url = $rootScope.path + "Coach/PostVideoComment";
            var result = $http.post(
                url,
                data, {
                transformRequest: angular.identity,
                headers: {
                    'Content-Type': undefined
                }
            }).then(function mySuccess(response) {
                if (response.data == 'Success') {
                    alertify.success('Comment Added Successfully');
                    $scope.loadVideo($scope.videoId);
                    $scope.commentText = '';
                } else {
                    alertify.error('Error Adding Comment');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        } else {
            alertify.error('Please Select Video');
        }


    }
    $scope.getSeason = function () {
        let url = $rootScope.path + 'Home/getSeason';
        appService.getData(url).then(res => {
            $scope.Seasons = res.data;
            $scope.currSeason = [...$scope.Seasons].filter(i => {
                if (i.IsCurrentSeason === true) {
                    return i.Id;
                }

            });
            if ($scope.currSeason.length > 0) {
                $scope.currSeason = $scope.currSeason[0].Id.toString();
            }
            $scope.seasonSelect = $scope.currSeason;
        })
    }
    $scope.getAgeCategory = function () {
        let url = $rootScope.path + 'Admin/getAgeCategory';
        appService.getData(url).then(res => {
            $scope.ageDD = res.data;
        })
    }


    // Function to parse the /Date(...)/
    $scope.parseDate = function (dateString) {
        if (dateString === null) return null;
        return new Date(parseInt(dateString.replace(/\/Date\((\d+)\)\//, '$1'), 10));
    };

    // Function to format date for display
    $scope.formatDate = function (dateString) {
        if (dateString === null) return 'N/A';
        const date = $scope.parseDate(dateString);
        return date.toISOString();
    };

    $scope.setNavbar = function (color) {
        appService.getData($rootScope.path + 'Login/NavbarColor?color=' + color).then(res => {
            if (res.data === 'Success') {
                window.localStorage.setItem('Navbar', color);
                setnavColor();
            }
        })
        
    }

    async function setnavColor() {
        removeClasses();
        let Theme = window.localStorage.getItem('Theme');
        let Navbar = window.localStorage.getItem('Navbar');
        const body = document.querySelector('body');
        if (Theme && Navbar) {
            body.classList.remove('dark', 'light');
            body.classList.add(Theme);
        } else {
            try {
                const res = await fetch($rootScope.path + '/Content/JSON/settings.json?v=' + Math.random());
                const data = await res.json();
                Theme = data.Mode;
                Navbar = data.Navbar;

                window.localStorage.setItem('Theme', Theme);
                window.localStorage.setItem('Navbar', Navbar);

                body.classList.remove('dark', 'light');
                body.classList.add(Theme);
            } catch (error) {
                console.error('Error fetching settings:', error);
            }
        }

        let colorname = document.getElementsByName('ur-btn');
        const elements = ['appHeader', 'offcanvasExample', 'appFooter'];
        if (['blue', 'yellow', 'pink', 'green','primary'].includes(Navbar)) {
            elements.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.classList.add(Navbar);
                } else {
                    console.warn(`Element with ID ${id} not found`);
                }
            });

            for (let i = 0; i < colorname.length; i++) {
                colorname[i].classList.add(Navbar);
            }
        }
    }

    function removeClasses() {
        const classesToRemove = ['blue', 'green', 'pink', 'yellow'];

        const elementsToClean = [
            document.getElementById('appHeader'),
            document.getElementById('offcanvasExample'),
            document.getElementById('appFooter')
        ];

        elementsToClean.forEach(element => {
            if (element) {
                classesToRemove.forEach(className => {
                    element.classList.remove(className);
                });
            }
        });

        const colornameElements = document.getElementsByName('ur-btn');
        colornameElements.forEach(element => {
            classesToRemove.forEach(className => {
                element.classList.remove(className);
            });
        });
    }

    /*SEARCH BAR AUTO-COMPLETE*/

    $scope.options = {
        url: function (phrase) {
            return `${$rootScope.path}/player/Getplayernamelike?query=${phrase}`
        },
        placeholder: "Player Search...",
        getValue: "PlayerName",
        list: {

            onClickEvent: function () {
                $scope.selectedItemHJT = angular.element("#provider-remote").getSelectedItemData().Playerid;
                window.location.href = $rootScope.path + 'Player/Info?uid=' + $scope.selectedItemHJT;
            }
        }
    };
    angular.element("#provider-remote").easyAutocomplete($scope.options);



    /***Coach MamageMent****/

    $scope.PageloadCoach = function (classA) {
        $scope.isLoading = true;
        $scope.toggleActiveAdmin = classA;

        $http.get($rootScope.path + 'Coach/GetCoachPlayerData').then(function mySuccess(response) {

            if (response.data && response.data.length > 0) {
                $scope.CoachesMaster = response.data[0];
                //$scope.PlayersMaster = response.data[1];
                $scope.AssignedPlayers = response.data[1];

                $scope.buildCoachPlayerMap();
                $scope.isLoading = false;

            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error"; 
        });
    };

    $scope.getAssignedPlayers = function (coachId) {
        return $scope.CoachPlayerMap?.get(coachId) || [];
    };


    $scope.buildCoachPlayerMap = function () {
        $scope.CoachPlayerMap = new Map();

        // Return early if no assigned players
        if (!$scope.AssignedPlayers || !$scope.AssignedPlayers.length) return;

        // Build mapping CoachId → [AssignedPlayers]
        $scope.AssignedPlayers.forEach(ap => {
            if (!$scope.CoachPlayerMap.has(ap.CoachId)) {
                $scope.CoachPlayerMap.set(ap.CoachId, []);
            }

            // Push the player object directly
            $scope.CoachPlayerMap.get(ap.CoachId).push({
                PlayerId: ap.PlayerId,
                PlayerName: ap.PlayerName,   // optional
                Active: ap.Active
            });
        });
    };


    $scope.getUnassignedPlayers = function (coachId) {
        if (!$scope.AssignedPlayers || !$scope.AssignedPlayers.length) return $scope.PlayersMaster;

        const assignedToCoach = $scope.AssignedPlayers
            .filter(a => a.CoachId === coachId)
            .map(a => a.PlayerId);

        return $scope.PlayersMaster.filter(p => !assignedToCoach.includes(p.PlayerId));
    };

    $scope.availablePlayers = []; // will be filled with data from API

    // Open assign modal
    $scope.openAssignPlayersModal = function (coach) {
        $scope.selectedCoachId = coach.UserId;
        $scope.selectedCoachName = coach.UserName;
        $scope.PlayerSearch = '';
        // Reset all selections
        $scope.availablePlayers = [];
        $('#exampleModal').modal('show');
    };

    $scope.getActiveAssignedCount = function (coachId) {
        const players = $scope.getAssignedPlayers(coachId) || [];
        return players.filter(p => p.Active == 1).length;
    };

    $scope.getInactiveAssignedCount = function (coachId) {
        const players = $scope.getAssignedPlayers(coachId) || [];
        return players.filter(p => p.Active == 0).length;
    };

    $scope.togglePlayerSelection = function (playerId) {
        const player = $scope.availablePlayers.find(p => p.PlayerId === playerId);
        if (player) {
            player.isSelected = !player.isSelected;
        }
    };

    $scope.updateSelection = function (player) {
        // This runs when checkbox changes
        console.log("Selection changed:", player.PlayerName, "=>", player.isSelected);
    };

    // Optional: Get all selected players
    $scope.getSelectedPlayers = function () {
        return $scope.availablePlayers.filter(p => p.isSelected);
    };

    $scope.toggleCoachPlayers = function (coachId) {
        const coach = $scope.CoachesMaster.find(c => c.UserId === coachId);
        if (coach) {
            coach.showPlayers = !coach.showPlayers;
        }
    };

    // Initialize debounce timer variable
    let searchTimeout = null;

    // Debounced search function
    $scope.debouncedSearchPlayers = function () {
        if (searchTimeout) $timeout.cancel(searchTimeout);

        searchTimeout = $timeout(function () {
            $scope.searchPlayersFromDB($scope.PlayerSearch);
        }, 500); // 500 ms debounce
    };

    // Function to fetch players from DB
    $scope.searchPlayersFromDB = function (searchTerm) {
        // Store already selected players safely
        let selectedPlayers = ($scope.availablePlayers || []).filter(p => p.isSelected);

        if (!searchTerm || searchTerm.trim() === '') {
            // Show only selected players when search is cleared
            $scope.availablePlayers = selectedPlayers;
            return;
        }

        $http.get($rootScope.path + '/Coach/SearchforPlayers', { params: { query: searchTerm } })
            .then(function (res) {
                //$scope.availablePlayers = res.data || [];
                let allPlayers = res.data || [];
                let assignedPlayersNew = $scope.CoachPlayerMap?.get($scope.selectedCoachId) || [];
                let assignedIds = assignedPlayersNew.map(p => p.PlayerId);
                let unassignedPlayers = allPlayers.filter(p => !assignedIds.includes(p.PlayerId));
                let merged = [...selectedPlayers];
                unassignedPlayers.forEach(p => {
                    if (!merged.some(sp => sp.PlayerId === p.PlayerId)) {
                        merged.push(p);
                    }
                });
                $scope.availablePlayers = merged;
            })
            .catch(function (err) {
                console.error('Error loading players:', err);
            });
    };

    $scope.saveAssignedPlayers = function (coachId) {
        const selectedPlayers = $scope.getSelectedPlayers();

        if (selectedPlayers.length === 0) {
            alert("Please select at least one player.");
            return;
        }

        // Prepare insert payload
        const payload = selectedPlayers.map(p => ({
            CoachId: coachId,
            PlayerId: p.PlayerId,
            UID: p.UID,
            Active: 1
        }));

        // Example HTTP call
        $http.post($rootScope.path + '/Coach/AssignPlayersToCoach', payload)
            .then(function (res) {
                if (res.data.success) {
                    alert("Players assigned successfully!");
                    $('#exampleModal').modal('hide');
                    $scope.PlayerSearch = '';
                    $scope.loadAssignedPlayers(); // optional refresh
                } else {
                    alert("Failed to assign players.");
                }
            })
            .catch(function (err) {
                console.error("Error saving players:", err);
            });
    };

    $scope.togglePlayerStatus = function (player, coachId) {
        const newStatus = player.Active === true ? 0 : 1;

        const payload = {
            CoachId: coachId,
            PlayerId: player.PlayerId,
            Active: newStatus
        };

        // Update backend
        $http.post($rootScope.path + '/Coach/UpdatePlayerStatus', payload)
            .then(function (response) {
                if (response.data.success) {
                    console.log("Player status updated successfully.");
                    $scope.loadAssignedPlayers();
                } else {
                    alert("Failed to update player status.");
                }
            })
            .catch(function (error) {
                console.error("Error updating player status:", error);
                // Roll back on error
                player.Active = newStatus === 1 ? 0 : 1;
            });
    };


    $scope.loadAssignedPlayers = function () {
        $http.get($rootScope.path + 'Coach/GetCoachAssignedPlayerData').then(function mySuccess(response) {

            if (response.data && response.data.length > 0) {
                $scope.AssignedPlayers = response.data[0];
                $scope.buildCoachPlayerMap();
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }


    $scope.getInitials = function (name) {
        if (!name) return '';
        return name.split(' ').map(function (n) { return n[0]; }).join('');
    };

    // Generate consistent color for each coach
    $scope.getAvatarColor = function (idOrName) {
        const colors = [
            '#4A90E2', '#50E3C2', '#F5A623', '#D0021B',
            '#BD10E0', '#7ED321', '#F8E71C', '#9013FE',
            '#417505', '#B8E986'
        ];

        if (!idOrName) return '#ccc';

        // Create a hash value from the string/id
        let hash = 0;
        const str = idOrName.toString();
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }

        // Pick a color based on hash
        const index = Math.abs(hash % colors.length);
        return colors[index];
    };


});

app.controller('MedicalCouncellor', function ($scope, $rootScope, appService, $sessionStorage, FormBuilder) {
    var id = 'FormRender';
    $scope.SuccessPage = 'False';
    

    $scope.PageLoadMedic = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = yyyy + '-' + mm + '-' + dd;
        $scope.getSeason();
        $scope.getInjured()
        $scope.getPlayerList();
        $scope.getDashboardDatas();
    }
    $scope.getSeason = function () {
        let url = $rootScope.path + 'Home/getSeason';
        appService.getData(url).then(res => {
            $scope.Seasons = res.data;
            $scope.currSeason = [...$scope.Seasons].filter(i => {
                if (i.IsCurrentSeason === true) {
                    return i.Id;
                }

            });
            if ($scope.currSeason.length > 0) {
                $scope.currSeason = $scope.currSeason[0].Id.toString();
            }
        })
    }
    $scope.PageLoadEvaluate = function () {
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.KSCAUId = url.searchParams.get("uid");
        $scope.PlayerName = url.searchParams.get("pn");
        if ($sessionStorage.RoleID == 9) {
            $scope.CategoryName = 'CounsellingEvaluation';
            $scope.getFormsByCategory('CounsellingEvaluation');
        }
        if ($sessionStorage.RoleID == 10) {
            $scope.CategoryName = 'Fitness';
            $scope.getFormsByCategory('Fitness');
        }
    }

    $scope.GetTournaments = function () {
        var url = $rootScope.path + "Selector/GetTournamentNames";
        appService.getData(url).then(response => {
            $scope.competitions = response.data;
            $scope.compid = response.data[0].CompId.toString();
            angular.element('#CompetitionSelect').select2({
                width: '100%',
                placeholder: 'Select Tournament',
            });
        })
    }
    $scope.getPlayerList = function () {
        url = $rootScope.path + "MedicCouncil/GetRegisteredPlayers";
        appService.getData(url).then(response => {
            $scope.PlayerList = response.data;
        })
    }
    $scope.getFormsByCategory = function (Category) {
        $scope.CategoryName = Category;
        var url = $rootScope.path + "Selector/getFormsForSelector?Category=" + Category;
        appService.getData(url).then(res => {
            $scope.FormsById = res.data;
            //console.log(res.data)
            $scope.renderNewForm(res.data[0].NAME, res.data[0].FORMDATA, id, res.data[0].AUTOID);
        })
    }
    $scope.renderNewForm = function (name, data, id, formid) {
        $scope.FormNameDD = name;
        $scope.formId = formid;
        FormBuilder.RenderFormByData(data, id);
        BindPlayerData(data);
    }
    $scope.UploadData = function (func) {
        $scope.calcPage = 'False';
        //if (!$scope.KSCAUId) return alertify.error("Enter KSCA UID")
        if (func == 'Save') {
            $scope.SetShowStatus = 0;
        }
        else if (func == 'Submit') {
            $scope.SetShowStatus = 1;
        }
        $scope.FormType_Trdo = '';
        $scope.Extended_Message = "This Form WIll Not Be Visible To Selector's."
        var FormName = $scope.FormNameDD;
        //GENERATE QUERY FOR UPDATE
        var DataObject = FormBuilder.GenerateQueryForInsert($scope.SetShowStatus);
        if (DataObject) {
            if (DataObject.status == true) {
                var formData = new FormData();
                formData.append('FormName', FormName);
                formData.append('data', DataObject.data);
                formData.append('dataVal', DataObject.dataval)
                formData.append('FORMID', $scope.formId)
                formData.append('category', $scope.CategoryName)
                formData.append('ShowStatus', $scope.SetShowStatus)
                formData.append('KscaUid', $scope.KSCAUId)
                formData.append('MatchId', $scope.GetFormsMatchId_Trdo);
                var url = $rootScope.path + '/MedicCouncil/TextFieldRetAutoid';
                appService.postAppend(url, formData).then(response => {
                    if (response.data.Result == 'Success') {

                        if (func == 'Save') {
                            $scope.FormType = 'SAVED';
                            $scope.Extended_Message = "This Form WIll Not Be Visible To Selector's."
                        }
                        else if (func == 'Submit') {
                            $scope.FormType = 'SUBMITTED';
                            $scope.Extended_Message = "";
                            $scope.calcPage = 'True';
                            if (response.data.Autoid) {
                                getCalculatedValues(response.data.Autoid);
                            }
                        }
                        $scope.SuccessPage = 'True';
                        alertify.success('Form Submitted Successfully')
                        $scope.PageLoadEvaluate();

                    } else {
                        alertify.error('Error Submitting Form')
                    }
                })
            }
        }
    }
    function getCalculatedValues(id) {
        let url = $rootScope.path + '/MedicCouncil/getFormCalculation';
        let data = new FormData();
        data.append('Autoid', id);
        appService.postAppend(url, data).then(res => {
            $scope.CalculatedValues = res.data[0];
        })
    }
    function BindPlayerData(JsonData) {
        //console.log(JsonData);
        var jsonparse = JSON.parse(JsonData);
        //console.log(data, jsonparse)
        if (jsonparse) {
            for (let i = 0; i < jsonparse.length; i++) {
                if (jsonparse[i].type == 'text') {
                    var label = jsonparse[i].label.toUpperCase();
                    if (label.includes('PLAYER NAME')) {
                        document.getElementById(jsonparse[i].name).value = $scope.PlayerName;

                    }
                }
            }
        }
    }
    $scope.GetPhysioSummary = function () {
        let url = $rootScope.path + '/MedicCouncil/GetSummary';
        appService.getData(url).then(res => {
            $scope.Summary = res.data;
        }).catch(err => {
            console.error($rootScope.path + '/MedicCouncil/GetSummary:' + err);
        })
    }

    $scope.generatePDF = function (name) {

        var table = angular.element('#EvaluateTable').tableToJSON();
        //console.log(table);
        var formType;

        var Header = name + '\n\n PLAYER: ' + $scope.PlayerName + " (" + $scope.KSCAUId + ")";
        var columns = [{
            title: "Tests",
            dataKey: "Tests"
        },
        {
            title: "Score",
            dataKey: "Score"
        },
        ];
        var rows = table;

        var doc = new jsPDF('p', 'pt');
        var headerTxt = Header;
        var header = function (data) {
            doc.setFontSize(10);
            doc.setTextColor(40);
            doc.setFontStyle('normal');
            //doc.addImage(headerImgData, 'JPEG', data.settings.margin.left, 20, 50, 50);
            doc.text(headerTxt, data.settings.margin.left, 50);
        };
        var options = {
            beforePageContent: header,
            margin: {
                top: 80
            },
            startY: 80
        };

        doc.autoTable(columns, rows, options)
        doc.save(name + ' ' + $scope.KSCAUId + '.pdf');

    }

    $scope.PageLoadPlayerReport = function () {
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.autoid = url.searchParams.get("aid");
        $scope.ab = url.searchParams.get("ab");
        $scope.am = url.searchParams.get("am");
        $scope.c = url.searchParams.get("c");
        $scope.f = url.searchParams.get("f");
        $scope.mt = url.searchParams.get("mt");
        $scope.se = url.searchParams.get("se");
        $scope.getReport();
    }
    $scope.getReport = function () {
        var url = $rootScope.path + '/MedicCouncil/GetReportForPlayer';
        var data = new FormData();
        data.append('aid', $scope.autoid)
        data.append('ab', $scope.ab)
        data.append('am', $scope.am)
        data.append('c', $scope.c)
        data.append('f', $scope.f)
        data.append('mt', $scope.mt)
        data.append('se', $scope.se);
        appService.postAppend(url, data).then(res => {
            //console.log(res.data);
            $scope.data1 = res.data[0][0];
            $scope.data2 = res.data[1][0];
            $scope.data3 = res.data[2][0];
            $scope.data4 = res.data[3][0];
            $scope.data5 = res.data[4][0];
            $scope.data6 = res.data[5][0];
            $scope.data7 = res.data[6][0];
        })
    }

    $scope.getInjured = function () {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + 'MedicCouncil/getInjured?seasonID=' + $scope.currSeason;
        appService.getData(url).then(response => {
            $scope.data = response.data[0];
            $scope.MsktableParams = response.data[1];
            $scope.appliedFilter("INJURED");
            $scope.$parent.loaderCss = false;
            //$scope.MsktableParams = new NgTableParams({}, { dataset: $scope.Mskdata });
        }).catch(err => {
            console.log(err);
            $scope.$parent.loaderCss = false;
        })
    }
    $scope.appliedFilter = function (p) {
        $scope.injuredFilter = p;
        $scope.filteredData;
        var data = [...$scope.data];
        if (p === 'INJURED') {
            $scope.filteredData = data.filter(function (user) {
                return user.INJURYSTATUS != "YES";
            });
        }
        else if (p === 'CLOSED') {
            $scope.filteredData = data.filter(function (user) {
                return user.INJURYSTATUS == "YES";
            });
        }

    };
    //$scope.sortBy = 'PlayerName'; // Initial sorting column
    //$scope.reverse = false; // Initial sorting direction

    $scope.setSorting = function (column) {
        if ($scope.sortBy === column) {
            $scope.reverse = !$scope.reverse;
        } else {
            $scope.sortBy = column;
            $scope.reverse = false;
        }
    };
   $scope.closeInjury = function (autoid) {
        let url = $rootScope.path + 'MedicCouncil/CloseInjury';
        let data = new FormData();
        data.append('AutoID', autoid);
        appService.postAppend(url, data).then(res => {
            if (res.data) {
                $scope.getInjured();
            }
            else {
                alertify.error("Error Closing Injury");
            }
        })
   }
    $scope.getDashboardDatas = function () {
        var url = $rootScope.path + 'MedicCouncil/GetDashboardDatas';
        appService.getData(url).then(response => {
            $scope.dashboardMSK = response.data[0];
            $scope.dashboardInjury = response.data[1];
        }).catch(err => {
            console.log(err);
            $scope.$parent.loaderCss = false;
        })
    }
});

app.controller('ReportController', function ($scope, $rootScope, appService, $timeout) {
    $scope.PageLoadReport = function (classA) {
        $scope.$parent.loaderCss = true;
        $scope.$parent.toggleActiveMedic = classA;
        $scope.reporttSettings = [];
        $scope.GetForms();
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.urlFormid = url.searchParams.get("fid");
        $scope.urlCampid = url.searchParams.get("c");
        $scope.urlSessionid = url.searchParams.get("s");
        if (!$scope.urlFormid) {
            $scope.$parent.loaderCss = false;
        }
    }
    $scope.getTests = function () {
        var url = $rootScope.path + "MedicCouncil/GetTests?campid=" + $scope.CampName_selected;
        appService.getData(url).then(res => {
            $scope.formNames = res.data;
            if ($scope.urlFormid && $scope.urlCampid && $scope.urlSessionid) {
                $scope.onFormClick($scope.urlFormid);
            }
        })
    }
    $scope.GetForms = function () {
        var url = $rootScope.path + "MedicCouncil/GetTestForms?campid=" + $scope.CampName_selected;
        appService.getData(url).then(res => {
            // $scope.formNames = res.data[0];
            $scope.CampName = res.data[1];
            $scope.dupes_CampName = getUniqueListBy(res.data[1], 'CampId')
            $scope.SessionName = res.data[2];
            if ($scope.urlFormid && $scope.urlCampid && $scope.urlSessionid) {
                $scope.CampName_selected = $scope.urlCampid.toString();
                $scope.onCampNameChange();
                $scope.SessionId_selected = $scope.urlSessionid.toString();
                //$scope.onFormClick($scope.urlFormid);
            }
        })
    }
    $scope.getDisabledColumns = function (id) {
        let url = $rootScope.path + 'Admin/getDisabledColumns?testId=' + id;
        appService.getData(url).then(res => {
            $scope.DisabledCols = res.data;
            var FormObject = [...$scope.formNames];
            FormObject = FormObject.filter((i) => {
                return i.FormId == id;
            })
            //console.log('Form', FormObject);
            $scope.FormNameDisplay = FormObject[0].Formname;
            var rows = FormObject[0].Parameters.toUpperCase();
            if (FormObject[0].DerivativeColumns !== null && FormObject[0].Formula !== null) {
                rows += "," + FormObject[0].DerivativeColumns;
                $scope.Derivative = FormObject[0].DerivativeColumns;
                $scope.Formula = FormObject[0].Formula;
            }
            rows = rows.split(',');
            var table = document.querySelector('#dtBasic_Report thead');
            angular.element('#dtBasic_Report > thead > tr').remove();
            const headerRow = document.createElement('tr');
            const groupRow = document.createElement('tr');
            headerRow.classList.add('table-primary');
            groupRow.classList.add('table-primary');
            var slcol = document.createElement('th')
            slcol.textContent = 'Sl No';
            slcol.setAttribute('rowspan', '2');
            headerRow.appendChild(slcol);
            var groupNames;
            var Unchangedrows = [];
            $scope.isGroup = false
            if (FormObject[0].IsGroup === true) {
                $scope.isGroup = true;
                groupNames = FormObject[0].GroupName;
                groupNames = groupNames.split(',');
            }
            for (let i = 0; i < rows.length; i++) {
                if ($scope.isGroup) {
                    const headerCell = document.createElement('th');
                    headerCell.textContent = rows[i];
                    Unchangedrows.push(rows[i]);
                    headerCell.setAttribute('rowspan', '2');
                    headerCell.setAttribute('Parent', rows[i])
                    headerCell.setAttribute('isParent', true)
                    if (groupNames[i] && groupNames[i] != '') {
                        if (groupNames[i].includes('|')) {
                            var split = groupNames[i].split('|');
                            headerCell.removeAttribute('rowspan');
                            headerCell.setAttribute('colspan', split.length);
                            split.forEach((key, index) => {
                                const groupCell = document.createElement('th');
                                groupCell.textContent = key;
                                groupCell.setAttribute('Group', key);
                                groupCell.setAttribute('SiblingsCount', split.length)
                                groupCell.setAttribute('GroupIndex', index)
                                groupCell.setAttribute('Parent', rows[i])
                                groupCell.setAttribute('isGroup', true)
                                groupRow.appendChild(groupCell);
                            })
                            if (headerCell.textContent === rows[i]) {
                                var index = rows.indexOf(rows[i]);
                                var UnchangedSplit = split.map(item => item = rows[i]);
                                var arrSplit = split.map(item => item = rows[i] + "" + item)
                                rows.splice(index, 1, arrSplit)
                                Unchangedrows.splice(index, 1, UnchangedSplit)
                            }


                        } else {
                            headerCell.removeAttribute('rowspan');
                            const groupCell = document.createElement('th');
                            groupCell.textContent = groupNames[i];
                            groupRow.appendChild(groupCell);
                            if (headerCell.textContent === rows[i]) {
                                var index = rows.indexOf(rows[i]);
                                rows.splice(index, 1, rows[i] + "" + groupNames[i])
                                Unchangedrows.splice(index, 1, rows[i]);
                            }
                        }
                    }

                    headerRow.appendChild(headerCell);
                } else {
                    const headerCell = document.createElement('th');
                    headerCell.textContent = rows[i];
                    Unchangedrows.push(rows[i]);
                    headerRow.appendChild(headerCell);
                }

            }
            rows = flatten(rows);
            Unchangedrows = flatten(Unchangedrows);
            table.appendChild(headerRow);
            table.appendChild(groupRow);

            $scope.getReportTable()

            $scope.$parent.loaderCss = false;
        })
    }
    $scope.onFormClick = function (id) {
        $scope.formName = id;
        $scope.getAllUsersTests(id);
    }
    function loadTest(id) {
        $scope.getDisabledColumns(id);
        var tablefoot = document.getElementById('Tfooter');
        var cells = tablefoot.querySelectorAll('td.d-none');
        cells.forEach(function (cell) {
            cell.classList.remove('d-none');
        });
        $scope.listBtn = checkForDupes(id);
        $scope.$parent.loaderCss = false;
    }
    function flatten(arr) {
        return arr.reduce(function (flat, toFlatten) {
            return flat.concat(Array.isArray(toFlatten) ? flatten(toFlatten) : toFlatten);
        }, []);
    }
    $scope.onCampNameChange = function () {
        $scope.formName = '';
        $scope.SessionId_selected = '';
        $scope.TableArrr = [];
        var data = [...$scope.SessionName];
        // console.log(data);
        data = data.filter(i => {
            return i.Camp_ID == $scope.CampName_selected && i.Assign_User.includes($scope.$parent.UserID);;
        })
        $scope.dupes_SessionName = getUniqueListBy(data, 'SessionId')
        if ($scope.urlFormid && $scope.urlCampid && $scope.urlSessionid) {

            $scope.SessionId_selected = $scope.urlSessionid.toString();
            $scope.onSessionNameChange();
            $scope.onFormClick($scope.urlFormid);
        }
        $scope.getTests();
    }
    $scope.onSessionNameChange = function () {
        $scope.formName = '';
        var data = [...$scope.SessionName];
        data = data.filter(i => {
            return i.SessionId == $scope.SessionId_selected && i.Camp_ID == $scope.CampName_selected;
        });
        $scope.sessionDate = data[0].SessionDateNew;
        if ($scope.urlFormid && $scope.urlCampid && $scope.urlSessionid) {
            $scope.onFormClick($scope.urlFormid);
        }
    }
    function getUniqueListBy(arr, key) {
        return [...new Map(arr.map(item => [item[key], item])).values()]
    }
  
    $scope.getComments = function (id) {
        var url = $rootScope.path + '/MedicCouncil/GetTestComments?id=' + id;
        appService.getData(url).then(res => {
            //console.log(res.data);
            if (res.data.length > 0) {
                res.data.forEach(i => {
                    var cont = document.querySelectorAll(`[data-uid="${i.UID}"][data-col-name="${i.ColumnName}"] i`);
                    if (cont.length > 0) {
                        cont[0].classList.remove('d-none');
                        cont[0].parentElement.setAttribute('title', i.Comment);
                    }
                })
            }
        })
    }
    $scope.calculate = function () {

        var data = [...$scope.ReviewForm]
        var cleaned = clean(data[0]);
        var keys = Object.keys(cleaned);
        var RowCount = 0;
        for (let k = 0; k < keys.length; k++) {
            var bool = keys[k].includes('Test_Desc');
            if (bool) {
                RowCount++;
            }
        }

        var rowNode = [];
        for (let i = 1; i <= RowCount; i++) {
            var col = 'col-' + i;
            var element = document.querySelectorAll("[name=" + col + "]");

            if (element) {
                var colNode = [];
                element.forEach(el => {
                    colNode.push(el.innerText);
                })
                rowNode.push(colNode);
            }

        }
        for (let j = 0; j < rowNode.length; j++) {
            var col = j + 1;
            var removeEmpty = rowNode[j].filter(item => item);
            if (removeEmpty.length > 0) {
                removeEmpty = removeEmpty.map(item => {
                    return parseFloat(item);
                });
                var Mean = calculateMean(removeEmpty);
                var std = getStandardDeviation(removeEmpty);
                var Min = Math.min(...removeEmpty);
                var Max = Math.max(...removeEmpty);
                var Range = (Max - Min).toFixed(2);
                document.getElementById('Mean-col-' + col).innerText = Mean;
                document.getElementById('Std-col-' + col).innerText = std;
                document.getElementById('Min-col-' + col).innerText = Min;
                document.getElementById('Max-col-' + col).innerText = Max;
                document.getElementById('Range-col-' + col).innerText = Range;
            } else {
                document.getElementById('Mean-col-' + col) ? document.getElementById('Mean-col-' + col).innerText = 0 : true;
                document.getElementById('Std-col-' + col) ? document.getElementById('Std-col-' + col).innerText = 0 : true;
                document.getElementById('Min-col-' + col) ? document.getElementById('Min-col-' + col).innerText = 0 : true;
                document.getElementById('Max-col-' + col) ? document.getElementById('Max-col-' + col).innerText = 0 : true;
                document.getElementById('Range-col-' + col) ? document.getElementById('Range-col-' + col).innerText = 0 : true;

            }

        }
        $timeout(hideDisabled, 0);
    }

    function clean(obj) {
        for (var propName in obj) {
            if (obj[propName] === null || obj[propName] === undefined) {
                delete obj[propName];
            }
        }
        return obj
    }


    function getStandardDeviation(array) {
        const sum = arr => arr.reduce((partialSum, a) => partialSum + a, 0);
        const mean = arr => sum(arr) / arr.length;
        const variance = arr => {
            const m = mean(arr);
            return sum(arr.map(v => (v - m) ** 2));
        };
        const sd = arr => Math.sqrt(variance(arr));
        const result = sd(array);
        return result.toFixed(2);
    }

    function calculateMean(arr) {
        const average = arr => arr.reduce((p, c) => p + c, 0) / arr.length;
        const result = average(arr);
        return result.toFixed(2);

    }

    $scope.GetComment = function (id, column, uid) {
        $scope.currid = id;
        $scope.currCol = column;
        $scope.currUid = uid;
        var data = new FormData();
        data.append('id', id);
        data.append('col', column);
        var url = $rootScope.path + '/MedicCouncil/GetComment';
        appService.postAppend(url, data).then(res => {
            if (res.data.length !== 0) {
                $scope.Comment = res.data[0].Comment;
            } else {
                $scope.Comment = '';
            }

        });
    }
    $scope.AddComment = function () {
        var data = new FormData();
        data.append('id', $scope.currid);
        data.append('col', $scope.currCol);
        data.append('comment', $scope.Comment);
        data.append('formid', $scope.formName);
        data.append('uid', $scope.currUid);
        var url = $rootScope.path + '/MedicCouncil/AddComment';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                alertify.success("Comment Added Successfully");
                document.getElementById('modalClose').click();
                $scope.onFormClick($scope.formName);
            }

        });
    }
    function hideDisabled() {
        var data = [...$scope.DisabledCols];
        for (let i = 0; i < data.length; i++) {
            let column = data[i].ColumnName ? data[i].ColumnName.toUpperCase() : data[i].ColumnName;
            let colCount = countDuplicates(data, column);
            let GroupCount = 0;
            if (data[i].GroupName != null && data[i].GroupName != '') {
                let parentCol = document.querySelectorAll(`[parent="${column}"][isparent=true]`)[0];
                let groupColumn = document.querySelectorAll(`[parent="${column}"][isgroup=true][group="${data[i].GroupName}"]`)[0];
                let sCount = parseInt(groupColumn.getAttribute('siblingscount'));
                if (sCount !== NaN && sCount > 0) {
                    let s = document.querySelectorAll(`[parent="${column}"][isgroup=true]`);
                    let a = document.querySelectorAll(`[header-name="${column}(${data[i].GroupName})"]`)
                    let c = parseInt(s[0].getAttribute('siblingscount'));
                    c = c - 1;
                    if (c === 1) {
                        parentCol.setAttribute('rowspan', 2);
                        parentCol.removeAttribute('colspan');
                        s.forEach(e => {
                            e.setAttribute('siblingscount', c);
                            e.classList.add('d-none');
                        })
                        a.forEach(e => {
                            e.classList.add('d-none');
                        })
                    }
                    else if (c === 0) {
                        s.forEach(e => {
                            e.setAttribute('siblingscount', c);
                        })
                        parentCol.classList.add('d-none');
                        a.forEach(e => {
                            e.classList.add('d-none');
                        })
                    }
                    else if (c > 1) {
                        s.forEach(e => {
                            e.setAttribute('siblingscount', c);
                        })
                        groupColumn.classList.add('d-none');
                        parentCol.setAttribute('colspan', c);
                        a.forEach(e => {
                            e.classList.add('d-none');
                        })
                    }
                }
            }
            else if ((document.querySelectorAll(`[parent="${column}"][isparent=true]`)) && (document.querySelectorAll(`[parent="${column}"][isparent=true]`).length > 0)) {
                let a = document.querySelectorAll(`[header-name="${column}"]`);
                let parentCol = document.querySelectorAll(`[parent="${column}"][isparent=true]`)[0];
                parentCol.classList.add('d-none');
                a.forEach(e => {
                    e.classList.add('d-none');
                })
            }
        }
    }
    function countDuplicates(inputArray, propertyValue) {
        const filteredArray = inputArray.filter(obj => obj.name === propertyValue);
        return filteredArray.length;
    }

    function checkForDupes(id) {
        return $scope.TableArrr.some(d => d.id === id);
    }
    $scope.pushTableToArr = function (fname, fid) {
        if (!checkForDupes(fid)) {
            var table = document.getElementById('dtBasic_Report');
            var clonedTable = angular.element(table).clone();
            var elementsWithNgHide = clonedTable.find('.ng-hide, .d-none');
            elementsWithNgHide.remove();
            $scope.TableArrr.push({ name: fname, id: fid, table: clonedTable });
            $scope.listBtn = checkForDupes(fid);
        } else {
            $scope.listBtn = checkForDupes(fid);
            return alertify.error('Table Already added to list');
        }
    }
    $scope.exportToExcel = function () {
        const wb = XLSX.utils.book_new();
        if ($scope.TableArrr.length > 0) {
            $scope.TableArrr.forEach(s => {
                let ws = XLSX.utils.table_to_sheet(s.table[0]);
                var range = XLSX.utils.decode_range(ws['!ref']);
                for (var C = range.s.c; C <= range.e.c; ++C) {
                    var maxWidth = 0;
                    for (var R = range.s.r; R <= range.e.r; ++R) {
                        var cell = ws[XLSX.utils.encode_cell({ r: R, c: C })];
                        if (cell && cell.v) {
                            var contentWidth = cell.v.toString().length;
                            if (contentWidth > maxWidth) {
                                maxWidth = contentWidth;
                            }
                        }
                    }
                    ws['!cols'][C] = { wch: maxWidth + 1 };
                }
                XLSX.utils.book_append_sheet(wb, ws, s.name);
            })
            XLSX.writeFile(wb, 'Report.xlsx');
        }
    }
    $scope.removeFromList = function (id) {
        $scope.TableArrr = $scope.TableArrr.filter(d => d.id !== id);
        $scope.listBtn = false;
    }
    var reportSettingModal = new bootstrap.Modal(document.getElementById('reportSettings'));
    $scope.reporttSettings = [];
    $scope.loadModal = function (id) {
        $scope.reporttSettings = [];
        let url = $rootScope.path + '/MedicCouncil/getReportSettings?formid=' + id + '&camp=' + $scope.CampName_selected + '&session=' + $scope.SessionId_selected;
        appService.getData(url).then(res => {
            $scope.settingsData = res.data;
            if (res.data.length > 0) {
                $scope.settingsData.forEach(i => {
                    $scope.reporttSettings.push({ id: i.Userid, column: i.TName, Order: i.TColumn, Group: i.GroupName ? i.GroupName : '' })
                    $timeout(function () {
                        $scope.onReportSettingsCheck(i.Userid, i.TName, i.GroupName);
                    }, 0)
                })
                loadTest(id);
            } else {
                reportSettingModal.show()
                $scope.$parent.loaderCss = false;
                $scope.formDisplay = '';
            }
        })

    }
    $scope.refreshSettings = function (id) {
        $scope.reporttSettings = [];
        let url = $rootScope.path + '/MedicCouncil/getReportSettings?formid=' + id + '&camp=' + $scope.CampName_selected + '&session=' + $scope.SessionId_selected;
        appService.getData(url).then(res => {
            var datal = res.data;
            if (res.data.length > 0) {
                datal.forEach(i => {
                    $scope.reporttSettings.push({ id: i.Userid, column: i.TName, Order: i.TColumn, Group: i.GroupName ? i.GroupName : '' })
                    $timeout(function () {
                        $scope.onReportSettingsCheck(i.Userid, i.TName, i.GroupName);
                    }, 0)


                })
            } else {
                $scope.formDisplay = '';
            }
        })
    }
    $scope.openModal = function () {
        reportSettingModal.show()
    }
    $scope.closeModal = function () {
        reportSettingModal.hide()
    }
    $scope.getAllUsersTests = function (id) {
        let url = $rootScope.path + 'MedicCouncil/getUsersTestWithParams';
        let data = new FormData();
        data.append('formid', id);
        data.append('campid', $scope.CampName_selected);
        data.append('session', $scope.SessionId_selected);
        appService.postAppend(url, data).then(res => {
            if (res.data.data.length === 0) {
                reportSettingModal.hide()
                alertify.warning("No Data Found!!");
                $scope.hideTable = 'True';
            } else {
                $scope.loadModal(id);
                $scope.hideTable = 'False';
            }

            $scope.allUsers = res.data.data;
            $scope.parameterList = res.data.Params;

        })
    }
    $scope.saveSettings = function () {
        if ($scope.reporttSettings.length !== $scope.parameterList.length - 1) {
            return alertify.error('Please Select All The Parameters');
        }
        console.log($scope.reporttSettings);
        let data = new FormData();
        data.append('camp', $scope.CampName_selected)
        data.append('session', $scope.SessionId_selected)
        data.append('form', $scope.formName)
        data.append('json', JSON.stringify($scope.reporttSettings));
        let url = $rootScope.path + 'MedicCouncil/saveReportSettings';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                alertify.success("Saved Successfully");
                loadTest($scope.formName);
                reportSettingModal.hide()
            }
            else {
                alertify.error("Error Saving");
            }
        })

    }
    $scope.onReportSettingsCheck = function (user, param, group) {
        var d = [...$scope.allUsers];
        let pid = `id-${user}-${$scope.replaceSpecial(param)}${$scope.replaceSpecial(group)}`
        if ($('#' + pid).is(":checked")) {
            d = d.filter(obj => obj.Userid.toString() !== user.toString());
            d.forEach(i => {
                let id = `id-${i.Userid}-${$scope.replaceSpecial(param)}${$scope.replaceSpecial(group)}`;
                $('#' + id).prop("disabled", true);
            })
        } else {
            d.forEach(i => {
                let id = `id-${i.Userid}-${$scope.replaceSpecial(param)}${$scope.replaceSpecial(group)}`;
                $('#' + id).prop("disabled", false);
            })
        }

    }
    $scope.replaceSpecial = function (str) {
        if (!str) {
            str = '';
        }
        const regex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/g;
        return str.replace(regex, '').replaceAll(' ', '-');

    }
    $scope.getReportTable = function () {
        var data = new FormData();
        data.append('formid', $scope.formName);
        data.append('campid', $scope.CampName_selected);
        data.append('session', $scope.SessionId_selected);

        var url = $rootScope.path + '/MedicCouncil/GetReportTableNew';
        appService.postAppend(url, data).then(res => {
            var review = [];
            var data = [...res.data];
            //console.log(data);
            if (data[0].length > 0) {
                review.push(data[0][0]);
                for (i = 0; i < data[1].length; i++) {
                    review.push(data[1][i]);
                }
            }

            let arrayOfObjects = review;
            let firstIndex = arrayOfObjects[0];
            let restOfArray = arrayOfObjects.slice(1).sort((a, b) => {
                // Assuming Test_Desc_1 is a string
                return a.Test_Desc_1.localeCompare(b.Test_Desc_1);
            });
            let sortedArray = [firstIndex, ...restOfArray];

            $scope.ReviewForm = sortedArray;
            $scope.formDisplay = 'true';
            //console.log($scope.ReviewForm);
            setTimeout($scope.calculate, 0)
            $scope.getComments($scope.formName);
            $scope.loaderCss = false;
            setTimeout(function () {
                var removeattr = document.querySelectorAll(`[data-col-name="Test_Desc_1"]`);
                removeattr.forEach(item => {
                    item.removeAttribute('data-bs-toggle');
                    item.removeAttribute('data-bs-target');
                })
            }, 0)

        });
    }
});

app.controller("coachReportAdminController", function ($scope, $rootScope, $sessionStorage, $timeout, appService, $compile) {
    $scope.PageLoad = function () {
        $scope.getReportData();
        $scope.$parent.getSeason();
        $scope.$parent.getAgeCategory();
        $scope.fullname_assignedfixture = '';
    }
    $scope.ageCategoryFilter = function (item) {
        return !$scope.ageCategorySelect || item.AgeCategory.includes($scope.ageCategorySelect);
    };
    $scope.setSorting = function (column) {
        if ($scope.sortBy === column) {
            $scope.reverse = !$scope.reverse;
        } else {
            $scope.sortBy = column;
            $scope.reverse = false;
        }
    };
    $scope.getReportData = function () {
        var tables = $.fn.dataTable.fnTables(true);
        $(tables).each(function () {
            $(this).dataTable().fnDestroy();
        });
        let url = $rootScope.path + '/Admin/CoachReportData';
        appService.getData(url).then(res => {
            $scope.campData = res.data[1];
            $scope.campData_Unchanged = res.data[1];
            $scope.matchNamedd = [...new Map(res.data[0].map(item =>
                [item['Camp_ID'], item])).values()];
            $scope.matchNamedd_unchanged = [...new Map(res.data[0].map(item =>
                [item['Camp_ID'], item])).values()];
            $scope.fullnamedd = [...new Map(res.data[0].map(item =>
                [item['Userid'], item])).values()];
            if ($scope.CurrCampId) {
                $timeout(function () {
                    var js = document.getElementById("Camp-" + $scope.CurrCampId);
                    js.classList.add('transition');
                    js.classList.add('collapse');
                    js.classList.add('show');
                }, 0);
            }
            $scope.onUserChange();
        });

    }
    $scope.onTableToggle = function (camp) {
        var tbody = document.getElementById(`nested-${camp}`);
        angular.element(tbody).empty();
        $scope.$parent.loaderCss = true;
        let url = $rootScope.path + 'Admin/getSessionsToggle?camp=' + camp;
        appService.getData(url).then(res => {
            if (res.data.length > 0) {
                for (let i = 0; i < res.data.length; i++) {
                    var parent = document.createElement(`tr`);
                    let data = res.data[i];
                    var name = document.createElement('td');
                    name.textContent = data.Session_Name;
                    parent.appendChild(name);
                    let time = document.createElement('td');
                    time.textContent = data.ReportedTime;
                    time.setAttribute('data-order', data.sortDate);
                    parent.appendChild(time);
                    let reported = document.createElement('td');
                    reported.textContent = data.ReportedBy;
                    parent.appendChild(reported);
                    let view = document.createElement('td');
                    view.classList.add('ps-3');
                    let link = document.createElement('a');
                    link.href = $rootScope.path + `/Coach/CoachReport?c=${data.Camp_ID}&s=${data.SessionId}&t=Report`;
                    link.target = '_blank';
                    link.classList.add('text-dark');
                    link.innerHTML = '<i class="fa-solid fa-eye"></i>';
                    view.appendChild(link);
                    parent.appendChild(view);
                    let lock = document.createElement('td');
                    lock.classList.add('ps-3');
                    let btn = document.createElement('button');
                    if (data.Status) {
                        btn.innerHTML = '<i class="fa-solid fa-lock fa-sm"></i>';
                        btn.classList.add('btn');
                        btn.classList.add('btn-sm');
                        btn.classList.add('btn-danger');
                        btn.classList.add('text-center');
                        btn.removeAttribute("ng-click"); // remove the attribute first
                        btn.setAttribute("ng-click", `SetSessiontoLock(${data.SessionId},'0',${data.Camp_ID})`);

                    }
                    else {
                        btn.innerHTML = '<i class="fa-solid fa-lock-open fa-sm"></i>';
                        btn.classList.add('btn');
                        btn.classList.add('btn-sm');
                        btn.classList.add('btn-success');

                        btn.removeAttribute("ng-click"); // remove the attribute first
                        btn.setAttribute("ng-click", `SetSessiontoLock(${data.SessionId},'1',${data.Camp_ID})`);
                    }
                    $compile(btn)($scope);
                    lock.appendChild(btn);
                    parent.appendChild(lock);
                    tbody.appendChild(parent);
                }
                $timeout(() => {
                    var historiektable = $('#table-sort-' + camp).DataTable({
                        "order": [[1, 'desc']],
                        "paging": false,
                        "bFilter": false,
                        "info": false
                    });

                }, 0);
            }
            $scope.$parent.loaderCss = false;
        })
    }
    $scope.PageLoadReportView = function () {
        $scope.Role = $sessionStorage.RoleID;
        var url = new URL(window.location.href);
        $scope.id = url.searchParams.get("id");
        $scope.getActivity($scope.id);
    }
    $scope.getActivity = function (id) {
        var url = $rootScope.path + 'Admin/getActivityReport?id=' + id;
        appService.getData(url).then(res => {
            $scope.fullDetails = res.data[0];
            $scope.ActivityTable = res.data[1];
        })
    }
    $scope.generatePDF = function () {

        var table = angular.element('#TableIdActivity').tableToJSON();
        //console.log(table);
        var formType;

        var Header = "CampName: " + $scope.fullDetails[0].Camp_Name + "\t\t" + "Zone: " + $scope.fullDetails[0].Name + "\t\t" + "Date: " + $scope.fullDetails[0].DateN + "\t\t" + "Submitted By: " + $scope.fullDetails[0].FULLNAME;
        var columns = [{
            title: "Activity",
            dataKey: "Activity"
        },
        {
            title: "Status",
            dataKey: "Status"
        },
        ];
        var rows = table;

        var doc = new jsPDF('p', 'pt');
        var headerTxt = Header;
        var header = function (data) {
            doc.setFontSize(10);
            doc.setTextColor(40);
            doc.setFontStyle('normal');
            doc.text(headerTxt, data.settings.margin.left, 50);
        };
        var options = {
            beforePageContent: header,
            margin: {
                top: 80
            },
            startY: 70
        };

        doc.autoTable(columns, rows, options)
        doc.save($scope.fullDetails[0].Camp_Name + ' ' + $scope.fullDetails[0].DateN + '.pdf');

    }
    $scope.onUserChange = function () {
        $scope.summary = '';
        if ($scope.fullname_assignedfixture) {
            $scope.getCampSummary($scope.fullname_assignedfixture);
        }
        var tables = $.fn.dataTable.fnTables(true);

        $(tables).each(function () {
            $(this).dataTable().fnDestroy();
        });

        var data = angular.copy($scope.matchNamedd_unchanged);
        // var data1 = angular.copy($scope.Coachdata_Unchanged);
        var data2 = angular.copy($scope.campData_Unchanged);

        if ($scope.seasonSelect) {
            data = data.filter(i => {
                return i.SeasonId == $scope.seasonSelect;
            })
            data2 = data2.filter(i => {
                return i.SeasonId == $scope.seasonSelect;

            })
        }


        if (!$scope.fullname_assignedfixture || $scope.fullname_assignedfixture == '') {
            $scope.matchNamedd = data;
            //$scope.Coachdata = data1;
            $scope.campData = data2;
        }
        else {
            data = data.filter(i => {
                if (i.SupportStaff.includes(',')) {
                    return checkUser(i);
                }
                else {
                    return i.SupportStaff == $scope.fullname_assignedfixture;
                }

            })

            //data1 = data1.filter(r => {
            //    return r.Userid == $scope.fullname_assignedfixture
            //})

            data2 = data2.filter(i => {
                if (i.SupportStaff.includes(',')) {
                    return checkUser(i);
                }
                else {
                    return i.SupportStaff == $scope.fullname_assignedfixture;
                }

            })

        }
        $scope.matchNamedd = data;
        //$scope.Coachdata = data1;
        $scope.campData = data2;

    }

    $scope.getCampSummary = function (user) {
        var url = $rootScope.path + 'Admin/GetCoachCampSummary?id=' + user;
        appService.getData(url).then(res => {
            $scope.summary = res.data[0];
        })
    }
    function checkUser(item) {
        var arr = item.SupportStaff.split(',');
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === $scope.fullname_assignedfixture.toString()) {
                return true;
            }

        }
        return false;
    }
    $scope.onCampChange = function () {
        var tables = $.fn.dataTable.fnTables(true);

        $(tables).each(function () {
            $(this).dataTable().fnDestroy();
        });

    }
    $scope.SetSessiontoLock = function (session, sts, camp) {
        $scope.CurrCampId = camp;
        let data = new FormData();
        data.append('session', session);
        data.append('sts', sts);
        let url = $rootScope.path + '/Coach/SetSessionLock';
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                if (sts == '0') {
                    alertify.success("Session UnLocked Successfully")
                };
                if (sts == '1') {
                    alertify.success("Session Locked Successfully")
                };
                $scope.onTableToggle(camp);
            }
        })
    }
    $scope.getAttendatnceReport = function (camp) {
        document.getElementById('Parent').classList.remove('d-none')
        var url = $rootScope.path + 'Admin/getAttendanceReport?camp=' + camp;
        appService.getData(url).then((res, err) => {
            if (err) {
                console.error(err);
            }
            else {
                $scope.attendanceReportSummary = res.data[0];
                $scope.ReportSummary = res.data[1];
            }
        })
    }
});

app.controller("ZoneMasterController", function ($scope, $rootScope, appService) {
    $scope.PageLoad = function () {
        $scope.getZones();
    }
    $scope.getZones = function () {
        var url = $rootScope.path + 'Admin/getAllZones';
        appService.getData(url).then(res => {
            $scope.Zone = res.data;
        })
    };
    $scope.EditZone = function (item) {
        $scope.EditId = item.ID;
        $scope.EditZoneName = item.Name;
        $scope.EditZoneYear = item.Year.toString();
    }
    $scope.addZone = function () {
        var data = new FormData();
        data.append('Zone', $scope.ZoneName)
        data.append('Year', $scope.ZoneYear)
        var url = $rootScope.path + "Admin/addZone";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Zone Added Successfully");
                $scope.getZones();
            }
        });
    }
    $scope.UpdateZone = function () {
        var data = new FormData();
        data.append('Id', $scope.EditId)
        data.append('Zone', $scope.EditZoneName)
        data.append('Year', $scope.EditZoneYear)
        var url = $rootScope.path + "Admin/UpdateZone";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Updated Successfully");
                $scope.getZones();
                document.getElementById('modalClose').click();
            }
        })
    }
});