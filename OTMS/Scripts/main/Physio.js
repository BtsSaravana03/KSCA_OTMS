app.controller('PhysioController', function ($scope, $rootScope, $filter, appService, FormBuilder,$http) {
    var id = 'FormRender';
    $scope.SuccessPage = 'False';

    $scope.PageLoadMedic = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.KSCAUId = url.searchParams.get("uid");
        $scope.PlayerName = url.searchParams.get("pn");
        $scope.CategoryName = url.searchParams.get("c");
        $scope.Campid = url.searchParams.get("camp");
        $scope.loadSeasons();
        if (classA !== 'MD-Assessment') {
            $scope.getFormsByCategory($scope.CategoryName);
        } else {
            $scope.evaluatedForms();
        }
    }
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
        })
    }
    $scope.PageLoad = function () {
        $scope.ShowInjury = false;
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.CategoryName = url.searchParams.get("c");
        if ($scope.CategoryName == "InjuryForm") {
            $scope.ShowInjury = true;
            $scope.getCurrentInjury();
        }
        $scope.loadSeasons();
        //$scope.getCamp();
        //$scope.getCampParticipants();
    }
    $scope.getCamp = function () {
        var url = $rootScope.path + '/MedicCouncil/GetCamps';
        appService.getData(url).then(res => {
            $scope.Camp = res.data;
        }).catch(error => {
            console.error(error);
        });
    }
    //$scope.getCampParticipants = function () {
    //    var url = $rootScope.path + '/MedicCouncil/GetCampParticipants';
    //    appService.getData(url).then(res => {
    //        $scope.Players = res.data;
    //    }).catch(error => {
    //        console.error(error);
    //    });
    //}
    angular.element(document).ready(function () {
        // Fetch data once and initialize Select2
        $http.get($rootScope.path + 'MedicCouncil/GetCampParticipants').then(function (response) {
            const data = response.data || [];

            // Build the options manually
            const $playerSelect = $('.player-select');
            $playerSelect.empty().append('<option></option>'); // for placeholder

            data.forEach(function (player) {
                $playerSelect.append(new Option(player.Name, player.UID));
            });

            // Initialize Select2 without ajax
            $playerSelect.select2({
                placeholder: 'Player',
                width: '100%'
            }).on('change', function (e) {
                $scope.PlayerSelected = e.target.value;
                const selectedName = $(this).find('option:selected').text();
                $scope.PlayerNameSelected = selectedName;
                $scope.$apply(); // trigger digest if needed
                $scope.loadCamps();
            });
        });

    });
    $scope.loadCamps = function () {
        $scope.Camp = [];
        if ($scope.PlayerSelected) {
            var url = $rootScope.path + '/MedicCouncil/GetCampsByUID?UID=' + $scope.PlayerSelected;
            appService.getData(url).then(res => {
                $scope.Camp = res.data;
            }).catch(error => {
                console.error(error);
            });
        }
    }
    $scope.onCampClick = function (id) {
        if ($scope.PlayerSelected) {
            window.location.href = `${$rootScope.path}/MedicCouncil/PhysioForm?uid=${$scope.PlayerSelected}&pn=${$scope.PlayerNameSelected}&c=${$scope.CategoryName}&camp=${id}`
        }
    }
    $scope.getPlayers = function () {
        var url = $rootScope.path + '/MedicCouncil/GetCampPlayers?campid=' + $scope.selectedCamp;
        appService.getData(url).then(res => {
            $scope.PlayerList = res.data;
        }).catch(error => {
            console.error(error);
        });
    }
    $scope.getFormsByCategory = function (Category) {
        $scope.CategoryName = Category;
        var url = $rootScope.path + "Selector/getFormsForSelector?Category=" + $scope.CategoryName;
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
                formData.append('Campid', $scope.Campid);
                var url = $rootScope.path + '/MedicCouncil/TextFieldRetAutoid';
                appService.postAppend(url, formData).then(response => {
                    if (response.data.Result == 'Success') {

                        if (func == 'Save') {
                            $scope.FormType = 'SAVED';
                            alertify.success('Form Saved Successfully')
                            window.location.href = $rootScope.path + "MedicCouncil/PhysioEvaluate"
                            $scope.Extended_Message = "This Form WIll Not Be Visible To Selector's."
                        }
                        else if (func == 'Submit') {
                            $scope.FormType = 'SUBMITTED';
                            alertify.success('Form Submitted Successfully');
                            window.location.href = $rootScope.path + 'MedicCouncil/PhysioEvaluate';
                        }
                        $scope.SuccessPage = 'True';

                        //$scope.PageLoadEvaluate();

                    } else {
                        alertify.error('Error Submitting Form')
                    }
                })
            }
        }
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
    $scope.evaluatedForms = function () {
        var url = $rootScope.path + "Selector/getreportNew";
        appService.getData(url).then(function mySuccess(response) {
            if (response.data.length > 0) {
                $scope.ReviewForm = response.data;
                $scope.ChangeCategory("InjuryForm");
            } else {
                $scope.ReviewForm = '';
            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.errormsg = function (msg) {
        alertify.error(msg);
    }
    $scope.getCurrentInjury = function () {
        var url = $rootScope.path + 'Admin/getCurrentInjured';
        appService.getData(url).then(res => {
            $scope.CurrentInjury = res.data;
        })
    }

    $scope.ChangeCategory = function (value) {
        $scope.ReviewFormFilter = $scope.ReviewForm.filter(el => el.CATEGORY === value);
    };

    $scope.onFormDelete = function (autoID) {
        if (window.confirm('Are you sure, you want to delete this form?')) {
            var url = $rootScope.path + 'Admin/DeleteFormValue?id=' + autoID;
            appService.getData(url).then(res => {
                if (res.data === 'Success') {
                    alertify.success("Form Deleted Successfully");
                    $scope.evaluatedForms();
                } else {
                    alertify.success("Error deleting form");
                }
            })
        }


    }

});

app.controller("PhysioDailyOutputController", function ($scope, $rootScope, $sessionStorage, appService, NotificationManager) {
    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        $scope.getCamp();
        $scope.getZone();
        var url_string = window.location.href;
        var url = new URL(url_string);
        var date = url.searchParams.get("d");
        $scope.urlCamp = url.searchParams.get("c");
        $scope.urlSession = url.searchParams.get("s");
        $scope.Role = $sessionStorage.RoleID;
        var date = url.searchParams.get("d");
        if (date) {
            document.getElementById('Date').value = date;
            $scope.Date = formatDate(date);
        }

    }
    function formatDate(date) {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2)
            month = '0' + month;
        if (day.length < 2)
            day = '0' + day;

        return [year, month, day].join('-');
    }
    $scope.getCamp = function () {
        let url = $rootScope.path + 'MedicCouncil/GetCampsForPhysio';
        appService.getData(url).then(res => {
            $scope.CampData = res.data;
            if ($scope.urlCamp) {
                $scope.Camp = $scope.urlCamp;
                $scope.CampChange();
            }
        })
    }
    $scope.getZone = function () {
        let url = $rootScope.path + 'MedicCouncil/ZoneMaster';
        appService.getData(url).then(res => {
            $scope.DivisionMaster = res.data;
            $scope.Zone = "4";
        })
    }
    $scope.CampChange = function () {
        let url = $rootScope.path + 'MedicCouncil/GetSessionForPhysio?Campid=' + $scope.Camp;
        appService.getData(url).then(res => {
            $scope.SessionData = res.data[0];
            $scope.CampPlayers = res.data[1];
            if ($scope.urlSession) {
                $scope.Session = $scope.urlSession;
                $scope.getPhysioOutput();
            }
        })
    }
    $scope.getInjured = function () {
        $scope.players_injury = [];
        $scope.players_injuryReport = [];
        let data = new FormData();
        data.append('Camp', $scope.Camp);
        data.append('Session', $scope.Session);
        data.append('Date', document.getElementById('Date').value);
        let url = $rootScope.path + 'MedicCouncil/GetPhysioInjuredPlayers';
        appService.postAppend(url, data).then(res => {

            var Players = res.data;
            if (Players.length > 0) {
                for (let i = 0; i < $scope.CampPlayers.length; i++) {
                    $scope.CampPlayers[i].Pushed = false;
                    for (let j = 0; j < Players.length; j++) {
                        if (Players[j].UID == $scope.CampPlayers[i].Player_UID) {
                            $scope.CampPlayers[i].Pushed = true;
                            $scope.players_injury.push({ Player_UID: Players[j].UID, Player_Name: Players[j].PlayerName, Injury: Players[j].Injury, Remark: Players[j].Remark, Treatment: Players[j].Treatment })
                            $scope.players_injuryReport.push({ Player_UID: Players[j].UID, Player_Name: Players[j].PlayerName, Injury: Players[j].Injury, Remark: Players[j].Remark, Treatment: Players[j].Treatment })

                        }
                    }
                    if ($scope.CampPlayers[i].Pushed === false) {
                        $scope.players_injury.push({ Player_UID: $scope.CampPlayers[i].Player_UID, Player_Name: $scope.CampPlayers[i].PlayerName, Injury: null, Remark: null, Treatment: null });
                    }
                }
            }
            else {
                for (let j = 0; j < $scope.CampPlayers.length; j++) {
                    if (true) {
                        $scope.players_injury.push({ Player_UID: $scope.CampPlayers[j].Player_UID, Player_Name: $scope.CampPlayers[j].PlayerName, Injury: null, Remark: null, Treatment: null })
                    }
                }
            }

        })
    }
    $scope.AddInjury = function (id, injury, Name, Remark, treatment) {
        $scope.EditPlayerName = Name;
        $scope.EditInjury = injury;
        $scope.currId = id;
        $scope.EditRemark = Remark;
        $scope.EditTreatment = treatment;
    }
    $scope.InjuryDBSave = function () {
        let data = new FormData();
        data.append('Camp', $scope.Camp);
        data.append('Session', $scope.Session);
        data.append('Date', document.getElementById('Date').value);
        data.append('UID', $scope.currId);
        data.append('Injury', $scope.EditInjury);
        data.append('Remark', $scope.EditRemark);
        data.append('Treatment', $scope.EditTreatment);
        let url = $rootScope.path + 'MedicCouncil/UpdatePhysioInjury';
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                console.log("Injury Updated");
                document.getElementById('InjuryModal_close').click();
                if ($scope.Role == '11') {
                    $scope.getInjured();
                }
                else if ($scope.Role == '10') {
                    $scope.getActivity();
                }
            } else {
                console.log("Injury Failed");
            }
        })
    }
    $scope.getPhysioOutput = function () {
        if ($scope.Camp && $scope.Session && $scope.Date) {
            let data = new FormData();
            data.append('Camp', $scope.Camp);
            data.append('Session', $scope.Session);
            data.append('Date', document.getElementById('Date').value);
            let url = $rootScope.path + 'MedicCouncil/GetPhysioEntries';
            appService.postAppend(url, data).then(res => {
                $scope.Report = res.data;
                if ($scope.Report.length > 0) {
                    if ($scope.Report[0].Status) {
                        $scope.Status = true;
                        $scope.AgeCategory = $scope.Report[0].AgeCategory;
                        $scope.Zone = $scope.Report[0].Zone ? $scope.Report[0].Zone.toString() : " ";
                        $scope.Activity = $scope.Report[0].Activity;
                        $scope.AcademyWork = $scope.Report[0].AcademicWork;
                        $scope.Remarks = $scope.Report[0].Remarks;
                        $scope.Regimen = $scope.Report[0].Regimen;
                        $scope.SubjectiveAssessment = $scope.Report[0].SubjectiveAssessment;
                        $scope.ObjectiveAssessment = $scope.Report[0].ObjectiveAssessment;
                        $scope.Analysis = $scope.Report[0].Analysis;
                        $scope.Plan = $scope.Report[0].Plan;
                        $scope.ActivityRestrictedTo = $scope.Report[0].ActivityRestrictedTo;
                        document.getElementById('SessionTime').value = $scope.Report[0].Time.length > 0 ? $scope.Report[0].Time.substring(0, 11) : '';
                    }
                    else {
                        $scope.Status = false;
                        $scope.AgeCategory = $scope.Report[0].AgeCategory;
                        $scope.Zone = $scope.Report[0].Zone ? $scope.Report[0].Zone.toString() : " ";
                        $scope.Activity = $scope.Report[0].Activity;
                        $scope.AcademyWork = $scope.Report[0].AcademicWork;
                        $scope.Remarks = $scope.Report[0].Remarks;
                        $scope.Regimen = $scope.Report[0].Regimen;
                        $scope.SubjectiveAssessment = $scope.Report[0].SubjectiveAssessment;
                        $scope.ObjectiveAssessment = $scope.Report[0].ObjectiveAssessment;
                        $scope.Analysis = $scope.Report[0].Analysis;
                        $scope.Plan = $scope.Report[0].Plan;
                        $scope.ActivityRestrictedTo = $scope.Report[0].ActivityRestrictedTo;
                        document.getElementById('SessionTime').value = $scope.Report[0].Time.length > 0 ? $scope.Report[0].Time.substring(0, 11) : '';
                    }

                } else {
                    $scope.Status = false;
                    $scope.AgeCategory = '';
                    $scope.Zone = '4';
                    $scope.Activity = '';
                    $scope.AcademyWork = '';
                    $scope.Remarks = '';
                    $scope.Regimen = '';
                    $scope.SubjectiveAssessment = '';
                    $scope.ObjectiveAssessment = '';
                    $scope.Analysis = '';
                    $scope.Plan = '';
                    $scope.ActivityRestrictedTo = '';
                    document.getElementById('SessionTime').value = '';
                }
                if ($scope.Role == '11') {
                    $scope.getInjured();
                }
                else if ($scope.Role == '10') {
                    $scope.getActivity();
                }

            })
        }
        else {
            alertify.error("Please Select Session and Date");
        }

    }
    $scope.onFormSubmit = function (sts) {
        $scope.ActivityJson = [];
        var myJsonString = '';
        if (sts == '1') {
            if (!$scope.Camp || !$scope.Session || !$scope.Date || !$scope.Activity || ($scope.Role == '10' && !$scope.Regimen)) {

                return alertify.error("Mandatory Fields Are Empty");
            }
        }
        if ($scope.Role == '10') {
            for (let i = 0; i < $scope.players_activity.length; i++) {
                if ($scope.players_activity[i].Player_UID) {
                    valuesArray = angular.element("input[type='checkbox'][name='check-" + $scope.players_activity[i].Player_UID + "']:checked").map(function () {
                        return this.value;
                    })

                    if (valuesArray.length === 0 && status == '1') {
                        return alertify.error($scope.players_activity[i].Player_Name + ' Activity is Not Selected');
                    } else {
                        if (valuesArray.length === 0) {
                            $scope.ActivityJson.push({ uid: $scope.players_activity[i].Player_UID, value: null });
                        } else {
                            valuesArray = valuesArray.get().join(",");
                            $scope.ActivityJson.push({ uid: $scope.players_activity[i].Player_UID, value: valuesArray });
                        }

                    }
                }
            }
            myJsonString = JSON.stringify($scope.ActivityJson);
        }
        let data = new FormData();
        data.append('Camp', $scope.Camp);
        data.append('Session', $scope.Session);
        data.append('Date', document.getElementById('Date').value);
        data.append('Timing', document.getElementById('SessionTime').value);
        data.append('Age', $scope.AgeCategory);
        data.append('Zone', $scope.Zone);
        data.append('Activity', $scope.Activity);
        data.append('Acadamic', $scope.AcademyWork);
        data.append('Remark', $scope.Remarks);
        data.append('Status', sts);
        data.append('Regimen', $scope.Regimen);
        data.append('ActivityJson', myJsonString)
        data.append('SubjectiveAssessment', $scope.SubjectiveAssessment);
        data.append('ObjectiveAssessment', $scope.ObjectiveAssessment);
        data.append('Analysis', $scope.Analysis);
        data.append('Plan', $scope.Plan);
        data.append('ActivityRestrictedTo', $scope.ActivityRestrictedTo);
        let url = $rootScope.path + 'MedicCouncil/FormSubmitPhysio';
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                if (sts == '0') {
                    alertify.success("Saved Successfully");
                    $scope.Status = false;
                }
                else if (sts == '1') {
                    alertify.success("Submitted Successfully");
                    $scope.getPhysioOutput();
                    $scope.Status = true;
                }
            }
        })
    }
    $scope.demoFromHTML = function () {
        document.getElementById('ReportWrap').classList.remove('d-none');
        var printContents = document.getElementById('ReportWrap').innerHTML;
        var originalContents = document.body.innerHTML;
        document.body.innerHTML = printContents;
        window.print();
        document.body.innerHTML = originalContents;
        document.getElementById('ReportWrap').classList.add('d-none');
        window.location = $rootScope.path + 'MedicCouncil/DailyOutputForm?d=' + formatDate($scope.Date) + '&c=' + $scope.Camp + '&s=' + $scope.Session;
    }
    $scope.getActivity = function () {
        debugger;
        $scope.players_activity = [];
        $scope.players_activityReport = [];
        let data = new FormData();
        data.append('Camp', $scope.Camp);
        data.append('Session', $scope.Session);
        data.append('Date', document.getElementById('Date').value);
        let url = $rootScope.path + 'MedicCouncil/GetSCActivityPlayers';
        appService.postAppend(url, data).then(res => {

            var Players = res.data;
            if (Players.length > 0) {
                for (let i = 0; i < $scope.CampPlayers.length; i++) {
                    $scope.CampPlayers[i].Pushed = false;
                    for (let j = 0; j < Players.length; j++) {
                        if (Players[j].UID == $scope.CampPlayers[i].Player_UID) {
                            $scope.CampPlayers[i].Pushed = true;
                            $scope.players_activity.push({ Player_UID: Players[j].UID, Player_Name: Players[j].PlayerName, Activity: Players[j].Activity })
                            $scope.players_activityReport.push({ Player_UID: Players[j].UID, Player_Name: Players[j].PlayerName, Activity: Players[j].Activity })

                        }
                    }
                    if ($scope.CampPlayers[i].Pushed === false) {
                        $scope.players_activity.push({ Player_UID: $scope.CampPlayers[i].Player_UID, Player_Name: $scope.CampPlayers[i].PlayerName, Activity: null });
                    }
                }
            }
            else {
                for (let j = 0; j < $scope.CampPlayers.length; j++) {
                    if (true) {
                        $scope.players_activity.push({ Player_UID: $scope.CampPlayers[j].Player_UID, Player_Name: $scope.CampPlayers[j].PlayerName, Activity: null })
                    }
                }
            }
            $scope.StrengthCount = 0;
            $scope.ConditioningCount = 0;
            $scope.RecoveryCount = 0;
            $scope.players_activityReport.forEach(i => {
                if (i.Activity) {
                    if (i.Activity.includes('Strength/Mobility/Pre-hab')) {
                        $scope.StrengthCount += 1;
                    }
                    if (i.Activity.includes('Conditioning')) {
                        $scope.ConditioningCount += 1;
                    }
                    if (i.Activity.includes('RecoverySession')) {
                        $scope.RecoveryCount += 1;
                    }
                }
            })
        });

    }
})

app.controller("RehabUploadController", function ($scope, $rootScope, appService, NotificationManager) {
    $scope.pageLoad = function () {
        $scope.toggleActivePhysio = 'P-Uploads';
        $scope.getData();
        $scope.showLoader = false;
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.RehabID = url.searchParams.get("id");
    }
    var TimelineModal = new bootstrap.Modal(document.getElementById('TimeLineModal'));
    angular.element('#playerSelect').select2({
        theme: 'bootstrap-5',
        width: '100%',
        ajax: {
            url: $rootScope.path + 'MedicCouncil/searchUsers',
            dataType: 'json',
            delay: 250,
            data: function (params) {
                return {
                    search: params.term // search term
                };
            },
            processResults: function (data) {
                return {
                    results: data
                };
            },
            cache: true
        }
    }).on('change', async function (e) {
        $scope.PlayerSelected = e.target.value;
    });

    $scope.submitRehab = function () {
        if (!$scope.PlayerSelected) {
            return alertify.error("Please Select Player");
        }
        let files = document.getElementById('files').files;
        if (files.length === 0) {
            return alertify.error('Please Select file to Upload');
        }
        let data = new FormData();
        data.append('Playerid', $scope.PlayerSelected);
        data.append('comments', $scope.playerComments);
        for (let i = 0; i < files.length; i++) {
            data.append('file', files[i]);
        }
        let url = $rootScope.path + '/MedicCouncil/uploadRehab';
        appService.postAppend(url, data).then(res => {
            if (res.data.Result === 'Success') {
                if ($scope.notify && res.data.RehabID !== "") {
                    NotificationManager.sendNofication('Rehab Upload', 'You have received a file from ' + $scope.$parent.USERNAME, $scope.PlayerSelected, 'Player/Rehab?Id=' + res.data.RehabID)
                }
                $scope.selectedFileName = "";
                alertify.success('File Uploaded Successfully');
                $scope.playerComments = '';
                document.getElementById('files').value = '';
                $scope.getData();
                $scope.notify = false;
            }
            else {
                alertify.error(res.data);
            }
        })
    }
    $scope.getData = function () {
        let url = $rootScope.path + '/MedicCouncil/getRehabData';
        appService.getData(url).then(res => {
            $scope.data = res.data;
            setTimeout(function () {
                if (!$scope.isClicked && $scope.RehabID) {
                    document.getElementById('Rehab-Link-' + $scope.RehabID).click();
                    $scope.isClicked = true;
                }

            }, 0)
        })
    }
    $scope.openfile = function (m) {
        var link = document.createElement('a');
        link.href = '/Uploads/Rehab/' + m;
        link.download = m;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    $scope.onFileSelect = function (files) {

        if (files.length > 0) {
            let size = (files[0].size / (1024 * 1024)).toFixed(2);
            setTimeout(function () {
                $scope.selectedFileName = files[0].name + ' (' + size + 'Mb)';
            }, 0)

        } else {
            $scope.selectedFileName = "";
        }
        $scope.showLoader = false;
    }
    $scope.getTimelineData = function (id, sender, receiver) {
        $scope.CurrTimelineID = id;
        $scope.CurrSenderID = sender;
        $scope.CurrReceiverID = receiver;
        $scope.customLimit = 3;
        appService.getData($rootScope.path + 'MedicCouncil/GetRehabTimeline?id=' + id).then(res => {
            $scope.timelineData = res.data;
            TimelineModal.show();
        })
    }
    $scope.submitComment = function () {
        let data = new FormData();
        data.append('ID', $scope.CurrTimelineID);
        data.append('comment', $scope.RehabComments);
        data.append('sender', $scope.CurrSenderID);
        data.append('receiver', $scope.CurrReceiverID);
        appService.postAppend($rootScope.path + 'MedicCouncil/SubmitRehabComment', data).then(res => {
            if (res.data.Result == "Success") {
                alertify.success("Comment Added Successful");
                NotificationManager.sendNofication('Response Received', $scope.$parent.USERNAME + ' Replied to Your Comment on Rehab Upload', res.data.receiver, 'MedicCouncil/RehabUploads?id=' + $scope.CurrTimelineID)
                $scope.RehabComments = '';
                $scope.getTimelineData($scope.CurrTimelineID);
            } else {
                alertify.error("Error Adding Comment");
            }

        })
    }
    $scope.PageLoadPlayer = function (classA) {
        $scope.$parent.toggleActivePlayer = classA;
        $scope.getRehabFiles();
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.RehabID = url.searchParams.get("Id");

    }
    $scope.getRehabFiles = function () {
        appService.getData($rootScope.path + 'Player/GetRehabFiles').then(res => {
            $scope.rehabFiles = res.data;
            if ($scope.RehabID) {
                setTimeout(function () {
                    document.getElementById('Rehab-Link-' + $scope.RehabID).click();
                }, 0)

            }
        })
    }
    $scope.setCustomLimit = function () {
        $scope.customLimit = $scope.timelineData.length;
    }

    $scope.getFileIcon = function (extension) {
        return "https://coderthemes.com/highdmin/layouts/assets/images/file_icons/" + extension.replace(/\./g, '') + ".svg";
    };

});

app.controller("TestVideoUploadController", function ($scope, $rootScope, appService, $http) {
    $scope.pageLoad = function () {
        $scope.getTests();
        $scope.loadAllVideos();
    }
    angular.element('#playerSelect').select2({
        ajax: {
            url: $rootScope.path + 'VideoAnalyst/searchPlayers',
            dataType: 'json',
            delay: 250,
            data: function (params) {
                return {
                    search: params.term // search term
                };
            },
            processResults: function (data) {
                return {
                    results: data
                };
            },
            cache: true
        }
    }).on('change', async function (e) {
        $scope.campselect = '';
        $scope.Sessionselect = '';
        $scope.PlayerSelected = e.target.value;
        await getCampsByPlayer($scope.PlayerSelected);
    });

    function getCampsByPlayer(uid) {
        const url = $rootScope.path + 'MedicCouncil/getCampsByPlayer?uid=' + uid;
        appService.getData(url).then(res => {
            $scope.CampName = res.data;
            //return true;
        }).catch(err => {
            console.error($rootScope.path + 'MedicCouncil/getCampsByPlayer', err)
        })
    }
    $scope.onCampNameChange = function () {
        $scope.Sessionselect = '';
        var url = $rootScope.path + 'MedicCouncil/getSessions?campid=' + $scope.campselect + '&UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.Session = res.data;

        })
    }
    $scope.getTests = function () {
        let url = $rootScope.path + 'MedicCouncil/getTestVideoUpload';
        appService.getData(url).then(res => {
            $scope.TestDD = res.data;
        })
    }
    $scope.onTestChange = function () {
        let d = [...$scope.TestDD];
        d = d.filter(i => {
            return i.FormId == $scope.Test;
        })
        $scope.currTest = d[0];
        if ($scope.currTest.Parameters.includes(',')) {
            $scope.ParamDD = $scope.currTest.Parameters.split(',');
        } else {
            $scope.ParamDD = [$scope.currTest.Parameters];
        }
    }
    $scope.onParamChange = function () {
        $scope.ParamsContainGroup = false;
        if ($scope.currTest) {
            $scope.GroupSelectedModal = "";
            $scope.GroupList = [];
            var index = angular.element("select[name='ParamModal'] option:selected").index();
            var Groups = $scope.currTest.GroupName ? $scope.currTest.GroupName : "";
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
        }
    }
    function uploadFileToUrl(progressCB) {
        //if (!$scope.campselect || !$scope.Sessionselect || !$scope.Test || !$scope.Parameter) {
        //    return alertify.error("Mandatory Fields are Empty!!");
        //}
        let videos = document.getElementById("videofile").files;
        if (videos.length === 0) {
            return alertify.error("Please Select Video File");
        }
        var data = new FormData();
        for (let i = 0; i < videos.length; i++) {
            data.append('files', videos[i]);
        }
        data.append('camp', $scope.campselect);
        data.append('session', $scope.Sessionselect);
        data.append('UID', $scope.PlayerSelected);
        data.append('Test', $scope.Test)
        data.append('Param', $scope.Parameter);
        data.append('Group', $scope.Group);
        var url = $rootScope.path + '/MedicCouncil/videoupload';
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            },
            uploadEventHandlers:
            {
                progress: progressCB
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Upload Failed!') {
                $scope.$parent.loaderCss = false;
                $scope.loaderState = false;
                alertify.error('Upload Failed!');
            } else if (response.data == 'File Uploaded Successfully!') {
                $scope.$parent.loaderCss = false;
                alertify.success('File Uploaded Successfully!');
                $scope.campselect = '';
                $scope.Sessionselect = '';
                $scope.Test = '';
                $scope.Parameter = '';
                $scope.Group = '';
                $scope.loaderState = false;
                angular.element("#videofile").val('');
                $scope.loadAllVideos();
            }

        }, function myError(response) {
            return "Error";
            console.log(url + " : ERROR on Post !!!")
        });
    }

    $scope.savevideo = function () {
        let videos = document.getElementById("videofile").files;
        if (!videos.length > 0) return alertify.error('Choose Video File');
        var size = videos[0].size / 1048576;
        if (size > 25) return alertify.error("Video Size Should not Exceed 25MB");
        uploadFileToUrl(function (e) {
            debugger;
            if (e.lengthComputable) {
                var progressBar = (e.loaded / e.total) * 100;
                $scope.loaderState = true;
                //console.log(progressBar);

                //here you will get progress, you can use this to show progress

                var progressval = progressBar.toFixed(1);
                const progress = document.querySelector('.progressa');
                //progress.setAttribute('data-done', progressval)
                progress.style.width = progressval + '%';
                progress.style.opacity = 1;
                var elm = document.getElementsByClassName('progressab')[0];
                elm.style.width = progressval + "%";

                elm.innerText = progressval + "% Done!";

                if (progressval > 90 && progressval <= 100) {
                    elm.style.backgroundColor = 'green';
                } else if (progressval > 50 && progressval < 90) {
                    elm.style.backgroundColor = 'blue';
                } else if (progressval <= 50) {
                    elm.style.backgroundColor = 'red';
                }
                if (progressBar == 100) {
                    // $scope.Closemodal()

                    $scope.$parent.loaderCss = true;
                    $scope.loaderState = false;
                }
            }
        });
    };
    $scope.loadAllVideos = function () {
        let url = $rootScope.path + 'MedicCouncil/getTestVideos';
        appService.getData(url).then(res => {
            $scope.vidDatas = res.data;
        })
    }




    //nowsame
    document.getElementById('VideoPlayernew').addEventListener('loadedmetadata', function (e) {

        if ($scope.txtPlayVIdeos == true && $scope.StartTimeTrim)
            this.currentTime = $scope.StartTimeTrim;

    }, false);
    //nowsame
    document.getElementById('VideoPlayernew').addEventListener('timeupdate', function (e) {

        if ($scope.txtPlayVIdeos == true && $scope.EndTimeTrim != null && (this.currentTime >= $scope.EndTimeTrim)) {
            this.pause();
            $scope.clickNextVideonew();
        }

    }, false);
    document.getElementById('VideoPlayernew').addEventListener('timeupdate', function (e) {
        if ($scope.txtPlayVIdeos == true && (this.currentTime >= $scope.EndTimeTrim) && $scope.videotype != "Library") {

            $scope.clickNextVideonew();
        }

    }, false);
    //same
    $scope.clickNextVideonew = function () {
        angular.element('#VideoNextnew').trigger('click');
    };
    //same
    $scope.VideoNextorPreviousnew = function (type) {

        if (type == "Next") {
            GetNextVideonew();
        }
        else if (type == "Previous") {
            GetPreviousVideonew();
        }
        $scope.NextPrevious = type;
        GetVideoFilenew();
    }

    $scope.CloseVideonew = function () {
        document.querySelector('video').addEventListener('ended', function () {
        }, false);
        var video = null;
        video = document.getElementById("VideoPlayernew");
        video.pause();
        //document.getElementById("videoModalnew").style.display = "none";
        videoModal.hide();
    }
    //same
    function GetNextVideonew() {
        var video_index = $scope.VideoPlayingIndex;
        if (video_index < $scope.PlayingVideolist.length - 1) {
            video_index++;
        }
        else {
            video_index = 0;
        }
        $scope.VideoPlayingIndex = video_index;

    }
    //same
    function GetPreviousVideonew() {
        var video_index = $scope.VideoPlayingIndex;
        if (0 < $scope.VideoPlayingIndex) {
            video_index--;
        }
        else {
            video_index = $scope.PlayingVideolist.length - 1;
        }
        $scope.VideoPlayingIndex = video_index;
    }
    var videoModal = new bootstrap.Modal(document.getElementById('videoModalnew'));
    function GetVideoFilenew() {
        debugger
        $scope.$evalAsync(function () {
            debugger



            var filename = null;

            var di = "";
            if ($scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoName) {

                filename = "https://f000.backblazeb2.com/file/TmsVideos/KSCA_Test_Videos/" + $scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoName;
                $scope.CurrentVideoPlay = $scope.PlayingVideolist[$scope.VideoPlayingIndex];

            }

            document.getElementById("VideoPlayernew").src = null;
            videoModal.show();
            document.getElementById("VideoPlayernew").src = filename;
            $scope.pdfData = true;

            InitializeVideoEvents();
            var video = document.getElementById("VideoPlayernew");
            video.playbackRate = $scope.VideoSpeed;


        });
    }



    $scope.ScorecardPlay = function (id) {

        $scope.videotype = "LoadVideo";
        var LibraryBallvideo = [...$scope.vidDatas];
        var index = LibraryBallvideo.findIndex(function (item, i) {
            return item.Id === id;
        });
        $scope.PlayingVideolist = [];
        $scope.PlayingVideolist = LibraryBallvideo;

        if (LibraryBallvideo.length > 0) {
            $scope.onclickevent = true;
            $scope.VideoPlayingIndex = index;
            GetVideoFilenew();
        }

    }
    function InitializeVideoEvents() {
        var currentZoom = 1.0;
        var StopMove = true;
        var video = document.getElementById("VideoPlayer");
        if (video != undefined && video != null) {
            video.addEventListener("wheel", function (e) {
                // alert('dW')
                if (e.deltaY < 0 && currentZoom < 5.0)
                    currentZoom = currentZoom + 0.25;
                else {
                    if (currentZoom > 1.0)
                        currentZoom = currentZoom - 0.25;
                    else if (currentZoom <= 1.0)
                        currentZoom = 1.0;
                }
                var scaleString = "scale(" + currentZoom + ")";
                $('#VideoPlayer').css("transform", scaleString);
            });
            video.addEventListener('click', enablemove, true);
            function enablemove(e) {
                if (StopMove)
                    StopMove = false;
                else
                    StopMove = true;
            }
            video.addEventListener('mousemove', moveMousePos, true);
            function moveMousePos(e) {
                //  alert('dM')
                if (!StopMove) {
                    //if (document.getElementById("EnableMove").checked) {
                    var xvalue = (e.pageX / $('#VideoPlayer').width()) * 100;
                    var yvalue = (e.pageY / $('#VideoPlayer').height()) * 100;





                    var val = xvalue + "% " + yvalue + "%";
                    $('#VideoPlayer').css("transform-origin", val);
                    $('#VideoPlayer').css("-webkit-transform-origin", val);
                }
            }
        }
    }
    $scope.VideoPlayIndexnew = function (id) {
        $scope.CurrentVideoID = id;

        var data = $scope.PlayingVideolist;
        var index = data.findIndex(function (item, i) {
            return item.Videoid === id;
        });
        $scope.VideoPlayingIndex = index;
        GetVideoFilenew();
    }
})

app.controller("dietPlanController", function ($scope, $rootScope, appService, $http) {

    $scope.pageLoad = function () {
        $scope.planSelected = "0";
    }
    angular.element('#playerSelect').select2({
        width: '100%',
        ajax: {
            url: $rootScope.path + 'VideoAnalyst/searchPlayers',
            dataType: 'json',
            delay: 250,
            data: function (params) {
                return {
                    search: params.term // search term
                };
            },
            processResults: function (data) {
                return {
                    results: data
                };
            },
            cache: true
        }
    }).on('change', async function (e) {
        $scope.PlayerSelected = e.target.value;
        $scope.planSelected = '0';
        //$scope.loadDietPlan();
        const tableBody = document.getElementById('dietPlanTable').getElementsByTagName('tbody')[0];
        tableBody.innerHTML = '';
        $scope.addRow();
        $scope.loadPlans();
    });
    $scope.addRow = function () {
        const table = document.getElementById('dietPlanTable').getElementsByTagName('tbody')[0];
        const newRow = table.insertRow();
        const cellContents = [
            `<input type="time">`,
            `<textarea oninput="autoResize(this)" rows=1></textarea>`,
            `<textarea oninput="autoResize(this)" rows=1></textarea>`,
            `<input type="number" min="0" step="any">`,
            `<input type="number" min="0" step="any">`,
            `<input type="number" min="0" step="any">`,
            `<input type="number" min="0" step="any">`,
            `<textarea oninput="autoResize(this)" rows=1></textarea>`,
            `<button class="btn btn-sm btn-danger" onclick="removeRow(this)"><i class="fa-duotone fa-trash"></i></button>`
        ];

        cellContents.forEach((content, index) => {
            const newCell = newRow.insertCell(index);
            newCell.innerHTML = content;
        });
    }
    $scope.loadPlans = function () {
        let url = $rootScope.path + 'MedicCouncil/getPlans?uid=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.planOptions = res.data;
            //console.log($scope.planOptions);
        })
    }
    $scope.loadDietPlan = function () {
        let url = $rootScope.path + 'MedicCouncil/getDietPlan?uid=' + $scope.PlayerSelected + '&plan=' + $scope.planSelected;
        appService.getData(url).then(res => {
            const tableBody = document.getElementById('dietPlanTable').getElementsByTagName('tbody')[0];
            tableBody.innerHTML = '';
            if (res.data.length > 0) {
                const savedDietPlan = res.data;
                if (savedDietPlan) {
                    savedDietPlan.forEach(rowData => {
                        $scope.addRow();
                        const rows = tableBody.rows;
                        const lastRow = rows[rows.length - 1];
                        lastRow.cells[0].getElementsByTagName('input')[0].value = rowData.timenew;
                        lastRow.cells[1].getElementsByTagName('textarea')[0].value = rowData.meal;
                        lastRow.cells[2].getElementsByTagName('textarea')[0].value = rowData.foodItems;
                        lastRow.cells[3].getElementsByTagName('input')[0].value = rowData.calories;
                        lastRow.cells[4].getElementsByTagName('input')[0].value = rowData.proteins;
                        lastRow.cells[5].getElementsByTagName('input')[0].value = rowData.carbs;
                        lastRow.cells[6].getElementsByTagName('input')[0].value = rowData.fats;
                        lastRow.cells[7].getElementsByTagName('textarea')[0].value = rowData.notes;

                        // Trigger autoResize to adjust height
                        $scope.autoResize(lastRow.cells[1].getElementsByTagName('textarea')[0]);
                        $scope.autoResize(lastRow.cells[2].getElementsByTagName('textarea')[0]);
                        $scope.autoResize(lastRow.cells[7].getElementsByTagName('textarea')[0]);
                    });
                }
            }
            else {
                $scope.addRow();
            }
        })


    }
    $scope.autoResize = function (textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    }
    $scope.saveDietPlan = function () {
        if (!$scope.planSelected) {
            $scope.planSelected = '0';
        }
        let planName;
        if ($scope.planSelected === "0") {
            planName = prompt("Please enter Plan Name");
            if (!planName) {
                return alertify.error("Please specify plan name");
            }
        } else {
            planName = $scope.planSelected
        }
        const table = document.getElementById('dietPlanTable');
        const rows = table.getElementsByTagName('tbody')[0].rows;
        const dietPlan = [];

        for (let i = 0; i < rows.length; i++) {
            const cells = rows[i].cells;
            const row = {
                time: cells[0].getElementsByTagName('input')[0].value,
                meal: cells[1].getElementsByTagName('textarea')[0].value.toString().replaceAll("'", "|"),
                foodItems: cells[2].getElementsByTagName('textarea')[0].value.toString().replaceAll("'", "|"),
                calories: cells[3].getElementsByTagName('input')[0].value,
                proteins: cells[4].getElementsByTagName('input')[0].value,
                carbs: cells[5].getElementsByTagName('input')[0].value,
                fats: cells[6].getElementsByTagName('input')[0].value,
                notes: cells[7].getElementsByTagName('textarea')[0].value.toString().replaceAll("'", "|"),
            };
            dietPlan.push(row);
        }
        let url = $rootScope.path + 'MedicCouncil/PlayerDietInsert';
        let data = new FormData();
        data.append('json', JSON.stringify(dietPlan));
        data.append('uid', $scope.PlayerSelected);
        data.append('plan', planName);
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                alertify.success("Diet Inserted Successful");
                $scope.loadPlans();
            }
            else {
                alertify.error("Error Adding Diet");
            }
        })
        console.log('Diet Plan:', JSON.stringify(dietPlan, null, 2));
    }




})

app.controller("InjuryProneController", function ($scope, $rootScope, appService, $http) {
    $scope.pageLoad = function () {
        $scope.$parent.toggleActiveAdmin = 'MS-INJURYPRONE';
    }
    angular.element('#playerSelect').select2({
        width: '100%',
        ajax: {
            url: $rootScope.path + 'MedicCouncil/fetchInjuredPlayers',
            dataType: 'json',
            delay: 250,
            data: function (params) {
                return {
                    search: params.term // search term
                };
            },
            processResults: function (data) {
                return {
                    results: data
                };
            },
            cache: true
        }
    }).on('change', async function (e) {
        $scope.PlayerSelected = e.target.value;
        $scope.getInjuryStats();
    });

    $scope.getInjuryStats = function () {
        let url = $rootScope.path + 'MedicCouncil/getInjuryProneReport?uid=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.injuryData = res.data;
            if ($scope.InjuryGraph) {
                $scope.InjuryGraph.destroy();
            }
            $scope.plotChart(res.data);
        })
    }
    $scope.plotChart = function (datanew) {
        let dataset = [];
        let labels = [];
        datanew.forEach(r => {
            dataset.push(r.Percentage);
            labels.push(r.Injury);
        })
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'Injury Prone',
                data: dataset,
                fill: false,
                backgroundColor: [
                    'rgba(255, 205, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(201, 203, 207, 0.2)'
                ],
                borderColor: [
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(54, 162, 235)',
                    'rgb(153, 102, 255)',
                    'rgb(201, 203, 207)'
                ],
                borderWidth: 1
            }]
        };
        var canvas = document.getElementById('InjuryChart');
        const config = {
            type: 'bar',
            data,
            options: {
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Injury Prone'
                    },
                },
                scales: {
                    x: {
                        display: true,
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        }
                    }
                }
            },
            plugins: [innerBarText],
        };
        $scope.InjuryGraph = new Chart(canvas, config);
    }
    const innerBarText = {
        id: 'innerBarText',
        afterDatasetsDraw(chart, args, pluginOptions) {
            const { ctx, data, chartArea: { left, right },
                scales: { x, y } } = chart;
            //console.log(data.labels[0])
            ctx.save();
            data.datasets[0].data.forEach((dataPoint, index) => {
                ctx.font = 'bolder 12px sans-serif';
                ctx.fillStyle = 'gray';
                ctx.fillText(`${(dataPoint == null) ? 0 : dataPoint}` + '%', left + 10,
                    y.getPixelForValue(index))
            })

        }
    }
})