
app.controller("CoachControllerNew", function ($scope, $rootScope, $http, $linq) {
    $scope.PageLoad = function (classA) {
        $scope.currPageCh2 = classA;
        alertify.set('notifier', 'position', 'top-right');
        alertify.set('notifier', 'delay', 2);
        $scope.FileArray = new Array();
        $scope.ViewFileArray = new Array();
        $scope.getAllMatchVids();
        $scope.getSharedVids();
        $scope.getAllFormsUser();
        initCanvas();
        document.getElementById("can").style.pointerEvents = 'none';
        document.getElementById("tempcan").style.pointerEvents = 'none';
    }
    $scope.loadVideoMatch = function (vidpath, ballid, inningsid, matchname) {
        $scope.currvid = 'matchvid';
        $scope.FileArray = [];
        $scope.ViewFileArray = [];
        $scope.ScreenShot = 'OFF';
        var mtnm = matchname.replaceAll(',', '');
        mtnm = mtnm.replaceAll('/', '-');
        initCanvas();
        //$scope.videoId = id;
        var vid = document.getElementById('VideoScreen')
        vid.src = 'https:' + vidpath + '/' + mtnm + inningsid + '_' + ballid + '.mp4';
        $scope.src = 'https:' + vidpath + '/' + mtnm + inningsid + '_' + ballid + '.mp4';
    }
    $scope.getAllMatchVids = function () {
        
        var url = $rootScope.path + "Coach/getMatchVids";
        $http.get(url).then(function mySuccess(response) {
            $scope.MatchVids = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.getSharedVids = function () {

        var url = $rootScope.path + "Coach/getSharedVids";
        $http.get(url).then(function mySuccess(response) {
            $scope.SharedVids = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.loadVideo = function (id, path) {
        $scope.FileArray = [];
        $scope.ViewFileArray = [];
        $scope.ScreenShot = 'ON';
        $scope.currvid = 'Shared';
        initCanvas();
        $scope.videoId = id;
        var vid = document.getElementById('VideoScreen')
        vid.src = '/AMS/Videos/' + path + '.mp4';
        $scope.src = '/AMS/Videos/' + path + '.mp4';
        //vid.src = '/Videos/' + path + '.mp4';
        //$scope.src = '/Videos/' + path + '.mp4';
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

    $scope.getAllFormsUser = function () {
        var url = $rootScope.path + "Coach/getFormsForUser";
        $http.get(url).then(function mySuccess(response) {
            $scope.FormsById = response.data;
            console.log(response.data);
            $scope.RenderForm($scope.FormsById[2].NAME, $scope.FormsById[2].FORMDATA, $scope.FormsById[2].AUTOID)

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    var FormRender = angular.element('#form-render');
    $scope.OpenReport = function (fid) {
        $scope.FormNameCoach = "";
        var url = $rootScope.path + "Coach/getreport?fid=" + fid;
        $http.get(url).then(function mySuccess(response) {
            $scope.ReviewForm = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.UploadData = function () {
        var FormName = $scope.FormNameCoach;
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
        var ImageSrcField = $scope.FileArray;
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
                        userdata = userdata[0];
                        for (let l = 0; l < SelectField[i].values.length; l++) {
                            if (SelectField[i].values[l].value == userdata) {
                                dataVal += "'" + SelectField[i].values[l].label + "',";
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
                        userdata = userdata[0];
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
                            dataVal += "'" + str1 + "',";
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
                    dataVal += "'" + Userdata + "',";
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
        var count = 201;
        for (let i = 0; i <= 9; i++) {
            if (count <= 210) {
                if (i < ImageSrcField.length) {

                    var Userdata = ImageSrcField[i];
                    data += 'Form_desc_V' + count + ",";
                    dataVal += "'" + Userdata + "',";
                }
                else {
                    data += 'Form_desc_V' + count + ",";
                    dataVal += null + ",";
                }

                count++;
            }

        }
        formData.append('data', data);
        formData.append('dataVal', dataVal)
        formData.append('FORMID', $scope.formId)
        console.log(data);
        var url = $rootScope.path + '/Coach/UploadTextFieldValues';
        var result = $http.post(
            url,
            formData, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                alertify.success('Form Submitted Successfully');
                $scope.FileArray = [];
                $scope.ViewFileArray = [];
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
    $scope.RenderForm = function (name, data, id) {
        $scope.FormNameDD = name;
        $scope.formId = id;
        $scope.FormNameCoach = name;
        var jsonparse = JSON.parse(data);
        console.log(data);
        $scope.formDataNew = data;
        formRenderOptions = { formData: $scope.formDataNew };
        var formRenderInstance = FormRender.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/getFormsForRender?formName='" + name + "'";
        $http.get(url).then(function mySuccess(response) {
            if (response.data.length > 0) {
                $scope.RenderFormNew(name, data, id);
                $scope.FormAutoId = response.data[response.data.length-1].AutoId;
                $scope.ButtonType = 'UpdateData';
            } else {
                $scope.ButtonType = 'InsertData';
                formRenderOptions = { formData: $scope.formDataNew };
                var formRenderInstance = FormRender.formRender(formRenderOptions);
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });

    }

   $scope.download = function(){
       html2canvas(document.querySelector('#cont-box')).then(canvas => {
           /*document.body.appendChild(canvas);*/
           //let image = new Image();
           //image.src = canvas.toDataURL();
           var dataurl = canvas.toDataURL();
           var filename = Date.now() + '.png';
           $scope.saveImageToFolder(dataurl, $scope.videoId, filename);
           downloadImage(dataurl,filename);
           
           //const timeout = setTimeout(drawCanvas, 1000)
           
        });
    }
    
    $scope.saveImageToFolder = function (canvasUrl,folder,fileName) {
        var formData = new FormData()
        formData.append('base64', canvasUrl);
        formData.append('fName', folder);
        formData.append('fileName', fileName);
        var url = $rootScope.path + '/Coach/saveImageToFolder';
        var result = $http.post(
            url,
            formData, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data != "Error") {
                $scope.FileArray.push(response.data);
                //var newPath = '/Screenshot/' + folder + '/' + fileName
                var newPath = '/Ams/Screenshot/' + folder + '/' + fileName
                $scope.ViewFileArray.push(newPath);
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    function downloadImage(url,name) {
        fetch(url, {
            mode: 'no-cors',
        })
            .then(response => response.blob())
            .then(blob => {
                let blobUrl = window.URL.createObjectURL(blob);
                let a = document.createElement('a');
                a.download = name;
                //a.download = url.replace(/^.*[\\\/]/, '');
                a.href = blobUrl;
                document.body.appendChild(a);
                a.click();
                a.remove();
                
            })

    }
    const drawCanvas = () => {
        var img = new Image;
        img.src = cPushArray[cPushArray.length - 1];
        img.onload = function () {
            ctx.drawImage(img, 0, 0); // Or at whatever offset you like
            //cPushArray.pop();
        };
    }


    $scope.RenderFormNew = function (name, data, autoid) {
        $scope.formId = autoid;
        //$scope.formId = id;
        $scope.FormNameCoach_new = name;
        var jsonparse = JSON.parse(data);
        console.log(data);
        $scope.formDataNew = data;
        //formRenderOptions = { formData: $scope.formDataNew };
        //var formRenderInstance = FormRenderNew.formRender(formRenderOptions);
        var url = $rootScope.path + "Coach/renderReportFormNew?fid=" + autoid;
        $http.get(url).then(function mySuccess(response) {
            console.log(response.data);
            $scope.Totaldata = response.data[response.data.length-1];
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
    $scope.UploadDataNew = function () {
        var FormName = $scope.FormNameCoach;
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
                                dataVal += 'Form_desc_V' + count + " = '" + SelectField[i].values[l].label + "',";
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

            } else {
                alertify.error('Error Submitting Form')
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
});