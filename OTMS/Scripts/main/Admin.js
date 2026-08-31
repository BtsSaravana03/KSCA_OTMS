app.controller("PlayerRegister", function ($scope, $rootScope, appService, $sessionStorage, $timeout) {
    $scope.pageLoadRegisterPlayer = function (classA) {
        $scope.UserId = $sessionStorage.UserID;
        if ($scope.UserId != '1') {
            document.getElementById('hideheader').classList.add('d-none');
        }
        $scope.$parent.toggleActiveAdmin = classA;
        $scope.FSA_Id_Admin = "";
        $scope.Player_Name_Admin = "";
        $scope.Player_UID_Admin = "";
        $scope.Category_Admin = "0";
        $scope.Batting_Style_ID_Admin = "0";
        $scope.Bowling_Style_ID_Admin = "0";
        $scope.Role_Admin = "0";
        $scope.Pace_Spin_Admin = "0";
        $scope.Bowling_Type_Group_ID_Admin = "0";
        var url = new URL(window.location.href);
        var fid = url.searchParams.get("fid");
        if (fid) {
            $scope.FSA_Id_Admin = parseInt(fid);
            $scope.Player_Name_Admin = url.searchParams.get("pname");
            $scope.Role_Admin = url.searchParams.get("r");
            $scope.Batting_Style_ID_Admin = url.searchParams.get("bat");
            $scope.Bowling_Style_ID_Admin = url.searchParams.get("bowl");
        }
        $scope.getBowlingMaster();
        $scope.LoadTeams();
        $scope.onTeamFilter();

    }
    $scope.createRegisterPlayersAdmin = function (fsa_id, player_name, player_uid, category, batting_style_id, bowling_style_id, role, pace_spin, bowling_type_group_id) {

        if (!$scope.Player_Name_Admin) return alertify.error("PlayerName Cannot be Empty!!");
        if (!$scope.Player_UID_Admin) return alertify.error("UID Cannot be Empty!!");
        //if ($scope.Player_UID_Admin[0].toUpperCase() !== "K" || $scope.Player_UID_Admin[1].toUpperCase() !== "S" || $scope.Player_UID_Admin[2].toUpperCase() !== "C" || $scope.Player_UID_Admin[3].toUpperCase() !== "A") {
        //    return alertify.error("UID Must Start with 'KSCA'");
        //}
        fsa_id = (fsa_id === undefined || fsa_id == '') ? "null" : fsa_id;
        player_name = (player_name === undefined || player_name == '') ? "null" : player_name;
        player_uid = (player_uid === undefined || player_uid == '') ? "null" : player_uid;
        category = (category === "0") ? "null" : category;
        batting_style_id = (batting_style_id === "0") ? "null" : batting_style_id;
        bowling_style_id = (bowling_style_id === "0") ? "null" : bowling_style_id;
        role = (role === "0") ? "null" : role;
        pace_spin = (pace_spin === "0") ? "null" : pace_spin;
        bowling_type_group_id = (bowling_type_group_id === "0") ? "null" : bowling_type_group_id;
        var player_dob = document.getElementById("Player_DOB").value;
        var batting_style = angular.element("#Batting_Style_ID option:selected").text();
        var bowling_style = angular.element("#Bowling_Style_ID option:selected").text();
        player_dob = (player_dob === "") ? "null" : player_dob;
        batting_style = (batting_style === "") ? "null" : batting_style;
        bowling_style = (bowling_style === "") ? "null" : bowling_style;

        var data = new FormData();
        data.append('FSA_ID', fsa_id);
        data.append('name', player_name);
        data.append('uid', player_uid);
        data.append('category', category);
        data.append('batting_type', batting_style);
        data.append('battingtype_id', batting_style_id);
        data.append('bowling_type', bowling_style);
        data.append('bowlingtype_id', bowling_style_id);
        data.append('role', role);
        data.append('pace_spin', pace_spin);
        data.append('bowlingtype_groupid', bowling_type_group_id);
        data.append('dob', player_dob);
        data.append('Gender', $scope.Gender_Admin ? $scope.Gender_Admin : 'null');
        var url = $rootScope.path + "/Admin/InsertRegisterPlayers";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Player Details Registered Successfully");
                $scope.onTeamFilter();
                $scope.FSA_Id_Admin = "";
                $scope.Player_Name_Admin = "";
                $scope.Player_UID_Admin = "";
                $scope.Category_Admin = "0";
                $scope.Batting_Style_ID_Admin = "0";
                $scope.Bowling_Style_ID_Admin = "0";
                $scope.Role_Admin = "0";
                $scope.Gender_Admin = '';
                $scope.Pace_Spin_Admin = "0";
                $scope.Bowling_Type_Group_ID_Admin = "0";
                document.getElementById("Player_DOB").value = "";
                $timeout(function () {
                    angular.element('#MultipleAssignUser').val(null);
                    angular.element('#MultipleAssignUser').trigger('change');
                }, 0);
            }
            else if (res.data == "Exist") {
                alertify.error("Player UID Already Exist!");
            } else {
                alertify.error("Error Creating Player");
            }
        })
    }
    $scope.editRegisterPlayersAdmin = function (Playerid, PlayerName, UID, Category, Role, PaceorSpin, DOB, BowlingTypeId, BattingTypeId, BowlingTypeGroupID, FSA_ID, Gender) {
        $scope.SelectedFSA_Admin = (FSA_ID === null) ? '' : FSA_ID;
        $scope.SelectedPlayer_ID_Admin = (Playerid === null) ? '' : Playerid;
        $scope.SelectedPlayer_UID_Admin = (UID === null) ? '' : UID;
        $scope.SelectedPlayer_Name_Admin = (PlayerName === null) ? '' : PlayerName;
        $scope.SelectedCategory_Admin = (Category === null) ? "" : Category.toString();
        $scope.SelectedBatting_Style_ID_Admin = (BattingTypeId === null) ? "0" : BattingTypeId.toString();
        $scope.SelectedBowling_Style_ID_Admin = (BowlingTypeId === null) ? "0" : BowlingTypeId.toString();
        $scope.SelectedRole_Admin = (Role === null) ? "0" : Role;
        $scope.SelectedPace_Spin_Admin = (PaceorSpin === null) ? "0" : PaceorSpin.toString();
        $scope.Selected_Gender_Admin = (Gender === null) ? "" : Gender.toString();
        $scope.SelectedBowling_Type_Group_ID_Admin = (BowlingTypeGroupID === null) ? "0" : BowlingTypeGroupID.toString();
        document.getElementById("SelectedPlayer_DOB").value = (DOB === null) ? '' : new Date(DOB).toISOString().substring(0, 10);
        var category = null;
        if (Category) {
            category = Category.split(',');
        }

        $timeout(function () {
            $('#MultipleAssignUser_Edit').select2({
                dropdownParent: $("#UserEditModal"),
                placeholder: "Select Age Category",
                allowClear: true,
                width: '100%'
            });
            angular.element('#MultipleAssignUser_Edit').val(category);
            angular.element('#MultipleAssignUser_Edit').trigger('change');
        }, 0)


    }
    $scope.saveChangesRegisterPlayersAdmin = function (selectedplayer_id, selectedplayer_uid, selectedplayer_name, selectedcategory, selectedbatting_style_id, selectedBowling_style_id, selectedrole, selectedpace_spin, selectedbowling_type_group_id, selectedfsaID) {
        if (selectedplayer_uid[0].toUpperCase() !== "K" || selectedplayer_uid[1].toUpperCase() !== "S" || selectedplayer_uid[2].toUpperCase() !== "C" || selectedplayer_uid[3].toUpperCase() !== "A") {
            return alertify.error("UID Must Start with 'KSCA'");
        }
        if (!$scope.Selected_Gender_Admin) {
            return alertify.error("Player Gender is Mandatory");
        }
        selectedplayer_id = (selectedplayer_id === "") ? "null" : selectedplayer_id;
        selectedplayer_name = (selectedplayer_name === "") ? "null" : selectedplayer_name;
        selectedplayer_uid = (selectedplayer_uid === "") ? "null" : selectedplayer_uid;
        selectedcategory = (selectedcategory === "0") ? "null" : selectedcategory;
        selectedbatting_style_id = (selectedbatting_style_id === "0") ? "null" : selectedbatting_style_id;
        selectedBowling_style_id = (selectedBowling_style_id === "0") ? "null" : selectedBowling_style_id;
        selectedrole = (selectedrole === "0") ? "null" : selectedrole;
        selectedpace_spin = (selectedpace_spin === "0") ? "null" : selectedpace_spin;
        selectedbowling_type_group_id = (selectedbowling_type_group_id === "0") ? "null" : selectedbowling_type_group_id;
        selectedfsaID = (selectedfsaID === "") ? "null" : selectedfsaID;
        var selectedplayer_dob = document.getElementById("SelectedPlayer_DOB").value;
        var selectedbatting_style = angular.element("#SelectedBatting_Style_ID option:selected").text();
        var selectedbowling_style = angular.element("#SelectedBowling_Style_ID option:selected").text();
        selectedplayer_dob = (selectedplayer_dob === "") ? "null" : selectedplayer_dob;
        selectedbatting_style = (selectedbatting_style === "") ? "null" : selectedbatting_style;
        selectedbowling_style = (selectedbowling_style === "") ? "null" : selectedbowling_style;

        var data = new FormData();
        data.append('player_id', selectedplayer_id);
        data.append('name', selectedplayer_name);
        data.append('uid', selectedplayer_uid);
        data.append('category', selectedcategory);
        data.append('batting_type', selectedbatting_style);
        data.append('battingtype_id', selectedbatting_style_id);
        data.append('bowling_type', selectedbowling_style);
        data.append('bowlingtype_id', selectedBowling_style_id);
        data.append('role', selectedrole);
        data.append('pace_spin', selectedpace_spin);
        data.append('bowlingtype_groupid', selectedbowling_type_group_id);
        data.append('fsaId', selectedfsaID);
        data.append('dob', selectedplayer_dob);
        data.append('gender', $scope.Selected_Gender_Admin ? $scope.Selected_Gender_Admin : 'null');
        var url = $rootScope.path + "/Admin/UpdateRegisterPlayersDetails";
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {
                alertify.success("Player Details Updated Successfully");
                $scope.onTeamFilter($scope.selectedTeamId);
                $scope.$evalAsync(function () {
                    angular.element('#MultipleAssignUser_Edit').select2("val", "");
                });
                angular.element('#PlayerEditModal_close').click();

            }


        })
    }
    $scope.onTeamFilter = function (tid) {
        if ($scope.PlayerRegisterDataTable) {
            if (tid) {
                $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/getAllRegisterPlayers?teamid=" + tid).load();
            }
            else {
                $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/getAllRegisterPlayers").load();
            }
        } else {
            $scope.loadAllRegisterPlayers();
        }
    }
    $scope.loadAllRegisterPlayers = function () {
        var url = $rootScope.path + "/Admin/getAllRegisterPlayers";
        angular.element(document).ready(function () {
            $scope.PlayerRegisterDataTable = $('#search-results').DataTable({
                "paging": true, // Enable pagination
                "pageLength": 10, // Number of items per page
                "ajax": {
                    "url": url,
                    "dataSrc": function (json) {
                        if (json.length === 0) {
                            console.log('No data found');
                        }
                        return json;
                    }
                },
                "columns": [
                    { "data": "PlayerId" },
                    { "data": "UID" },
                    { "data": "FSA_ID" },
                    { "data": "PlayerName" },
                    { "data": "AgeCategory" },
                    { "data": "BattingShort" },
                    { "data": "BowlingShort" },
                    { "data": "Role" },
                    {
                        "data": null,
                        "render": function (data, type, m) {
                            return `<i class="fa-duotone fa-pen" data-bs-toggle="modal" data-bs-target="#UserEditModal"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, row) {
                            // Custom rendering function for 'age' column with additional attribute
                            return `<i class="fa-duotone fa-trash"></i>`;
                        }
                    }
                ],
                "columnDefs": [
                    {
                        "targets": -1, // Target the last column
                        "createdCell": function (td, cellData, rowData, row, col) {
                            $(td).on('click', function () {
                                $scope.deleteRegisterPlayersAdmin(rowData.PlayerId);
                            });
                        }
                    },
                    {
                        "targets": -2, // Target the second-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                $scope.editRegisterPlayersAdmin(m.PlayerId, m.PlayerName, m.UID, m.AgeCategory, m.Role, m.PaceorSpin, m.DOB_new, m.BowlingTypeId, m.BattingTypeid, m.BowlingTypeGroupID, m.FSA_ID, m.Gender);
                            });
                        }
                    }
                ]
            });
        });
    }
    $scope.LoadTeams = function () {
        var url = $rootScope.path + 'Admin/GetAllTeams_New';
        appService.getData(url).then(res => {
            $scope.Teams = res.data;
        })
    }

});









//SESSION MASTER
app.controller("SessionController", function ($scope, $rootScope, $http, $sessionStorage, $timeout, appService) {
    $scope.$on('SessionEvent', function (event, args) {
        $scope.pageLoadSessionCreation(args.data);
    });

    $scope.pageLoadSessionCreation = function (camp) {
        $scope.UserId = $sessionStorage.UserID;
        if ($scope.PlayerRegisterDataTable) {
            $scope.PlayerRegisterDataTable.destroy();
        }
        $scope.campSelected = camp;
        $scope.getSessionPlayers();
        $scope.loadSession();
        $scope.getFilterValues();
        $scope.userSelected = '';
        $scope.CategorySelected = '';
        $scope._Session = { Role: [], User: [], Category: [], Player: [] }
        $scope._EditSession = { Role: [], User: [], Category: [], Player: [] }
    }
    $scope.ageCategoryDropdown = [{ name: "U-14", value: "U-14" }, { name: "U-16", value: "U-16" }, { name: "U-19", value: "U-19" }, { name: "U-23", value: "U-23" }, { name: "Senior", value: "Senior" }];
    $scope.getRole = function () {
        var url = $rootScope.path + '/Admin/GetRoleMaster';
        appService.getData(url).then(res => {
            $scope.Rolemaster = res.data;
        })
    }
    $scope.getSessionPlayers = function () {
        var url = $rootScope.path + "/Admin/GetPlayersSession";
        $http.get(url).then(function mySuccess(response) {
            $scope.EventNames = response.data[4];
            $scope.Assignroles = response.data[2];
            $scope.Assignusers = response.data[3];
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.InsertSessionPlayers = function () {
        if ($scope._Session.Player.length === 0 || $scope._Session.User.length === 0 || $scope._Session.Role.length === 0) {
            return alertify.error('Mandatory Fields are Empty');
        }
        var data = new FormData();
        data.append('sessionName', $scope.SessionName_Admin);
        data.append('playerId', $scope._Session.Player.join());
        data.append('campid', $scope.campId);
        data.append('Supportuser', $scope._Session.User.join());
        data.append('Supportrole', $scope._Session.Role.join());
        data.append('AgeCategory', $scope._Session.Category.join());
        let startdate = document.getElementById('startdate_model').value;
        startdate = startdate.replaceAll("T", " ");
        data.append('Startdate', startdate);
        var url = $rootScope.path + "Admin/InsertNewSession";
        appService.postAppend(url, data).then(function mySuccess(response) {
            if (response.data == 'Exist') return alertify.error("Session Name Already Exist!!")
            if (response.data == 'Success') {
                alertify.success('Inserted Successfully');
                $scope.campId = "";
                $scope.SessionName_Admin = "";
                $scope._Session.Player.length = 0; $scope._Session.User.length = 0; $scope._Session.Role.length = 0; $scope._Session.Category.length = 0;
                document.getElementById('startdate_model').value = "";
                $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/GetSessionMaster?camp=" + $scope.campSelected).load();
            }
            else {
                alertify.error('Error Inserting!');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.onCategoryChange = function (category) {
        if (!category || !Array.isArray(category) || category.length === 0) {
            $scope.Playerfilter = [];
            return;
        }
        const playersSet = new Set($scope.playersName.map(player => player.AgeCategory));
        const filteredData = $scope.playersName.filter(player => category.includes(player.AgeCategory));
        $scope.Playerfilter = filteredData;
    }
    $scope.playersSelectAll = function () {
        if ($scope.selectAllPlayers) {
            $scope.Playerfilter.forEach(r => {
                if (r.UID) {
                    $scope._Session.Player.push(r.UID);
                }
            })
        } else {
            $scope._Session.Player = [];
        }

    }
    $scope.onCampChange = function () {
        $scope.getCampPlayer();
        $scope.GetSessionStaffRoles();
    }
    $scope.getCampPlayer = function () {
        var url = $rootScope.path + '/Admin/GetPlayersFromCamp'
        var data = new FormData();
        data.append('campid', $scope.campId)
        appService.postAppend(url, data).then(res => {
            $scope.playersName = res.data;
        })
    }
    $scope.GetSessionStaffRoles = function () {
        var url = $rootScope.path + '/Admin/GetSessionStaffRoles';
        var data = new FormData();
        data.append('campid', $scope.campId);
        appService.postAppend(url, data).then(res => {
            $scope.SupportRoles = res.data[0];
            $scope.SupportUsers = res.data[1];
        })
    }

    $scope.loadSession = function () {
        angular.element(document).ready(function () {
            
            var url = $rootScope.path + 'Admin/GetSessionMaster?camp=' + $scope.campSelected;
            $scope.PlayerRegisterDataTable = $('#dataTable').DataTable({
                "paging": true, // Enable pagination
                "pageLength": 10, // Number of items per page
                "ajax": {
                    "url": url,
                    "dataSrc": function (json) {
                        if (json.length === 0) {
                            console.log('No data found');
                        }
                        return json;
                    }
                },
                "columns": [
                    {
                        "data": "Session_Name",
                        "type": "session-name" 
                    },
                    {
                        "data": "AgeCategory",
                        "render": function (data, type, row) {
                            if (data && typeof data === 'string') {
                                return data.split(',').join(', ');
                            }
                            return data;
                        }
                    },
                    { "data": "USERNAME" },
                    {
                        "data": null,
                        "render": function (data, type, row) {
                            // Custom rendering function for 'age' column with additional attribute
                            return `<i class="fa-duotone fa-rotate"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, m) {
                            return `<i class="fa-duotone fa-pen" data-bs-toggle="modal" data-bs-target="#EditModalSession" data-bs-dismiss="modal"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, row) {
                            // Custom rendering function for 'age' column with additional attribute
                            return `<i class="fa-duotone fa-trash"></i>`;
                        }
                    }
                ],
                "order": [[1, 'asc']],
                "columnDefs": [
                    {
                        "targets": -1, // Target the last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                if ($scope.UserId == '39' || $scope.UserId == '1') {
                                    $scope.deleteSessionAdmin(m.SessionId);
                                }
                                else {
                                    alertify.error("You are not Authorized");
                                }

                            });
                        }
                    },
                    {
                        "targets": -2, // Target the second-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                $scope.EditSessionMaster(m.CAMP_NAME, m.Camp_ID, m.SessionId, m.Assign_Role, m.Assign_User, m.date, m.Activity, m.FitnessActivity, m.enddateNew, m.Session_Name);
                            });
                        }
                    },
                    {
                        "targets": -3, // Target the third-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                syncList(m.Camp_ID, m.SessionId);
                            });
                        }
                    }
                ]
            });
        });
    }
    jQuery.extend(jQuery.fn.dataTableExt.oSort, {
        "session-name-pre": function (a) {
            // Extract the numeric part of the session name
            var numericPartA = a.match(/\d+/);
            // If numeric part exists, parse it as an integer, otherwise, default to 0
            return parseInt(numericPartA, 10) || 0;
        },
        "session-name-asc": function (a, b) {
            return ((a < b) ? -1 : ((a > b) ? 1 : 0));
        },
        "session-name-desc": function (a, b) {
            return ((a < b) ? 1 : ((a > b) ? -1 : 0));
        }
    });
    //$scope.getSessionMaster = function () {
    //    var table = $('#Table').DataTable().destroy();
    //    var url = $rootScope.path + '/Admin/GetSessionMaster'
    //    appService.getData(url).then(res => {
    //        $scope.SessionTable = res.data;
    //        $timeout(() => { new DataTable('#Table') }, 0);
    //    }).catch(err => {
    //        throw err;
    //    })
    //}
    $scope.EditSessionMaster = function (name, camp, session, role, user, date, activity, fitnessactivity, enddate, sname) {
        $scope.CurrentSessionId = session;
        $scope.CurrSessionName = sname;
        $scope.SelectedCampName = name;
        $scope._EditSession.Role = [];
        $scope._EditSession.User = [];
        $scope._EditSession.Player = [];
        document.getElementById('Selectdate_model').value = date;
        var url = $rootScope.path + '/Admin/GetPlayersForEditSession'
        var data = new FormData();
        data.append('campid', camp);
        data.append('sessionid', session);
        appService.postAppend(url, data).then(res => {
            if (res.data.length > 0) {
                $scope.EditCampPart = res.data[0];
                $scope.EditSessionPart = res.data[1];
                var data0 = [...$scope.EditCampPart];
                var data1 = [...$scope.EditSessionPart];
                data0.forEach(i => {
                    data1.forEach(j => {
                        if (i.Player_UID === j.Player_UID) {
                            $scope._EditSession.Player.push(j.Player_UID)
                        };
                    })
                })
            }
            $scope.AssignEditRoleChange(role, user)
            
        })
    }
    $scope.UpdateSessionParticipants = function () {
        if ($scope._EditSession.User.length === 0 || $scope._EditSession.Player.length === 0 || $scope._EditSession.Role.length === 0) {
            return alertify.error("Mandatory Fields are Empty");
        }
        var data = new FormData();
        data.append('playerId', $scope._EditSession.Player.join());
        data.append('Sessionid', $scope.CurrentSessionId);
        data.append('assignroles', $scope._EditSession.Role.join());
        data.append('assignusers', $scope._EditSession.User.join());
        let date = document.getElementById('Selectdate_model').value;
        date = date.replaceAll("T", " ");
        data.append('SessionDate', date);
        data.append('sessionname', $scope.CurrSessionName);
        var url = $rootScope.path + '/Admin/UpdateSessionParticipants'
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                alertify.success("Player Updated Successfully");
                $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/GetSessionMaster?camp=" + $scope.campSelected).load();

            } else {
                alertify.error("Error Updating");
            }
        })
    }
    $scope.AssignRoleChange = function (id) {
        const idSet = new Set(id);
        const filteredData = $scope.SupportUsers.filter(user => idSet.has(user.Role.toString()));
        $scope.SupportUsersFiltered = filteredData;

    }
    $scope.AssignEditRoleChange = function (role, user) {
        let url = $rootScope.path + "/Admin/GetCampRoles";
        let data = new FormData();
        data.append('Role', role);
        appService.postAppend(url, data).then(res => {
            $scope.FilterStaffUsers_Edit = res.data;
            if (role) {
                role = role.split(',');
                for (var i = 0; i < role.length; i++) {
                    $scope._EditSession.Role.push(parseInt(role[i]));
                }
            }
            if (user) {
                user = user.split(',');
                for (var i = 0; i < user.length; i++) {
                    $scope._EditSession.User.push(parseInt(user[i]));
                }
            }

        })
    }
    $scope.SupportRoleChange = function () {
        let url = $rootScope.path + "/Admin/GetCampRoles";
        let data = new FormData();
        data.append('Role', $scope.ModelRole_Admin)
        appService.postAppend(url, data).then(res => {
            $scope.SupportStaffUsers = res.data;
        })
    }

});




//SESSION MASTER
app.controller("SessionController", function ($scope, $rootScope, $http, $sessionStorage, $timeout, appService) {
    $scope.$on('SessionEvent', function (event, args) {
        $scope.pageLoadSessionCreation(args.data);
    });

    $scope.pageLoadSessionCreation = function (camp) {
        $scope.UserId = $sessionStorage.UserID;
        if ($scope.PlayerRegisterDataTable) {
            $scope.PlayerRegisterDataTable.destroy();
        }
        $scope.campSelected = camp;
        $scope.getSessionPlayers();
        $scope.loadSession();
        $scope.getFilterValues();
        $scope.userSelected = '';
        $scope.CategorySelected = '';
        $scope._Session = { Role: [], User: [], Category: [], Player: [] }
        $scope._EditSession = { Role: [], User: [], Category: [], Player: [] }
    }
    $scope.ageCategoryDropdown = [{ name: "U-14", value: "U-14" }, { name: "U-16", value: "U-16" }, { name: "U-19", value: "U-19" }, { name: "U-23", value: "U-23" }, { name: "Senior", value: "Senior" }];
    $scope.getRole = function () {
        var url = $rootScope.path + '/Admin/GetRoleMaster';
        appService.getData(url).then(res => {
            $scope.Rolemaster = res.data;
        })
    }
    $scope.getSessionPlayers = function () {
        var url = $rootScope.path + "/Admin/GetPlayersSession";
        $http.get(url).then(function mySuccess(response) {
            $scope.EventNames = response.data[4];
            $scope.Assignroles = response.data[2];
            $scope.Assignusers = response.data[3];
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.InsertSessionPlayers = function () {
        if ($scope._Session.Player.length === 0 || $scope._Session.User.length === 0 || $scope._Session.Role.length === 0) {
            return alertify.error('Mandatory Fields are Empty');
        }
        var data = new FormData();
        data.append('sessionName', $scope.SessionName_Admin);
        data.append('playerId', $scope._Session.Player.join());
        data.append('campid', $scope.campId);
        data.append('Supportuser', $scope._Session.User.join());
        data.append('Supportrole', $scope._Session.Role.join());
        data.append('AgeCategory', $scope._Session.Category.join());
        let startdate = document.getElementById('startdate_model').value;
        startdate = startdate.replaceAll("T", " ");
        data.append('Startdate', startdate);
        var url = $rootScope.path + "Admin/InsertNewSession";
        appService.postAppend(url, data).then(function mySuccess(response) {
            if (response.data == 'Exist') return alertify.error("Session Name Already Exist!!")
            if (response.data == 'Success') {
                alertify.success('Inserted Successfully');
                $scope.campId = "";
                $scope.SessionName_Admin = "";
                $scope._Session.Player.length = 0; $scope._Session.User.length = 0; $scope._Session.Role.length = 0; $scope._Session.Category.length = 0;
                document.getElementById('startdate_model').value = "";
                $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/GetSessionMaster?camp=" + $scope.campSelected).load();
            }
            else {
                alertify.error('Error Inserting!');
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.onCategoryChange = function (category) {
        if (!category || !Array.isArray(category) || category.length === 0) {
            $scope.Playerfilter = [];
            return;
        }
        const playersSet = new Set($scope.playersName.map(player => player.AgeCategory));
        const filteredData = $scope.playersName.filter(player => category.includes(player.AgeCategory));
        $scope.Playerfilter = filteredData;
    }
    $scope.playersSelectAll = function () {
        if ($scope.selectAllPlayers) {
            $scope.Playerfilter.forEach(r => {
                if (r.UID) {
                    $scope._Session.Player.push(r.UID);
                }
            })
        } else {
            $scope._Session.Player = [];
        }

    }
    $scope.onCampChange = function () {
        $scope.getCampPlayer();
        $scope.GetSessionStaffRoles();
    }
    $scope.getCampPlayer = function () {
        var url = $rootScope.path + '/Admin/GetPlayersFromCamp'
        var data = new FormData();
        data.append('campid', $scope.campId)
        appService.postAppend(url, data).then(res => {
            $scope.playersName = res.data;
        })
    }
    $scope.GetSessionStaffRoles = function () {
        var url = $rootScope.path + '/Admin/GetSessionStaffRoles';
        var data = new FormData();
        data.append('campid', $scope.campId);
        appService.postAppend(url, data).then(res => {
            $scope.SupportRoles = res.data[0];
            $scope.SupportUsers = res.data[1];
        })
    }

    $scope.loadSession = function () {
        angular.element(document).ready(function () {
            
            var url = $rootScope.path + 'Admin/GetSessionMaster?camp=' + $scope.campSelected;
            $scope.PlayerRegisterDataTable = $('#dataTable').DataTable({
                "paging": true, // Enable pagination
                "pageLength": 10, // Number of items per page
                "ajax": {
                    "url": url,
                    "dataSrc": function (json) {
                        if (json.length === 0) {
                            console.log('No data found');
                        }
                        return json;
                    }
                },
                "columns": [
                    { "data": "Session_Name" },
                    {
                        "data": "AgeCategory",
                        "render": function (data, type, row) {
                            if (data && typeof data === 'string') {
                                return data.split(',').join(', ');
                            }
                            return data;
                        }
                    },
                    { "data": "USERNAME" },
                    {
                        "data": null,
                        "render": function (data, type, m) {
                            return `<i class="fa-solid fa-rotate"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, m) {
                            return `<i class="fa-duotone fa-pen" data-bs-toggle="modal" data-bs-target="#EditModalSession" data-bs-dismiss="modal"></i>`;
                        }
                    },
                    {
                        "data": null,
                        "render": function (data, type, row) {
                            // Custom rendering function for 'age' column with additional attribute
                            return `<i class="fa-duotone fa-trash"></i>`;
                        }
                    }
                ],
                "columnDefs": [
                    {
                        "targets": -1, // Target the last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                if ($scope.UserId == '39' || $scope.UserId == '1') {
                                    $scope.deleteSessionAdmin(m.SessionId);
                                }
                                else {
                                    alertify.error("You are not Authorized");
                                }

                            });
                        }
                    },
                    {
                        "targets": -2, // Target the second-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                $scope.EditSessionMaster(m.CAMP_NAME, m.Camp_ID, m.SessionId, m.Assign_Role, m.Assign_User, m.date, m.Activity, m.FitnessActivity, m.enddateNew, m.Session_Name);
                            });
                        }
                    },
                    {
                        "targets": -3, // Target the second-to-last column
                        "createdCell": function (td, cellData, m, row, col) {
                            $(td).on('click', function () {
                                syncList(m.Camp_ID, m.SessionId)
                            });
                        }
                    }
                ]
            });
        });
    }
    //$scope.getSessionMaster = function () {
    //    var table = $('#Table').DataTable().destroy();
    //    var url = $rootScope.path + '/Admin/GetSessionMaster'
    //    appService.getData(url).then(res => {
    //        $scope.SessionTable = res.data;
    //        $timeout(() => { new DataTable('#Table') }, 0);
    //    }).catch(err => {
    //        throw err;
    //    })
    //}
    $scope.EditSessionMaster = function (name, camp, session, role, user, date, activity, fitnessactivity, enddate, sname) {
        $scope.CurrentSessionId = session;
        $scope.CurrSessionName = sname;
        $scope.SelectedCampName = name;
        $scope._EditSession.Role = [];
        $scope._EditSession.User = [];
        $scope._EditSession.Player = [];
        document.getElementById('Selectdate_model').value = date;
        var url = $rootScope.path + '/Admin/GetPlayersForEditSession'
        var data = new FormData();
        data.append('campid', camp);
        data.append('sessionid', session);
        appService.postAppend(url, data).then(res => {
            if (res.data.length > 0) {
                $scope.EditCampPart = res.data[0];
                $scope.EditSessionPart = res.data[1];
                var data0 = [...$scope.EditCampPart];
                var data1 = [...$scope.EditSessionPart];
                data0.forEach(i => {
                    data1.forEach(j => {
                        if (i.Player_UID === j.Player_UID) {
                            $scope._EditSession.Player.push(j.Player_UID)
                        };
                    })
                })
            }
            $scope.AssignEditRoleChange(role, user)
            
        })
    }
    $scope.UpdateSessionParticipants = function () {
        if ($scope._EditSession.User.length === 0 || $scope._EditSession.Player.length === 0 || $scope._EditSession.Role.length === 0) {
            return alertify.error("Mandatory Fields are Empty");
        }
        var data = new FormData();
        data.append('playerId', $scope._EditSession.Player.join());
        data.append('Sessionid', $scope.CurrentSessionId);
        data.append('assignroles', $scope._EditSession.Role.join());
        data.append('assignusers', $scope._EditSession.User.join());
        let date = document.getElementById('Selectdate_model').value;
        date = date.replaceAll("T", " ");
        data.append('SessionDate', date);
        data.append('sessionname', $scope.CurrSessionName);
        var url = $rootScope.path + '/Admin/UpdateSessionParticipants'
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                alertify.success("Player Updated Successfully");
                $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/GetSessionMaster?camp=" + $scope.campSelected).load();

            } else {
                alertify.error("Error Updating");
            }
        })
    }
    $scope.AssignRoleChange = function (id) {
        const idSet = new Set(id);
        const filteredData = $scope.SupportUsers.filter(user => idSet.has(user.Role.toString()));
        $scope.SupportUsersFiltered = filteredData;

    }
    $scope.AssignEditRoleChange = function (role, user) {
        let url = $rootScope.path + "/Admin/GetCampRoles";
        let data = new FormData();
        data.append('Role', role);
        appService.postAppend(url, data).then(res => {
            $scope.FilterStaffUsers_Edit = res.data;
            if (role) {
                role = role.split(',');
                for (var i = 0; i < role.length; i++) {
                    $scope._EditSession.Role.push(parseInt(role[i]));
                }
            }
            if (user) {
                user = user.split(',');
                for (var i = 0; i < user.length; i++) {
                    $scope._EditSession.User.push(parseInt(user[i]));
                }
            }

        })
    }
    $scope.SupportRoleChange = function () {
        let url = $rootScope.path + "/Admin/GetCampRoles";
        let data = new FormData();
        data.append('Role', $scope.ModelRole_Admin)
        appService.postAppend(url, data).then(res => {
            $scope.SupportStaffUsers = res.data;
        })
    }

    $scope.deleteSessionAdmin = function (id) {
        if (confirm("Are you sure, You want to delete this Session?")) {
            var url = $rootScope.path + '/Admin/DeleteSession';
            var data = new FormData();
            data.append('id', id);
            appService.postAppend(url, data).then(res => {
                if (res.data === "Success") {
                    alertify.success("Session Deleted Successfully");
                    $scope.PlayerRegisterDataTable.ajax.url($rootScope.path + "/Admin/GetSessionMaster?camp=" + $scope.campSelected).load();
                }
                else {
                    alertify.error("Error Deleting Session");
                }
            });
        }
    }

    $scope.getFilterValues = function () {
        let url = $rootScope.path + 'Admin/GetSessionFilters';
        appService.getData(url).then(res => {
            $scope.campfilter = res.data[0];
            $scope.userfilter = res.data[1];
            $scope.CategoryFilter = res.data[2];
        }).catch(err => {
            console.error(err + '-' + url);
        })
    }

    $scope.applySessionFilter = function () {
        var table = $('#Table').DataTable().destroy();
        let data = [...$scope.SessionTable_Filter];
        if ($scope.campSelected || $scope.userSelected || $scope.CategorySelected) {
            if ($scope.campSelected != '') {
                data = data.filter(i => {
                    return i.Camp_ID == $scope.campSelected;
                })
            }
            if ($scope.userSelected != '') {
                data = data.filter(i => {
                    if (i.Assign_User.includes(',')) {
                        return checkUser(i);
                    }
                    else {
                        return i.Assign_User === $scope.userSelected.toString();
                    }

                })
            }
            if ($scope.CategorySelected != '') {
                data = data.filter(i => {
                    return i.AgeCategory.includes($scope.CategorySelected);
                })
            }
            $scope.SessionTable = data;
        }
        else {
            $scope.SessionTable = data;
        }
        $timeout(() => { new DataTable('#Table') }, 0);
    }
    function checkUser(item) {
        var arr = item.Assign_User.split(',');
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === $scope.userSelected.toString()) {
                return true;
            }

        }
        return false;
    }
    function syncList(camp, session) {
        let data = new FormData();
        data.append('camp', camp);
        data.append('session', session);
        let url = $rootScope.path + 'Admin/SyncPlayersSession';
        appService.postAppend(url, data).then(res => {
            if (res.data === 'Success') {
                alertify.success("Sync Successful");
            } else {
                alertify.error("Something Went Wrong");
            }
        })
    }
})

app.controller('MedicIndex', function ($scope, $rootScope,appService,$compile) {
    $scope.PageLoadMedicIndex = function () {
        $scope.getAllUsers();
        var url_string = window.location.href;
        var url = new URL(url_string);
        var id = url.searchParams.get("id");
        $scope.getSeason();
        $scope.ModuleSelect = id.toString();
        if ($scope.ModuleSelect === '3') {
            $scope.UserSelect = '0'
            $scope.getAllSCData()
        } else if ($scope.ModuleSelect === '2') {
            $scope.UserSelect = '0';
            $scope.ModuleSelectUserChange();
            $scope.$parent.getAgeCategory();
        }

    }
    $scope.getSeason = function () {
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
            $scope.seasonSelect = $scope.currSeason;
        })
    }
    $scope.ageCategoryFilter = function (item) {
        return !$scope.ageCategorySelect || item.Age_Category.includes($scope.ageCategorySelect);
    };
    $scope.getAllUsers = function () {
        let url = $rootScope.path + 'Admin/GetAllUsers';
        appService.getData(url).then(res => {
            $scope.Users = res.data;
            $scope.ModuleSelectChange()
        })
    }
    $scope.ModuleSelectChange = function () {
        let Role;
        if ($scope.ModuleSelect == '1') {
            Role = '9';
        } else if ($scope.ModuleSelect == '3') {
            Role = '10';
        }
        else if ($scope.ModuleSelect == '2') {
            Role = '11';
            $scope.ModuleSelectUserChange();
        }
        var data = [...$scope.Users];
        data = data.filter(i => {
            return i.ROLE == Role;
        })
        $scope.FilteredUsers = data;
    }
    $scope.ModuleSelectUserChange = function () {
        if ($scope.ModuleSelect === '3') {
            $scope.summarySc = '';
            if ($scope.UserSelect != '0') {
                $scope.getBreakup();
            }
                $scope.getAllSCData();
        }
        if (($scope.ModuleSelect && $scope.UserSelect != '0') || $scope.ModuleSelect == '2') {
            let data = new FormData();
            data.append('Report', $scope.ModuleSelect);
            data.append('Userid', $scope.UserSelect);
            let url = $rootScope.path + 'Admin/MedicStaffReport';
            appService.postAppend(url, data).then(res => {
                //console.log(res.data);
                    $scope.filterData = res.data;
            }).catch(err => {
                console.error(`URL:${url},ERROR:${err}`);
            })
        }

    }
    $scope.SetFormtoLock = function (autoid, lockvalue) {
        let data = new FormData();
        data.append('id', autoid);
        data.append('lockValue', lockvalue);
        let url = $rootScope.path + 'Admin/SetFormLock';
        appService.postAppend(url, data).then(res => {
            if (res.data === 'Success') {
                if (lockvalue === '1') {
                    alertify.success("Form Locked Successfully");
                } else {
                    alertify.success("Form UnLocked Successfully");
                }
                $scope.ModuleSelectUserChange()
            } else {
                alertify.error("Error Occurred!");
            }
        }).catch(err => {
            console.error(`URL:${url},ERROR:${err}`);
        })
    }
    $scope.getBreakup = function () {
        var url = $rootScope.path + 'Admin/getBreakupScoach?id=' + $scope.UserSelect;
        appService.getData(url).then(res => {
            $scope.summarySc = res.data[0];
        })
    }
    $scope.getAllSCData = function () {
        let url = $rootScope.path + 'Admin/SCoachFullReport?user=' + $scope.UserSelect;
        appService.getData(url).then(res => {
            console.log(res.data);
                $scope.filterDataSC = res.data;

        }).catch(err => {
            console.error(`URL:${url},ERROR:${err}`);
        })
    }
    function exportMultipleToExcel(htmlContents, fileName) {
        var wb = XLSX.utils.book_new();
        htmlContents.forEach(function (htmlContent, index) {
            var ws = XLSX.utils.table_to_sheet(htmlContent.table[0]);
            XLSX.utils.book_append_sheet(wb, ws, htmlContent.name);
        });

        var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
        var blobData = new Blob([s2ab(wbout)], { type: 'application/octet-stream' });
        var link = document.createElement('a');
        link.href = window.URL.createObjectURL(blobData);
        link.setAttribute('download', fileName + '.xlsx');
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    function s2ab(s) {
        var buf = new ArrayBuffer(s.length);
        var view = new Uint8Array(buf);
        for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
        return buf;
    }
    $scope.downloadReport = function (c, s, u) {
        var url = $rootScope.path + 'MedicCouncil/generateTestReport?camp=' + c + '&session=' + s +'&UserId='+u;
        appService.getData(url).then(res => {
            var data = res.data;
            var HtmlTables = [];
            for (let i = 0; i < data.length; i++) {
                var FormName = data[i][0]["FormName"];
                if (data[i].length > 1) {
                    var htmlTable = '<table id="dynamicTable" class="table table-hover table-border table-bordered" cellspacing="0" style="width: 100%; overflow-x: auto; white-space: nowrap;">';
                    htmlTable += '<thead class="rgba-blue-grey-strong white-text" style="text-align:center;text-transform:uppercase;">';
                    htmlTable += '<tr>';
                    for (var key in data[i][0]) {
                        if (data[i][0].hasOwnProperty(key)) {
                            if (
                                key !== "Autoid" &&
                                key !== "FormID" &&
                                key !== "FormName" &&
                                key !== "Userid" &&
                                key !== "Assigned_to" &&
                                key !== "ShowStatus" &&
                                key !== "CampId" &&
                                key !== "SessionId" &&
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
                                    key !== "Autoid" &&
                                    key !== "FormID" &&
                                    key !== "FormName" &&
                                    key !== "Userid" &&
                                    key !== "Assigned_to" &&
                                    key !== "ShowStatus" &&
                                    key !== "CampId" &&
                                    key !== "SessionId" &&
                                    key !== "KSCA_ID"
                                ) {
                                    htmlTable += '<td>' + day[key] + '</td>'; // Add cell data to the row
                                }
                            }
                        }

                        htmlTable += '</tr>';
                    }

                    htmlTable += '</tbody>';
                    htmlTable += '</table>';
                    htmlTable = htmlTable.replace(/null/g, '');
                    HtmlTables.push({ table: $compile(htmlTable)($scope), name: FormName });
                }
            }
           // exportMultipleToExcel(HtmlTables, 'Report');
        })
    }

});

app.controller('inactiveUsersController', function ($scope, $rootScope, appService) {
    $scope.pageLoad = function () {
        $scope.getInactiveUsers()
    }

    $scope.getInactiveUsers = function () {
        let url = $rootScope.path + 'Admin/getInactiveUsers';
        appService.getData(url).then(res => {
            $scope.data = res.data;
        })
    }
})