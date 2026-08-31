
app.controller("SelectorViewPlayers", function ($scope, $rootScope, $http) {
    $scope.PageLoadViewPlayer = function () {

        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.view = url.searchParams.get("view");
        if (($scope.view !== null && $scope.view.toLowerCase() === "mobile")) {
            document.getElementsByClassName('app-header')[0].style.display = 'none';
            $scope.view = 'mobile';
        }
        $scope.toggleActiveSelector = 'SE-ViewPlayers';
        $scope.ctab = 'Teams';
        $scope.BattingFilter = "None";
        $scope.AgeCategoryFilter = "None";
        $scope.BowlingFilter = "None";
        $scope.GetAssignedViewPlayersDD_Selector();
        $scope.$parent.getSeason();
        $scope.GetListFav();
    }
    $scope.GetAssignedViewPlayersDD_Selector = function () {
        var url = $rootScope.path + "Selector/GetTournamentNames";
        $http.get(url).then(function successCallback(response) {
            $scope.CompetitionNames_Trdo = response.data;
            //$scope.compid = response.data[0].CompId.toString();
            //$scope.getPlayerStats();
        }, function errorCallback(response) {
            console.log(response.status);
        });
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
    $scope.getPlayerStats = function (fil) {
        var url;
        $scope.$parent.loaderCss = true;
        if (fil) {
            url = $rootScope.path + 'Admin/getPlayerStats?recordtype=all&compid=' + fil;
        } else {
            if ($scope.compid) {
                url = $rootScope.path + 'Admin/getPlayerStats?recordtype=all&compid=' + $scope.compid;
            } else {
                $scope.$parent.loaderCss = false;
                return;
            }
           
        }
        $http.get(url).then(function mySuccess(response) {
            $scope.$parent.loaderCss = false;
            $scope.ViewPlayerStats_1 = JSON.parse(JSON.stringify(response.data));
            $scope.ViewPlayerStats = response.data.Teams;
            $scope.ViewPlayerStatsFiltered = response.data;
            $scope.ViewbowlerStats = response.data.Bowling;
            $scope.ViewfielderStats = response.data.Fielding;
            $scope.selectOptionPlayer = '1';
            console.log($scope.ViewPlayerStatsFiltered);
            $scope.selectOptionPlayerChange($scope.selectOptionPlayer, true);
        }, function myError(response) {
            $scope.$parent.loaderCss = false;
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.selectOptionPlayerChange = function (option, sts) {
        if (sts) {
            $scope.BattingFilter = "None";
            $scope.AgeCategoryFilter = "None";
            $scope.BowlingFilter = "None";
        }
        let scope1 = [...$scope.ViewPlayerStats_1.Teams];
        let scope2 = [...$scope.ViewPlayerStats_1.Bowling];
        let scope3 = [...$scope.ViewPlayerStats_1.Fielding];
        //$scope.filter = false;
        //$scope.BattingFilter = "None";
        option = $scope.selectOptionPlayer;
        var data = scope1;
        var data2 = scope2;
        var data3 = scope3;
        var temp = data
        var temp2 = data2;
        var temp3 = data3;

        if (option == 1) {
            $scope.filter = true;
            if (($scope.A1 || $scope.A || $scope.B1 || $scope.B || $scope.C1 || $scope.C)) {
                $scope.type = 'Grade';
                var tempnew1 = temp.filter(filterByJob, 'Grade');
                var tempnew2 = temp2.filter(filterByJob, 'Grade');
                var tempnew3 = temp3.filter(filterByJob, 'Grade');
                showArray(tempnew1, tempnew2, tempnew3);
            } else {
                $scope.type = 'All';
                var tempnew1 = temp.filter(filterByJob, 'All');
                var tempnew2 = temp2.filter(filterByJob, 'All');
                var tempnew3 = temp3.filter(filterByJob, 'All');
                showArray(tempnew1, tempnew2, tempnew3);
            }
        } else if (option == 2) {
            $scope.filter = false;
            $scope.ViewPlayerStatsFiltered.Teams = temp.filter(i => {
                return i.FormEntries == 1;
            })
            $scope.ViewPlayerStatsFiltered.Bowling = temp2.filter(i => {
                return i.FormEntries == 1;
            })
            $scope.ViewPlayerStatsFiltered.Fielding = temp3.filter(i => {
                return i.FormEntries == 1;
            })
        }
        else if (option == 3) {
            $scope.filter = false;
            $scope.ViewPlayerStatsFiltered.Teams = data;
            $scope.ViewPlayerStatsFiltered.Bowling = data2;
            $scope.ViewPlayerStatsFiltered.Fielding = data3;
        }
    }
    $scope.changecompetition = function (fil) {
        $scope.getPlayerStats(fil);
        $scope.filter = false;
    }
    $scope.BattingFilterChange = function (order, sts) {
        if (sts) {
            $scope.AgeCategoryFilter = "None";
        }

        $scope.selectOptionPlayerChange($scope.selectOptionPlayer, false);
        order = $scope.BattingFilter;
        if (order === "None") return $scope.ViewPlayerStatsFiltered.Teams;
        let data = [...$scope.ViewPlayerStatsFiltered.Teams];
        //console.log(data);
        data = data.filter(i => {
            if (i.BattingOrder) {
                return i.BattingOrder.includes(order);
            }

        });
        $scope.ViewPlayerStatsFiltered.Teams = data;
    }
    $scope.AgeCategoryFilterChange = function (order) {
        if ($scope.ctab === "Teams") {
            $scope.BattingFilterChange($scope.BattingFilter, false);
            if (order === "None") return $scope.ViewPlayerStatsFiltered.Teams;
        } else if ($scope.ctab === "Bowling") {
            $scope.BowlingFilterChange($scope.BowlingFilter, false)
            if (order === "None") return $scope.ViewPlayerStatsFiltered.Bowling;
        } else if ($scope.ctab === "Fielding") {
            $scope.selectOptionPlayerChange($scope.selectOptionPlayer, false);
            if (order === "None") return $scope.ViewPlayerStatsFiltered.Fielding;
        }
        //if (order === "None") return $scope.ViewPlayerStatsFiltered.Teams;
        let data;
        if ($scope.ctab === "Teams") {
            data = [...$scope.ViewPlayerStatsFiltered.Teams];
        } else if ($scope.ctab === "Bowling") {
            data = [...$scope.ViewPlayerStatsFiltered.Bowling];
        } else if ($scope.ctab === "Fielding") {
            data = [...$scope.ViewPlayerStatsFiltered.Fielding];
        }

        //console.log(data);
        data = data.filter(i => {
            if (i.AgeCategory) {
                return i.AgeCategory === order;
            }

        });
        if ($scope.ctab === "Teams") {
            $scope.ViewPlayerStatsFiltered.Teams = data;
        } else if ($scope.ctab === "Bowling") {
            $scope.ViewPlayerStatsFiltered.Bowling = data;
        } else if ($scope.ctab === "Fielding") {
            $scope.ViewPlayerStatsFiltered.Fielding = data;
        }

    }
    $scope.BowlingFilterChange = function (option, sts) {
        if (sts) {
            $scope.AgeCategoryFilter = "None";
        }
        $scope.selectOptionPlayerChange($scope.selectOptionPlayer, false);
        option = $scope.BowlingFilter;
        if (option === "None") return $scope.ViewPlayerStatsFiltered.Bowling;
        let data = [...$scope.ViewPlayerStatsFiltered.Bowling];
        //console.log(data);
        data = data.filter(i => {
            if (i.BowlingType) {
                if (option === "LAP,RAP") {
                    return i.BowlingType === "LAP" || i.BowlingType == "RAP";
                } else {
                    return i.BowlingType == option;
                }

            }

        });
        $scope.ViewPlayerStatsFiltered.Bowling = data;
    }
    function filterByJob(e, f) {
        if (e.GRADE != '-' && $scope.type == 'Grade') {
            return document.getElementById(e.GRADE).checked;
        } else {
            if (e.GRADE != '-') {
                return true;
            }
        }
    }
    function showArray(data1, data2, data3) {
        $scope.ViewPlayerStatsFiltered.Teams = data1;
        $scope.ViewPlayerStatsFiltered.Bowling = data2;
        $scope.ViewPlayerStatsFiltered.Fielding = data3;
    }
    $scope.generatePDF = function (tab, name) {
        var table = angular.element('#pills-tabContent-' + tab).tableToJSON();
        var formType;
        if (tab == 'Teams') {
            formType = 'Batting'
        } else {
            formType = tab;
        }
        var Header = angular.element("#inputGroupSelectCompidHeader option:selected").text() + '\n \n' + formType + ' Form';
        var columns;
        if (tab == 'Teams') {
            columns = [{
                title: "Player",
                dataKey: "Player"
            },
            {
                title: "Mts",
                dataKey: "Mts"
            },
            {
                title: "Inn",
                dataKey: "Inn"
            },
            {
                title: "Runs",
                dataKey: "Runs"
            },
            {
                title: "Balls",
                dataKey: "Balls"
            },
            {
                title: "Avg",
                dataKey: "Avg"
            },
            {
                title: "SR",
                dataKey: "SR"
            },
            {
                title: "NO",
                dataKey: "NO"
            },
            {
                title: "HS",
                dataKey: "HS"
            },
            {
                title: "50s",
                dataKey: "50s"
            },
            {
                title: "100s",
                dataKey: "100s"
            },
            {
                title: "Grade",
                dataKey: "Grade"
            },
            ];
        }
        else if (tab == 'Bowling') {
            columns = [{
                title: "Player",
                dataKey: "Player"
            },
            {
                title: "Mts",
                dataKey: "Mts"
            },
            {
                title: "Inn",
                dataKey: "Inn"
            },
            {
                title: "Overs",
                dataKey: "Overs"
            },
            {
                title: "Runs",
                dataKey: "Runs"
            },
            {
                title: "Wkts",
                dataKey: "Wkts"
            },
            {
                title: "Extras",
                dataKey: "Extras"
            },
            {
                title: "Maiden",
                dataKey: "Maiden"
            },
            {
                title: "5w",
                dataKey: "5w"
            },
            {
                title: "BBI",
                dataKey: "BBI"
            },
            {
                title: "Avg",
                dataKey: "Avg"
            },
            {
                title: "Grade",
                dataKey: "Grade"
            },
            ];
        }
        else if (tab == 'Fielding') {
            columns = [{
                title: "Player",
                dataKey: "Player"
            },
            {
                title: "Matches",
                dataKey: "Matches"
            },
            {
                title: "Catch",
                dataKey: "Catch"
            },
            {
                title: "Stumping",
                dataKey: "Stumping"
            }]
        }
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
            startY: 80
        };

        doc.autoTable(columns, rows, options)
        doc.save(name + '.pdf');

    }
    $scope.AddPlayersToList_ModelSelector = function (playerid, playername) {
        $scope.SuperSelectorPlayerID = playerid;
        $scope.SuperSelectorPlayerName = playername;
        $scope.SelectionNameDD_SuperSelector = [...new Map($scope.getFavorites.map(item =>
            [item['SelectionName'], item])).values()];
    }
    $scope.AddPlayersToList = function () {
        var SelectionName;
        if ($scope.CreateNewSelectionSuperselector_Value && $scope.CreateNewSelectionSuperselector_Value.length > 0) {
            SelectionName = $scope.CreateNewSelectionSuperselector_Value;
        } else {
            SelectionName = $scope.SelectionNameDD_Value;
        }
        if (SelectionName.length > 0) {
            $http({
                method: 'POST',
                url: $rootScope.path + "Selector/AddToList",
                data: {
                    playerid: $scope.SuperSelectorPlayerID,
                    playername: $scope.SuperSelectorPlayerName,
                    SelectionName: SelectionName
                }
            }).then(function successCallback(response) {
                if (response.data == "Success") {
                    alertify.success("Player Added To List");
                    document.getElementById('AddListEdit_close').click();
                    $scope.GetListFav();
                    $scope.CreateNewSelectionSuperselector_Value = '';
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
        else {
            alertify.error("Selection Name Cannot be Empty");
        }

    }
    $scope.onChangeFormat = function () {
        $scope.compid = '';
        var data = [...$scope.CompetitionNames_Trdo];
        var format = $scope.Formatid;
        var comp = '';
        data.forEach(i => {
            if (i.Matchtypeid == format) {
                comp += i.CompId+',';
            }
        })
        comp = comp.replace(/,+$/, '');
        $scope.changecompetition(comp);
    }
    $scope.onChangeGender = function () {
        //$scope.compid = '';
        //var data = [...$scope.CompetitionNames_Trdo];
        //var Gender = $scope.Gender;
        //var comp = '';
        //data.forEach(i => {
        //    if (i.Gender == Gender) {
        //        comp += i.CompId + ',';
        //    }
        //})
        //comp = comp.replace(/,+$/, '');
        //$scope.changecompetition(comp);
    }

});