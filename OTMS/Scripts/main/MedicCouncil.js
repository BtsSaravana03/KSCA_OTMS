app.controller("WellnessReportController", function ($scope, $rootScope, $http, $linq, $sessionStorage, $timeout, appService, $window) {

    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = yyyy + '-' + mm + '-' + dd;
        $scope.getSummary();

        $timeout(function () {
            var elem = document.getElementById("todayDate");
            elem.value = $scope.todayDate;
            $scope.GetDailyStatus()
        }, 0)
        $scope.CurrView = "TABLE";
        $scope.Visible = "TODAY";
    }

    $http({
        method: "GET",
        url: $rootScope.path + "/MedicCouncil/GetAgeCategory"
    }).then(function mySuccess(response) {
        $scope.AgecategoryMaster = response.data;
    }, function myError(response) {
        console.log("ERROR!!!")
    });

    $scope.PageLoadPlayer = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        $scope.CurrView = 'TABLE';
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.id = url.searchParams.get("id");
        $scope.player = url.searchParams.get("p");
        //$scope.getSummaryPlayer($scope.id);
        $scope.getMonths($scope.id);
        $scope.isSummary = true;
        $scope.getAgeGender($scope.id);
        $scope.listReference = [];
        $scope.listMaster = [];
    }

    $scope.GetDailyStatus = function () {
        var date = document.getElementById('todayDate').value;
        if (date == '') {
            return alertify.error("PLEASE SELECT DATE");
        }
        let url = $rootScope.path + 'MedicCouncil/GetDailyStatus?date=' + date;
        appService.getData(url).then(res => {
            //console.log(res.data)
            $scope.DailyStatus = res.data;
        })
    }
    $scope.getSummary = function () {
        $scope.$parent.loaderCss = true;
        var fromDate = document.getElementById('fromDate').value;
        var toDate = document.getElementById('toDate').value;
        var url = $rootScope.path + `MedicCouncil/GetWellnessSummary?fromdate=${fromDate ? fromDate : ''}&toDate=${toDate ? toDate : ''}`;
        appService.getData(url).then(res => {

            $scope.summarydata = [...res.data.Table[0]];
            $scope.summarydatafull = [...res.data.Table[1]];
            $scope.summarydatadaily = [...res.data.Table[2]];

            $scope.Summary = res.data.Table[0];
            $scope.SummaryFull = res.data.Table[1];
            $scope.SummaryDaily = res.data.Table[2];
            $timeout(function () {
                $scope.calculateTotals();
            }, 0)

            //var keys = [];
            //if ($scope.SummaryFull.length > 0) {
            //    Object.keys($scope.SummaryFull[0]).forEach(function (key) {
            //        if (keys.indexOf(key) == -1) {
            //            keys.push(key);
            //        }
            //    });
            //}
            //var thead = document.getElementById('TableHaed');
            //thead.innerHTML = '';
            //var rows = document.createElement('tr');
            //keys.forEach(r => {
            //    if (r === 'UID' || r === 'Userid') {

            //    }
            //    else {
            //        var column = document.createElement('th');
            //        column.textContent = r;
            //        rows.appendChild(column);
            //    }
            //});
            //thead.appendChild(rows);
            $scope.MaxWeek = parseInt(res.data.MaxWeek);
            var label = [];
            var dataset = [];
            $scope.SummaryFull.forEach(j => {
                label.push(j.PlayerName);
            })

            //for (let i = 0; i < $scope.MaxWeek; i++) {

            //    var Week = [];
            //    $scope.SummaryFull.forEach(j => {

            //        Week.push(j["Week " + parseInt(i + 1) + " Total"]);
            //    })
            //    var randomColor = Math.floor(Math.random() * 16777215).toString(16);
            //    dataset.push({
            //        label: "Week " + parseInt(i + 1),
            //        borderWidth: 1,
            //        backgroundColor: "#" + randomColor,
            //        borderColor: "#" + randomColor,
            //        data: Week
            //    })
            //}

            var Week = [];
            $scope.SummaryFull.forEach(j => {

                Week.push(j.WeekLoad);
            })
            var randomColor = Math.floor(Math.random() * 16777215).toString(16);

            dataset.push({
                label: "Weekload",
                borderWidth: 1,
                backgroundColor: "#" + randomColor,
                borderColor: "#" + randomColor,
                data: Week
            });

            var Week1Data = [];
            var Week2Data = [];
            var WeekData = [{
                label: "Previous Week",
                borderWidth: 1,
                backgroundColor: "#2B2A4C",
                borderColor: "#2B2A4C",
                data: Week1Data
            },
            {
                label: "This Week",
                borderWidth: 1,
                backgroundColor: "#B31312",
                borderColor: "#B31312",
                data: Week2Data
            }]
            var WeekDataLabel = []
            for (let i = 0; i < $scope.Summary.length; i++) {
                WeekDataLabel.push($scope.Summary[i].PlayerName);
                var randomColor = Math.floor(Math.random() * 16777215).toString(16);
                Week1Data.push($scope.Summary[i].WeekLoad_1)
                Week2Data.push($scope.Summary[i].WeekLoad_2)

            }

            $scope.SetGraph(label, dataset);
            $scope.SetGraphWeekly(WeekDataLabel, WeekData);
            $scope.$parent.loaderCss = false;
        });
    }

    $scope.SetGraph = function (label, dataset) {
        //console.log(label,dataset);
        var barChartData = {
            labels: label,
            datasets: dataset
        };

        var chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
                position: "top"
            },
            title: {
                display: true,
                text: "Workload  Report"
            },
        }

        $('#Graph').remove(); // this is my <canvas> element
        $('#Graph-Container').append('<canvas id="Graph"><canvas>');
        var ctx = document.getElementById("Graph").getContext("2d");
        window.myBar = new Chart(ctx, {
            type: "bar",
            data: barChartData,
            options: chartOptions
        });
        const containerBody = document.querySelector('.box-container-all');
        const totalLabels = barChartData.labels.length;
        if (totalLabels > 10) {
            const newWidth = 1000 + ((totalLabels - 10) * 100);
            containerBody.style.width = `${newWidth}px`;
        }
    }
    $scope.SetGraphWeekly = function (label, dataset) {
        //console.log(label, dataset);
        var barChartData = {
            labels: label,
            datasets: dataset
        };

        var chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
                position: "top"
            },
            title: {
                display: true,
                text: "Workload Report"
            },
        }

        $('#Graph-Weekly').remove(); // this is my <canvas> element
        $('#Graph-Weekly-Container').append('<canvas id="Graph-Weekly"><canvas>');
        var ctx = document.getElementById("Graph-Weekly").getContext("2d");
        window.myBar = new Chart(ctx, {
            type: "bar",
            data: barChartData,
            options: chartOptions
        });
    }

    $scope.getSummaryPlayer = function (id) {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + 'MedicCouncil/GetWellnessSummaryPlayer?UserId=' + $scope.id //+ '&year=' + $scope.SelectedMonth;
        appService.getData(url).then(res => {
            $scope.SummaryPlayer = res.data;
            //console.log(res.data);
            $scope.SummaryPlayer.forEach((r, i) => {
                if (i === 0) {
                    $scope.PreviousAcute = r.DailyLoad ? r.DailyLoad : 0;
                    $scope.PreviousChronic = r.DailyLoad ? r.DailyLoad : 0;
                    r.ewmaAcute = $scope.PreviousAcute;
                    r.ewmaChronic = $scope.PreviousChronic;
                    r.acwr = isFinite((parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic))) ? (parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic)).toFixed(2) : '-';
                } else {
                    r.ewmaAcute = isFinite(((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (7 + 1))) + ((1 - (2 / (7 + 1))) * parseInt($scope.PreviousAcute)))) ? ((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (7 + 1))) + ((1 - (2 / (7 + 1))) * parseInt($scope.PreviousAcute))).toFixed(2) : '-';
                    $scope.PreviousAcute = r.ewmaAcute;
                    r.ewmaChronic = isFinite(((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (28 + 1))) + ((1 - (2 / (28 + 1))) * parseInt($scope.PreviousChronic)))) ? ((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (28 + 1))) + ((1 - (2 / (28 + 1))) * parseInt($scope.PreviousChronic))).toFixed(2) : '-';
                    $scope.PreviousChronic = r.ewmaChronic;
                    r.acwr = isFinite((parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic))) ? (parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic)).toFixed(2) : '-';
                }
            });
            $scope.$parent.loaderCss = false;
            $scope.onMonthChange()
            //$scope.maxWeekCount = res.data[0].TotalWeek;
            //$scope.currWeek = res.data[0].TotalWeek;
            //$scope.setCurrWeek(parseInt(res.data[0].TotalWeek) - 1);
            //$scope.Gender = res.data[0].Gender;
            //$scope.SetGraphWeeklyByPlayer();

        });
    }

    $scope.SetGraphWeeklyByPlayer = function () {
        var label = [];
        var Week = [];
        for (let i = 0; i < $scope.SummaryPlayerFiltered.length; i++) {
            if ($scope.SummaryPlayerFiltered[i].WeekNo == $scope.currWeek) {
                label.push($scope.SummaryPlayerFiltered[i].date);

                $scope.SummaryPlayerFiltered.forEach(j => {
                    if (j.date == $scope.SummaryPlayerFiltered[i].date) {
                        Week.push(j.DailyLoad);
                    }

                })
            }
        }
        const data = {
            labels: label,
            datasets: [{
                label: 'Load',
                data: Week,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 205, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(201, 203, 207, 0.2)'
                ],
                borderColor: [
                    'rgb(255, 99, 132)',
                    'rgb(255, 159, 64)',
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(54, 162, 235)',
                    'rgb(153, 102, 255)',
                    'rgb(201, 203, 207)'
                ],
                borderWidth: 1
            }]
        }
        var chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
                display: false,
                position: "top"
            },
            title: {
                display: true,
                text: "Workload Report"
            },
            scales: {
                xAxes: [{
                    barPercentage: 0.3
                }],
                yAxes: [{
                    ticks: {
                        beginAtZero: true
                    }
                }]
            }
        }

        angular.element('#Graph-Weekly').remove(); // this is my <canvas> element
        angular.element('#Graph-Weekly-Container').append('<canvas id="Graph-Weekly"><canvas>');
        var ctx = document.getElementById("Graph-Weekly").getContext("2d");
        window.myBar = new Chart(ctx, {
            type: "bar",
            data: data,
            options: chartOptions
        });

    }

    $scope.getNumber = function (num) {
        return new Array(num);
    }
    function reset() {
        $scope.StrengthRPEOverall = 0;
        $scope.StrengthTrainingOverall = 0;
        $scope.StrengthTotalOverall = 0;
        $scope.RunningRPETotalOverall = 0;
        $scope.RunningTrainingOverall = 0;
        $scope.RunningTotalOverall = 0;
        $scope.BattingRPEOverall = 0;
        $scope.BattingBallsPlayedOverall = 0;
        $scope.BattingTrainingOverall = 0;
        $scope.BattingTotalOverall = 0;
        $scope.BowlingRPEOverall = 0;
        $scope.BowlingMatchBallsOverall = 0;
        $scope.BowlingPracticeBallsOverall = 0;
        $scope.BowlingTrainingOverall = 0;
        $scope.BowlingTotalOverall = 0;
        $scope.FieldingRPEOverall = 0;
        $scope.FieldingCatchesOverall = 0;
        $scope.FieldingThrowsOverall = 0;
        $scope.BallsFieldedOverall = 0;
        $scope.FieldingTrainingOverall = 0;
        $scope.FieldingTotalOverall = 0;
        $scope.DailyLoadOverall = 0;
        $scope.ewmaAcuteOverall = 0;
        $scope.ewmaChronicOverall = 0;
        $scope.acwrOverall = 0;
        $scope.WeeklyLoadOverall = 0;
        $scope.WeeklyLoadAvgOverall = 0;
        $scope.YearlyLoadOverall = 0;
    }
    $scope.setCurrWeek = function (i) {
        reset()
        $scope.currWeek = parseInt(i) + 1
        var week = parseInt(i) + 1;
        var data = [...$scope.SummaryPlayerFiltered];
        data = data.filter(function (r) {
            return r.WeekNo === week;
        })
        data.forEach(i => {
            $scope.StrengthRPEOverall += i.StrengthRPE;
            $scope.StrengthTrainingOverall += i.StrengthTraining;
            $scope.StrengthTotalOverall += i.StrengthTotal;
            $scope.RunningRPETotalOverall += i.RunningRPE;
            $scope.RunningTrainingOverall += i.RunningTraining;
            $scope.RunningTotalOverall += i.RunningTotal;
            $scope.BattingRPEOverall += i.BattingRPE;
            $scope.BattingBallsPlayedOverall += i.BattingBallsPlayed;
            $scope.BattingTrainingOverall += i.BattingTraining;
            $scope.BattingTotalOverall += i.BattingTotal;
            $scope.BowlingRPEOverall += i.BowlingRPE;
            $scope.BowlingMatchBallsOverall += i.BowlingMatchBalls;
            $scope.BowlingPracticeBallsOverall += i.BowlingPracticeBalls;
            $scope.BowlingTrainingOverall += i.BowlingTraining;
            $scope.BowlingTotalOverall += i.BowlingTotal;
            $scope.FieldingRPEOverall += i.FieldingRPE;
            $scope.FieldingCatchesOverall += i.FieldingCatches;
            $scope.FieldingThrowsOverall += i.FieldingThrows;
            $scope.BallsFieldedOverall += i.BallsFielded;
            $scope.FieldingTrainingOverall += i.FieldingTraining;
            $scope.FieldingTotalOverall += i.FieldingTotal;
            $scope.DailyLoadOverall += i.DailyLoad;
            if (i.ewmaAcute != "-") {
                $scope.ewmaAcuteOverall += parseFloat(i.ewmaAcute);
            }
            if (i.ewmaChronic != "-") {
                $scope.ewmaChronicOverall += parseFloat(i.ewmaChronic);
            }
            if (i.acwr != "-") {
                $scope.acwrOverall += parseFloat(i.acwr);
            }
            $scope.WeeklyLoadOverall = i.WeeklyLoad;
            $scope.WeeklyLoadAvgOverall = i.WeeklyLoad / i.WeeklyLoadCount;
            $scope.YearlyLoadOverall = i.YearlyLoad;
        })
        $scope.SetGraphWeeklyByPlayer()
    }
    $scope.getAgeGender = function (id) {
        var data = new FormData();
        data.append('id', id);
        var url = $rootScope.path + '/MedicCouncil/GetAgeGender';
        appService.postAppend(url, data).then(res => {
            $scope.PlayerGender = res.data[0].Gender;
            $scope.PlayerAge = res.data[0].Agecategory;
        })
    }
    $scope.GetWeeklyLoadColor = function (load, age, gender) {
        if (age) {
            $scope.PlayerAge = age;
        }
        if (gender) {
            $scope.PlayerGender = gender;
        }
        if ($scope.PlayerGender == 1 && $scope.PlayerAge == 1) {
            if (load >= 3500) {
                return 'b-red';
            } else if (load >= 3000 && load <= 3499) {
                return 'b-orange';
            }
            else if (load < 3000) {
                return 'b-green';
            }
        }
        else if ($scope.PlayerGender == 2 && ($scope.PlayerAge == 1 || $scope.PlayerAge == 2)) {
            if (load >= 3000) {
                return 'b-red';
            }
            else if (load >= 2500 && load <= 2999) {
                return 'b-orange';
            }
            else if (load < 2500) {
                return 'b-green';
            }
        }
        else if ($scope.PlayerGender == 1 && $scope.PlayerAge == 2) {
            if (load >= 2800) {
                return 'b-red';
            } else if (load >= 2500 && load <= 2799) {
                return 'b-orange';
            }
            else if (load < 2500) {
                return 'b-green';
            }
        }
        else if (($scope.PlayerGender == 1 || $scope.PlayerGender == 2) && $scope.PlayerAge == 3) {
            if (load >= 2500) {
                return 'b-red';
            } else if (load >= 2000 && load <= 2499) {
                return 'b-orange';
            }
            else if (load < 2000) {
                return 'b-green';
            }
        } else {
            return '';
        }
    }
    $scope.getOtherSummary = function () {
        $scope.isSummary = false;
        var url = $rootScope.path + 'MedicCouncil/getOtherSummary?id=' + $scope.id;
        appService.getData(url).then(res => {
            //console.log(res.data);
            $scope.otherSummary = res.data;
        })
    }

    $scope.onMonthChange = function () {
        if ($scope.SelectedMonth === 'custom') {
            var fromDate = document.getElementById('fromDate').value;
            if (!fromDate) return console.warn('From Date Not Found');
            var toDate = document.getElementById('toDate').value;
            /*var url = $rootScope.path + 'MedicCouncil/getCustomPlayerSummary?id=' + $scope.id + '&from=' + fromDate ? fromDate : '' + '&to=' + toDate ? toDate : '';*/
            var url = `${$rootScope.path}MedicCouncil/getCustomPlayerSummary?id=${$scope.id}&from=${fromDate}&to=${toDate}`;
            appService.getData(url).then(res => {
                $scope.customSummary = res.data;
            })
        }
        else {
            $scope.listReference = [];
            $scope.listMaster = [];
            let data = [...$scope.SummaryPlayer];
            $scope.SummaryPlayerFiltered = data.filter(i => {
                return i.YearMonth === $scope.SelectedMonth;
            })
            $scope.maxWeekCount = $scope.SummaryPlayerFiltered[0].TotalWeek;
            $scope.currWeek = $scope.SummaryPlayerFiltered[0].TotalWeek;
            $scope.setCurrWeek(parseInt($scope.SummaryPlayerFiltered[0].TotalWeek) - 1);
            $scope.Gender = $scope.SummaryPlayerFiltered[0].Gender;
            $scope.SetGraphWeeklyByPlayer();
        }
        
    }

    $scope.getMonths = function (id) {
        var url = $rootScope.path + 'MedicCouncil/getPlayerEntryMonths?id=' + id;
        appService.getData(url).then(res => {
            $scope.DateDropdown = res.data;
            $scope.SelectedMonth = res.data[0].Month;
            $scope.getSummaryPlayer($scope.id);
        }).catch(err => {
            console.log(err);
        })
    }
    $scope.downloadGraph = function (uid) {
        var link = document.createElement('a');
        link.download = uid + '_DailyLoad.png';
        link.href = document.getElementById('Graph-Weekly').toDataURL()
        link.click();
    }
    $scope.exportPdf = function () {
        var canvas1 = document.getElementById("Graph-Weekly");
        if (canvas1.getContext) {
            var ctx = canvas1.getContext("2d");
            var myImage = canvas1.toDataURL("image/png");
        }
        var imageElement = document.getElementById("MyPix");
        imageElement.src = myImage;
        //document.getElementById('ReportImgDiv').appendChild(image);
        document.getElementById('Report').classList.remove('d-none');
        var printContents = document.getElementById('Report').innerHTML;
        //$sessionStorage.PrintHTML = printContents;
        $window.localStorage.setItem('PrintHTML', '');
        $window.localStorage.setItem('PrintHTML', printContents);
        document.getElementById('Report').classList.add('d-none');
        window.open($rootScope.path + '/Admin/ExportContents', '_blank');
    }
    $scope.onMonthChangeCustom = function (f) {
        if (f === 'Custom') {
            return false;
        } else {
            var currentDate = new Date();
            var threeMonthsAgo = new Date(currentDate);
            threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - parseInt(f));
            var formattedDate = threeMonthsAgo.getFullYear() + '-' +
                ('0' + (threeMonthsAgo.getMonth() + 1)).slice(-2) + '-' +
                ('0' + threeMonthsAgo.getDate()).slice(-2);

            document.getElementById('fromDate').value = formattedDate;
            $scope.getSummary()
        }

    }

    $scope.calculateTotals = function () {
        var totalBattingSum = 0;
        var totalBowlingSum = 0;
        var totalFieldingSum = 0;
        var totalRunningSum = 0;
        var totalWeekSum = 0;
        var totalStrengthSum = 0; // New variable for Strength Week

        // Function to calculate the total sum for a given prefix and set the result in the respective total sum variable
        //function calculateTotalSum(elements, totalSumVar) {
        //    var totalSum = 0;
        //    elements.each(function (index, element) {
        //        var dataVal = parseFloat($(element).attr('data-val'));
        //        if (!isNaN(dataVal)) {
        //            totalSum += dataVal;
        //        }
        //    });
        //    totalSumVar = totalSum;
        //    return totalSumVar; // Return the updated total sum
        //}

        // Get all distinct data-id values from td elements
        var distinctIds = [];
        //angular.element('#FullSummaryTable td').each(function (index, element) {
        //    var dataId = angular.element(element).attr('data-id');
        //    if (dataId && distinctIds.indexOf(dataId) === -1) {
        //        distinctIds.push(dataId);
        //    }
        //});

        //// Loop through each distinct ID and calculate the sums for each prefix
        //distinctIds.forEach(function (id) {
        //    var elementsWithId = angular.element('[data-id="' + id + '"]');
        //    totalBattingSum = calculateTotalSum(elementsWithId.filter('[data-column*="Batting Week"]'), totalBattingSum);
        //    totalBowlingSum = calculateTotalSum(elementsWithId.filter('[data-column*="Bowling Week"]'), totalBowlingSum);
        //    totalFieldingSum = calculateTotalSum(elementsWithId.filter('[data-column*="Fielding Week"]'), totalFieldingSum);
        //    totalRunningSum = calculateTotalSum(elementsWithId.filter('[data-column*="Conditioning Week"]'), totalRunningSum);
        //    /*totalWeekSum = calculateTotalSum(elementsWithId.filter('[data-column*="Week "]'), totalWeekSum);*/
        //    totalWeekSum = calculateTotalSum(elementsWithId.filter(function () {return $(this).data('column').match(/^Week.*\d+/);}), totalWeekSum);
        //    totalStrengthSum = calculateTotalSum(elementsWithId.filter('[data-column*="Strength Week"]'), totalStrengthSum);
        //    angular.element(document).ready(function () {
        //        angular.element('[data-id="' + id + '"][data-column="StrengthTotal"]').text(totalStrengthSum);
        //        angular.element('[data-id="' + id + '"][data-column="ConditioningTotal"]').text(totalRunningSum);
        //        angular.element('[data-id="' + id + '"][data-column="BattingTotal"]').text(totalBattingSum);
        //        angular.element('[data-id="' + id + '"][data-column="BowlingTotal"]').text(totalBowlingSum);
        //        angular.element('[data-id="' + id + '"][data-column="FieldingTotal"]').text(totalFieldingSum);
        //        angular.element('[data-id="' + id + '"][data-column="WeekTotal"]').text(totalWeekSum);
        //    });
        //});
    }

    $scope.addToList = function () {
        let _list = { week: $scope.currWeek, wellness: cloneTable(document.getElementById('SummaryOther')), workload: cloneTable(document.getElementById('SummaryTablePlayer')) }
        $scope.listReference.push($scope.currWeek);
        $scope.listMaster.push(_list);
    }
    $scope.removeFromList = function () {
        let _w = $scope.currWeek;
        $scope.listMaster = $scope.listMaster.filter(i => i.week.toString() !== _w.toString());
        $scope.listReference = $scope.listReference.filter(i => i.toString() !== _w.toString());
    }
    $scope.generateExcel = function () {
        var wb = XLSX.utils.book_new();
        $scope.listMaster.forEach(i => {
            let ws1 = XLSX.utils.table_to_sheet(i.workload);
            let ws1_2 = XLSX.utils.table_to_sheet(i.wellness);
            let workloadRowCount = ws1['!ref'].split(':')[1].replace(/[A-Z]/g, '');
            let gap = 5;
            let startingRow = parseInt(workloadRowCount) + gap;
            XLSX.utils.sheet_add_json(ws1, XLSX.utils.sheet_to_json(ws1_2), { origin: `A${startingRow}` });
            XLSX.utils.book_append_sheet(wb, ws1, "Week " + i.week);
        });
        XLSX.writeFile(wb, `${$scope.player}_workload_report_${Date.now().toString()}.xlsx`);
    };

    function cloneTable(tableElement) {
        let clonedTable = tableElement.cloneNode(true);
        let hiddenElements = clonedTable.querySelectorAll('.ng-hide');
        hiddenElements.forEach(element => element.remove());
        return clonedTable;
    }

    $scope.Getdatabycategory = function (Id) {
        $scope.$parent.loaderCss = true;
        if (Id == "") {
            $scope.Summary = $scope.summarydata;
            $scope.SummaryFull = $scope.summarydatafull;
            $scope.SummaryDaily = $scope.summarydatadaily;
        }
        else {
            $scope.Summary = $scope.summarydata.filter(i => {
                return i.AgeCategory?i.AgeCategory.split(',').includes(Id.toString()):false;
            });

            $scope.SummaryFull = $scope.summarydatafull.filter(i => {
                return i.AgeCategory ?i.AgeCategory.split(',').includes(Id.toString()):false;
            });

            $scope.SummaryDaily = $scope.summarydatadaily.filter(i => {
                return i.AgeCategory ?i.AgeCategory.split(',').includes(Id.toString()):false;
            });
        }

        var label = [];
        var dataset = [];
        $scope.SummaryFull.forEach(j => {
            label.push(j.PlayerName);
        });

        var Week = [];
        $scope.SummaryFull.forEach(j => {
            Week.push(j.WeekLoad);
        })
        var randomColor = Math.floor(Math.random() * 16777215).toString(16);
        dataset.push({
            label: "WeekLoad",
            borderWidth: 1,
            backgroundColor: "#" + randomColor,
            borderColor: "#" + randomColor,
            data: Week
        });

        var Week1Data = [];
        var Week2Data = [];
        var WeekData = [{
            label: "Previous Week",
            borderWidth: 1,
            backgroundColor: "#2B2A4C",
            borderColor: "#2B2A4C",
            data: Week2Data
        },
        {
            label: "This Week",
            borderWidth: 1,
            backgroundColor: "#B31312",
            borderColor: "#B31312",
            data: Week1Data
        }]
        var WeekDataLabel = []
        for (let i = 0; i < $scope.Summary.length; i++) {
            WeekDataLabel.push($scope.Summary[i].PlayerName);
            var randomColor = Math.floor(Math.random() * 16777215).toString(16);
            Week1Data.push($scope.Summary[i].WeekLoad_1)
            Week2Data.push($scope.Summary[i].WeekLoad_2)

        }

        $scope.SetGraph(label, dataset);
        $scope.SetGraphWeekly(WeekDataLabel, WeekData);
        $scope.$parent.loaderCss = false;
    }
});

app.controller("WellnessMenReportController", function ($scope, $rootScope, $http, $linq, $sessionStorage, $timeout, appService, $window) {

    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = yyyy + '-' + mm + '-' + dd;
        $scope.getSummaryMen();

        $timeout(function () {
            var elem = document.getElementById("todayDate");
            elem.value = $scope.todayDate;
            $scope.GetDailyStatus()
        }, 0)
        $scope.CurrView = "TABLE";
        $scope.Visible = "TODAY";
    }

    $http({
        method: "GET",
        url: $rootScope.path + "/MedicCouncil/GetAgeCategory"
    }).then(function mySuccess(response) {
        $scope.AgecategoryMaster = response.data;
    }, function myError(response) {
        console.log("ERROR!!!")
    });

    $scope.PageLoadPlayer = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        $scope.CurrView = 'TABLE';
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.id = url.searchParams.get("id");
        $scope.player = url.searchParams.get("p");
        //$scope.getSummaryPlayer($scope.id);
        $scope.getMonths($scope.id);
        $scope.isSummary = true;
        $scope.getAgeGender($scope.id);
    }

    $scope.GetDailyStatus = function () {
        var date = document.getElementById('todayDate').value;
        if (date == '') {
            return alertify.error("PLEASE SELECT DATE");
        }
        let url = $rootScope.path + 'MedicCouncil/GetMenDailyStatus?date=' + date;
        appService.getData(url).then(res => {
            //console.log(res.data)
            $scope.DailyStatus = res.data;
        })
    }

    $scope.getSummaryMen = function () {
        $scope.$parent.loaderCss = true;
        var fromDate = document.getElementById('fromDate').value;
        var toDate = document.getElementById('toDate').value;
        var url = $rootScope.path + `MedicCouncil/GetMensWellnessSummary?fromdate=${fromDate ? fromDate : ''}&toDate=${toDate ? toDate : ''}`;
        appService.getData(url).then(res => {

            $scope.summarydata = [...res.data.Table[0]];
            $scope.summarydatafull = [...res.data.Table[1]];
            $scope.summarydatadaily = [...res.data.Table[2]];

            $scope.Summary = res.data.Table[0];
            $scope.SummaryFull = res.data.Table[1];
            $scope.SummaryDaily = res.data.Table[2];
            //$timeout(function () {
            //    $scope.calculateTotals();
            //}, 0)

            //var keys = [];
            //if ($scope.SummaryFull.length > 0) {
            //    Object.keys($scope.SummaryFull[0]).forEach(function (key) {
            //        if (keys.indexOf(key) == -1) {
            //            keys.push(key);
            //        }
            //    });
            //}
            //var thead = document.getElementById('TableHaed');
            //thead.innerHTML = '';
            //var rows = document.createElement('tr');
            //keys.forEach(r => {
            //    if (r === 'UID' || r === 'Userid') {

            //    }
            //    else {
            //        var column = document.createElement('th');
            //        column.textContent = r;
            //        rows.appendChild(column);
            //    }
            //});
            //thead.appendChild(rows);
            $scope.MaxWeek = parseInt(res.data.MaxWeek);
            var label = [];
            var dataset = [];
            $scope.SummaryFull.forEach(j => {
                label.push(j.PlayerName);
            })


            //for (let i = 0; i < $scope.MaxWeek; i++) {

            //    var Week = [];
            //    $scope.SummaryFull.forEach(j => {

            //        Week.push(j["Week " + parseInt(i + 1) + " Total"]);
            //    })
            //    var randomColor = Math.floor(Math.random() * 16777215).toString(16);
            //    dataset.push({
            //        label: "Week " + parseInt(i + 1),
            //        borderWidth: 1,
            //        backgroundColor: "#" + randomColor,
            //        borderColor: "#" + randomColor,
            //        data: Week
            //    })
            //}

            var Week = [];
            $scope.SummaryFull.forEach(j => {

                Week.push(j.WeekLoad);
            })
            var randomColor = Math.floor(Math.random() * 16777215).toString(16);
            dataset.push({
                label: "WeekLoad",
                borderWidth: 1,
                backgroundColor: "#" + randomColor,
                borderColor: "#" + randomColor,
                data: Week
            });

            var Week1Data = [];
            var Week2Data = [];
            var WeekData = [{
                label: "Previous Week",
                borderWidth: 1,
                backgroundColor: "#2B2A4C",
                borderColor: "#2B2A4C",
                data: Week2Data
            },
            {
                label: "This Week",
                borderWidth: 1,
                backgroundColor: "#B31312",
                borderColor: "#B31312",
                data: Week1Data
            }]
            var WeekDataLabel = []
            for (let i = 0; i < $scope.Summary.length; i++) {
                WeekDataLabel.push($scope.Summary[i].PlayerName);
                var randomColor = Math.floor(Math.random() * 16777215).toString(16);
                Week1Data.push($scope.Summary[i].WeekLoad_1)
                Week2Data.push($scope.Summary[i].WeekLoad_2)

            }

            $scope.SetGraph(label, dataset);
            $scope.SetGraphWeekly(WeekDataLabel, WeekData);
            $scope.$parent.loaderCss = false;
        });
    }

    $scope.SetGraphWeekly = function (label, dataset) {
        //console.log(label, dataset);
        var barChartData = {
            labels: label,
            datasets: dataset
        };

        var chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
                position: "top"
            },
            title: {
                display: true,
                text: "Workload Report"
            },
        }

        $('#Graph-Weekly').remove(); // this is my <canvas> element
        $('#Graph-Weekly-Container').append('<canvas id="Graph-Weekly"><canvas>');
        var ctx = document.getElementById("Graph-Weekly").getContext("2d");
        window.myBar = new Chart(ctx, {
            type: "bar",
            data: barChartData,
            options: chartOptions
        });
    }

    $scope.SetGraph = function (label, dataset) {
        //console.log(label,dataset);
        var barChartData = {
            labels: label,
            datasets: dataset
        };

        var chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
                position: "top"
            },
            title: {
                display: true,
                text: "Workload  Report"
            },
        }

        $('#Graph').remove(); // this is my <canvas> element
        $('#Graph-Container').append('<canvas id="Graph"><canvas>');
        var ctx = document.getElementById("Graph").getContext("2d");
        window.myBar = new Chart(ctx, {
            type: "bar",
            data: barChartData,
            options: chartOptions
        });
        const containerBody = document.querySelector('.box-container-all');
        const totalLabels = barChartData.labels.length;
        if (totalLabels > 10) {
            const newWidth = 1000 + ((totalLabels - 10) * 100);
            containerBody.style.width = `${newWidth}px`;
        }
    }

    $scope.getSummaryPlayer = function (id) {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + 'MedicCouncil/GetWellnessSummaryPlayerMen?UserId=' + $scope.id //+ '&year=' + $scope.SelectedMonth;
        appService.getData(url).then(res => {
            $scope.SummaryPlayer = res.data;
            console.log(res.data);
            $scope.SummaryPlayer.forEach((r, i) => {
                if (i === 0) {
                    $scope.PreviousAcute = r.DailyLoad ? r.DailyLoad : 0;
                    $scope.PreviousChronic = r.DailyLoad ? r.DailyLoad : 0;
                    r.ewmaAcute = $scope.PreviousAcute;
                    r.ewmaChronic = $scope.PreviousChronic;
                    r.acwr = isFinite((parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic))) ? (parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic)).toFixed(2) : '-';
                } else {
                    r.ewmaAcute = isFinite(((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (7 + 1))) + ((1 - (2 / (7 + 1))) * parseInt($scope.PreviousAcute)))) ? ((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (7 + 1))) + ((1 - (2 / (7 + 1))) * parseInt($scope.PreviousAcute))).toFixed(2) : '-';
                    $scope.PreviousAcute = r.ewmaAcute;
                    r.ewmaChronic = isFinite(((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (28 + 1))) + ((1 - (2 / (28 + 1))) * parseInt($scope.PreviousChronic)))) ? ((parseInt(r.DailyLoad ? r.DailyLoad : 0) * (2 / (28 + 1))) + ((1 - (2 / (28 + 1))) * parseInt($scope.PreviousChronic))).toFixed(2) : '-';
                    $scope.PreviousChronic = r.ewmaChronic;
                    r.acwr = isFinite((parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic))) ? (parseInt($scope.PreviousAcute) / parseInt($scope.PreviousChronic)).toFixed(2) : '-';
                }
            });
            $scope.$parent.loaderCss = false;
            $scope.onMonthChange()
            //$scope.maxWeekCount = res.data[0].TotalWeek;
            //$scope.currWeek = res.data[0].TotalWeek;
            //$scope.setCurrWeek(parseInt(res.data[0].TotalWeek) - 1);
            //$scope.Gender = res.data[0].Gender;
            //$scope.SetGraphWeeklyByPlayer();

        });
    }

    $scope.onMonthChange = function () {
        //$scope.getSummaryPlayer($scope.id);
        let data = [...$scope.SummaryPlayer];
        $scope.SummaryPlayerFiltered = data.filter(i => {
            return i.YearMonth === $scope.SelectedMonth;
        })
        $scope.maxWeekCount = $scope.SummaryPlayerFiltered[0].TotalWeek;
        $scope.currWeek = $scope.SummaryPlayerFiltered[0].TotalWeek;
        $scope.setCurrWeek(parseInt($scope.SummaryPlayerFiltered[0].TotalWeek) - 1);
        $scope.Gender = $scope.SummaryPlayerFiltered[0].Gender;
        $scope.SetGraphWeeklyByPlayer();
    }


    $scope.SetGraphWeeklyByPlayer = function () {
        var label = [];
        var Week = [];
        for (let i = 0; i < $scope.SummaryPlayerFiltered.length; i++) {
            if ($scope.SummaryPlayerFiltered[i].WeekNo == $scope.currWeek) {
                label.push($scope.SummaryPlayerFiltered[i].date);

                $scope.SummaryPlayerFiltered.forEach(j => {
                    if (j.date == $scope.SummaryPlayerFiltered[i].date) {
                        Week.push(j.DailyLoad);
                    }

                })
            }
        }
        const data = {
            labels: label,
            datasets: [{
                label: 'Load',
                data: Week,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 205, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(201, 203, 207, 0.2)'
                ],
                borderColor: [
                    'rgb(255, 99, 132)',
                    'rgb(255, 159, 64)',
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(54, 162, 235)',
                    'rgb(153, 102, 255)',
                    'rgb(201, 203, 207)'
                ],
                borderWidth: 1
            }]
        }
        var chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
                display: false,
                position: "top"
            },
            title: {
                display: true,
                text: "Workload Report"
            },
            scales: {
                xAxes: [{
                    barPercentage: 0.3
                }],
                yAxes: [{
                    ticks: {
                        beginAtZero: true
                    }
                }]
            }
        }

        angular.element('#Graph-Weekly').remove(); // this is my <canvas> element
        angular.element('#Graph-Weekly-Container').append('<canvas id="Graph-Weekly"><canvas>');
        var ctx = document.getElementById("Graph-Weekly").getContext("2d");
        window.myBar = new Chart(ctx, {
            type: "bar",
            data: data,
            options: chartOptions
        });

    }

    $scope.getMonths = function (id) {
        var url = $rootScope.path + 'MedicCouncil/getMenPlayerEntryMonths?id=' + id;
        appService.getData(url).then(res => {
            $scope.DateDropdown = res.data;
            $scope.SelectedMonth = res.data[0].Month;
            $scope.getSummaryPlayer($scope.id);
        }).catch(err => {
            console.log(err);
        })
    }

    $scope.getAgeGender = function (id) {
        var data = new FormData();
        data.append('id', id);
        var url = $rootScope.path + '/MedicCouncil/GetAgeGender';
        appService.postAppend(url, data).then(res => {
            $scope.PlayerGender = res.data[0].Gender;
            $scope.PlayerAge = res.data[0].Agecategory;
        })
    }

    $scope.getNumber = function (num) {
        return new Array(num);
    }


    $scope.setCurrWeek = function (i) {
        //reset()
        $scope.currWeek = parseInt(i) + 1
        var week = parseInt(i) + 1;
        var data = [...$scope.SummaryPlayerFiltered];
        data = data.filter(function (r) {
            return r.WeekNo === week;
        })
        $scope.SetGraphWeeklyByPlayer()
    }

    $scope.downloadGraph = function (uid) {
        var link = document.createElement('a');
        link.download = uid + '_DailyLoad.png';
        link.href = document.getElementById('Graph-Weekly').toDataURL()
        link.click();
    }
    $scope.exportPdf = function () {
        var canvas1 = document.getElementById("Graph-Weekly");
        if (canvas1.getContext) {
            var ctx = canvas1.getContext("2d");
            var myImage = canvas1.toDataURL("image/png");
        }
        var imageElement = document.getElementById("MyPix");
        imageElement.src = myImage;
        //document.getElementById('ReportImgDiv').appendChild(image);
        document.getElementById('Report').classList.remove('d-none');
        var printContents = document.getElementById('Report').innerHTML;
        //$sessionStorage.PrintHTML = printContents;
        $window.localStorage.setItem('PrintHTML', '');
        $window.localStorage.setItem('PrintHTML', printContents);
        document.getElementById('Report').classList.add('d-none');
        window.open($rootScope.path + '/Admin/ExportContents', '_blank');
    }

    $scope.getOtherSummary = function () {
        $scope.isSummary = false;
        var url = $rootScope.path + 'MedicCouncil/getOtherSummary?id=' + $scope.id;
        appService.getData(url).then(res => {
            //console.log(res.data);
            $scope.otherSummary = res.data;
        })
    }

    $scope.Getdatabycategory = function (Id) {
        $scope.$parent.loaderCss = true;
        if (Id == "") {
            $scope.Summary = $scope.summarydata;
            $scope.SummaryFull = $scope.summarydatafull;
            $scope.SummaryDaily = $scope.summarydatadaily;
        }
        else {
            $scope.Summary = $scope.summarydata.filter(i => {
                return i.AgeCategory ? i.AgeCategory.split(',').includes(Id.toString()) : false;
            });

            $scope.SummaryFull = $scope.summarydatafull.filter(i => {
                return i.AgeCategory ? i.AgeCategory.split(',').includes(Id.toString()) : false;
            });

            $scope.SummaryDaily = $scope.summarydatadaily.filter(i => {
                return i.AgeCategory ? i.AgeCategory.split(',').includes(Id.toString()) : false;
            });
        }
        var label = [];
        var dataset = [];
        $scope.SummaryFull.forEach(j => {
            label.push(j.PlayerName);
        });

        var Week = [];
        $scope.SummaryFull.forEach(j => {

            Week.push(j.WeekLoad);
        })
        var randomColor = Math.floor(Math.random() * 16777215).toString(16);
        dataset.push({
            label: "WeekLoad",
            borderWidth: 1,
            backgroundColor: "#" + randomColor,
            borderColor: "#" + randomColor,
            data: Week
        });

        var Week1Data = [];
        var Week2Data = [];
        var WeekData = [{
            label: "Previous Week",
            borderWidth: 1,
            backgroundColor: "#2B2A4C",
            borderColor: "#2B2A4C",
            data: Week2Data
        },
        {
            label: "This Week",
            borderWidth: 1,
            backgroundColor: "#B31312",
            borderColor: "#B31312",
            data: Week1Data
        }]
        var WeekDataLabel = []
        for (let i = 0; i < $scope.Summary.length; i++) {
            WeekDataLabel.push($scope.Summary[i].PlayerName);
            var randomColor = Math.floor(Math.random() * 16777215).toString(16);
            Week1Data.push($scope.Summary[i].WeekLoad_1)
            Week2Data.push($scope.Summary[i].WeekLoad_2)

        }

        $scope.SetGraph(label, dataset);
        $scope.SetGraphWeekly(WeekDataLabel, WeekData);
        $scope.$parent.loaderCss = false;
    }

});

app.controller("PlayerAssessmentReportController", function ($scope, $rootScope, $timeout, appService) {

    $scope.PageLoad = function (classA) {
        $scope.$parent.loaderCss = true;
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = dd + '-' + mm + '-' + yyyy;
        $scope.$parent.toggleActiveMedic = classA;
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.campId = url.searchParams.get("cid");
        $scope.sessionId = url.searchParams.get("sid");
        $scope.UID = url.searchParams.get("uid");
        $scope.getPlayerDetails($scope.UID);
        //$scope.getZones();
    }

    $scope.getPlayerDetails = function (uid) {
        var url = $rootScope.path + '/MedicCouncil/GetPlayerDetails?uid=' + uid + '&campid=' + $scope.campId + '&sessionid=' + $scope.sessionId;
        appService.getData(url).then(res => {
            $scope.GetPlayerAssessmentData();
            $scope.MskFindings = "-";
            //console.log(res.data);
            if (res.data.length > 0) {
                if (res.data[4].length > 0) {
                    $scope.PlayerData = res.data[4][0];
                    $scope.gender = res.data[4][0].Gender;
                    $scope.Proficency = res.data[4][0].BattingShort + ' / ' + res.data[4][0].BowlingShort + ' / ' + res.data[4][0].Role;
                    $scope.Proficency = $scope.Proficency.replaceAll("null", '-');
                    //$scope.getPlayerReportTable($scope.gender);
                    //$scope.getBechmark();
                }

                if (res.data[0].length > 0) {
                    console.log(res.data[0]);
                    $scope.Injuries = res.data[0][0].Injury;
                    $scope.InjuryPunched = res.data[0][0].InjuryPunched;
                } else {
                    $scope.Injuries = "-";
                    $scope.InjuryPunched = "-";
                }
                if (res.data[1].length > 0) {
                    $scope.MskFindings = "";
                    if (res.data[1][0].LeftRearfootPronation && res.data[1][0].LeftRearfootPronation.length > 0) {
                        $scope.MskFindings += "Left Rearfoot" + res.data[1][0].LeftRearfootPronation + ', ';
                    }
                    if (res.data[1][0].RightRearfootPronation && res.data[1][0].RightRearfootPronation.length > 0) {
                        $scope.MskFindings += "Right Rearfoot" + res.data[1][0].RightRearfootPronation + ', ';
                    }
                    if (res.data[1][0].LeftMidfootPronation && res.data[1][0].LeftMidfootPronation.length > 0) {
                        $scope.MskFindings += "Left Midfoot" + res.data[1][0].LeftMidfootPronation + ', ';
                    }
                    if (res.data[1][0].RightMidfootPronation && res.data[1][0].RightMidfootPronation.length > 0) {
                        $scope.MskFindings += "Right Midfoot" + res.data[1][0].RightMidfootPronation + ', ';
                    }
                    for (let i = 1; i <= 14; i++) {
                        if (res.data[1][0]["key" + i] === "N/A") {
                            continue;
                        }
                        if (res.data[1][0]["key" + i] === null) {
                            continue;
                        }
                        if (res.data[1][0]["key" + i] !== "") {
                            $scope.MskFindings += res.data[1][0]["key" + i] + ", ";
                        }
                    }
                }
                if (res.data[2].length > 0) {
                    $scope.NFTC = res.data[2][0];
                }
                if (res.data[3].length > 0) {
                    $scope.Observations = res.data[3];
                    var data = [...$scope.Observations];
                    var d = '';
                    var dPre = '';
                    var dPer = '';
                    var dNftc = '';
                    data.forEach(i => {
                        if (i.SelectedValue && i.Param) {
                            if (i.FormId == 11) {

                                dPre += `${i.Param}\n${i.SelectedValue}\n`
                            }
                            else if (i.FormId == 12) {
                                dPer += `${i.Param}\n${i.SelectedValue}\n`
                            }
                            else if (i.FormId == 9) {
                                dNftc += `${i.Param}\n${i.SelectedValue}\n`
                            }
                            d += `${i.Param}\n${i.SelectedValue}\n`
                        }
                    })
                    $scope.obserHTML = d;
                    $scope.PreHTML = dPre;
                    $scope.PerHTML = dPer;
                    $scope.NftcHTML = dNftc;
                }
            }
            $scope.$parent.loaderCss = false;

        });
    }
    $scope.getZones = function () {
        var url = $rootScope.path + '/MedicCouncil/GetAllZones';
        appService.getData(url).then(res => {
            //console.log(res.data);
            $scope.ZoneMaster = res.data;
        });
    }
    $scope.GetPlayerAssessmentData = function () {
        var data = new FormData();
        data.append('campid', $scope.campId);
        data.append('sessionid', $scope.sessionId);
        data.append('UID', $scope.UID);
        var url = $rootScope.path + '/MedicCouncil/GetPlayerAssessmentData';
        appService.postAppend(url, data).then(res => {
            /*   if (res.data.length > 0) {*/
            try {
                $scope.PlayerKeyfindings = res.data.length > 0 && res.data[0].KeyFindings ? res.data[0].KeyFindings.replaceAll('<br/>', '\n') : '';
                $scope.PlayerPrespective = res.data.length > 0 && res.data[0].Comments ? res.data[0].Comments.replaceAll('<br/>', '\n') : '';
                $scope.TestFindingsPlayer = res.data.length > 0 && res.data[0].TestFindings ? res.data[0].TestFindings.replaceAll('<br/>', '\n') : $scope.obserHTML;
                $scope.TestFindingsPrevention = res.data.length > 0 && res.data[0].TestFindingsPre ? res.data[0].TestFindingsPre.replaceAll('<br/>', '\n') : $scope.PreHTML;
                $scope.TestFindingsPerformance = res.data.length > 0 && res.data[0].TestFindingsPer ? res.data[0].TestFindingsPer.replaceAll('<br/>', '\n') : $scope.PerHTML;
                $scope.TestFindingsNftc = res.data.length > 0 && res.data[0].TestFindingsNftc ? res.data[0].TestFindingsNftc.replaceAll('<br/>', '\n') : $scope.NftcHTML;
            }
            catch (err) {
                console.error(err)
            }
            // }
            //if (res.data[0] && res.data[0].length > 0) {
            //    $scope.PlayerWeight = parseFloat(res.data[0][0].Weight);
            //    $scope.PlayerHeight = parseFloat(res.data[0][0].Height);
            //    $scope.PlayerZone = res.data[0][0].Zone.toString();
            //    $scope.PlayerTraining = res.data[0][0].Training;
            //    $scope.PlayerInjury = res.data[0][0].Injury;
            //    $scope.PlayerObservations = res.data[0][0].Observations;
            //    $scope.PlayerZoneName = res.data[0][0].ZoneName;
            //}
            //if (res.data[1] && res.data[1].length > 0) {
            //    $scope.PlayerKeyfindings = res.data[0].KeyFindings;

            //    $scope.PlayerPrespective = res.data[0].Comments;
            //}
            /*            $scope.$parent.loaderCss = false;*/
        }).catch(err => {
            console.error(err);
        });
    }
    $scope.generateReport = function () {
        //$scope.$parent.loaderCss = true;
        var data = new FormData();
        data.append('camp', $scope.campId);
        data.append('session', $scope.sessionId);
        data.append('UID', $scope.UID);
        data.append('PlayerKeyfindings', $scope.PlayerKeyfindings ? $scope.PlayerKeyfindings : '');
        data.append('PlayerPrespective', $scope.PlayerPrespective ? $scope.PlayerPrespective : '');
        data.append('PlayerFindings', $scope.TestFindingsPlayer ? $scope.TestFindingsPlayer : '');
        data.append('TestFindingsPre', $scope.TestFindingsPrevention ? $scope.TestFindingsPrevention : '');
        data.append('TestFindingsPer', $scope.TestFindingsPerformance ? $scope.TestFindingsPerformance : '');
        data.append('TestFindingsNftc', $scope.TestFindingsNftc ? $scope.TestFindingsNftc : '');
        var url = $rootScope.path + '/MedicCouncil/GenerateReport';
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                alertify.success("Updated Successfully");
                $scope.$parent.printPdf('ReportWrap', { autoHide: true });
                /* $scope.demoFromHTML();*/
                //$scope.getPlayerReportTable($scope.gender);
            }
            /*$scope.$parent.loaderCss = false;*/
        })
    }

    $scope.getPlayerReportTable = function (gender) {

        var url = $rootScope.path + 'MedicCouncil/getPlayerReportTable?gender=' + gender;
        appService.getData(url).then(res => {
            //console.log(res.data);
            $scope.TableParams = [];
            $scope.TableFormColumn = [];
            $scope.TableFormValue = [];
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
                        //console.log(response.data);
                        if (response.data[0].length > 0) {
                            $scope.TableParams.push(response.data[0]);
                        }

                        if (response.data[1].length > 0) {
                            $scope.TableFormColumn.push(response.data[1]);
                        }
                        if (response.data[2].length > 0) {
                            $scope.TableFormValue.push(response.data[2]);
                        }
                        GenerateTable(response.data[1], response.data[2], i, response.data[0][0]);

                    });
                    // function GenerateTable(id);
                }


            }
        })
    }

    //$timeout(function () {
    //    $scope.$parent.loaderCss = false;
    //    var main = document.getElementById('TableDiv');

    //    [].map.call(main.children, Object).sort(function (a, b) {
    //        return +a.id.match(/\d+/) - +b.id.match(/\d+/);
    //    }).forEach(function (elem) {
    //        main.appendChild(elem);
    //    });
    //}, 4000)
    //For Total Number of Column Iteration
    let ColumnLength = 25;
    function GenerateTable(Formcol, Formval, i, params) {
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

        var parentDiv = document.getElementById('TableDiv');
        var childDiv = document.createElement('div');
        childDiv.classList.add('col-lg-4')
        childDiv.classList.add('me-2')
        childDiv.setAttribute("id", Formcol[0].FormID)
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
            FormHead.classList.add('table-primary');
            FormHead.classList.add('text-center')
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
            headerRow.classList.add('table-primary');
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
    $scope.getBechmark = function () {
        var url = $rootScope.path + '/MedicCouncil/GetBenchmark';
        var data = new FormData();
        data.append('gender', $scope.gender);
        data.append('uid', $scope.UID);
        appService.postAppend(url, data).then(res => {
            //console.log(res.data);
            $scope.Benchmark = res.data;
        });
    }
    const tx = document.getElementsByTagName("textarea");
    for (let i = 0; i < tx.length; i++) {
        tx[i].setAttribute("style", "height:" + (tx[i].scrollHeight) + "px;overflow-y:hidden;");
        tx[i].addEventListener("input", OnInput, false);
    }

    function OnInput() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + "px";
    }

    
});

app.controller("NutritionReportController", function ($scope, $rootScope, $timeout, appService) {

    $scope.PageLoad = function () {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        $scope.todayDate = yyyy + '-' + mm + '-' + dd;
        $scope.CurrView = "TABLE";
        $scope.Visible = "RECENT";
        $scope.getSummaryTable();
        $timeout(function () {
            var elem = document.getElementById("todayDate");
            elem.value = $scope.todayDate;
            $scope.GetDailyStatus()
        }, 0)
    }
    var chartInstance;

    function renderChart() {
        // Destroy existing chart if it exists
        if (chartInstance) {
            chartInstance.destroy();
        }
    }
    $scope.getSummary = function () {
        $('#HeaderBind').empty();
        $('#dataBody').empty();
        var url = $rootScope.path + `MedicCouncil/GetNutritionSummary?fromDate=${$scope.fromDate ? $scope.fromDate : ''}&toDate=${$scope.toDate ? $scope.toDate : ''}`;
        appService.getData(url).then(res => {
            let data = res.data;
            var users = {};
            var weekDates = {};

            data.forEach(function (item) {
                if (!users[item.UserID]) {
                    users[item.UserID] = {
                        UserID: item.UserID,
                        UserName: item.UserName,
                        Weeks: {}
                    };
                }

                if (!users[item.UserID].Weeks[item.WeekNumber]) {
                    users[item.UserID].Weeks[item.WeekNumber] = {
                        WeekNumber: item.WeekNumber,
                        WeekStartDate: item.WeekStartDate,
                        WeekEndDate: item.WeekEndDate,
                        TotalCalories: 0,
                        TotalProteins: 0,
                        TotalCarbs: 0,
                        TotalFats: 0
                    };
                }

                users[item.UserID].Weeks[item.WeekNumber].TotalCalories += item.TotalCalories;
                users[item.UserID].Weeks[item.WeekNumber].TotalProteins += item.TotalProteins;
                users[item.UserID].Weeks[item.WeekNumber].TotalCarbs += item.TotalCarbs;
                users[item.UserID].Weeks[item.WeekNumber].TotalFats += item.TotalFats;

                // Store week dates
                weekDates[item.WeekNumber] = {
                    WeekStartDate: item.WeekStartDate,
                    WeekEndDate: item.WeekEndDate
                };
            });

            // Convert to array format
            $scope.Summary = [];
            for (var userID in users) {
                var user = users[userID];
                var weeksArray = [];
                for (var weekNumber in weekDates) {
                    if (!user.Weeks[weekNumber]) {
                        // Fill missing weeks with zeroes and the actual dates from weekDates
                        user.Weeks[weekNumber] = {
                            WeekNumber: weekNumber,
                            WeekStartDate: weekDates[weekNumber].WeekStartDate,
                            WeekEndDate: weekDates[weekNumber].WeekEndDate,
                            TotalCalories: 0,
                            TotalProteins: 0,
                            TotalCarbs: 0,
                            TotalFats: 0
                        };
                    }
                    weeksArray.push(user.Weeks[weekNumber]);
                }

                user.Weeks = weeksArray;
                $scope.Summary.push(user);
            }

            // Generate a unique list of weeks for headers
            $scope.WeeksList = Object.values(weekDates);
            let html = '';
            $scope.WeeksList.forEach(i => {
                html += "<th>CALORIES</th><th>PROTEINS</th><th>CARBS</th><th>FATS</th>";

            })
            $('#HeaderBind').html(html);

            var dataBody = document.getElementById('dataBody');
            $scope.Summary.forEach(function (user) {
                var tr = document.createElement('tr');
                var tdName = document.createElement('td');
                const link = `${$rootScope.path}/MedicCouncil/NutritionReportPlayer?id=${user.UserID}&p=${encodeURIComponent(user.UserName)}`;
                tdName.innerHTML = `<a href="${link}">${user.UserName}</a>`;
                tr.appendChild(tdName);

                weeksArray.forEach(function (week) {
                    var weekData = user.Weeks.find(w => w.WeekNumber == week.WeekNumber) || {};
                    ['TotalCalories', 'TotalProteins', 'TotalCarbs', 'TotalFats'].forEach(function (key) {
                        var td = document.createElement('td');
                        td.textContent = (weekData[key] !== undefined && weekData[key] !== 0 ? weekData[key].toFixed(1) : '0');
                        tr.appendChild(td);
                    });
                });

                dataBody.appendChild(tr);
            });
            let jsonData = $scope.Summary;
            renderChart();
            var canvas = document.getElementById("Graph");
            canvas.width = canvas.clientWidth;  // Reset width
            canvas.height = canvas.clientHeight;  // Reset height
            $scope.labels = [];
            $scope.datasets = [
                {
                    label: 'Calories',
                    backgroundColor: 'rgba(255, 99, 132, 0.6)',
                    data: []
                },
                {
                    label: 'Fats',
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    data: []
                },
                {
                    label: 'Proteins',
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    data: []
                },
                {
                    label: 'Carbs',
                    backgroundColor: 'rgba(153, 102, 255, 0.6)',
                    data: []
                }
            ];

            // Loop through each user and their weeks
            jsonData.forEach(function (user) {
                if ($scope.Visible === "RECENT") {
                    // Assuming 'Previous Week' and 'This Week' data are the most recent weeks from user.Weeks
                    if (user.Weeks.length >= 2) {
                        const lastWeek = user.Weeks[user.Weeks.length - 2];
                        const currentWeek = user.Weeks[user.Weeks.length - 1];

                        // Add labels and data for the recent weeks
                        $scope.labels.push(user.UserName + ' - Previous Week');
                        $scope.labels.push(user.UserName + ' - This Week');

                        $scope.datasets[0].data.push(lastWeek.TotalCalories);
                        $scope.datasets[0].data.push(currentWeek.TotalCalories);

                        $scope.datasets[1].data.push(lastWeek.TotalFats);
                        $scope.datasets[1].data.push(currentWeek.TotalFats);

                        $scope.datasets[2].data.push(lastWeek.TotalProteins);
                        $scope.datasets[2].data.push(currentWeek.TotalProteins);

                        $scope.datasets[3].data.push(lastWeek.TotalCarbs);
                        $scope.datasets[3].data.push(currentWeek.TotalCarbs);
                    }
                } else {
                    // Handle non-RECENT view
                    user.Weeks.forEach(function (week, index) {
                        // Add label for each week
                        $scope.labels.push(`${user.UserName} - Week ${index + 1} (${week.WeekStartDate} - ${week.WeekEndDate})`);

                        // Add data for each week
                        $scope.datasets[0].data.push(week.TotalCalories);
                        $scope.datasets[1].data.push(week.TotalFats);
                        $scope.datasets[2].data.push(week.TotalProteins);
                        $scope.datasets[3].data.push(week.TotalCarbs);
                    });
                }
            });

            var ctx = document.getElementById("Graph").getContext("2d");
            chartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: $scope.labels,
                    datasets: $scope.datasets
                },
                options: {
                    indexAxis: 'x',
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
            const containerBody = document.querySelector('.box-container-all');
            const totalLabels = $scope.labels.length;
            if (totalLabels > 7) {
                const newWidth = 1000 + ((totalLabels - 7) * 100);
                containerBody.style.width = `${newWidth}px`;
            }
        })
    }
    function getTwoWeekPeriod() {
        var today = new Date();

        // Find the nearest Saturday before or on today (end of this week)
        var endDate = new Date(today);
        endDate.setDate(today.getDate() + (6 - today.getDay()));

        // Calculate the start date (14 days before the end date minus one)
        var startDate = new Date(endDate);
        startDate.setDate(endDate.getDate() - 13); // 13 days earlier to get the start of the two-week period

        // Format the dates as 'YYYY-MM-DD'
        var formattedStartDate = startDate.toISOString().slice(0, 10);
        var formattedEndDate = endDate.toISOString().slice(0, 10);

        // Return the formatted start and end dates
        return {
            startDate: formattedStartDate,
            endDate: formattedEndDate
        };
    }
    function formatDate(date) {
        var year = date.getFullYear();
        var month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are zero-indexed
        var day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    $scope.getSummaryTable = function () {
        $scope.fromDate = '';
        $scope.toDate = '';
        $scope.CustomText = false;
        if ($scope.Visible === "RECENT") {
            let date = getTwoWeekPeriod();
            $scope.fromDate = date.startDate;
            $scope.toDate = date.endDate;
            $scope.CustomText = true;
            $scope.getSummary();
        }
        else if ($scope.Visible === "TODAY") {
            $scope.getNutritionToday();
        }
        else {
            $scope.getSummary();
        }
    }
    $scope.onMonthChangeCustom = function (f) {
        if (f === 'Custom') {
            return false;
        } else {
            let currentDate = new Date();
            let threeMonthsAgo = new Date(currentDate);
            threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - parseInt(f));
            let formattedDate = threeMonthsAgo.getFullYear() + '-' +
                ('0' + (threeMonthsAgo.getMonth() + 1)).slice(-2) + '-' +
                ('0' + threeMonthsAgo.getDate()).slice(-2);

            $scope.fromDate = formatDate(threeMonthsAgo);
            $scope.toDate = formatDate(currentDate);
            $scope.getSummary();
        }
    }
    $scope.getNutritionToday = function () {
        appService.getData($rootScope.path + '/MedicCouncil/GetNutritionToday').then(res => {
            $scope.SummaryToday = res.data;
        })
    }
    $scope.GetDailyStatus = function () {
        var date = document.getElementById('todayDate').value;
        if (date == '') {
            return alertify.error("PLEASE SELECT DATE");
        }
        let url = $rootScope.path + 'MedicCouncil/GetDailyNutritionStatus?date=' + date;
        appService.getData(url).then(res => {
            $scope.DailyStatus = res.data;
        })
    }
});

app.controller("NutritionReportPlayerController", function ($scope, $rootScope, $timeout, appService) {
    $scope.PageLoad = function () {
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.id = url.searchParams.get("id");
        $scope.player = url.searchParams.get("p");
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        $scope.getMonthData();
    }
    $scope.getMonthData = function () {
        appService.getData($rootScope.path + 'MedicCouncil/GetNutritionPlayerMonths?ID=' + $scope.id).then(res => {
            $scope.monthData = res.data;
        })
    }

    $scope.getSummary = function (monthYear) {
        if (monthYear) {
            let month = monthYear.split(',')[0]
            let year = monthYear.split(',')[1]
            let data = new FormData();
            data.append('ID', $scope.id);
            data.append('month', month);
            data.append('year', year);
            appService.postAppend($rootScope.path + 'MedicCouncil/GetNutritionPlayerSummary', data).then(res => {
                if (res.data.length > 0) {
                    $scope.summaryOverall = res.data[0];
                    $scope.weekList = res.data[2];
                    $scope.summaryIndividual = res.data[1];
                    $scope.filterWeek($scope.weekList[0].WeekNumber);
                    setTimeout(function () {
                        const tabs = document.querySelectorAll('.tab');
                        const contents = document.querySelectorAll('.tab-content');
                        tabs.forEach(tab => {
                            tab.addEventListener('click', () => {
                                tabs.forEach(t => t.classList.remove('active'));
                                tab.classList.add('active');
                            });
                        });

                    }, 0)
                }
            })
        }
    }
    var LineChart;
    $scope.filterWeek = function (week) {
        let overall = [...$scope.summaryOverall];
        overall = overall.filter(r => {
            return r.WeekNumber == week
        })
        $scope.filter_overall = overall;
        let jsonData = [...$scope.summaryIndividual];
        jsonData = jsonData.filter(r => {
            return r.WeekNumber == week;
        })
        $scope.SumaryByDate = jsonData;
        //CHART
        const dates = jsonData.map(entry => entry.Date);
        const totalCalories = jsonData.map(entry => entry.TotalCalories);
        const totalProteins = jsonData.map(entry => entry.TotalProteins);
        const totalCarbs = jsonData.map(entry => entry.TotalCarbs);
        const totalFats = jsonData.map(entry => entry.TotalFats);

        const ctx = document.getElementById('Chart').getContext('2d');
        if (LineChart) {
            LineChart.destroy();
        }
        LineChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [
                    {
                        label: 'Calories',
                        data: totalCalories,
                        borderColor: 'rgba(75, 192, 192, 1)',
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        fill: false
                    },
                    {
                        label: 'Proteins',
                        data: totalProteins,
                        borderColor: 'rgba(153, 102, 255, 1)',
                        backgroundColor: 'rgba(153, 102, 255, 0.2)',
                        fill: false
                    },
                    {
                        label: 'Carbs',
                        data: totalCarbs,
                        borderColor: 'rgba(255, 159, 64, 1)',
                        backgroundColor: 'rgba(255, 159, 64, 0.2)',
                        fill: false
                    },
                    {
                        label: 'Fats',
                        data: totalFats,
                        borderColor: 'rgba(255, 99, 132, 1)',
                        backgroundColor: 'rgba(255, 99, 132, 0.2)',
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    x: {
                        beginAtZero: true
                    },
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }


});