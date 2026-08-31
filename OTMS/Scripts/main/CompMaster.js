app.controller("CompetitionMaster", function ($scope, $http,$rootScope, appService) {
    $scope.$parent.toggleActiveAdmin = 'A-Master';

    /*COMPETITION TEAM*/
    $scope.PageLoadCompTeam = function () {
        $scope.GetCompetitionTeam();
    }
    $scope.GetCompetitionTeam = function () {
        var url = $rootScope.path + "Admin/GetCompetitionTeam";
        $http.get(url).then(function mySuccess(response) {
            $scope.Compnames = response.data[0];
            $scope.Teamlist = response.data[1];
            $scope.Teams = response.data[2];
            angular.element('#CompAdmin').select2({
                width: '100%'
            });
        })
    }
    $scope.SelectedComp_change = function () {
        var data = [...$scope.Teams];
        $scope.SelectedTeams_filtered = data.filter(i => {
            return i.Compid == $scope.SelectedCompetition;
        })
        if ($scope.SelectedTeams_filtered.length == 0) {
            angular.forEach($scope.Teamlist, function (team, index) {
                team.IsSelected = false;
            })
        } else {
            angular.forEach($scope.Teamlist, function (team, index) {
                team.IsSelected = false;
            });
            angular.forEach($scope.SelectedTeams_filtered, function (data, index) {
                angular.forEach($scope.Teamlist, function (team, index) {

                    if (team.TeamID == data.TeamID) {
                        team.IsSelected = true;
                    }
                });
            });
        }
    }
    $scope.SelectedTeams_filtered = [];
    $scope.toggleSelectTeam = function (Team) {
        var existcount = 0;
        if (Team.IsSelected == undefined || Team.IsSelected == null || Team.IsSelected == false)
            Team.IsSelected = true;
        else if (Team.IsSelected == true) {
            Team.IsSelected = false;
            angular.forEach($scope.SelectedTeams_filtered, function (item, index) {
                if (item.TeamName == Team.TeamName) {
                    $scope.SelectedTeams_filtered.splice(index, 1);
                    existcount = existcount + 1;
                }
            });
        }
        if (existcount == 0) {
            var currentTeam = angular.copy(Team);
            currentTeam.TeamId = parseInt($scope.SelectedTeam);
            currentTeam.CompId = parseInt($scope.SelectedCompetition);
            currentTeam.ShirtNo = "0";
            currentTeam.IsSelected = false;
            $scope.SelectedTeams_filtered.push(currentTeam);
        }
    };
    $scope.getClassName = function (Team) {

        var varClassName = 'fa fa-plus-circle UnselectListbox';
        if (Team.IsSelected == true) {
            varClassName = 'fa fa-minus-circle selectListbox';
        }
        return (varClassName);
    };
    $scope.InsertCompTeam = function () {
        var data = new FormData();
        data.append('CompId', $scope.SelectedCompetition);
        if ($scope.SelectedTeams_filtered.length == 0) {
            return alertify.error("Select Team!!");
        }
        let teamJson = JSON.stringify($scope.SelectedTeams_filtered);
        data.append('Teamarray', teamJson);
        var url = $rootScope.path + "Admin/InsertCompetitionTeam";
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
                $scope.GetCompetitionTeam();
                $scope.SelectedCompetition = '';
                $scope.searchbox = '';
                $scope.SelectedTeams_filtered = [];
            }
            else {
                alertify.error('Error Inserting!');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    /*COMPETITION SQUAD*/

    $scope.PageLoadCompSquad = function () {
        $scope.GetCompetitionSquad();
    }

    $scope.GetCompetitionSquad = function () {
        var url = $rootScope.path + "Admin/GetCompetitionSquad";
        $http.get(url).then(function mySuccess(response) {
            $scope.Compnames = response.data[0];
            $scope.TeamNames = response.data[2];
            $scope.playerslist = response.data[3];
            $scope.selectedplayerslist = response.data[4];
            angular.element('#CompAdmin').select2({
                width: '100%'
            });
            angular.element('#CompteamAdmin').select2({
                width: '100%'
            });
        })
    }
    $scope.SelectCompAdmin_change = function () {
        var data = [...$scope.TeamNames];
        $scope.TeamNames_filtered = data.filter(t => {
            return t.Compid == $scope.SelectedCompetition;
        })
    }
    $scope.SelectTeamPlayers_change = function () {
        var data = [...$scope.selectedplayerslist];
        $scope.SelectedTeamPlayers_filtered = data.filter(p => {
            return p.Teamid == $scope.SelectedTeam && p.Competitionid == $scope.SelectedCompetition;
        });
        if ($scope.SelectedTeamPlayers_filtered.length == 0) {
            angular.forEach($scope.playerslist, function (player, index) {
                player.IsSelected = false;
            });
        } else {
            angular.forEach($scope.playerslist, function (player, index) {
                player.IsSelected = false;
            });
            angular.forEach($scope.SelectedTeamPlayers_filtered, function (selectplayer, index) {
                angular.forEach($scope.playerslist, function (player, index) {

                    if (player.PlayerId == selectplayer.PlayerId) {
                        player.IsSelected = true;
                    }
                });
            });
        }
    }
    $scope.SelectedTeamPlayers_filtered = [];
    $scope.toggleSelectItem = function (Player) {
        var existcount = 0;
        if (Player.IsSelected == undefined || Player.IsSelected == null || Player.IsSelected == false)
            Player.IsSelected = true;
        else if (Player.IsSelected == true) {
            Player.IsSelected = false;
            angular.forEach($scope.SelectedTeamPlayers_filtered, function (item, index) {
                if (item.PlayerName == Player.PlayerName) {
                    $scope.SelectedTeamPlayers_filtered.splice(index, 1);
                    existcount = existcount + 1;
                }
            });
        }
        if (existcount == 0) {
            var currentPlayer = angular.copy(Player);
            currentPlayer.TeamId = parseInt($scope.SelectedTeam);
            currentPlayer.CompId = parseInt($scope.SelectedCompetition);
            currentPlayer.ShirtNo = "0";
            currentPlayer.IsSelected = false;
            $scope.SelectedTeamPlayers_filtered.push(currentPlayer);
        }
    };
    $scope.getClassName = function (Player) {

        var varClassName = 'fa fa-plus-circle UnselectListbox';
        if (Player.IsSelected == true) {
            varClassName = 'fa fa-minus-circle selectListbox';
        }
        return (varClassName);
    };
    $scope.InsertCompSquad = function () {
        var data = new FormData();
        data.append('compid', $scope.SelectedCompetition);
        data.append('teamid', $scope.SelectedTeam);
        if ($scope.SelectedTeamPlayers_filtered.legend == 0) {
            return alertify.error("Select Team Players!!");
        }
        let playersJson = JSON.stringify($scope.SelectedTeamPlayers_filtered);
        data.append('playerarry', playersJson);
        var url = $rootScope.path + "Admin/InsertCompetitionSquad";
        var result = $http.post(
            url,
            data, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            if (response.data == 'Success') {
                alertify.success('Inserted Successfully!');
                $scope.GetCompetitionSquad();
                $scope.SelectedCompetition = '';
                $scope.SelectedTeam = '';
                $scope.searchbox = '';
                $scope.SelectedTeamPlayers_filtered = [];
            }
            else {
                alertify.error('Error Inserting!')
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    //************************************************* VENUES START *************************************************//

    $scope.createVenuesAdmin = function (stadium_name, city, fsaid) {
        if (!stadium_name) return alertify.error('Please Enter Stadium Name');
        fsaid = (fsaid === "") ? "null" : fsaid;
        city = (city === "") ? "null" : city;
        var data = new FormData();
        data.append('stadium_name', stadium_name);
        data.append('city', city);
        data.append('FSA__ID', fsaid);
        var url = $rootScope.path + "/Admin/InsertVenues";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Venue Details Registered Successfully");
                $scope.loadAllVenues();
                $scope.Stadium_Name_Admin = "";
                $scope.City_Admin = "";
                $scope.FSA_Id_Admin = "";
            }
        })
    }

    $scope.editVenuesAdmin = function (StadiumId, StadiumName, City, FSA_ID) {
        $scope.SelectedStadium_Id_Admin = (StadiumId === null) ? '' : StadiumId;
        $scope.SelectedStadium_Name_Admin = (StadiumName === null) ? '' : StadiumName;
        $scope.SelectedCity_Admin = (City === null) ? '' : City;
        $scope.SelectedFSA_Id_Admin = (FSA_ID === null) ? '' : FSA_ID;
    }

    $scope.saveChangesVenuesAdmin = function (selectedstadium_name_admin, selectedcity_admin, selectedfsa_id_admin) {
        if (!selectedstadium_name_admin) return alertify.error('Please Enter Stadium Name');
        selectedfsa_id_admin = (selectedfsa_id_admin === "") ? "null" : selectedfsa_id_admin;
        selectedcity_admin = (selectedcity_admin === "") ? "null" : selectedcity_admin;
        var data = new FormData();
        data.append('stadium_id', $scope.SelectedStadium_Id_Admin);
        data.append('stadium_name', selectedstadium_name_admin);
        data.append('city', selectedcity_admin);
        data.append('fsa_id', selectedfsa_id_admin);
        var url = $rootScope.path + "/Admin/UpdateVenuesDetails";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Venue Details Updated Successfully");
                $scope.loadAllVenues();
                angular.element('#VenueEditModal_close').click();
            }
        })
    }

    $scope.loadAllVenues = function () {
        var url = $rootScope.path + "/Admin/getAllVenues";
        $http.get(url).then(function mySuccess(response) {
            $scope.CreateVenues_Admin = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.PageLoadVenues = function () {
        $scope.FSA_Id_Admin = "";
        $scope.City_Admin = "";
        $scope.loadAllVenues();
    }

    //************************************************* VENUES END *************************************************//
    /*CREATE COMPETITION*/

    $scope.PageLoadCreateComp = function () {
        $scope.ShowCompetition();
        $scope.$parent.getSeason();
    }
    $scope.ShowCompetition = function () {
        var url = $rootScope.path + "Admin/ShowCompetition";
        $http.get(url).then(function mySuccess(response) {
            $scope.ShowCompetition_New = response.data;
            console.log($scope.ShowCompetition_New);
        })
    }
    $scope.InsertCompetition = function () {
        var data = new FormData();
        if (!$scope.CompetitionName_Admin || !$scope.Match_TypeAdmin || !$scope.Gender_Admin) {
           return alertify.error("Mandatory Fields are Empty!!");
        }
        data.append('compname', $scope.CompetitionName_Admin);
        data.append('matchtypeid', $scope.Match_TypeAdmin);
        var match_typeid = angular.element("#matchtypeAdmin option:selected").text();
        data.append('matchtype', match_typeid);
        data.append('Fsacompid', $scope.FsaCompID_Admin);
        data.append('agecategory', $scope.Age_CategoryAdmin);
        data.append('gender', $scope.Gender_Admin);
        var url = $rootScope.path + "Admin/InsertNewCompetition";
        appService.postAppend(url, data).then(response => {
            if (response.data == "Success") {
                alertify.success('Inserted Successfully');
                $scope.CompetitionName_Admin = '';
                $scope.Match_TypeAdmin = '';
                $scope.FsaCompID_Admin = '';
                $scope.Age_CategoryAdmin = '';
                $scope.Gender_Admin = '';
                $scope.ShowCompetition();
            }
            else {
                alertify.error('Error Inserting!');
            }
        }).catch(err => {
            console.error(err);
            alertify.error("Something Went Wrong!!");
        })
    }
    $scope.editInsertComp = function (item) {
        $scope.SelectedCompId_Admin = item.CompId;
        $scope.SelectedName_Admin = item.Name.toString();
        $scope.SelectedFSAId_Admin = item.FSA_CompID;
        $scope.SelectedMatchType_Admin = (item.Matchtypeid == null) ? '' : item.Matchtypeid.toString();
        $scope.SelectedAge_Admin = (item.Agecategory == null) ? '' : item.Agecategory.toString();
        $scope.Selectedgender_Admin = (item.Gender == null) ? '' : item.Gender.toString();
        $scope.seasonSelect = (item.Season == null) ? '' : item.Season.toString();
    }
    $scope.saveChangesInsertComp = function () {
        var data = new FormData();
        data.append('compid', $scope.SelectedCompId_Admin);
        data.append('compname', $scope.SelectedName_Admin);
        data.append('fsacompid', $scope.SelectedFSAId_Admin);
        data.append('matchtypeid', $scope.SelectedMatchType_Admin);
        var match_typeid = angular.element('#selectmatchtype option:selected').text();
        data.append('matchtype', match_typeid);
        data.append('agecategory', $scope.SelectedAge_Admin);
        data.append('gender', $scope.Selectedgender_Admin);
        data.append('Season', $scope.seasonSelect);
        var url = $rootScope.path + "Admin/UpdateCompetitionInsert";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success('Updated Successfully');
                $scope.ShowCompetition();
                angular.element('#EditModal_close').click();
            }
            else {
                alertify.error('Error Updating!')
            }
        }).catch(err => {
            alertify.error("Something Went Wrong!");
        })
    }

    //************************************************* CREATE TEAM START *************************************************//

    $scope.createTeamsAdmin = function (team_name, prefix, fsaid) {
        if (!team_name) return alertify.error('Please Enter Team Name');
        fsaid = (fsaid === "") ? "null" : fsaid;
        prefix = (prefix === "") ? "null" : prefix;
        var data = new FormData();
        data.append('team_name', team_name);
        data.append('team_name_prefix', prefix);
        data.append('FSA__ID', fsaid);
        var url = $rootScope.path + "/Admin/InsertTeams";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Team Details Registered Successfully");
                $scope.loadAllTeams();
                $scope.Team_Name_Admin = "";
                $scope.Team_Prefix_Admin = "";
                $scope.Team_FSA_Id_Admin = "";
            }
        })
    }

    $scope.editTeamsAdmin = function (TeamId, TeamName, Prefix, FSA_ID) {
        $scope.SelectedTeam_Id_Admin = (TeamId === null) ? '' : TeamId;
        $scope.SelectedTeam_Name_Admin = (TeamName === null) ? '' : TeamName;
        $scope.SelectedTeam_Prefix_Admin = (Prefix === null) ? '' : Prefix;
        $scope.SelectedTeam_FSA_Id_Admin = (FSA_ID === null) ? '' : FSA_ID;
    }

    $scope.saveChangesTeamsAdmin = function (selectedteam_name_admin, selectedteam_prefix_admin, selectedteam_fsa_id_admin) {
        if (!selectedteam_name_admin) return alertify.error('Please Enter Team Name');
        selectedteam_fsa_id_admin = (selectedteam_fsa_id_admin === "") ? "null" : selectedteam_fsa_id_admin;
        selectedteam_prefix_admin = (selectedteam_prefix_admin === "") ? "null" : selectedteam_prefix_admin;
        var data = new FormData();
        data.append('team_id', $scope.SelectedTeam_Id_Admin);
        data.append('team_name', selectedteam_name_admin);
        data.append('team_prefix', selectedteam_prefix_admin);
        data.append('fsa_id', selectedteam_fsa_id_admin);
        var url = $rootScope.path + "/Admin/UpdateTeamsDetails";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Team Details Updated Successfully");
                $scope.loadAllTeams();
                angular.element('#TeamEditModal_close').click();
            }
        })
    }

    $scope.loadAllTeams = function () {
        var url = $rootScope.path + "/Admin/getAllTeams";
        $http.get(url).then(function mySuccess(response) {
            $scope.CreateTeams_Admin = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.PageLoadTeams = function () {
        $scope.Team_FSA_Id_Admin = "";
        $scope.Team_Prefix_Admin = "";
        $scope.loadAllTeams();
    }

    //************************************************* CREATE TEAM END *************************************************//

})