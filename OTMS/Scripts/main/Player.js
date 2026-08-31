app.controller("PlayerController", function ($scope, $rootScope, $sessionStorage, appService) {

    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActivePlayer = classA;
        $scope.Gender = localStorage.getItem('Gender');
        $scope.GetCalendarEvents();
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = yyyy + '-' + mm + '-' + dd;
    }
    $scope.PageLoadWorkLoad = function () {

        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.date = url.searchParams.get("d");
        $scope.view = url.searchParams.get("view");
        $scope.PlayerUserid = url.searchParams.get("userid");
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile") && $scope.PlayerUserid !== null) {
            document.getElementsByClassName('app-header')[0].style.display = 'none';
            $scope.getGender($scope.PlayerUserid);
        } else {
            $scope.KSCAUID = $sessionStorage.UID;
            $scope.FullName = $sessionStorage.FullName;
            $scope.getStatus();
            $scope.GetWorkloadStatus();
            var gendercheck = localStorage.getItem('Gender');
            if (gendercheck) {
                $scope.Gender = localStorage.getItem('Gender');
                $scope.ShowGender = true;
            } else {
                $scope.ShowGender = false;
            }
        }
        $scope.SubmitSts = false;
        //$scope.getGender();
        setTimeout(function () {
            document.getElementById('Date').value = $scope.date;
            document.getElementById('DateMen').value = $scope.date;
        }), 0

        //document.getElementById('Rpedesc').classList.add('d-none');
        $scope.RestDay = false;
        $scope.PainRating = [{ id: '0', value: '0' }, { id: '1', value: '1' }, { id: '2', value: '2' }, { id: '3', value: '3' }, { id: '4', value: '4' }, { id: '5', value: '5' }, { id: '6', value: '6' }, { id: '7', value: '7' }, { id: '8', value: '8' }, { id: '9', value: '9' }, { id: '10', value: '10' }];
        $scope.RpeRating = [{ id: '0', value: '0' }, { id: '1', value: '1' }, { id: '2', value: '2' }, { id: '3', value: '3' }, { id: '4', value: '4' }, { id: '5', value: '5' }, { id: '6', value: '6' }, { id: '7', value: '7' }, { id: '8', value: '8' }, { id: '9', value: '9' }, { id: '10', value: '10' }];
        $scope.sessionDetails = [
            { name: 'Batting', selected: false },
            { name: 'Bowling', selected: false },
            { name: 'Fielding/Wicket Keeping', selected: false },
            { name: 'Strength Training', selected: false },
            { name: 'Ground Training', selected: false },
            { name: 'Rehab/Prehab', selected: false },
            { name: 'Practice', selected: false },
            { name: 'Others', selected: false }
        ];
    }
    $scope.selectedSessionDetails = '';

    // Function to update selected session details
    $scope.updateSelectedSessionDetails = function () {
        var selectedItems = $scope.sessionDetails.filter(function (item) {
            return item.selected;
        }).map(function (item) {
            return item.name;
        });

        // Join the selected items as comma-separated string
        $scope.selectedSessionDetails = selectedItems.join(',');
    };
    $scope.GetCalendarEvents = function () {
        let url = $rootScope.path + 'Player/GetCalendarEvents?gender=' + $scope.Gender;
        appService.getData(url).then(res => {
            //console.log(res.data);
            var calendar = [];
            var data = res.data;
            data = data.filter(i => {
                if (i.Autoid) {
                    let arr = { id: i.Autoid, date: i.Date, name: i.Activity, type: i.type, color: i.Color, status: i.Status, Formid: i.Formid };
                    calendar.push(arr);
                }
            })
            angular.element("#calendar-player").evoCalendar({
                calendarEvents: calendar,
                'sidebarDisplayDefault': false
            });
            //angular.element("#calendar").evoCalendar('addCalendarEvent', calendar);
        })
    }
    angular.element('#calendar-player').on('selectEvent', function (event, activeEvent) {
        var date = angular.element('#calendar-player').evoCalendar('getActiveDate');
        date = date.split('/');
        date = date[2] + "-" + date[0] + "-" + date[1];
        console.log(date, activeEvent);
        if (activeEvent.status == "1") {
            window.location.href = $rootScope.path + 'Player/WorkLoadMonitoring?d=' + date + '&view=Report';
            //alertify.success("Activity Already Submitted");
        } else {
            window.location.href = $rootScope.path + 'Player/WorkLoadMonitoring?d=' + date;
        }
    });
    $scope.getStatus = function () {
        var url = '';
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile") && $scope.PlayerUserid !== null) {
            url = $rootScope.path + 'Player/GetStatus?date=' + $scope.date + '&playerUserId=' + $scope.PlayerUserid;
        } else {
            url = $rootScope.path + 'Player/GetStatus?date=' + $scope.date;
        }
        appService.getData(url).then(res => {
            if (res.data.length > 0) {
                var status = res.data[0].SaveStatus;
                if (status == '1') {
                    $scope.SubmitSts = true;
                } else if (status == '0') {
                    $scope.SubmitSts = false;
                }
                if (res.data[0].RestDay && res.data[0].RestDay === true) {
                    $scope.RestDay = true;
                }
                $scope.SorenessLevel = res.data[0].Soreness;
                $scope.Fatigue = res.data[0].Fatigue;
                $scope.Motivation = res.data[0].Motivation;
                $scope.UrineColor = res.data[0].UrineColor;
                $scope.Menstrual = res.data[0].MenstrualData;
                $scope.SleepHours = res.data[0].SleepHours;
                $scope.AchesPains = res.data[0].Ache;
                $scope.AchesPainsScale = res.data[0].AcheDesc;
                $scope.StrengthSession = res.data[0].StrengthRPE;
                $scope.Recovery = res.data[0].Recovery;

                if ($scope.SleepHours || $scope.SleepHours === 0) {
                    $scope.SleepHours = $scope.SleepHours.toString();
                }
                if ($scope.StrengthSession || $scope.StrengthSession === 0) {
                    $scope.StrengthSession = $scope.StrengthSession.toString();
                }
                $scope.StrengthSessionDuration = res.data[0].StrengthTraining;
                $scope.RunningSession = res.data[0].RunningRPE;
                if ($scope.RunningSession || $scope.RunningSession === 0) {
                    $scope.RunningSession = $scope.RunningSession.toString();
                }
                $scope.RunningSessionDuration = res.data[0].RunningTraining;
                $scope.BattingSession = res.data[0].BattingRPE;
                if ($scope.BattingSession || $scope.BattingSession === 0) {
                    $scope.BattingSession = $scope.BattingSession.toString();
                }
                $scope.BattingSessionBalls = res.data[0].BattingBallsPlayed;
                $scope.BattingSessionDuration = res.data[0].BattingTraining;
                $scope.BowlingSession = res.data[0].BowlingRPE;
                if ($scope.BowlingSession || $scope.BowlingSession === 0) {
                    $scope.BowlingSession = $scope.BowlingSession.toString();
                }
                $scope.BowlingSessionBallsMatch = res.data[0].BowlingMatchBalls;
                $scope.BowlingSessionBallsPractice = res.data[0].BowlingPracticeBalls;
                $scope.BowlingSessionDuration = res.data[0].BowlingTraining;
                $scope.FieldingSession = res.data[0].FieldingRPE;
                if ($scope.FieldingSession || $scope.FieldingSession === 0) {
                    $scope.FieldingSession = $scope.FieldingSession.toString();
                }
                $scope.FieldingSessionBalls = res.data[0].FieldingCatches;
                $scope.FieldingSessionDuration = res.data[0].FieldingTraining;
                $scope.FieldingThrowsCollected = res.data[0].FieldingThrows;
                $scope.FieldingBallsFielded = res.data[0].BallsFielded;
            }
        });
    }
    $scope.getGender = function (id) {
        var url = $rootScope.path + 'Player/GetGender?id=' + id;
        appService.getData(url).then(res => {
            if (res.data.length > 0) {
                $scope.KSCAUID = res.data[0].UID;
                $scope.FullName = res.data[0].FULLNAME;
                $scope.Gender = res.data[0].Gender;
                if ($scope.Gender === null) {
                    $scope.ShowGender = true;
                } else {
                    $scope.ShowGender = false;
                }
                $scope.getStatus();
            }
        });
    }
    $scope.PostWorkload = function (sts) {
        if ($scope.Gender === null || $scope.Gender === undefined) {
            return alertify.error("Gender is Not Specified Contact Admin");
        }
        if ($scope.RestDay === false) {
            //if ((($scope.StrengthSession !== 0 && !$scope.StrengthSession) || ($scope.RunningSession !== 0 && !$scope.RunningSession) || ($scope.BattingSession !== 0 && !$scope.BattingSession) || ($scope.BowlingSession !== 0 && !$scope.BowlingSession) || ($scope.FieldingSession !== 0 && !$scope.FieldingSession) || (document.querySelector('input[name="SleepHours"]:checked') !== null))) {
            if ((((document.querySelector('input[name="StrengthSession"]:checked') === null)) || ((document.querySelector('input[name="RunningSession"]:checked') === null)) || ((document.querySelector('input[name="BattingSession"]:checked') === null))
                || ((document.querySelector('input[name="BowlingSession"]:checked') === null)) || ((document.querySelector('input[name="FieldingSession"]:checked') === null))
                || (document.querySelector('input[name="SleepHours"]:checked') === null) || ($scope.RecoveryWomen == "" || $scope.RecoveryWomen == null) )) {
                if (sts == '1') {
                    return alertify.error("Mandatory Fields are Empty");
                }
            }
        } else {
            if (((!$scope.SorenessLevel) || (!$scope.Fatigue) || (!$scope.Motivation) || (document.querySelector('input[name="SleepHours"]:checked') === null) || (!$scope.AchesPains) || (!$scope.UrineColor))) {
                if (sts == '1') {
                    return alertify.error("Mandatory Fields are Empty");
                }
            }
        }

        var url = $rootScope.path + 'Player/PostWorkLoad';
        var data = new FormData();
        data.append('Uid', $scope.KSCAUID);
        data.append('date', document.getElementById('Date').value);
        data.append('Soreness', $scope.SorenessLevel);
        data.append('Fatigue', $scope.Fatigue);
        data.append('Motivation', $scope.Motivation);
        data.append('UrineColor', $scope.UrineColor);
        data.append('Menstrual', $scope.Menstrual);
        data.append('SleepHours', document.querySelector('input[name="SleepHours"]:checked') ? document.querySelector('input[name="SleepHours"]:checked').value : null);
        data.append('AchesPains', $scope.AchesPains);
        data.append('AchesPainsScale', document.querySelector('input[name="AchesPainsScale"]:checked') ? document.querySelector('input[name="AchesPainsScale"]:checked').value : null);
        if ($scope.RestDay === false) {
            data.append('StrengthSession', document.querySelector('input[name="StrengthSession"]:checked') ? document.querySelector('input[name="StrengthSession"]:checked').value : null);
            data.append('StrengthSessionDuration', $scope.StrengthSessionDuration);
            data.append('RunningSession', document.querySelector('input[name="RunningSession"]:checked') ? document.querySelector('input[name="RunningSession"]:checked').value : null);
            data.append('RunningSessionDuration', $scope.RunningSessionDuration);
            data.append('BattingSession', document.querySelector('input[name="BattingSession"]:checked') ? document.querySelector('input[name="BattingSession"]:checked').value : null);
            data.append('BattingSessionBalls', $scope.BattingSessionBalls);
            data.append('BattingSessionDuration', $scope.BattingSessionDuration);
            data.append('BowlingSession', document.querySelector('input[name="BowlingSession"]:checked') ? document.querySelector('input[name="BowlingSession"]:checked').value : null);
            data.append('BowlingSessionBallsMatch', $scope.BowlingSessionBallsMatch);
            data.append('BowlingSessionBallsPractice', $scope.BowlingSessionBallsPractice);
            data.append('BowlingSessionDuration', $scope.BowlingSessionDuration);
            data.append('FieldingSession', document.querySelector('input[name="FieldingSession"]:checked') ? document.querySelector('input[name="FieldingSession"]:checked').value : null);
            data.append('FieldingSessionBalls', $scope.FieldingSessionBalls);
            data.append('FieldingSessionDuration', $scope.FieldingSessionDuration);
            data.append('ThrowsCollected', $scope.FieldingThrowsCollected);
            data.append('BallsFielded', $scope.FieldingBallsFielded);
        } else {
            data.append('StrengthSession', '0');
            data.append('StrengthSessionDuration', '0');
            data.append('RunningSession', '0');
            data.append('RunningSessionDuration', '0');
            data.append('BattingSession', '0');
            data.append('BattingSessionBalls', '0');
            data.append('BattingSessionDuration', '0');
            data.append('BowlingSession', '0');
            data.append('BowlingSessionBallsMatch', '0');
            data.append('BowlingSessionBallsPractice', '0');
            data.append('BowlingSessionDuration', '0');
            data.append('FieldingSession', '0');
            data.append('FieldingSessionBalls', '0');
            data.append('FieldingSessionDuration', '0');
            data.append('ThrowsCollected', '0');
            data.append('BallsFielded', '0');
        }
        data.append('Recovery', $scope.RecoveryWomen);
        data.append('sts', sts);
        data.append('Gender', $scope.Gender);
        data.append('Restday', $scope.RestDay);
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile") && $scope.PlayerUserid !== null) {
            data.append('PlayerUserid', $scope.PlayerUserid);
        }
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                if (sts == '1') {
                    alertify.success('Player Workload Submitted Successfully');
                    $scope.SubmitSts = true;
                    $scope.getStatus();
                } else if (sts == '0') {
                    alertify.success('Player Workload Saved Successfully');
                    $scope.SubmitSts = false;
                }
            } else {
                alertify.error('Error Occurred!');
            }
        });

    }

    $scope.SetValuesToZero = function (desc, i) {
        if (desc === 'STRENGTH' && i === 0) {
            $scope.StrengthSessionDuration = 0;
        }
        else if (desc === 'RUNNING' && i === 0) {
            $scope.RunningSessionDuration = 0;
        }
        else if (desc === 'BATTING' && i === 0) {
            $scope.BattingSessionBalls = 0;
            $scope.BattingSessionDuration = 0;
        }
        else if (desc === 'BOWLING' && i === 0) {
            $scope.BowlingSessionBallsMatch = 0;
            $scope.BowlingSessionBallsPractice = 0;
            $scope.BowlingSessionDuration = 0;
        }
        else if (desc === 'FIELDING' && i === 0) {
            $scope.FieldingSessionBalls = 0;
            $scope.FieldingBallsFielded = 0;
            $scope.FieldingThrowsCollected = 0;
            $scope.FieldingSessionDuration = 0;
        }
    }
    $scope.redirect = function (view) {
        window.location.href = $rootScope.path + 'Player/' + view
    }


    $scope.PostWorkloadMen = function (sts) {
        if ($scope.Gender === null || $scope.Gender === undefined) {
            return alertify.error("Gender is Not Specified Contact Admin");
        }
        if(
            (document.querySelector('input[name="RPESession"]:checked') === null) || (document.querySelector('input[name="Recovery"]:checked') === null) || (document.querySelector('input[name="Matchday"]:checked') === null) ||
            (document.querySelector('input[name="UrineColorMen"]:checked') === null) || (document.querySelector('input[name="InjuryorNigglesname"]:checked') === null) ||
            (document.querySelectorAll('input[name="sessiondetail"]:checked').length === 0)) {
            if (sts == '1') {
                return alertify.error("Mandatory Fields are Empty");
            }
        }

        if ($scope.InjuryorNiggles == '1' && ($scope.InjuryNiggles == "" || $scope.InjuryNiggles == undefined)) {
            return alertify.error("Injury / Niggles Reason Field is Empty");
        }

        var url = $rootScope.path + 'Player/PostWorkLoadMen';
        var data = new FormData();
        data.append('Uid', $scope.KSCAUID);
        data.append('date', document.getElementById('DateMen').value);
        data.append('SessionDetails', $scope.selectedSessionDetails);
        data.append('SessionDuration', $scope.SessionDuration);
        var RPEValue = document.querySelector('input[name="RPESession"]:checked') ? document.querySelector('input[name="RPESession"]:checked').value : null
        data.append('StrengthSession', RPEValue);
        data.append('BattingSessionBalls', $scope.BattingSessionBallsMen);
        data.append('BowlingSessionBallsMatch', $scope.BowlingSessionBallsMatchMen);
        data.append('UrineColor', $scope.UrineColorMen);
        data.append('SleepHours', $scope.SleepDuration);
        data.append('Recovery', $scope.Recovery);
        data.append('InjuryorNiggles', $scope.InjuryorNiggles);
        data.append('InjuryNigglesReason', $scope.InjuryNiggles);
        data.append('Pregameweight', $scope.Pregameweight);
        data.append('Postgameweight', $scope.Postgameweight);
        data.append('Matchday', $scope.Matchday);

        //if ($scope.RestDay === false) {

        //}
        //else {
        //    data.append('StrengthSession', '0');
        //    data.append('BattingSessionBalls', '0');
        //    data.append('BowlingSessionBallsMatch', '0');
        //}

        data.append('sts', sts);
        data.append('Gender', $scope.Gender);
        data.append('Restday', $scope.RestDay);
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile") && $scope.PlayerUserid !== null) {
            data.append('PlayerUserid', $scope.PlayerUserid);
        }
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                if (sts == '1') {
                    alertify.success('Player Workload Submitted Successfully');
                    $scope.SubmitSts = true;
                    $scope.GetWorkloadStatus();
                } else if (sts == '0') {
                    alertify.success('Player Workload Saved Successfully');
                    $scope.SubmitSts = false;
                }
            } else {
                alertify.error('Error Occurred!');
            }
        });

    }


    $scope.GetWorkloadStatus = function () {
        var url = '';
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile") && $scope.PlayerUserid !== null) {
            url = $rootScope.path + 'Player/GetStatusMen?date=' + $scope.date + '&playerUserId=' + $scope.PlayerUserid;
        } else {
            url = $rootScope.path + 'Player/GetStatusMen?date=' + $scope.date;
        }
        appService.getData(url).then(res => {
            if (res.data.length > 0) {
                console.log(res.data);
                var status = res.data[0].SaveStatus;
                if (status == '1') {
                    $scope.SubmitSts = true;
                } else if (status == '0') {
                    $scope.SubmitSts = false;
                }
                if (res.data[0].RestDay && res.data[0].RestDay === true) {
                    $scope.RestDay = true;
                }
                $scope.selectedSessionDetails = res.data[0].SessionDetails.replaceAll(',',', ');
                if ($scope.selectedSessionDetails) {
                    var SplitSessiondetails = $scope.selectedSessionDetails.split(',');
                    SplitSessiondetails.forEach(i => {
                        let checkbox = document.getElementById(`session_${i}`);
                        if (checkbox) {
                            checkbox.checked = true;
                        }
                    });
                }
                $scope.SessionDuration = res.data[0].SessionDuration;
                $scope.UrineColorMen = res.data[0].UrineColor;
                $scope.SleepDuration = res.data[0].SleepHours;
                $scope.RPESessionMen = res.data[0].RPEScale;
                if ($scope.RPESessionMen || $scope.RPESessionMen === 0) {
                    $scope.RPESessionMen = $scope.RPESessionMen.toString();
                }
                $scope.BattingSessionBallsMen = res.data[0].BattingBallsPlayed;
                $scope.BowlingSessionBallsMatchMen = res.data[0].BowlingMatchBalls;
                $scope.Recovery = res.data[0].Recovery;
                $scope.InjuryorNiggles = res.data[0].InjuryorNiggles == false ? "0" : "1";
                $scope.InjuryNiggles = res.data[0].InjuryReason;
                $scope.Pregameweight = res.data[0].PregameWeight;
                $scope.Postgameweight = res.data[0].PostGameWeight;
                $scope.Matchday = res.data[0].Matchday;
            }
        });
    }
});

app.controller('PlayerTestReportController', function ($scope, $rootScope,$sessionStorage,appService) {
    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActivePlayer = classA;
        //$scope.$parent.loaderCss = true;
        $scope.UID = $sessionStorage.UID;
        $scope.Name = $sessionStorage.DisplayName;
        if ($scope.UID) {
            $scope.getPlayerReportTable($scope.UID, '3');
            
        }
        else {
            alertify.error("UID IS NOT SPECIFIED, CONTACT ADMIN");
            //$scope.$parent.loaderCss = false;
        }
    }
    $scope.getPlayerReportTable = function (UID, limit) {
        $scope.$parent.loaderCss = true;
        $scope.limitx = limit;
        document.getElementById('TableDiv').innerHTML = "";
        var url = $rootScope.path + 'Player/getPlayerReportTable?UID=' + UID + '&limit=' + limit;
        appService.getData(url).then(res => {
            $scope.TableCount = res.data;
            $scope.TableParams = [];
            $scope.TableFormColumn = [];
            $scope.TableFormValue = [];
            if (res.data.length > 0) {
                var TableData = res.data;
                for (let i = 0; i < TableData.length; i++) {
                    $scope.campId = TableData[0].CampId;
                    $scope.sessionId = TableData[0].SessionId;
                    var id = TableData[i].TestId;
                    var data = new FormData();
                    data.append('Id', id);
                    data.append('UID', $scope.UID);
                    data.append('Camp', TableData[i].CampId);
                    data.append('Session', TableData[i].SessionId);
                    url = $rootScope.path + 'MedicCouncil/GetTestValues';
                    appService.postAppend(url, data).then(response => {
                        if (response.data[0].length > 0) {
                            $scope.TableParams.push(response.data[0]);
                        }

                        if (response.data[1].length > 0) {
                            $scope.TableFormColumn.push(response.data[1]);
                        }
                        if (response.data[2].length > 0) {
                            $scope.TableFormValue.push(response.data[2]);
                        }
                        GenerateTable(response.data[1], response.data[2], i, response.data[0][0], 'TableDiv');

                    });
                    // function GenerateTable(id);
                }
                $scope.getPlayerDetails($scope.UID)

            } else {
                $scope.$parent.loaderCss = false;
            }
            
        })
    }

    //For Total Number of Column Iteration
    let ColumnLength = 25;
    function GenerateTable(Formcol, Formval, i, params,id) {
        //$scope.$parent.loaderCss = true;
        var Reportcol, ReportColCount = 0;
        //Checking for Report Column Available
        if (params.ReportColumn) {
            var rep = params.ReportColumn;
            Reportcol = [];
            if (rep && rep.includes(',')) {
                Reportcol = rep.split(',');
            } else {
                Reportcol.push(rep);
            }
            ReportColCount = Reportcol.length;
        }

        var parentDiv = document.getElementById(id);
        
        var childDiv = document.createElement('div');
        childDiv.classList.add('col-lg-4')
        //childDiv.classList.add('me-2')
        parentDiv.appendChild(childDiv);
        //Creating Table
        var table = document.createElement('table');
        table.setAttribute('id', 'Table' + i);
        table.classList.add('table');
        table.classList.add('table-bordered');
        table.classList.add('mt-4');
        if (Formcol) {
            //For Header Rows
            var FormHead = document.createElement('tr');
            // FormHead.classList.add('table-primary');
            // FormHead.classList.add('text-center')
            var Heading = document.createElement('th');
            Heading.textContent = params.Formname;
            if (ReportColCount === 0) {
                Heading.colSpan = 2;
            } else {
                Heading.colSpan = 1 + ReportColCount;
            }
            FormHead.appendChild(Heading)
            table.appendChild(FormHead);
            var headerRow = document.createElement('tr');
            //headerRow.classList.add('table-primary');
            var header = document.createElement('th');
            header.innerHTML = "ACTIVITY";
            headerRow.appendChild(header);
            if (ReportColCount === 0) {
                var header2 = document.createElement('th');
                header2.innerHTML = "VALUE";
                headerRow.appendChild(header2);
            } else {
                Reportcol.forEach(r => {
                    var header2 = document.createElement('th');
                    header2.innerHTML = r;
                    headerRow.appendChild(header2);
                })
            }
            var GroupCols = params.GroupName;
            var TotalCols;
            if (params.DerivativeColumns) {
                TotalCols = params.Parameters + ',' + params.DerivativeColumns;
            } else {
                TotalCols = params.Parameters;
            }
            table.appendChild(headerRow);
            //For Table not Conaining Group columns
            for (j = 2; j < ColumnLength; j++) {
                if (ReportColCount === 0) {
                    if (Formcol[0] && (Formcol[0]["Test_Desc_" + j] !== null && Formcol[0]["Test_Desc_" + j] !== undefined)) {
                        var ActivityRow = document.createElement('tr');
                        var ActivityCol = document.createElement('td');
                        ActivityCol.innerHTML = Formcol[0]["Test_Desc_" + j];
                        var ValueCol = document.createElement('td');
                        if (Formval[0]) {
                            ValueCol.innerHTML = Formval[0]["Test_Desc_V" + j];
                        } else {
                            ValueCol.innerHTML = "";
                        }
                        ActivityRow.appendChild(ActivityCol);
                        ActivityRow.appendChild(ValueCol);
                        table.appendChild(ActivityRow);
                    }
                }
            }
            //For Table Containing Merge of Group and Single columns
            if (ReportColCount > 0) {
                if (params.IsGroup) {
                    var Grp = GroupCols.split(',');
                    var Cols = TotalCols.split(',');
                    if (Grp.length === Cols.length) {
                        var count = 2;
                        for (let j = 2; j < Grp.length; j++) {
                            if (Grp[j - 1] == '') {
                                if (Formcol[0] && (Formcol[0]["Test_Desc_" + count] !== null && Formcol[0]["Test_Desc_" + count] !== undefined)) {
                                    var ActivityRow = document.createElement('tr');
                                    var ActivityCol = document.createElement('td');
                                    ActivityCol.innerHTML = Cols[j - 1];
                                    ActivityRow.appendChild(ActivityCol);
                                    var ValueCol = document.createElement('td');
                                    ValueCol.colSpan = ReportColCount;
                                    if (Formval[0]) {
                                        ValueCol.innerHTML = Formval[0]["Test_Desc_V" + count];
                                        count++;
                                    } else {
                                        ValueCol.innerHTML = "";
                                    }
                                    ActivityRow.appendChild(ValueCol);
                                    table.appendChild(ActivityRow);
                                }
                            }
                            else {
                                var ActivityRow = document.createElement('tr');
                                var ActivityCol = document.createElement('td');
                                ActivityCol.innerHTML = Cols[j - 1];
                                ActivityRow.appendChild(ActivityCol);
                                if (Grp[j - 1] !== '' && Cols[j - 1]) {
                                    for (let k = 0; k < ReportColCount; k++) {
                                        var ValueCol = document.createElement('td');

                                        if (Formval[0]) {
                                            ValueCol.innerHTML = Formval[0]["Test_Desc_V" + count];
                                            count++;

                                        } else {
                                            ValueCol.innerHTML = "";
                                        }
                                        ActivityRow.appendChild(ValueCol);
                                    }
                                }
                                table.appendChild(ActivityRow);
                            }

                        }
                    }
                }
            }
        }
        childDiv.appendChild(table);
        //$scope.$parent.loaderCss = false;
    }

    $scope.getPlayerDetails = function (uid) {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + '/MedicCouncil/GetPlayerDetails?uid=' + uid;
        appService.getData(url).then(res => {
            $scope.$parent.loaderCss = false;
            console.log(res.data);
            $scope.PlayerData = res.data[0];
            $scope.gender = res.data[0].Gender;
            $scope.Proficency = res.data[0].BattingShort + ' / ' + res.data[0].BowlingShort + ' / ' + res.data[0].Role;
            $scope.Proficency = $scope.Proficency.replaceAll("null", '-');
            $scope.getPlayerReportTableReport($scope.gender);
        });
    }
    $scope.getPlayerReportTableReport = function (gender) {
        document.getElementById('TableDivReport').innerHTML = "";
        var url = $rootScope.path + 'MedicCouncil/getPlayerReportTable?gender=' + gender;
        appService.getData(url).then(res => {
            $scope.TableParamsReport = [];
            $scope.TableFormColumnReport = [];
            $scope.TableFormValueReport = [];
            if (res.data.length > 0) {
                var TableData = res.data;
                for (let i = 0; i < TableData.length; i++) {
                    var id = TableData[i].TestId;
                    var data = new FormData();
                    data.append('Id', id);
                    data.append('UID', $scope.UID);
                    data.append('Camp', $scope.campId);
                    data.append('Session', $scope.sessionId);
                    url = $rootScope.path + 'MedicCouncil/GetTestValues';
                    appService.postAppend(url, data).then(response => {
                        if (response.data[0].length > 0) {
                            $scope.TableParamsReport.push(response.data[0]);
                        }
                        if (response.data[1].length > 0) {
                            $scope.TableFormColumnReport.push(response.data[1]);
                        }
                        if (response.data[2].length > 0) {
                            $scope.TableFormValueReport.push(response.data[2]);
                        }
                        GenerateTable(response.data[1], response.data[2], i, response.data[0][0],'TableDivReport');

                    });
                    // function GenerateTable(id);
                }
                $scope.$parent.loaderCss = false;
                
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
        window.location.reload();
    }
})

app.controller('CoachAnalysisController', function ($scope, $rootScope, appService) {
    $scope.pageLoad = function () {
        $scope.getSelectData();
        $scope.CurrViewSrc = "";
    }
    $scope.getSelectData = function () {
        var url = $rootScope.path + 'Player/GetCoachForSelect';
        appService.getData(url).then(res => {
            $scope.CoachSelect = res.data;
        })
    }
    $scope.getSummaryData = function () {
        var url = $rootScope.path + 'Player/GetVideoDataByCoach?Coach='+$scope.Coach;
        appService.getData(url).then(res => {
            $scope.SummaryData = res.data;
        })
    }
    $scope.getAnnotations = function (Videoid) {
        $scope.CurrViewSrc = '';
        var url = $rootScope.path + 'Player/GetAnnotations?Coach=' + $scope.Coach + '&VideoId=' + Videoid;
        appService.getData(url).then(res => {
            $scope.GalleryView = res.data;
            $scope.GalleryView.forEach(i => {
                var path = i.Path;
                i.Path = $rootScope.server + path;
            })
            $scope.CurrViewSrc = $scope.GalleryView.length > 0 ? $scope.GalleryView[0].Path:'';
        })
    }
    $scope.setImagePath = function (path) {
        $scope.CurrViewSrc = path;
        document.getElementById("SetImage").src = path;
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
    var myModal = new bootstrap.Modal(document.getElementById('videoModalnew'), {
        keyboard: false
    })
    function GetVideoFilenew() {
        debugger
        $scope.$evalAsync(function () {
            debugger



            var filename = null;

            var di = "";
            if ($scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl) {
                filename = $scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl;
                $scope.CurrentVideoPlay = $scope.PlayingVideolist[$scope.VideoPlayingIndex];
                getComments($scope.CurrentVideoPlay.Videoid)
            }

            document.getElementById("VideoPlayernew").src = null;
            myModal.show()
            //document.getElementById("videoModalnew").style.display = "block";
            document.getElementById("VideoPlayernew").src = filename;
            $scope.pdfData = true;

            InitializeVideoEvents();
            var video = document.getElementById("VideoPlayernew");
            //video.playbackRate = $scope.VideoSpeed;
            $scope.BallTrackvisable = false;

        });
    }

    function getComments(id) {
        let url = $rootScope.path + 'Player/getPlayerVideoComments?id=' + id;
        appService.getData(url).then(res => {
            $scope.playerComments = res.data;
        })
    }

    $scope.ScorecardPlay = function (id) {

        $scope.videotype = "LoadVideo";
        var LibraryBallvideo = [...$scope.SummaryData];
            //LibraryBallvideo = LibraryBallvideo.filter(i => {
            //    i.VideoCategory === $scope.VidCategory;
            //})
            var index = LibraryBallvideo.findIndex(function (item, i) {
                return item.Videoid === id;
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


});

app.controller('DrillsController', function ($scope, $rootScope,appService) {
    $scope.pageLoad = function () {
        $scope.SummaryData = [{
            Videoid: "1",
            VideoUrl: "tms23/Videos/Drills1.mp4",
            DisplayName:"Cricket Drills"
        },
            {
                Videoid: "2",
                VideoUrl: "tms23/Videos/Drills2.mp4",
                DisplayName: "Cover Drive Drill"
            }        ]
    }
    $scope.getSelectData = function () {
        var url = $rootScope.path + 'Player/GetCoachForSelect';
        appService.getData(url).then(res => {
            $scope.CoachSelect = res.data;
        })
    }
    $scope.getSummaryData = function () {
        var url = $rootScope.path + 'Player/GetVideoDataByCoach?Coach=' + $scope.Coach;
        appService.getData(url).then(res => {
            $scope.SummaryData = res.data;
        })
    }
    $scope.getAnnotations = function (Videoid) {
        var url = $rootScope.path + 'Player/GetAnnotations?Coach=' + $scope.Coach + '&VideoId=' + Videoid;
        appService.getData(url).then(res => {
            $scope.GalleryView = res.data;
            $scope.GalleryView.forEach(i => {
                var path = i.Path;
                i.Path = "" + path;
            })
          
        })
    }
    $scope.setImagePath = function (path) {
        $scope.CurrViewSrc = path;
        document.getElementById("SetImage").src = path;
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
        document.getElementById("videoModalnew").style.display = "none";
        //myModal.hide();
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

    function GetVideoFilenew() {
        debugger
        $scope.$evalAsync(function () {
            debugger



            var filename = null;

            var di = "";
            if ($scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl) {

                filename = $scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl;
                $scope.CurrentVideoPlay = $scope.PlayingVideolist[$scope.VideoPlayingIndex];

            }

            document.getElementById("VideoPlayernew").src = null;
            document.getElementById("videoModalnew").style.display = "block";
            document.getElementById("VideoPlayernew").src = filename;
            $scope.pdfData = true;

            InitializeVideoEvents();
            var video = document.getElementById("VideoPlayernew");
            video.playbackRate = $scope.VideoSpeed;
            $scope.BallTrackvisable = false;

        });
    }



    $scope.ScorecardPlay = function (id) {

        $scope.videotype = "LoadVideo";
        var LibraryBallvideo = [...$scope.SummaryData];
        //LibraryBallvideo = LibraryBallvideo.filter(i => {
        //    i.VideoCategory === $scope.VidCategory;
        //})
        var index = LibraryBallvideo.findIndex(function (item, i) {
            return item.Videoid === id;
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


});

app.controller('PlayerProfileController', function ($scope, $rootScope, appService) {
    $scope.PageLoadPlayerProfile = function () {
        $scope.$parent.loaderCss = true;
        $scope.uid = '';
        $scope.formatDD = 'TWODAY';
        $scope.formatDD_profile = 'TWODAY';
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.uid = url.searchParams.get("pid");
        $scope.view = url.searchParams.get("view");
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile")) {
            document.getElementsByClassName('app-header')[0].style.display = 'none';
            $scope.view = 'mobile';
        }
        if ($scope.uid) {
            $scope.getPlayerProfileStats();
            $scope.getPlayerDetails($scope.uid, $scope.formatDD_profile)

        }
    }
    $scope.getPlayerDetails = function (UID, format) {

        var data = new FormData();
        data.append('uid', UID);
        data.append('format', format);
        var url = $rootScope.path + "/Selector/GetPlayerDetailsWIthUID";
        appService.postAppend(url, data).then(res => {
            if ($scope.battingOverallChart) {
                $scope.battingOverallChart.destroy();
            }
            if ($scope.bowlingOverallChart) {
                $scope.bowlingOverallChart.destroy();
            }
            if ($scope.bowlinglast5Chart) {
                $scope.bowlinglast5Chart.destroy();
            }
            if ($scope.battinglast5Chart) {
                $scope.battinglast5Chart.destroy();
            }
            if ($scope.wklast5Chart) {
                $scope.wklast5Chart.destroy();
            }
            if ($scope.wkOverallChart) {
                $scope.wkOverallChart.destroy();
            }
            if (res.status != 200) return alertify.error("Something Went Wrong!");
            $scope.barChartOverallBatting(res.data[0][0]);
            $scope.barChartLast5Batting(res.data[3][0]);
            $scope.barChartOverallBowling(res.data[2][0], res.data[1][0].DESC);
            $scope.barChartLast5Bowling(res.data[5][0], res.data[4][0].DESC);
            $scope.barChartLast5Wk(res.data[6][0]);
            $scope.barChartOverallWk(res.data[7][0]);
            getAvgForObj(res.data[0][0]);
            var OverallRating = (getAvgForObj(res.data[0][0]));
            var last5Rating = (getAvgForObj(res.data[2][0]));
            var WkRating = (getAvgForObj(res.data[6][0]));
            $scope.gauge_Overall(OverallRating, last5Rating, WkRating);
        }).catch(err => {
            $scope.$parent.loaderCss = false;
            console.error(err);
        })
    }
    $scope.changeofFormat = function () {
        $scope.getPlayerDetails($scope.uid, $scope.formatDD_profile)
    }
    $scope.getPlayerProfileStats = function () {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + "Player/GetPlayerProfile?uid=" + $scope.uid + "&format=" + $scope.formatDD;
        appService.getData(url).then(res => {
            $scope.$parent.loaderCss = false;
            if (res.data) {
                if ($scope.PositionChart) {
                    $scope.PositionChart.destroy();
                }
                if ($scope.BatDismissalChart) {
                    $scope.BatDismissalChart.destroy();
                }
                if ($scope.BowlDismissalChart) {
                    $scope.BowlDismissalChart.destroy();
                }
                if ($scope.RHBVsLHBChart) {
                    $scope.RHBVsLHBChart.destroy();
                }
                if ($scope.BowlingSugessionChart) {
                    $scope.BowlingSugessionChart.destroy();
                }
                if ($scope.BattingSugessionChart) {
                    $scope.BattingSugessionChart.destroy();
                }
                $scope.basicDetailsPlayer = res.data.profile[0];
                $scope.EvaluationStats = res.data.testing1_[0];
                $scope.bestBattingPerformance = res.data.batting;
                $scope.bestBowlingPerformance = res.data.bowling;
                $scope.statsOverall = res.data.statoveraall;
                $scope.statsInWins = res.data.statswin;
                $scope.PositionWise = res.data.Positionwise;
                $scope.positionBatting(res.data.Positionwise);
                $scope.BatDismissal = res.data.BatDismissal;
                $scope.Chart_BatDismissals(res.data.BatDismissal);
                $scope.RhbvsLhb = res.data.RHBvsLHB;
                $scope.Chart_RhbvsLhb(res.data.RHBvsLHB);
                $scope.BowlDismissal = res.data.BowlDismissal;
                $scope.Chart_BowlDismissals(res.data.BowlDismissal)
                $scope.BattingStats = res.data.BatStat;
                $scope.BowlingStats = res.data.BowlStat;
                $scope.BattingSuggestionPie = res.data.testing2_;
                $scope.Chart_BattingSuggestionPie($scope.BattingSuggestionPie);
                $scope.BowlingSuggestionPie = res.data.testing3_;
                $scope.Chart_BowlingSuggestionPie($scope.BowlingSuggestionPie);
            }
        }).catch(err => {
            $scope.$parent.loaderCss = false;
            console.error(err);
        })
    }
    $scope.Chart_BattingSuggestionPie = function (dataset) {
        var bowltype = [];
        var wkt = [];
        dataset.forEach(i => {
            if (i.Count) {
                bowltype.push(i.Batting);
                wkt.push(i.Count);
            }
        });
        const data = {
            labels: bowltype,
            datasets: [
                {
                    label: 'Suggestions',
                    data: wkt,
                }
            ]
        };
        const config = {
            type: 'pie',
            data: data,
            options: {
                responsive: true,
                plugins: {

                    legend: {
                        position: 'top',
                    },
                    labels: {

                        render: function (args) {
                            return args.value;
                        },
                        fontColor: '#fff',
                    },
                    title: {
                        display: true,
                        text: 'BATTING ORDER SUGGESTION'
                    }
                }
            },
        };
        var canvas = document.getElementById('pieChart-BattingSugession');

        $scope.BattingSugessionChart = new Chart(canvas, config);
    }
    $scope.Chart_BowlingSuggestionPie = function (dataset) {
        var bowltype = [];
        var wkt = [];
        dataset.forEach(i => {
            if (i.Count) {
                bowltype.push(i.Batting);
                wkt.push(i.Count);
            }
        });
        const data = {
            labels: bowltype,
            datasets: [
                {
                    label: 'Suggestions',
                    data: wkt,
                }
            ]
        };
        const config = {
            type: 'pie',
            data: data,
            options: {
                responsive: true,
                plugins: {

                    legend: {
                        position: 'top',
                    },
                    labels: {

                        render: function (args) {
                            return args.value;
                        },
                        fontColor: '#fff',
                    },
                    title: {
                        display: true,
                        text: 'BOWLING TYPE SUGGESTION'
                    }
                }
            },
        };
        var canvas = document.getElementById('pieChart-BowlingSugession');

        $scope.BowlingSugessionChart = new Chart(canvas, config);
    }
    function getAvgForObj(data) {
        var arr = Object.values(data);
        var val = 0;
        arr.forEach(i => {
            if (i) {
                val += parseFloat(i);
            }
        })
        var avg = val / arr.length;
        //console.log(avg);
        return avg
    }
    $scope.barChartOverallBatting = function (datanew) {
        const dataset = [datanew.TEMPERAMENT, datanew.HANDLE_PRESSURE, datanew.FITNESS, datanew.RUNNING_BTW, datanew.FIELDING];
        const labels = ['Temperament', 'Pressure Handling', 'Fitness', 'Running', 'Fielding'];
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'OVAERALL',
                data: dataset,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-overallBatting');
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
                        text: 'OVERALL'
                    },
                },
                scales: {
                    x: {
                        min: 0,
                        max: 5,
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
        $scope.battingOverallChart = new Chart(canvas, config);
    }
    $scope.barChartOverallBowling = function (datanew, desc) {
        var labels;
        var data_1;
        if (desc == 'PACE') {
            labels = ['Swing', 'Temperament', 'Accuracy', 'Fitness', 'Fielding'];
            data_1 = [datanew.SWING_THE_BALL, datanew.TEMPERAMENT, datanew.ACCURACY, datanew.FITNESS, datanew.FIELDING]
        } else {
            labels = ['Spin', 'Temperament', 'Accuracy', 'Fitness', 'Fielding'];
            data_1 = [datanew.SPIN_THE_BALL, datanew.TEMPERAMENT, datanew.ACCURACY, datanew.FITNESS, datanew.FIELDING]
        }
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'OVERALL',
                data: data_1,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-overallBowling');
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
                        text: 'OVERALL'
                    },
                },
                scales: {
                    x: {
                        min: 0,
                        max: 5,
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
        $scope.bowlingOverallChart = new Chart(canvas, config);
    }
    $scope.barChartLast5Batting = function (datanew) {
        const dataset = [datanew.TEMPERAMENT, datanew.HANDLE_PRESSURE, datanew.FITNESS, datanew.RUNNING_BTW, datanew.FIELDING];
        const labels = ['Temperament', 'Pressure Handling', 'Fitness', 'Running', 'Fielding'];
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'LAST 5 MATCHES',
                data: dataset,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-Last5Batting');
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
                        text: 'LAST 5 MATCHES'
                    },
                },


                scales: {
                    x: {
                        min: 0,
                        max: 5,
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
        $scope.battinglast5Chart = new Chart(canvas, config);
    }
    $scope.barChartLast5Bowling = function (datanew, desc) {
        var labels;
        var data_1;
        if (desc == 'PACE') {
            labels = ['Swing', 'Temperament', 'Accuracy', 'Fitness', 'Fielding'];
            data_1 = [datanew.SWING_THE_BALL, datanew.TEMPERAMENT, datanew.ACCURACY, datanew.FITNESS, datanew.FIELDING]
        } else {
            labels = ['Spin', 'Temperament', 'Accuracy', 'Fitness', 'Fielding'];
            data_1 = [datanew.SPIN_THE_BALL, datanew.TEMPERAMENT, datanew.ACCURACY, datanew.FITNESS, datanew.FIELDING]
        }
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'LAST 5 MATCHES',
                data: data_1,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-Last5Bowling');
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
                        text: 'LAST 5 MATCHES'
                    },
                },
                scales: {
                    x: {
                        min: 0,
                        max: 5,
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
        $scope.bowlinglast5Chart = new Chart(canvas, config);
    }
    $scope.barChartLast5Wk = function (datanew) {
        const dataset = [datanew.ABILITY, datanew.CONCENTRATION, datanew.FAST_BOWLER_TECHNIQUE, datanew.FITNESS, datanew.SPINNER_TECHNIQUE];
        const labels = ['Ability', 'Concentration', 'Fast Bowler Technique', 'Fitness', 'Spinner Technique'];
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'LAST 5 MATCHES',
                data: dataset,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-Last5Wk');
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
                        text: 'LAST 5 MATCHES'
                    },
                },


                scales: {
                    x: {
                        min: 0,
                        max: 5,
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
        $scope.wklast5Chart = new Chart(canvas, config);
    }
    $scope.barChartOverallWk = function (datanew) {
        const dataset = [datanew.ABILITY, datanew.CONCENTRATION, datanew.FAST_BOWLER_TECHNIQUE, datanew.FITNESS, datanew.SPINNER_TECHNIQUE];
        const labels = ['Ability', 'Concentration', 'Fast Bowler Technique', 'Fitness', 'Spinner Technique'];
        const data = {
            labels: labels,
            datasets: [{
                axis: 'y',
                label: 'OVAERALL',
                data: dataset,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-overallWk');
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
                        text: 'OVERALL'
                    },
                },
                scales: {
                    x: {
                        min: 0,
                        max: 5,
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
        $scope.wkOverallChart = new Chart(canvas, config);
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
                ctx.fillText(`${(dataPoint == null) ? 0 : dataPoint}`, left + 10,
                    y.getPixelForValue(index))
            })

        }
    }
    $scope.gauge_Overall = function (rt1, rt2, rt3) {
        var opts = {
            lines: 12,
            angle: 0,
            lineWidth: 0.44,
            pointer: {
                length: 0.4,
                strokeWidth: 0.035,
                color: '#000000'
            },
            limitMax: 'false',
            percentColors: [[0.0, "#a9d70b"], [0.50, "#f9c802"], [1.0, "#ff0000"]], // !!!!
            strokeColor: '#E0E0E0',
            generateGradient: true,
            staticZones: [
                { strokeStyle: "rgb(255,0,0)", min: 0, max: 20.9 }, // Red from 100 to 130
                { strokeStyle: "rgb(189, 69, 22)", min: 21, max: 40.9 }, // Yellow
                { strokeStyle: "rgb(126,135,43)", min: 41, max: 60.9 }, // Green
                { strokeStyle: "rgb(70, 194, 62)", min: 61, max: 80.9 }, // Yellow
                { strokeStyle: "rgb(12,255,81)", min: 81, max: 100 }  // Red
            ],
            staticLabels: {
                font: "10px sans-serif",  // Specifies font
                labels: [0, 20, 40, 60, 80, 100],  // Print labels at these values
                color: "#000000",  // Optional: Label text color
                fractionDigits: 0  // Optional: Numerical precision. 0=round off.
            }
        };
        $scope.gauge1value = (rt1 * 20).toFixed(1);
        $scope.gauge2value = (rt2 * 20).toFixed(1);
        $scope.gauge3value = (rt3 * 20).toFixed(1);
        if ($scope.gauge1value >= 91 && $scope.gauge1value <= 100) {
            $scope.gauge1Rating = "A+";
        } else if ($scope.gauge1value >= 86 && $scope.gauge1value <= 90.9) {
            $scope.gauge1Rating = "A";
        }
        else if ($scope.gauge1value >= 81 && $scope.gauge1value <= 85.9) {
            $scope.gauge1Rating = "B+";
        }
        else if ($scope.gauge1value >= 75 && $scope.gauge1value <= 80.9) {
            $scope.gauge1Rating = "B";
        }
        else {
            $scope.gauge1Rating = "-";
        }

        if ($scope.gauge2value >= 90 && $scope.gauge2value <= 100) {

            $scope.gauge2Rating = "A+";
        } else if ($scope.gauge2value >= 86 && $scope.gauge2value <= 90.9) {

            $scope.gauge2Rating = "A";
        }
        else if ($scope.gauge2value >= 81 && $scope.gauge2value <= 85.9) {
            $scope.gauge2Rating = "B+";
        }
        else if ($scope.gauge2value >= 75 && $scope.gauge2value <= 80.9) {
            $scope.gauge2Rating = "B";
        }
        else {
            $scope.gauge2Rating = "-";
        }
        if ($scope.gauge3value >= 90 && $scope.gauge3value <= 100) {

            $scope.gauge3Rating = "A+";
        } else if ($scope.gauge3value >= 86 && $scope.gauge3value <= 90.9) {

            $scope.gauge3Rating = "A";
        }
        else if ($scope.gauge3value >= 81 && $scope.gauge3value <= 85.9) {
            $scope.gauge3Rating = "B+";
        }
        else if ($scope.gauge3value >= 75 && $scope.gauge3value <= 80.9) {
            $scope.gauge3Rating = "B";
        }
        else {
            $scope.gauge3Rating = "-";
        }
        var target = document.getElementById('Gauge-overall');
        var gauge = new Gauge(target).setOptions(opts);
        gauge.maxValue = 100;
        gauge.animationSpeed = 32;
        gauge.set($scope.gauge1value);
        var target2 = document.getElementById('Gauge-last5');
        var gauge2 = new Gauge(target2).setOptions(opts);
        gauge2.maxValue = 100;
        gauge2.animationSpeed = 32;
        gauge2.set($scope.gauge2value);
        var target3 = document.getElementById('Gauge-last5Wk');
        var gauge3 = new Gauge(target3).setOptions(opts);
        gauge3.maxValue = 100;
        gauge3.animationSpeed = 32;
        gauge3.set($scope.gauge3value);

    }
    $scope.positionBatting = function (datanew) {
        var battingPosition = [];
        var runs = [];
        datanew.forEach(i => {
            battingPosition.push(i.BattingOrder);
            runs.push(i.Runs);
        })
        const data = {
            labels: battingPosition,
            datasets: [{
                axis: 'y',
                label: 'RUNS',
                data: runs,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-PositionBatting');
        const config = {
            type: 'bar',
            data,
            options: {
                responsive: true,
                legend: {
                    display: false
                },
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'BATTING ORDER'
                    }
                },
                scales: {
                    x: {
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
        };
        $scope.PositionChart = new Chart(canvas, config);
    }
    $scope.Chart_RhbvsLhb = function (datanew) {
        var battingstyle = [];
        var wickets = [];
        datanew.forEach(i => {
            battingstyle.push(i.BattingStyle);
            wickets.push(i.Runs);
        })
        const data = {
            labels: battingstyle,
            datasets: [{
                axis: 'y',
                label: 'RUNS',
                data: wickets,
                //data: [65, 59, 80, 81, 56, 55, 40],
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
        var canvas = document.getElementById('barChart-RHBLHBBowling');
        const config = {
            type: 'bar',
            data,
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    //title: {
                    //    display: true,
                    //    text: ''
                    //}
                },
                scales: {
                    x: {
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
        };
        $scope.RHBVsLHBChart = new Chart(canvas, config);
    }
    $scope.Chart_BatDismissals = function (dataset) {
        var bowltype = [];
        var wkt = [];
        dataset.forEach(i => {
            bowltype.push(i.BowlingType);
            wkt.push(i.Wkts);
        });
        const data = {
            labels: bowltype,
            datasets: [
                {
                    label: 'Dismissal',
                    data: wkt,
                }
            ]
        };
        const config = {
            type: 'pie',
            data: data,
            options: {
                responsive: true,
                plugins: {
                    labels: {

                        render: function (args) {
                            return args.value;
                        },
                        fontColor: '#fff',
                    },
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Batsman Dismissals'
                    }
                }
            },
        };
        var canvas = document.getElementById('pieChart-batwkt');

        $scope.BatDismissalChart = new Chart(canvas, config);
    }
    $scope.Chart_BowlDismissals = function (dataset) {
        var bowltype = [];
        var wkt = [];
        dataset.forEach(i => {
            if (i.WKTS) {
                bowltype.push(i.DismissalType);
                wkt.push(i.WKTS);
            }
        });
        const data = {
            labels: bowltype,
            datasets: [
                {
                    label: 'Dismissal',
                    data: wkt,
                }
            ]
        };
        const config = {
            type: 'pie',
            data: data,
            options: {
                responsive: true,
                plugins: {

                    legend: {
                        position: 'top',
                    },
                    labels: {

                        render: function (args) {
                            return args.value;
                        },
                        fontColor: '#fff',
                    },
                    title: {
                        display: true,
                        text: 'DISMISSAL TYPE'
                    }
                }
            },
        };
        var canvas = document.getElementById('pieChart-bowlDismissal');

        $scope.BowlDismissalChart = new Chart(canvas, config);
    }
    $scope.exportPlayerReport = function (name) {
        $('#Report_Batting_img').html('');
        $('#Report_Bowling_img').html('');
        $('#Report_Wk_img').html('');
        convertAndAppendCanvases('Report_Batting_img', ['barChart-overallBatting', 'barChart-Last5Batting', 'Gauge-overall']);
        convertAndAppendCanvases('Report_Bowling_img', ['barChart-overallBowling', 'barChart-Last5Bowling', 'Gauge-last5']);
        convertAndAppendCanvases('Report_Wk_img', ['barChart-overallWk', 'barChart-Last5Wk', 'Gauge-last5Wk']);
        $scope.printPdf('PlayerReport', { header: `${name.toUpperCase()}'S REPORT` })
    }
    // Function to convert a canvas to an image
    function convertCanvasToImage(canvas) {
        var image = new Image();
        image.src = canvas.toDataURL("image/png");
        return image;
    }

    function convertAndAppendCanvases(containerId, canvasIds) {
        var container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found.');
            return;
        }

        canvasIds.forEach(function (canvasId) {
            var canvas = document.getElementById(canvasId);
            if (canvas) {
                var image = convertCanvasToImage(canvas);
                container.appendChild(image);
            } else {
                console.error('Canvas not found:', canvasId);
            }
        });
    }

    /* 
    //FOR EXPORT DIV TO IMAGE WHEN DIV IS HIDDEN (HTML2Canvas.js)

    function exportDivAsImage(divToExport, targetContainer) {
        // Temporarily change the position to "fixed" and move it off-screen
        divToExport.style.position = 'fixed';
        divToExport.style.left = '-9999px';
        divToExport.style.display = 'block'; // Make it temporarily visible

        html2canvas(divToExport).then(function (canvas) {
            var imgData = canvas.toDataURL('image/png');

            var img = new Image();
            img.src = imgData;

            // Append the image to the specified container div
            targetContainer.appendChild(img);

            // Reset the styles after capturing the image
            divToExport.style.position = '';
            divToExport.style.left = '';
            divToExport.style.display = 'none'; // Hide it again
        });
    }

    */
})
