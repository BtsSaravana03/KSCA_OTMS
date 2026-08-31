app.controller('ProfileController', function ($scope, $rootScope, appService, $http,$sessionStorage) {
    $scope.pageLoad = function () {
        $scope.$parent.toggleActiveCoach = 'CH-PlayerProfile';
        $scope.monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        $scope.Years = [];
        const currentYear = new Date().getFullYear();
        const startYear = 2023;
        const endYear = currentYear + 1;
        for (let year = startYear; year <= endYear; year++) {
            $scope.Years.push(year);
        }
        $scope.monthSelect = $scope.monthNames[new Date().getMonth()].toString();
        $scope.yearSelect = new Date().getFullYear().toString();
        $scope.panel = 'EM';
        $scope.format = "TWODAY";
        if ($sessionStorage.UID === 'null' && $sessionStorage.RoleID != '4') {
            delete $sessionStorage.UID;
        }
        if ($sessionStorage.UID) {
            $scope.panel = 'PS';
            $scope.isPlayer = true;
            $scope.PlayerSelected = $sessionStorage.UID;
            $scope.forPlayer();
        }
        
    }
   
    $scope.forPlayer = function () {
        $scope.getProfile();
        $scope.switchFunction($scope.panel);
    }
    angular.element(document).ready(function () {
        $('.age-category').select2({
            theme: 'bootstrap-5',
            placeholder: 'Age Category',
            width: '100%',
            minimumResultsForSearch: Infinity,
            ajax: {
                url: $rootScope.path + 'Admin/getAgeCategory',
                dataType: 'json',
                type: "GET",
                delay: 50,
                processResults: function (data) {
                    var defaultOption = {
                        text: 'AllCategory',
                        id: 'All'
                    };

                    var results = $.map(data, function (item) {
                        return {
                            text: item.Name,
                            id: item.Name
                        };
                    });

                    results.unshift(defaultOption);

                    return {
                        results: results
                    };
                }
            }
        }).on('change', async function (e) {
            $scope.AgeSelected = e.target.value;
            $player.val(null).trigger('change');
        });;

        var $player = $('.player-select').select2({
            theme: 'bootstrap-5',
            placeholder: 'Player',
            width: '100%',
            ajax: {

                url: $rootScope.path + 'Player/searchPlayers',
                dataType: 'json',
                delay: 250,
                data: function (params) {
                    return {
                        search: params.term,
                        Age: $scope.AgeSelected === 'All' ? '' : $scope.AgeSelected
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
            $scope.getProfile();
            $scope.switchFunction($scope.panel);
        });
    });
    $scope.switchFunction = function (panel) {
        $scope.panel = panel;
        switch (panel) {
            case "EM":
                $scope.getEvaluationMetrics($scope.PlayerSelected);
                break;
            case "PS":
                $scope.getPerformanceStats();
                break;
            case "F":
                $scope.getfitness();
                break;
            case "PHE":
                $scope.getCounilEval();
                break;
            case "RP":
                $scope.getRehabUpload();
                break;
            case "V":
                $scope.getVideos();
                break;
            case "TL":
                $scope.getTimeline();
                break;
            case "PF":
                $scope.getPlayerUploads();
                break;
            case "MTR":
                $scope.getAllTrackerData();
                break;
            default:
                $scope.getEvaluationMetrics($scope.PlayerSelected);
        }
    }
    $scope.getProfile = function () {
        $scope.$parent.loaderCss = true;
        let url = $rootScope.path + 'Player/getProfileV2?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.profile = res.data;
            $scope.$parent.loaderCss = false;
        })
    }


    $scope.getComment = function () {
        var url = $rootScope.path + "Player/getPlayerComments?UID=" + $scope.PlayerSelected;
        $http.get(url).then(function mySuccess(response) {
            $scope.commentsSection = response.data;
            $scope.getAllSnapShots();
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.addComment = function () {
        if ($scope.PlayerSelected && $scope.commentText.length > 0) {
            var data = new FormData();
            data.append('UID', $scope.PlayerSelected);
            data.append('Comments', $scope.commentText);
            var url = $rootScope.path + "Player/PostPlayerComment";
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
                    $scope.getComment();
                    $scope.commentText = '';
                } else {
                    alertify.error('Error Adding Comment');
                }
            }, function myError(response) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
        } else {
            alertify.error('Please Select Player');
        }


    }
    ///EVALUATION METRICS

    $scope.getEvaluationMetrics = function (UID) {
        let data = new FormData();
        data.append('uid', UID);
        data.append('format', $scope.format);
        let url = $rootScope.path + "/Selector/GetPlayerDetailsWIthUID";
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
            $scope.BattingOverall = res.data[0][0];
            $scope.BowlingOverall = res.data[2][0];
            $scope.WkOverall = res.data[7][0];
        }).catch(err => {
            $scope.$parent.loaderCss = false;
            console.error(err);
        })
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


    ///PERFORMANCE STATS
    $scope.getPerformanceStats = function () {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + "Player/GetPerformanceStatsV2?uid=" + $scope.PlayerSelected + "&format=" + $scope.format;
        appService.getData(url).then(res => {
            $scope.$parent.loaderCss = false;
            if (res.data) {
                if ($scope.BatDismissalChart) {
                    $scope.BatDismissalChart.destroy();
                }
                if ($scope.BowlDismissalChart) {
                    $scope.BowlDismissalChart.destroy();
                }
                if ($scope.BowlingSugessionChart) {
                    $scope.BowlingSugessionChart.destroy();
                }
                if ($scope.BattingSugessionChart) {
                    $scope.BattingSugessionChart.destroy();
                }
                $scope.bestBattingPerformance = res.data[0];
                $scope.bestBowlingPerformance = res.data[1];
                $scope.BatDismissal = res.data[2];
                $scope.Chart_BatDismissals($scope.BatDismissal);
                $scope.BowlDismissal = res.data[3];
                $scope.Chart_BowlDismissals($scope.BowlDismissal)
                $scope.BattingStats = res.data[4];
                $scope.BowlingStats = res.data[5];
                $scope.BattingSuggestionPie = res.data[6];
                $scope.Chart_BattingSuggestionPie($scope.BattingSuggestionPie);
                $scope.BowlingSuggestionPie = res.data[7];
                $scope.Chart_BowlingSuggestionPie($scope.BowlingSuggestionPie);
            }
        }).catch(err => {
            $scope.$parent.loaderCss = false;
            console.error(err);
        })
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


    ///REHAB UPLOADS

    $scope.getRehabUpload = function () {
        let url = $rootScope.path + 'Player/getRehabUploadV2?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.RehabData = res.data;
        })
    }
    $scope.downloadFile = function (file) {
        var link = document.createElement('a');
        link.href = '/Uploads/Rehab/' + file;
        link.download = file;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    ///VIDEO

    $scope.getVideos = function () {
        let url = $rootScope.path + '/VideoAnalyst/GetVideos?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            //$scope.videoData = res.data;
            $scope.vidDatas_Filtered = res.data[0];
        })
    }
    document.getElementById('VideoPlayernew').addEventListener('loadedmetadata', function (e) {

        if ($scope.txtPlayVIdeos == true && $scope.StartTimeTrim)
            this.currentTime = $scope.StartTimeTrim;

    }, false);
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
    $scope.clickNextVideonew = function () {
        $scope.VideoNextorPreviousnew('Next')
    };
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

        videoModal.hide();
    }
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
            if ($scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl) {

                filename = $scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl;
                $scope.CurrentVideoPlay = $scope.PlayingVideolist[$scope.VideoPlayingIndex];

            }

            document.getElementById("VideoPlayernew").src = null;

            videoModal.show();
            document.getElementById("VideoPlayernew").src = filename;
            $scope.pdfData = true;

            InitializeVideoEvents();
            var video = document.getElementById("VideoPlayernew");
            //video.playbackRate = $scope.VideoSpeed;



            $scope.BallTrackvisable = false;

        });
    }
    $scope.ScorecardPlay = function (id, color, trim) {

        var LibraryBallvideo = [...$scope.vidDatas_Filtered];
        var index = LibraryBallvideo.findIndex(function (item, i) {
            return item.Videoid === id && item.trim == trim;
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

                if (!StopMove) {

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

    ///PHYSOLOGICAL EVALUATION

    $scope.getCounilEval = function () {
        let url = $rootScope.path + 'Player/getPhysoclogicalEvaluationV2?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.CouncilData = res.data;
        })
    }

    ///FITNESS

    $scope.getfitness = function () {
        var url = $rootScope.path + 'Player/getFitnessData?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            var data = res.data;
            var HtmlTables = [];
            for (let i = 0; i < data.length; i++) {
                var FormName = data[i][0]["FormName"];
                if (data[i].length > 1) {
                    var htmlTable = '<div style="overflow-x: auto"><h5 class="fw-600 text-primary">' + FormName + '</h5></br><table class="table table-hover table-border table-bordered" cellspacing="0" style="width: 100%; overflow-x: auto;">';
                    htmlTable += '<thead class="rgba-blue-grey-strong white-text table-primary" style="text-align:center;text-transform:uppercase;">';
                    htmlTable += '<tr>';
                    for (var key in data[i][0]) {
                        if (data[i][0].hasOwnProperty(key)) {
                            if (
                                key !== "Test_Desc_1" &&
                                key !== "Autoid" &&
                                key !== "FormID" &&
                                key !== "FormName" &&
                                key !== "Userid" &&
                                key !== "Assigned_to" &&
                                key !== "ShowStatus" &&
                                key !== "KSCA_ID"
                            ) {
                                htmlTable += '<th>' + data[i][0][key] + '</th>';
                            }
                        }
                    }

                    htmlTable += '</tr>';
                    htmlTable += '</thead>';
                    htmlTable += '<tbody style="text-align:center;">';
                    for (var K = 1; K < data[i].length; K++) {
                        var day = data[i][K]; // Get the current day object
                        htmlTable += '<tr>';
                        for (var key in day) {
                            if (day.hasOwnProperty(key)) {
                                if (
                                    key !== "Test_Desc_1" &&
                                    key !== "Autoid" &&
                                    key !== "FormID" &&
                                    key !== "FormName" &&
                                    key !== "Userid" &&
                                    key !== "Assigned_to" &&
                                    key !== "ShowStatus" &&
                                    key !== "KSCA_ID"
                                ) {
                                    htmlTable += '<td>' + day[key] + '</td>'; // Add cell data to the row
                                }
                            }
                        }

                        htmlTable += '</tr>';
                    }

                    htmlTable += '</tbody>';
                    htmlTable += '</table></div>';
                    htmlTable = htmlTable.replace(/null/g, '');
                    HtmlTables.push(htmlTable);
                }
            }
            let htmlItems = ''
            HtmlTables.forEach(item => {
                htmlItems += item + '<br/>'
            })
            angular.element('#FitnessContainer').html(htmlItems);
            // exportMultipleToExcel(HtmlTables, 'Report');
        })
    }

    ////TIMELINE

    $scope.getTimeline = function () {
        let url = $rootScope.path + 'Player/getPlayerTimeline?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.timeline = res.data;
        })
    }

    ///FILE UPLOAD

    $scope.openDialog = function () {
        document.getElementById('fileid').click();
    }

    document.getElementById('fileid').addEventListener('change', submitFile);

    function submitFile() {
        if (!$scope.PlayerSelected) {
            return alertify.error("Please Select Player");
        }
        let files = document.getElementById('fileid').files;
        if (files.length === 0) {
            return alertify.error('Please Select file to Upload');
        }
        let data = new FormData();
        data.append('uid', $scope.PlayerSelected);
        for (let i = 0; i < files.length; i++) {
            data.append('file', files[i]);
        }
        let url = $rootScope.path + '/Player/uploadPlayerReport';
        appService.postAppend(url, data).then(res => {
            if (res.data === 'Success') {
                alertify.success('File Uploaded Successfully');
                document.getElementById('fileid').value = '';
                $scope.getPlayerUploads();

            }
            else {
                alertify.error(res.data);
            }
        })
    }

    $scope.getPlayerUploads = function () {
        let url = $rootScope.path + 'Player/getPlayerUploadsV2?UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.PlayerReportData = res.data;
        })
    }

    $scope.downloadPlayerUpload = function (file) {
        var link = document.createElement('a');
        link.href = '/Report/MyReports/' + file;
        link.download = file;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    }
    $scope.saveMonthlyTracker = function () {
        var textContent = $scope.quill.getText().trim();
        if (textContent.length === 0) {
            return alertify.error("Content is Empty");
        }
        let content = $scope.quill.root.innerHTML;
        content = content.replaceAll("'", "''");
        let data = new FormData();
        data.append('UID', $scope.PlayerSelected);
        data.append('content', content);
        data.append('month', $scope.monthSelect);
        data.append('year', $scope.yearSelect);
        appService.postAppend($rootScope.path + 'Player/PostMonthlyTracker', data).then(res => {
            if (res.data === 'Success') {
                document.getElementById("monthyTrackerModal_close").click();
                alertify.success("Monthly Tracker Updated Successfully");
                $scope.quill.setContents([]);
                $scope.getAllTrackerData();
            }
        })
    }
    $scope.getTrackerByMonth = function () {
        let data = new FormData();
        data.append('UID', $scope.PlayerSelected);
        data.append('month', $scope.monthSelect);
        data.append('year', $scope.yearSelect);
        appService.postAppend($rootScope.path + 'Player/GetMonthlyTracker', data).then(res => {
            if (res.data.length === 0) {
                $scope.quill.setContents([]);
            } else {
                $scope.quill.clipboard.dangerouslyPasteHTML(res.data[0].Comment);
            }
            
        })
    }
    $scope.getAllTrackerData = function () {
        let data = new FormData();
        data.append('UID', $scope.PlayerSelected);
        appService.postAppend($rootScope.path + 'Player/GetAllTrackerData', data).then(res => {
            $scope.TrackerData = res.data;
            $scope.groupedData = {};
            $scope.TrackerData.forEach(function (item) {
                var monthYearKey = item.Month + ', ' + item.Year;

                if (!$scope.groupedData[monthYearKey]) {
                    $scope.groupedData[monthYearKey] = {};
                }
                if (!$scope.groupedData[monthYearKey][item.formattedDate]) {
                    $scope.groupedData[monthYearKey][item.formattedDate] = [];
                }
                $scope.groupedData[monthYearKey][item.formattedDate].push(item);
            });

        })
    }
    angular.element(document).ready(function () {
        $scope.quill = new Quill('#editor-container', {
            theme: 'snow',  // Specify theme in the options
            placeholder: 'Monthly Tracker....',
            modules: {
                toolbar: [
                    [{ 'font': [] }],  // Font family
                    [{ 'size': [] }],  // Font size
                    ['bold', 'italic', 'underline', 'strike'], // Text styles
                    [{ 'color': [] }, { 'background': [] }],  // Text color, background color
                    [{ 'script': 'sub' }, { 'script': 'super' }], // Subscript, superscript
                    ['blockquote', 'code-block'], // Blockquote, code block
                    [{ 'header': 1 }, { 'header': 2 }], // Headers
                    [{ 'list': 'ordered' }, { 'list': 'bullet' }], // Lists
                    [{ 'align': [] }],  // Alignment
                    ['link'], // Link
                    ['clean'] // Remove formatting
                ]
            }
        });
    });

    
});