
app.controller("CoachController", function ($scope, $rootScope, $http, $linq, appService, $timeout) {
    $scope.getUserDetails();
    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActiveCoach = classA;
        if (classA === 'CH-PlayerFeedback') {
           // $scope.GetForms();
        }
        else if (classA === 'CH-Schedule') {
            $scope.getFlag();
        }
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.cid = url.searchParams.get("c");
        $scope.sid = url.searchParams.get("s");

        $scope.FetchPlayerdata();
        $scope.TagsTabels();
    }

    $scope.FetchPlayerdata = function () {
        var url = $rootScope.path + '/Coach/GetDashboardmasterdata';
        appService.getData(url).then(res => {
            if (res.data.DataSet && res.data.DataSet.length > 0) {
                $scope.TotalSessions = res.data.DataSet[0] || [];
                $scope.TotalParticipations = res.data.DataSet[1].filter(x => x.NoofVideos > 0) || [];
                $scope.Totalvideodeliveries = res.data.Videocount;

                $scope.CoachSessionGroups = res.data.DataSet[0] || [];
                $scope.CoachGroupPlayers = res.data.DataSet[1] || [];
                $scope.CoachPlayerMappingMaster = res.data.DataSet[1] || [];
                $scope.CoachMaster = res.data.DataSet[2] || [];
                $scope.selectedPlayers = [];
                $scope.selectedCoachs = [];
                $scope.groupmodel = "0";
                $scope.isLoading = false;
            }
            
        });
    };

    $scope.GetForms = function () {
        var url = $rootScope.path + "MedicCouncil/GetTestForms";
        appService.getData(url).then(res => {
            $scope.CampName = res.data[1];
            $scope.dupes_CampName = getUniqueListBy(res.data[1], 'CampId')
            $scope.SessionName = res.data[2];
            if ($scope.cid && $scope.sid) {
                $scope.SelectedCoach_Camp = $scope.cid.toString();
                $scope.OnCoachCamp_change();
                $scope.SelectCoach_Session = $scope.sid.toString();
                $scope.OnCoachSession_change()
            }
        })
    }
    $scope.getFlag = function () {
        let url = $rootScope.path + 'Coach/GetInjuryFlag';
        appService.getData(url).then(res => {
            if (res.data == "True") {
                $scope.showInjury = 'True';
                $scope.getInjured();
            } else {
                $scope.showInjury = 'False';
            }
        })
    }
    $scope.OnCoachCamp_change = function () {
        //var data = [...$scope.SessionName];
        //data = data.filter(i => {
        //    return i.Camp_ID == $scope.SelectedCoach_Camp && i.Assign_User.includes($scope.$parent.UserID);
        //})
        //$scope.dupes_SessionName = getUniqueListBy(data, 'SessionId')
        //if ($scope.cid && $scope.sid) {
        //    $scope.SelectCoach_Session = $scope.sid.toString();
        //    $scope.OnCoachSession_change()
        //}
        $scope.SelectCoach_Session = '';
        var url = $rootScope.path + 'coach/getSessions?campid=' + $scope.SelectedCoach_Camp + '&UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.Session = res.data;
            $scope.getVideos();
        })
    }
    $scope.OnCoachSession_change = function () {
        //var data = [...$scope.SessionName];
        //data = data.filter(i => {
        //    return i.SessionId == $scope.SelectCoach_Session && i.Camp_ID == $scope.SelectedCoach_Camp && i.Assign_User.includes($scope.$parent.UserID);
        //})
        //$scope.SessionNameFiltered = data;
        //console.log(data);
        $scope.getVideos()
    }
    function getUniqueListBy(arr, key) {
        return [...new Map(arr.map(item => [item[key], item])).values()]
    }
    $scope.getInjured = function () {
        $scope.$parent.loaderCss = true;
        var url = $rootScope.path + 'MedicCouncil/getInjured';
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

    ///NEW COACH JS

    angular.element('#playerSelect').select2({
        width: '100%',
        ajax: {
            url: $rootScope.path + 'coach/searchPlayers',
            dataType: 'json',
            delay: 250,
            data: function (params) {
                return {
                    search: params.term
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
        $scope.SelectedCoach_Camp = '';
        $scope.SelectCoach_Session = '';
        $scope.PlayerSelected = e.target.value;
        await getCampsByPlayer($scope.PlayerSelected);
        $scope.getVideos();
    });

    function getCampsByPlayer(uid) {
        const url = $rootScope.path + 'coach/getCampsByPlayer?uid=' + uid;
        appService.getData(url).then(res => {
            $scope.CampName = res.data;
        }).catch(err => {
            console.error($rootScope.path + 'coach/getCampsByPlayer', err)
        })
    }

    $scope.getVideos = function () {
        let url = $rootScope.path + 'Coach/getVideos';
        let data = new FormData();
        data.append('UID', $scope.PlayerSelected);
        data.append('camp', $scope.campselect);
        data.append('session', $scope.Sessionselect);
        appService.postAppend(url, data).then(res => {
            $scope.vidDatas = res.data;
        })
    };

    //Uploadsection

    $scope.openuploadvideomodal = function () {
        $scope.sessiongroup = '';
        $scope.selectedPlayers = [];
        $scope.selectedCoachs = [];
        $scope.FetchPlayerdata();
        $('#videouploadmodal').modal('show');
    };

    $scope.changeGroup = function (sessionid) {
        if (sessionid == "0" || sessionid == "") {
            $scope.CoachGroupPlayers = $scope.CoachPlayerMappingMaster
        }
        else {
            // Ensure data exists
            if (!$scope.CoachSessionGroups || $scope.CoachSessionGroups.length === 0) {
                $scope.CoachGroupPlayers = [];
                return;
            }
            // Find the selected group by ID
            const selectedGroup = $scope.CoachSessionGroups.find(g => g.SessionId == sessionid);

            if (selectedGroup && selectedGroup.GroupPlayers) {
                const playerIds = selectedGroup.GroupPlayers
                    .split(',')
                    .map(id => parseInt(id.trim()))
                    .filter(id => !isNaN(id));

                // Filter players whose PlayerId matches any of those IDs
                $scope.CoachGroupPlayers = $scope.CoachPlayerMappingMaster.filter(p =>
                    playerIds.includes(p.PlayerId)
                );
            } else {
                // If no players found in that group
                $scope.CoachGroupPlayers = [];
            }
        }
    };



    $scope.TagsTabels = function () {
        var url = $rootScope.path + '/Coach/GetTagsFieldsMaster';
        appService.getData(url).then(res => {
            $scope.ShotConnectionArray = res.data[0] || [];
            $scope.CreaseMovementArray = res.data[1] || [];
            $scope.StrokeArray = res.data[2] || [];
        });
    };
    $scope.handleFiles = function (files) {
        if (!$scope.videos) $scope.videos = [];  // ✅ safety check
        Array.from(files).forEach(file => {
            $scope.videos.push({
                name: file.name,
                size: file.size,
                file: file,
                displayName: file.name,
                category: "",
                battingType: "",
                bowlingType: "",
                tags: "",
                description: "",
                editing: ($scope.videos.length === 0 && files.length<=1)?true:false
            });
        });
        $scope.$apply(); // update UI
    };


    $scope.toggleEdit = function (i) {
        $scope.videos[i].editing = !$scope.videos[i].editing;
    }

    $scope.removeVideo = function (i) {
        $scope.videos.splice(i, 1);
    }

    $scope.uploadVideosSequentially = async function () {
        //if (!$scope.selectedplayer) {
        //    alert("Please select the player!");
        //    return;
        //}

        if (!$scope.videos || $scope.videos.length === 0) {
            alert("No videos selected!");
            return;
        }

        for (let i = 0; i < $scope.videos.length; i++) {
            let video = $scope.videos[i];
            let formData = new FormData();
            video.status = "Uploading...";
            formData.append("files", video.file);
            formData.append("DisplayName", video.displayName || "");
            formData.append("GroupId", $scope.groupmodel || "");
            formData.append("View", video.Viewselect || "");
            formData.append("category", video.Category || "");
            //formData.append("PlayerId", $scope.selectedplayer || "");
            // --- Collect tags ---
            let tags = {
                //Batter: video.selectedbatter || "",
                BatterId: video.selectedbatter?.PlayerId || "",
                BatterName: video.selectedbatter?.PlayerName || "",
                BowlerId: video.selectedbowler?.PlayerId || "",
                BowlerName: video.selectedbowler?.PlayerName || "",
                BattingType: video.BattingType || "",
                CreaseMoment: video.CreaseMoment || "",
                Stroke: video.Stroke || "",
                ShotConnection: video.ShotConnection || "",
                Speed: video.Speed || "",
                Length: video.Length || "",
                Line: video.Line || "",
                Beehive: video.Beehive || ""
            };

            formData.append("tags", JSON.stringify(tags));

            try {
                let response = await fetch($rootScope.path + "/Coach/videouploadMulti", {
                    method: "POST",
                    body: formData
                });

                let result = await response.json();

                if (result.success) {
                    video.status = "Uploaded";
                } else {
                    video.status = "Failed";
                    return;
                }
            } catch (err) {
                console.error(`⚠️ Error uploading video ${i + 1}:`, err);
                break;
            }
        }

        alertify.success("All uploads completed!");
        $('#videouploadmodal').modal('hide'); $scope.videoInput = null;
        $scope.selectedplayer = ""; $scope.groupmodel = "0";
        $scope.videos = [];
        $scope.FetchPlayerdata();
    };

    $scope.getInitials = function (name) {
        if (!name) return '';
        return name.split(' ').map(function (n) { return n[0]; }).join('');
    };

    $scope.scrollLeft = function() {
        const cardsWrapper = document.querySelector('.cards-wrapper');
        cardsWrapper.scrollLeft -= 400;
    }

    $scope.scrollRight = function() {
        const cardsWrapper = document.querySelector('.cards-wrapper');
        cardsWrapper.scrollLeft += 400;
    };

    $scope.gotoPlayers = function (id) {
        window.location.href = "/Player/Info?uid=" + id;
    };

});

app.controller("CoachControllerNew", function ($scope, $rootScope, $http, $linq, appService, $timeout) {
    $scope.PageLoad = function (classA) {
        $scope.$parent.currPageCh2 = classA;
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.uid = url.searchParams.get("pid");
        $scope.sid = url.searchParams.get("sid");
        $scope.cid = url.searchParams.get("cid");
        $scope.vidNew = url.searchParams.get("vid");
        if ($scope.vidNew) {
            $timeout(function () {
                document.getElementById("Vid-" + $scope.vidNew).click();
            },3000)
        }
        $scope.getAllVideosUid($scope.uid, $scope.sid);
        $scope.FileArray = new Array();
        $scope.ViewFileArray = new Array();
        //$scope.getAllMatchVids();
        //$scope.getSharedVids();
        //$scope.getAllFormsUser();
        initCanvas();
        $scope.server = $rootScope.server;
        document.getElementById("can").style.pointerEvents = 'none';
        document.getElementById("tempcan").style.pointerEvents = 'none';
        $scope.loadUser();
        $scope.playSpeed = "1";
    }
    $scope.loadUser = function () {
        var url = $rootScope.path + "Admin/getAllUser";
        $http.get(url).then(function mySuccess(response) {
            $scope.UserDetails = response.data;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getAllVideosUid = function (uid, sid) {
        var data = new FormData();
        data.append("UID", uid);
        data.append("SID", sid);
        appService.postAppend($rootScope.path + 'Coach/GetSharedVideosByUid', data).then(res => {
            $scope.SharedVids = res.data;
        })
    }
    $scope.getAllFormsUser = function () {
        var url = $rootScope.path + "Coach/getFormsForUser";
        $http.get(url).then(function mySuccess(response) {
            $scope.FormsById = response.data;
            //console.log(response.data);
            $scope.RenderForm($scope.FormsById[0].NAME, $scope.FormsById[0].FORMDATA, $scope.FormsById[0].AUTOID)

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getAllSnapShots = function (view) {
        var url
        if (view) {
            if (view == 1) {
                url = $rootScope.path + "Coach/GetSnapShots?vid=" + $scope.videoId;
            } else if (view == 2) {
                url = $rootScope.path + "Coach/GetSnapShots?vid=" + $scope.videoId1;
            } else if (view == 3) {
                url = $rootScope.path + "Coach/GetSnapShots?vid=" + $scope.videoId2;
            }
        }
        else {
            if ($scope.currentViewId == 1) {
                url = $rootScope.path + "Coach/GetSnapShots?vid=" + $scope.videoId;
            } else if ($scope.currentViewId == 2) {
                url = $rootScope.path + "Coach/GetSnapShots?vid=" + $scope.videoId1;
            } else if ($scope.currentViewId == 3) {
                url = $rootScope.path + "Coach/GetSnapShots?vid=" + $scope.videoId2;
            }
        }

        $http.get(url).then(function mySuccess(response) {
            if (view) {
                if (view == 1) {
                    $scope.ViewFileArray = response.data;
                } else if (view == 2) {
                    $scope.ViewFileArray1 = response.data;
                } else if (view == 3) {
                    $scope.ViewFileArray2 = response.data;
                }
            } else {
                if ($scope.currentViewId == 1) {
                    $scope.ViewFileArray = response.data;
                } else if ($scope.currentViewId == 2) {
                    $scope.ViewFileArray1 = response.data;
                } else if ($scope.currentViewId == 3) {
                    $scope.ViewFileArray2 = response.data;
                }
            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.loadVideoMatch = function (vidpath, ballid, inningsid, matchname) {
        $scope.currvid = 'matchvid';
        $scope.FileArray = [];
        $scope.ViewFileArray = [];
        $scope.ScreenShot = 'OFF';
        var mtnm = matchname.replaceAll(',', '');
        mtnm = mtnm.replaceAll('/', '-');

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
    $scope.loadVideo = function (id, path, vidid, view) {
        $scope.currVideoID = id;
        $scope.currentViewId = view;
        $scope.FileArray = [];
        $scope.ViewFileArray = [];
        if (view === 1) {
            initCanvas();
            $scope.videoId = id;
        }
        else if (view === 2) {
            initCanvas_1();
            $scope.videoId1 = id;
        }
        else if (view === 3) {
            initCanvas_2();
            $scope.videoId2 = id;
        }

        var vid = document.getElementById(vidid)
        vid.src = path;
        $scope.src = path;
        if (vidid === "VideoScreen") {
            $scope.ScreenShot = 'ON';
            $scope.currvid = 'Shared';
            $scope.getComment();
        } else if (vidid === "VideoScreen-multiple1") {
            $scope.ScreenShot_1 = 'ON';
            $scope.getAllSnapShots()
        }
        else if (vidid === "VideoScreen-multiple2") {
            $scope.ScreenShot_2 = 'ON';
            $scope.getAllSnapShots();
        }
    }
    $scope.getComment = function () {
        var url = $rootScope.path + "Coach/getVideoComments?fid=" + $scope.videoId;
        $http.get(url).then(function mySuccess(response) {
            $scope.commentsSection = response.data;
            $scope.getAllSnapShots();
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.addComment = function () {
        if ($scope.videoId && $scope.commentText.length > 0) {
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
            alertify.error('Please Select Video');
        }


    }
    $scope.download = function (id, view) {

        if (view === 1) {
            html2canvas(document.querySelector('#' + id), {
                useCORS: true,
                logging: true,
                allowTaint: true
            }).then(canvas => {

                var dataurl = canvas.toDataURL();
                var filename = Date.now() + '.png';
                $scope.saveImageToFolder(dataurl, $scope.videoId, filename, view);
                //downloadImage(dataurl, filename);
                $scope.getAllSnapShots(view);
            });
        } else if (view === 2) {
            html2canvas(document.querySelector('#' + id), {
                useCORS: true,
                allowTaint: true
            }).then(canvas => {
                var video = document.getElementById("VideoScreen-multiple1");
                var scaleFactor = 1;
                var w = video.videoWidth * scaleFactor;
                var h = video.videoHeight * scaleFactor;
                canvas.width = w;
                canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(video, 0, 0, w, h);
                let tempcanvas = document.getElementById("tempcan_1");
                ctx.drawImage(tempcanvas, 0, -105, w, h);
                let textcanvas = document.getElementById("can_1");
                ctx.drawImage(textcanvas, 0, -105, w, h);
                var dataurl = canvas.toDataURL("image/png");
                var filename = Date.now() + '.png';
                $scope.saveImageToFolder(dataurl, $scope.videoId, filename, view);
                //downloadImage(dataurl, filename);
                $scope.getAllSnapShots(view);
            })
        }
        else if (view === 3) {
            html2canvas(document.querySelector('#' + id), {
                useCORS: true,
                logging: true,
                allowTaint: true
            }).then(canvas => {
                var video = document.getElementById("VideoScreen-multiple2");
                var scaleFactor = 1;
                var w = video.videoWidth * scaleFactor;
                var h = video.videoHeight * scaleFactor;
                canvas.width = w;
                canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(video, 0, 0, w, h);
                let tempcanvas = document.getElementById("tempcan_2");
                ctx.drawImage(tempcanvas, 0, -105, w, h);
                let textcanvas = document.getElementById("can_2");
                ctx.drawImage(textcanvas, 0, -105, w, h);
                var dataurl = canvas.toDataURL("image/png");
                var filename = Date.now() + '.png';
                $scope.saveImageToFolder(dataurl, $scope.videoId, filename, view);
                //downloadImage(dataurl, filename);
                $scope.getAllSnapShots(view);
            })
        }



    }
    $scope.imgChange = function (direction) {
        if (direction === "LEFT") {
            if ($scope.CurrentImageIndex === 0) {
                return
            } else {
                $scope.CurrentImageIndex--;
                $scope.imgClick($scope.ViewFileArray[$scope.CurrentImageIndex], $scope.CurrentImageIndex, $scope.snapViewId)
            }

        }
        else if (direction === "RIGHT") {
            if ($scope.ViewFileArray[$scope.CurrentImageIndex + 1] === undefined) {
                return
            } else {
                $scope.CurrentImageIndex++;
                $scope.imgClick($scope.ViewFileArray[$scope.CurrentImageIndex], $scope.CurrentImageIndex, $scope.snapViewId)
            }
        }
    }
    $scope.imgClick = function (item, i, view) {
        $scope.snapViewId = view;
        $scope.CurrentImageIndex = i;
        if (item.Comments) {
            $scope.nameSection = true;
            $scope.ssComment = item.Comments;
        } else {
            $scope.nameSection = false;
            $scope.ssComment = '';
        }

        $scope.imgName = name[name.length - 1];
        $scope.currSnapshotId = item.Autoid;
        $scope.DisplayName = item.Comments;
        angular.element('#myModal').show();
        angular.element('#ssUserShare').select2({
            dropdownParent: $("#myModal"),
            placeholder: "Select User",
            allowClear: true,
            width: '100%',
        });
        var shared = item.Shared;
        if (shared) {
            shared = shared.split(",");
        }

        $scope.Modalimg = $scope.server + item.Path;
        $timeout(function () {
            angular.element('#ssUserShare').val(shared);
            angular.element('#ssUserShare').triggerHandler('change');

        }, 0);
    }
    $scope.saveImageToFolder = function (canvasUrl, folder, fileName, view) {
        var formData = new FormData()
        formData.append('base64', canvasUrl);
        formData.append('fName', folder);
        formData.append('fileName', fileName);
        if (view == 1) {
            formData.append('vid', $scope.videoId);
        } else if (view == 2) {
            formData.append('vid', $scope.videoId1);
        } else if (view == 3) {
            formData.append('vid', $scope.videoId2);
        }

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
                var newPath = '/Screenshot/' + folder + '/' + fileName
                //$scope.ViewFileArray.push(newPath);
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    function downloadImage(url, name) {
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


    $scope.ScreenShotShare = function () {
        if ($scope.ssUserShare.length < 1) return alertify.error("User Selection is Empty");
        let data = new FormData();
        data.append('id', $scope.currSnapshotId);
        data.append('shared', $scope.ssUserShare);
        let url = $rootScope.path + 'coach/ScreenShotShare';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                angular.element('#myModal').hide();
                alertify.success("Shared Succesfully");
                $scope.getAllSnapShots();
            } else {
                alertify.error("Error Sharing");
            }
        })
    }

    $scope.ScreenShotComment = function () {
        if ($scope.ssComment.length < 1) return alertify.error("User Selection is Empty");
        let data = new FormData();
        data.append('id', $scope.currSnapshotId);
        data.append('comment', $scope.ssComment);
        let url = $rootScope.path + 'coach/SnapShotComment';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                //angular.element('#myModal').hide();
                alertify.success("Name Added Succesfully");
                $scope.nameSection = true;
                $scope.DisplayName = $scope.ssComment;
                $scope.getAllSnapShots();
            } else {
                alertify.error("Error Adding Comment");
            }
        })
    }
    $scope.editSnapshot = function () {
        $scope.nameSection = false;
    }
    $scope.downloadImage = function (url) {
        fetch(url, {
            mode: 'no-cors',
        })
            .then(response => response.blob())
            .then(blob => {
                let blobUrl = window.URL.createObjectURL(blob);
                let a = document.createElement('a');
                //a.download = url.replace(/^.*[\\\/]/, '');
                if ($scope.DisplayName) {
                    a.download = $scope.DisplayName;
                }
                else {
                    a.download = url.replace(/^.*[\\\/]/, '');
                }
                a.href = blobUrl;
                document.body.appendChild(a);
                a.click();
                a.remove();
            })
    }
    $scope.deleteSnapshot = function () {
        let url = $rootScope.path + 'Coach/DeleteSnapShot?id=' + $scope.currSnapshotId;
        appService.getData(url).then(res => {
            if (res.data === 'Success') {
                angular.element('#myModal').hide();
                alertify.success('Deleted Successfully');
                $scope.getAllSnapShots();
            } else {
                alertify.error("Error Deleting");
            }
        })
    }
    $scope.initMultipleCanvas = function () {
        initCanvas_1();
        initCanvas_2();
    }
    var x = document.getElementById("VideoScreen-multiple1");
    var y = document.getElementById("VideoScreen-multiple2");
    angular.element('#vidPause').hide();
    $scope.syncPlay = function () {
        angular.element('#vidPlay').hide();
        angular.element('#vidPause').show();
        x.play()
        y.play()
    }
    $scope.syncPause = function () {
        angular.element('#vidPlay').show();
        angular.element('#vidPause').hide();
        x.pause();
        y.pause();
    }
    $scope.syncPlaypack = function (speed) {
        x.playbackRate = speed;
        y.playbackRate = speed;
    }

    $scope.ScrollEvent = function (s) {
        if (s == '1') {
            window.removeEventListener('wheel', func2)
            window.removeEventListener('wheel', func3)
            window.addEventListener('wheel', func1)
            $scope.currScreen = 1;
        } else if (s == '2') {
            window.removeEventListener('wheel', func1)
            window.removeEventListener('wheel', func3)
            window.addEventListener('wheel', func2)
            $scope.currScreen = 2;
        } else if (s == 'Both') {
            window.removeEventListener('wheel', func1)
            window.removeEventListener('wheel', func2)
            window.addEventListener('wheel', func3)
            $scope.currScreen = 3;
        }
        //var canvas_1 = document.getElementById('can_1')
       
    }
    function func1(event) {
        var scrollDirection = event.deltaY > 0 ? 'down' : 'up';

        if (scrollDirection === 'up') {
            x.currentTime += parseFloat(0.01);
        } else {
            x.currentTime -= parseFloat(0.01);
        }

    }
    function func2(event) {
        var scrollDirection = event.deltaY > 0 ? 'down' : 'up';

        if (scrollDirection === 'up') {
            y.currentTime += parseFloat(0.01);
        } else {
            y.currentTime -= parseFloat(0.01);
        }

    }
    function func3(event) {
        var scrollDirection = event.deltaY > 0 ? 'down' : 'up';

        if (scrollDirection === 'up') {
            x.currentTime += parseFloat(0.01);
            y.currentTime += parseFloat(0.01);
        } else {
            x.currentTime -= parseFloat(0.01);
            y.currentTime -= parseFloat(0.01);
        }

    }
    $scope.UpdateStatus = function (sts, id) {
        var data = new FormData();
        data.append('sts', sts);
        data.append('id', id);
        var url = $rootScope.path + "coach/UpdateVideoStatus";
        appService.postAppend(url, data).then(res => {
            if (res.data === "Success") {
                alertify.success("Status Updated Successfully");
            }
            else {
                alertify.error("Error Updating Status");
            }
        })
    }
});

app.controller("DailyActivityController", function ($scope, $rootScope, $http, $linq, appService, $timeout, $sessionStorage, $q) {
    var camp, zone;
    $scope.PageLoad = function () {
        var url = new URL(window.location.href);
        $scope.date = url.searchParams.get("d");
        camp = url.searchParams.get("c");
        zone = url.searchParams.get("z");

        document.getElementById('inputDate').value = $scope.date;
        $scope.getCamps();
        $scope.getZone();
        $scope.ActivityArr = [];
        //$scope.getActivity();
    }
    $scope.AddRow = function () {
        $scope.ActivityArr.push({ Activity: '', Status: '' });
    }
    $scope.tdUpdateToArr = function (i, M) {
        //console.log(i);
        var val;
        if (M == 'A') {
            val = document.getElementById('tdActivity-' + i).innerHTML;
            $scope.ActivityArr[i].Activity = val;
        } else if (M == 'S') {
            val = document.getElementById('tdStatus-' + i).innerHTML;
            $scope.ActivityArr[i].Status = val;
        }


    }
    $scope.getCamps = function () {
        let url = $rootScope.path + "Coach/GetCampDetails";
        appService.getData(url).then(res => {
            $scope.camps = res.data;
            if (camp) {
                $scope.CampSelected = camp.toString();
                $scope.getActivity()
            }

        })
    }
    $scope.getZone = function () {
        let url = $rootScope.path + "Coach/GetZoneDetails";
        appService.getData(url).then(res => {
            $scope.zone = res.data;
        })
        if (zone) {
            $scope.ZoneSelected = zone.toString()
        }
    }
    $scope.AddActivity = function () {
        if (!$scope.Activity) return alertify.error("Activity Cannot be Empty");
        if (!$scope.ActivityStatus) return alertify.error("Status Must be Selected");
        $scope.ActivityArr.push({ Activity: $scope.Activity, Status: $scope.ActivityStatus });
        $scope.ActivityStatus = ''; $scope.Activity = '';
    }
    $scope.EditActivityPopup = function (i) {
        $scope.index = i;
        $scope.EditActivity = $scope.ActivityArr[i].Activity;
        $scope.EditActivityStatus = $scope.ActivityArr[i].Status;
    }
    $scope.saveChanges = function () {
        var i = $scope.index;
        $scope.ActivityArr[i].Activity = $scope.EditActivity;
        $scope.ActivityArr[i].Status = $scope.EditActivityStatus;
        document.getElementById('ActivityModal_close').click();
    }
    $scope.RemoveActivity = function (i) {
        if (i === 0 && $scope.ActivityArr.length === 1) return alertify.error("Error Removing");
        if (i > -1) {
            $scope.ActivityArr.splice(i, 1);
        }
    }
    $scope.campChange = function () {
        $scope.getActivity();
    }
    $scope.getActivity = function () {
        var url = $rootScope.path + 'Coach/GetActivity?campid=' + $scope.CampSelected + '&date=' + $scope.date;
        appService.getData(url).then(res => {
            if (res.data[0] && res.data[0].length > 0) {
                $scope.saveStatus = res.data[0][0].Status;
            }
            else {
                $scope.saveStatus = false;
            }
            if (res.data[1] && res.data[1].length > 0) {
                $scope.ActivityArr = res.data[1];
            } else {
                $scope.ActivityArr = [];
                $scope.AddRow();
            }

        })
    }
    $scope.SaveActivity = function (sts) {
        if ($scope.ActivityArr.length == 1 && $scope.ActivityArr[0].Activity.trim() == '') return alertify.error("Activity cannot be Empty");
        var json = JSON.stringify($scope.ActivityArr);
        var data = new FormData();
        data.append('campid', $scope.CampSelected)
        data.append('zone', $scope.ZoneSelected)
        data.append('date', $scope.date)
        data.append('status', sts);
        data.append('json', json);
        var url = $rootScope.path + 'Coach/InsertActivity';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                if (sts == '0') {
                    alertify.success('Activity Saved Successfully!');
                } else {
                    $scope.saveStatus = true;
                    alertify.success('Activity Submitted Successfully!');
                }
            } else {
                alertify.error('Error Submitting');
            }
        })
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
                $scope.tdUpdateToArr(index, M);
            };
        }

    }
});

app.controller("CoachReportController", function ($scope, $rootScope, $http, $linq, appService, $timeout, $sessionStorage, $q) {
    $scope.getUserDetails();
    $scope.PageLoad = function (classA) {
        $scope.$parent.loaderCss = true;
        var url_string = window.location.href;
        var url = new URL(url_string);
        $scope.cid = url.searchParams.get("c");
        $scope.sid = url.searchParams.get("s");
        $scope.type = url.searchParams.get("t");
        $scope.server = $rootScope.server;

        if ($scope.type !== "Report") {
            $scope.$parent.toggleActiveCoach = classA;
            $scope.UserID = $sessionStorage.UserID;
            $scope.RoleID = $sessionStorage.RoleID;
            //$scope.getAllUsers();
            //$scope.getCamps();
            $scope.loadUser();
        } else {
            $scope.status = '1';
            $scope.loadUser();

        }

    }
    $scope.PageLoadReport = function (classA) {
        $scope.$parent.toggleActiveCoach = classA;
        $scope.UserID = $sessionStorage.UserID;
        $scope.RoleID = $sessionStorage.RoleID;
        $scope.getSessionMaster()
    }
    $scope.getSessionMaster = function () {
        var url = $rootScope.path + 'MedicCouncil/GetSesionMaster';
        appService.getData(url).then(res => {
            $scope.reportData = res.data;
            $timeout(() => {
                var historiektable = $('.sotable-table').DataTable({
                    "order": [[2, 'desc']],
                });
            }, 0);
        })
    }
    $scope.getCamps = function () {
        let url = $rootScope.path + '/Coach/GetCampDetails';
        appService.getData(url).then(res => {
            $scope.camps = res.data;
            $scope.$parent.loaderCss = false;
        }).catch(err => {
            console.error(err);
        })
    }
    $scope.getSession = function () {
        let url = $rootScope.path + 'Coach/GetAllSession?campid=' + $scope.CampidSelected;
        appService.getData(url).then(res => {
            $scope.sessionsName = res.data[0];
            $scope.zone = res.data[1];
            $scope.stadium = res.data[2];
            $scope.team = res.data[3];

        })
    }
    $scope.getSessionFull = function () {
        if (!$scope.SessionSelected) {
            return console.log("-----SessionId Error----");
        }
        let url = $rootScope.path + 'Coach/GetSessionFull?sessionid=' + $scope.SessionSelected;
        appService.getData(url).then(res => {
            $scope.sessions = res.data;
            $scope.getFullReport();
            $scope.getFullReportNew($scope.SessionSelected);
            if (res.data.length !== 0) {
                $scope.status = res.data[0].Status;
            }


        }).then({

        })
    }
    $scope.getSessionPlayers = function () {
        let url = $rootScope.path + 'Coach/GetAllSessionPlayers?SessionId=' + $scope.SessionSelected;
        appService.getData(url).then(res => {
            //console.log(res.data);
            res.data.forEach(item => {
                if (item.Attendance === null) {
                    item.Attendance = 1;
                }
            })
            $scope.players = res.data;

        })
    }
    $scope.getSessionStaffs = function () {
        let url = $rootScope.path + 'Coach/GetSessionStaffs?SessionId=' + $scope.SessionSelected;
        appService.getData(url).then(res => {
            $scope.Staffs = res.data;
        })
    }

    function resetData() {
        $scope.TeamSelected = '';
        $scope.ZoneSelected = '';
        $scope.StadiumSelected = '';
        $scope.CategorySelected = '';
        document.getElementById('startdate').value = '';
        document.getElementById('enddate').value = '';
        $scope.BattingTask = '';
        $scope.BowlingTask = '';
        $scope.FieldingTask = '';
        $scope.WicketKeepingTask = '';
        $scope.Remarks = '';
        $scope.FitnessTask = '';
        $scope.AnyOtherTask = '';
        $scope.SessionTiming = '';
        var mySelect = angular.element('#SlectBox').SumoSelect();
        mySelect.sumo.unSelectAll();
    }
    $scope.getFullReport = function () {
        resetData();
        $scope.getSessionPlayers();
        $scope.getInjuryPlayers();
        $scope.getSessionStaffs();
        var campdata = [...$scope.camps];
        var sessiondata = [...$scope.sessions];

        campdata = campdata.filter(i => {
            return i.CampId == $scope.CampidSelected
        });

        if (sessiondata.length > 0 && campdata.length > 0) {
            //console.log(sessiondata);
            if (sessiondata[0].Team) {
                $scope.TeamSelected = sessiondata[0].Team.toString();
            }
            if (campdata[0].Zone) {
                $scope.ZoneSelected = campdata[0].Zone.toString();
            }
            if (campdata[0].Venue) {
                $scope.StadiumSelected = campdata[0].Venue.toString();
            }
            var mySelect = angular.element('#SlectBox').SumoSelect();
            if (sessiondata[0].AgeCategory) {
                //$scope.CategorySelected = sessiondata[0].AgeCategory.toString();

                if (sessiondata[0].AgeCategory.includes(',')) {
                    var arr = sessiondata[0].AgeCategory.split(',');
                    arr.forEach(r => {
                        $timeout(function () {
                            mySelect.sumo.selectItem(r);
                        }, 1000)

                    })
                } else {
                    $timeout(function () {
                        mySelect.sumo.selectItem(sessiondata[0].AgeCategory);
                    }, 1000);

                }
            }
            if (sessiondata[0].SessionDate) {
                document.getElementById('startdate').value = sessiondata[0].StartDate;
            }
            if (sessiondata[0].EndDate) {
                document.getElementById('enddate').value = sessiondata[0].EndDateN;
            }
            if (sessiondata[0].BattingTask) {
                $scope.BattingTask = sessiondata[0].BattingTask;
            }
            if (sessiondata[0].BowlingTask) {
                $scope.BowlingTask = sessiondata[0].BowlingTask;
            }
            if (sessiondata[0].FieldingTask) {
                $scope.FieldingTask = sessiondata[0].FieldingTask;
            }
            if (sessiondata[0].FitnessTask) {
                $scope.FitnessTask = sessiondata[0].FitnessTask;
            }
            if (sessiondata[0].AnyOtherTask) {
                $scope.AnyOtherTask = sessiondata[0].AnyOtherTask;
            }
            if (sessiondata[0].WicketKeeperTask) {
                $scope.WicketKeepingTask = sessiondata[0].WicketKeeperTask;
            }
            if (sessiondata[0].Remarks) {
                $scope.Remarks = sessiondata[0].Remarks;
            }
            if (sessiondata[0].SessionTiming) {
                $scope.SessionTiming = sessiondata[0].SessionTiming;
            }
            if (sessiondata[0].Nets) {
                $scope.NetsActivity = sessiondata[0].Nets;
            }
            if (sessiondata[0].Skills) {
                $scope.SkillsActivity = sessiondata[0].Skills;
            }
            if (sessiondata[0].Fielding) {
                $scope.FieldingActivity = sessiondata[0].Fielding;
            }
            if (sessiondata[0].Fitness) {
                $scope.FitnessActivity = sessiondata[0].Fitness;
            }
            if (sessiondata[0].Match) {
                $scope.MatchActivity = sessiondata[0].Match;
            }
            $scope.imgDatas = [];
            if (sessiondata[0].ImgPath) {
                if (sessiondata[0].ImgPath.includes(',')) {
                    $scope.imgDatas = sessiondata[0].ImgPath.split(',');
                } else {
                    $scope.imgDatas.push(sessiondata[0].ImgPath);
                }

            }
        }

    }

    $scope.submitReport = function (status) {

        //if (!$scope.TeamSelected) return alertify.error('Please Select Team');
        if (!$scope.ZoneSelected) return alertify.error('Please Select Zone');
        //if (!$scope.StadiumSelected) return alertify.error('Please Select Venue');
        //if (!$scope.CategorySelected) return alertify.error('Please Select Age Category');
        if (document.getElementById('startdate').value == "") return alertify.error('Please Select Start date');
        //if (document.getElementById('enddate').value == "") return alertify.error('Please Select End date');
        let ImagesCount = document.getElementById("image1").files;
        if (ImagesCount.length > 5) {
            return alertify.error("Maximum Image Count Can be Uploaded is 5");
        }
        if (!$scope.Remarks) {
            $scope.Remarks = '';
        }
        $scope.AttendanceJson = [];
        $scope.ActivityJson = [];
        $scope.StaffAttendanceJson = [];
        for (let i = 0; i < $scope.players.length; i++) {
            if ($scope.players[i].Player_UID) {
                //var attendance = document.querySelector('input[name="radio-' + $scope.players[i].Player_UID + '"]:checked').value;
                var attendance = angular.element("input[type='radio'][name='radio-" + $scope.players[i].Player_UID + "']:checked").val();
                if (!attendance) {
                    return alertify.error($scope.players[i].Player_Name + ' Attendance is Not Filled');
                }
                else {
                    $scope.AttendanceJson.push({ uid: $scope.players[i].Player_UID, value: attendance });
                }
            }
        }
        $scope.insertAttendance($scope.AttendanceJson)
        //for (let i = 0; i < $scope.players.length; i++) {
        //    if ($scope.players[i].Player_UID) {
        //        valuesArray = angular.element("input[type='checkbox'][name='check-" + $scope.players[i].Player_UID + "']:checked").map(function () {
        //            return this.value;
        //        })

        //        if (valuesArray.length === 0 && status == '1') {
        //            return alertify.error($scope.players[i].Player_Name + ' Activity is Not Selected');
        //        } else {
        //            if (valuesArray.length === 0) {
        //                $scope.ActivityJson.push({ uid: $scope.players[i].Player_UID, value: null });
        //            } else {
        //                valuesArray = valuesArray.get().join(",");
        //                $scope.ActivityJson.push({ uid: $scope.players[i].Player_UID, value: valuesArray });
        //            }

        //        }
        //    }
        //}
        //$scope.InsertActivity($scope.ActivityJson);
        for (let i = 0; i < $scope.Staffs.length; i++) {
            //if ($scope.Staffs[i].StaffUsers) {
            //    if (angular.element('#StaffUser-' + $scope.Staffs[i].StaffUsers).is(":checked")) {
            //        $scope.StaffAttendanceJson.push({ id: $scope.Staffs[i].StaffUsers, value: "1" })
            //    } else {
            //        $scope.StaffAttendanceJson.push({ id: $scope.Staffs[i].StaffUsers, value: "'NULL'" })
            //    }
            //}
            if ($scope.Staffs[i].StaffUsers) {
                var attendance = angular.element("input[type='radio'][name='staff-radio-" + $scope.Staffs[i].StaffUsers + "']:checked").val();
                if (!attendance) {
                    return alertify.error($scope.Staffs[i].NAME + ' Staff Attendance is Not Filled');
                }
                else {
                    $scope.StaffAttendanceJson.push({ id: $scope.Staffs[i].StaffUsers, value: attendance });
                }
            }
        }
        $scope.StaffAttendanceInsert($scope.StaffAttendanceJson);

        var data = new FormData();
        data.append('Team', $scope.TeamSelected ? $scope.TeamSelected : '');
        data.append('Zone', $scope.ZoneSelected)
        data.append('Venue', '')
        //data.append('Venue', $scope.StadiumSelected)
        data.append('Age', $scope.CategorySelected)
        data.append('Sdate', document.getElementById('startdate').value)
        //data.append('Edate', document.getElementById('enddate').value)
        data.append('Edate', '')
        data.append('Batting', $scope.BattingTask)
        data.append('Bowling', $scope.BowlingTask)
        data.append('Fielding', $scope.FieldingTask)
        data.append('WicketKeeping', $scope.WicketKeepingTask)
        data.append('Remarks', $scope.Remarks)
        data.append('sts', status)
        data.append('SessionId', $scope.SessionSelected)
        data.append('Campid', $scope.CampidSelected)
        data.append('FitnessTask', $scope.FitnessTask)
        data.append('AnyOtherTask', $scope.AnyOtherTask)
        data.append('SessionTiming', $scope.SessionTiming)
        data.append('NetsAct', $scope.NetsActivity)
        data.append('SkillsAct', $scope.SkillsActivity)
        data.append('FieldingAct', $scope.FieldingActivity)
        data.append('FitnessAct', $scope.FitnessActivity)
        data.append('MatchAct', $scope.MatchActivity)
        var url = $rootScope.path + '/Coach/UpdateSessionReport';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                if (status) {
                    $scope.Image1Url = '';
                    let Images = document.getElementById("image1").files;
                    if (true) {
                        var filecount = Images.length;
                        var data = new FormData();
                        for (let i = 0; i < Images.length; i++) {
                            data.append('file1', Images[i]);
                        }
                        data.append('filecount', filecount);
                        data.append('Campid', $scope.CampidSelected);
                        data.append('Sessionid', $scope.SessionSelected);
                        data.append('webpath', $rootScope.server);
                        if ($scope.imgDatas.length > 0) {
                            data.append('PreviousImg', $scope.imgDatas.join(','));
                        } else {
                            data.append('PreviousImg', '');
                        }
                        var url = $rootScope.path + "Coach/imageUpload1";
                        appService.postAppend(url, data).then(function mySuccess(response) {
                            if (response.data.Result == 'FAILED') {
                                alertify.error('IMAGE FORMAT NOT SUPPORTED!');
                            } else {
                                document.querySelector("#image1").value = null;
                                $scope.imgDatas = [];
                                if (status == '1') {
                                    alertify.success("Session Report Submitted Successfully & Image Uploaded");
                                    $scope.status = '1';
                                    $scope.getFullReportNew($scope.SessionSelected)
                                    //window.location.href = $rootScope.path + 'Coach/CoachReport?c=' + $scope.CampidSelected + '&s=' + $scope.SessionSelected + '&t=Report';
                                }
                                else if (status == '0') {
                                    $scope.status = '0';
                                    if (response.data.url && response.data.url != '') {
                                        if (response.data.url.includes(',')) {
                                            $scope.imgDatas = response.data.url.split(',');
                                        } else {
                                            $scope.imgDatas.push(response.data.url);
                                        }
                                    }
                                    alertify.success("Session Report Saved Successfully & Image Uploaded");
                                }
                                // console.log(response.data);
                            }
                        }, function myError(response) {
                            return "Error";
                            console.log(url + " : ERROR on Post !!!")
                        });
                    } else {
                        if (status == '1') {

                            alertify.success("Session Report Submitted Successfully");
                            $scope.getFullReportNew($scope.SessionSelected)
                            //window.location.href = $rootScope.path + 'Coach/CoachReport?c=' + $scope.CampidSelected + '&s=' + $scope.SessionSelected + '&t=Report';
                            $scope.status = '1';
                        }
                        else if (status == '0') {
                            alertify.success("Session Report Saved Successfully");
                            $scope.status = '0';
                        }
                    }

                }
            }
        })
    }
    $scope.imgRemove = function (index) {
        $scope.imgDatas.splice(index, 1)
    }
    $scope.insertAttendance = function (Json) {
        var myJsonString = JSON.stringify(Json);
        var data = new FormData();
        data.append('json', myJsonString);
        data.append('sessionid', $scope.SessionSelected);
        var url = $rootScope.path + 'Coach/InsertAttendance';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                console.log('Player Attendance Success');
                //$timeout(function () { $scope.getFullReportNew($scope.SessionSelected) }, 1000);
            }
        }).catch(err => {
            console.error(err);
        })
    }
    $scope.InsertActivity = function (Json) {
        var myJsonString = JSON.stringify(Json);
        var data = new FormData();
        data.append('json', myJsonString);
        data.append('sessionid', $scope.SessionSelected);
        var url = $rootScope.path + 'Coach/InsertActivitySessionReport';
        appService.postAppend(url, data).then(res => {
            console.log(res.data + ' Activity');
            //$timeout(function () { $scope.getFullReportNew($scope.SessionSelected) }, 0);
        }).catch(err => {
            console.error(err);
        })
    }
    $scope.StaffAttendanceInsert = function (Json) {
        var myJsonString = JSON.stringify(Json);
        var data = new FormData();
        data.append('json', myJsonString);
        data.append('sessionid', $scope.SessionSelected);
        var url = $rootScope.path + 'Coach/StaffAttendanceInsert';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                console.log('Staff Attendance Success');
                // $timeout(function () { $scope.getFullReportNew($scope.SessionSelected) },0);
            }
        }).catch(err => {
            console.error(err);
        })
    }
    $scope.getAllUsers = function () {
        let url = $rootScope.path + 'Admin/GetAllUsers';
        appService.getData(url).then(res => {
            $scope.Users = res.data;
        })
    }
    $scope.AddInjury = function (id, injury, Name) {
        $scope.EditPlayerName = Name;
        $scope.EditInjury = injury;
        $scope.currId = id;
    }
    $scope.getInjuryPlayers = function () {
        let url = $rootScope.path + 'Coach/GetSessionPlayersInjury?SessionId=' + $scope.SessionSelected;
        appService.getData(url).then(res => {
            $scope.players_injury = res.data;
        })
    }
    $scope.InjuryDBSave = function () {
        let url = $rootScope.path + 'Coach/SaveInjury';
        var data = new FormData();
        data.append('sessionid', $scope.SessionSelected);
        data.append('injury', $scope.EditInjury);
        data.append('uid', $scope.currId);
        appService.postAppend(url, data).then(res => {
            if (res.data == 'Success') {

                angular.element('#InjuryModal_close').click();
                $scope.EditInjury = '';
                $scope.currId = '';
                $scope.EditPlayerName = '';
                $scope.getInjuryPlayers();
            }
        })
    }
    $scope.getFullReportNew = function (sid) {
        let url = $rootScope.path + 'MedicCouncil/GetSesionMasterReport?id=' + sid;
        appService.getData(url).then(res => {
            $scope.Report = res.data[0][0];
            //console.log($scope.Report)
            $scope.PlayerAttendanceReport = res.data[1];
            console.log($scope.PlayerAttendanceReport);
            $scope.CampReport = res.data[2][0];
            $scope.StaffReport = res.data[3];
            //$scope.PlayerAttendance = '';
            //$scope.injuryData = '';
            //$scope.ActivityData = '';
            $scope.Att_Present_Arr = [];
            $scope.Att_Absent_Arr = [];
            $scope.Att_Match_Arr = [];
            $scope.Att_Injury_Arr = [];
            $scope.Att_Rehab_Arr = [];
            $scope.InjuredPlayers = [];
            //$scope.Act_Nets = [];
            //$scope.Act_Skills = [];
            //$scope.Act_Fielding = [];
            //$scope.Act_Fitness = [];
            //$scope.Act_Match = [];
            //$scope.Act_Others = [];
            $scope.stf_Present = [];
            $scope.stf_Absent = [];
            if ($scope.PlayerAttendanceReport.length > 0) {
                //$scope.PlayerAttendanceReport.forEach(i => {
                //    $scope.PlayerAttendance += i.Player_Name + ' (' + i.Name + '), ';
                //    if (i.Injury) {
                //        $scope.injuryData += i.Player_Name + ' (' + i.Injury + '), ';
                //    }
                //    if (i.Activity) {
                //        $scope.ActivityData += i.Player_Name + ' (' + i.Activity + '), ';
                //    }
                //});
                $scope.StaffReport.forEach(i => {
                    if (i.Attendance !== null) {
                        if (i.Attendance === 1) {
                            $scope.stf_Present.push(`${i.NAME} (${i.ROLE})`);
                        }
                        else if (i.Attendance === 2) {
                            $scope.stf_Absent.push(`${i.NAME} (${i.ROLE})`);
                        }
                    }
                })
                $scope.PlayerAttendanceReport.forEach(i => {
                    if (i.Attendance !== null) {
                        if (i.Attendance === 1) {
                            $scope.Att_Present_Arr.push(i.Player_Name);
                        }
                        else if (i.Attendance === 2) {
                            $scope.Att_Absent_Arr.push(i.Player_Name);
                        }
                        else if (i.Attendance === 3) {
                            $scope.Att_Match_Arr.push(i.Player_Name);
                        }
                        else if (i.Attendance === 4) {
                            $scope.Att_Injury_Arr.push(i.Player_Name);
                        }
                        else if (i.Attendance === 5) {
                            $scope.Att_Rehab_Arr.push(i.Player_Name);
                        }
                    }
                    //if (i.Activity) {
                    //    if (i.Activity.includes('Nets')) {
                    //        $scope.Act_Nets.push(i.Player_Name);
                    //    }
                    //    if (i.Activity.includes('Skills/Drills')) {
                    //        $scope.Act_Skills.push(i.Player_Name)
                    //    }
                    //    if (i.Activity.includes('Fielding')) {
                    //        $scope.Act_Fielding.push(i.Player_Name)
                    //    }
                    //    if (i.Activity.includes('Fitness')) {
                    //        $scope.Act_Fitness.push(i.Player_Name)
                    //    }
                    //    if (i.Activity.includes('Match')) {
                    //        $scope.Act_Match.push(i.Player_Name)
                    //    }
                    //    if (i.Activity.includes('Others')) {
                    //        $scope.Act_Others.push(i.Player_Name)
                    //    }
                    //}
                    if (i.Injury !== null) {
                        $scope.InjuredPlayers.push({ Player: i.Player_Name, Injury: i.Injury });
                    }
                })
            }
            $scope.CoachNames = '';
            $scope.PhysioNames = '';
            $scope.VidNames = '';
            $scope.SCCoachNames = '';
            $scope.ReportedBy = $scope.getUserById($scope.Report.ReportedBy)
            //if ($scope.Report.hasOwnProperty('Coach')) {

            //    if (res.data[0][0].Coach.includes(',')) {
            //        var data = res.data[0][0].Coach.split(',');
            //        data.forEach(i => {
            //            $scope.CoachNames += $scope.getUserById(i) + ", ";
            //        })
            //    } else {
            //        $scope.CoachNames = $scope.getUserById(res.data[0][0].Coach);
            //    }
            //}
            //if ($scope.Report.hasOwnProperty('Physio')) {

            //    if (res.data[0][0].Coach.includes(',')) {
            //        var data = res.data[0][0].Physio.split(',');
            //        data.forEach(i => {
            //            $scope.PhysioNames += $scope.getUserById(i) + ", ";
            //        })
            //    } else {
            //        $scope.PhysioNames = $scope.getUserById(res.data[0][0].Physio);
            //    }
            //}
            //if ($scope.Report.hasOwnProperty('VideoAnalyst')) {

            //    if (res.data[0][0].VideoAnalyst.includes(',')) {
            //        var data = res.data[0][0].VideoAnalyst.split(',');
            //        data.forEach(i => {
            //            $scope.VidNames += $scope.getUserById(i) + ", ";
            //        })
            //    } else {
            //        $scope.VidNames = $scope.getUserById(res.data[0][0].VideoAnalyst);
            //    }
            //}
            //if ($scope.Report.hasOwnProperty('SC_Coach')) {

            //    if (res.data[0][0].SC_Coach.includes(',')) {
            //        var data = res.data[0][0].SC_Coach.split(',');
            //        data.forEach(i => {
            //            $scope.SCCoachNames += $scope.getUserById(i) + ", ";
            //        })
            //    } else {
            //        $scope.SCCoachNames = $scope.getUserById(res.data[0][0].SC_Coach);
            //    }
            //}
            //if ($scope.PlayerAttendance.includes(',')) {
            //    $scope.PlayerAttendance = $scope.PlayerAttendance.substring(0, $scope.PlayerAttendance.length - 2);
            //}
            //if ($scope.injuryData.includes(',')) {
            //    $scope.injuryData = $scope.injuryData.substring(0, $scope.injuryData.length - 2);
            //}
            //if ($scope.ActivityData.includes(',')) {
            //    $scope.ActivityData = $scope.ActivityData.substring(0, $scope.ActivityData.length - 2);
            //}
            //if ($scope.CoachNames.includes(',')) {
            //    $scope.CoachNames = $scope.CoachNames.substring(0, $scope.CoachNames.length - 2);
            //}
            //if ($scope.PhysioNames.includes(',')) {
            //    $scope.PhysioNames = $scope.PhysioNames.substring(0, $scope.PhysioNames.length - 2);
            //}
            //if ($scope.VidNames.includes(',')) {
            //    $scope.VidNames = $scope.VidNames.substring(0, $scope.VidNames.length - 2);
            //}
            //if ($scope.SCCoachNames.includes(',')) {
            //    $scope.SCCoachNames = $scope.SCCoachNames.substring(0, $scope.SCCoachNames.length - 2);
            //}
            $scope.imgDatas = [];
            if (res.data[0][0].ImgPath) {
                if (res.data[0][0].ImgPath.includes(',')) {
                    $scope.imgDatas = res.data[0][0].ImgPath.split(',');
                } else {
                    $scope.imgDatas.push(res.data[0][0].ImgPath);
                }

            }
        })
        $scope.$parent.loaderCss = false;
    };
    $scope.getUserById = function (id) {
        var data = [...$scope.UserDetails];
        if (id) {
            data = data.filter(i => {
                return i.USERID == id;
            })
            if (data[0].FULLNAME != 'null' && data[0].FULLNAME) {
                return data[0].FULLNAME;
            } else {
                return data[0].USERNAME;
            }
        }

    }
    $scope.loadUser = function () {
        var url = $rootScope.path + "MedicCouncil/getAllUser";
        $http.get(url).then(function mySuccess(response) {
            $scope.UserDetails = response.data;
            if ($scope.type !== "Report") {
                $scope.getCamps();
            } else {
                $scope.getFullReportNew($scope.sid);
            }

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.generatePDF = function (name) {

        var table = angular.element('#pills-tabContent').tableToJSON();
        var rows = table;
        var columns = [{
            title: "Session Name",
            dataKey: "Session Name"
        },
        {
            title: name,
            dataKey: name
        }]
        var doc = new jsPDF('p', 'pt');
        var headerTxt = '';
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

    $scope.demoFromHTML = function () {
        document.getElementById('ReportWrap').classList.remove('d-none');
        if ($scope.imgDatas && $scope.imgDatas.length === 0) {
            document.getElementsByTagName('html')[0].style.overflow = "hidden";
            document.getElementsByTagName('body')[0].style.overflow = "hidden";
        }
        var printContents = document.getElementById('ReportWrap').innerHTML;
        var originalContents = document.body.innerHTML;
        document.body.innerHTML = printContents;
        window.print();
        document.body.innerHTML = originalContents;
        document.getElementById('ReportWrap').classList.add('d-none');
        window.location.reload();
    }
    //$scope.changeSpanToInput = function (event, index, M, uid) {

    //    var span, input, text;

    //    // Get the event (handle MS difference)
    //    event = event || window.event;

    //    // Get the root element of the event (handle MS difference)
    //    span = event.target || event.srcElement;

    //    // If it's a span...
    //    if (span && span.tagName.toUpperCase() === "TD") {
    //        // Hide it
    //        span.style.display = "none";

    //        // Get its text
    //        text = span.innerHTML;

    //        // Create an input
    //        input = document.createElement("input");
    //        input.type = "text";
    //        input.value = text;
    //        input.autocomplete = "off";
    //        //input.size = Math.max(text.length / 4 * 3, 4);
    //        input.style.width = "100%";
    //        span.parentNode.insertBefore(input, span);

    //        // Focus it, hook blur to undo
    //        input.focus();
    //        input.onblur = function () {
    //            // Remove the input
    //            span.parentNode.removeChild(input);

    //            // Update the span
    //            span.innerHTML = input.value == "" ? "" : input.value;

    //            // Show the span again
    //            span.style.display = "";

    //            $scope.tdUpdateToArr(index, M, input.value, uid);

    //        };
    //    }

    //}
    //$scope.tdUpdateToArr = function (i, M, val, uid) {
    //    //console.log(M, i, val);
    //    let url = $rootScope.path + '/Coach/UpdateActivity';
    //    let data = new FormData();
    //    data.append('sessionid', $scope.SessionSelected);
    //    data.append('uid', uid);
    //    data.append('col', M);
    //    data.append('val', val);
    //    appService.postAppend(url, data).then(res => {
    //        if (res.data === "Success") {
    //            console.log('updated');
    //        }
    //    }).catch(err => {
    //        console.error(err);
    //    })
    //}
});

app.controller("VideoAnalysisController", function ($scope, $rootScope, $http, $linq, appService, $timeout, $sessionStorage, $q, $interval) {
    /* COACH CONTROLLER */
    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActiveCoach = classA;
        if (classA == 'CH-VideoAnalysis') {
            $scope.VideosactiveTab = 'videos';
            $scope.TagsTabels();
            $scope.GetVideoFramesmaster("can");
            $scope.selectedVideo = null;
            $scope.IsVideoScreen = false;

            const urlParams = new URLSearchParams(window.location.search);
            $scope.paraSessionid = urlParams.get('sessionid') || 0;
            $scope.UID = urlParams.get('uid') || "";
            $scope.FetchPlayerdata($scope.paraSessionid);
            $scope.loadSessionVideos($scope.paraSessionid, $scope.UID);

            $scope._2mLine_y = 0;
            $scope._4mLine_y = 0;
            $scope._6mLine_y = 0;
            $scope._8mLine_y = 0;
            $scope._10mLine_y = 0;
            $scope._12mLine_y = 0;
            $scope._13mLine_y = 0;

            $scope.config = {
                label: { color: "#fff" },
                legend: { fontSize: 12 }
            };

            $scope.ww_Width = 302;
            $scope.ww_Height = 350;
            $scope.LeftSideData = '0 (0)';
            $scope.RightSideData = '0 (0)';
            $scope.LeftSideName = 'OFF';
            $scope.RightSideName = 'LEG';
            $scope.isFlipped = false;
            $scope.innerRadius = 146.9;
            $scope.Region = { _1: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _2: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _3: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _4: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _5: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _6: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _7: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 }, _8: { Runs: 0, Balls: 0, Percentage: 0, SR: 0 } }
        }

        else if (classA == 'CH-VideosPage') {
            $scope.VideosactiveTab = 'videos';
            $scope.FetchPlayerdata(0);
            $scope.TagsTabels();
            $scope.GetVideoFramesmaster("can");
            $scope.selectedVideo = null;
            $scope.IsVideoScreen = false;
            $scope.loadUploadedVideos();
        }
        else if (classA == 'CH-SessionPlayers') {
            const urlParams = new URLSearchParams(window.location.search);
            const sessionid = urlParams.get('sessionid') || 0;
            var url = $rootScope.path + '/Coach/GetCoachPlayerMapping?sessionid=' + sessionid;
            appService.getData(url).then(res => {
                $scope.CoachSessionGroups = res.data[0] || [];
                $scope.CoachGroupPlayers = res.data[1] || [];
                $scope.CoachPlayerMappingMaster = res.data[1] || [];
                $scope.CoachMaster = res.data[2] || [];
                $scope.isLoading = false;
                // 1. Get session row
                const selectedSession = $scope.CoachSessionGroups.find(x => x.SessionId == sessionid);

                // 2. If session has group players (CSV string)
                if (selectedSession && selectedSession.GroupPlayers) {

                    $scope.GroupSessionPlayers = selectedSession.GroupPlayers.split(',').map(Number);

                    // 3. Filter only players inside this group
                    $scope.CoachGroupPlayers = $scope.CoachGroupPlayers.filter(c =>
                        $scope.GroupSessionPlayers.includes(c.PlayerId)
                    );
                };
            });
        }
        else if (classA == 'CH-SessionCreation') {
            $scope.FetchPlayerdata(0);
            $scope.TagsTabels();
        }
    }

    $scope.TagDefinitions = [
        //{ label: "Category", key: "Category" },
        { label: "Bat Type", key: "BatType" },
        { label: "Batter", key: "Batter" },
        { label: "Bowler", key: "Bowler" },
        { label: "Footwork", key: "CreaseMoment" },
        { label: "Length", key: "Length" },
        { label: "Line", key: "Line" },
        { label: "Shot", key: "Stroke" },
        { label: "Connection", key: "ShotConnection" },
        { label: "Beehive", key: "Beehive" },
        { label: "Speed", key: "Speed" }
    ];

    $scope.FetchPlayerdata = function (sessionid) {
        var url = $rootScope.path + '/Coach/GetCoachPlayerMapping?sessionid=' + sessionid;
        appService.getData(url).then(res => {
            $scope.CoachSessionGroups = res.data[0] || [];
            $scope.CoachGroupPlayers = res.data[1] || [];
            $scope.CoachPlayerMappingMaster = res.data[1] || [];
            $scope.CoachMaster = res.data[2] || [];
            $scope.selectedPlayers = [];
            $scope.selectedCoachs = [];
            $scope.groupmodel = "0";
            $scope.isLoading = false;
        });
    }

    $scope.getRecommendedVideos = function () {
        if (!$scope.selectedVideo) return [];
        return $scope.uploadedVideos.filter(v => v.VideoId !== $scope.selectedVideo.VideoId).slice(0, 4);
    };

    $scope.isDrawingMode = false;
    let isDrawing = false;
    let drawingMode = false;
    let ctx, canvas
    let currentTool = 'pen';
    let currentColor = '#FFFF00';
    let lineWidth = 1;
    let startX, startY;
    $scope.frameDrawings = $scope.frameDrawings || {};
    $scope.frameHistory = $scope.frameHistory || {};
    let backgroundImage = null;
    let textMode = false;
    let textSize = 14;
    let textBold = false;
    let textItalic = false;
    let videoelement;

    $scope.TagsTabels = function () {
        var url = $rootScope.path + '/Coach/GetTagsFieldsMaster';
        appService.getData(url).then(res => {
            $scope.ShotConnectionArray = res.data[0] || [];
            $scope.CreaseMovementArray = res.data[1] || [];
            $scope.StrokeArray = res.data[2] || [];
        });
    }

    $scope.VideoFramemastertbl = [];
    $scope.videoFrameMap = {}; // lookup table { VideoId: true }

    $scope.GetVideoFramesmaster = function (canvasid) {
        var url = $rootScope.path + '/Coach/GetVideoFrames';
        appService.getData(url).then(res => {
            if (res.data && res.data.length > 0) {
                $scope.VideoFramemastertbl = [];
                $scope.VideoFramemastertbl = res.data || [];
            }
            // Build lookup map once
            $scope.videoFrameMap = {};
            $scope.VideoFramemastertbl.forEach(f => {
                $scope.videoFrameMap[f.VideoId] = true;
            });
            //$scope.videoframes = [];
            if ($scope.VideoFramemastertbl.length > 0 && $scope.selectedVideo) {
                $scope.videoframes = $scope.VideoFramemastertbl.filter(f => f.VideoId === $scope.selectedVideo.VideoId);
                $scope.selectFrame($scope.videoframes[$scope.videoframes.length - 1], canvasid, $scope.videoframes.length);
            }
            $scope.$applyAsync();
        });
    };

    $scope.hasFrames = function (videoId) {
        return !!$scope.videoFrameMap[videoId];
    };

    $scope.getFrameCount = function (videoId) {
        let f = $scope.VideoFramemastertbl.filter(x => x.VideoId == videoId);
        return f.length ;
    };


    $scope.changeGroup = function (sessionid) {
        if (sessionid == "0" || sessionid == "") {
            $scope.CoachGroupPlayers = $scope.CoachPlayerMappingMaster
        }
        else {
            // Ensure data exists
            if (!$scope.CoachSessionGroups || $scope.CoachSessionGroups.length === 0) {
                $scope.CoachGroupPlayers = [];
                return;
            }
            // Find the selected group by ID
            const selectedGroup = $scope.CoachSessionGroups.find(g => g.SessionId == sessionid);

            if (selectedGroup && selectedGroup.GroupPlayers) {
                const playerIds = selectedGroup.GroupPlayers
                    .split(',')
                    .map(id => parseInt(id.trim()))
                    .filter(id => !isNaN(id));

                // Filter players whose PlayerId matches any of those IDs
                $scope.CoachGroupPlayers = $scope.CoachPlayerMappingMaster.filter(p =>
                    playerIds.includes(p.PlayerId)
                );
            } else {
                // If no players found in that group
                $scope.CoachGroupPlayers = [];
            }
        }
    }

    // Toggle player selection
    $scope.togglePlayerSelection = function (player) {
        const index = $scope.selectedPlayers.indexOf(player.PlayerId);
        if (index === -1) {
            $scope.selectedPlayers.push(player.PlayerId);
        } else {
            $scope.selectedPlayers.splice(index, 1);
        }
    };

    // Toggle player selection
    $scope.toggleCoachSelection = function (player) {
        const index = $scope.selectedCoachs.indexOf(player.UserId);
        if (index === -1) {
            $scope.selectedCoachs.push(player.UserId);
        } else {
            $scope.selectedCoachs.splice(index, 1);
        }
    };

    // Create session function
    $scope.createSession = function () {
        if (!$scope.sessiongroup || !$scope.sessiongroup.trim()) {
            alert("Please enter a session name.");
            return;
        }
        if (!$scope.sessionDate) {
            alert("Please enter a session date.");
            return;
        }
        if (!$scope.sessionTime) {
            alert("Please enter a session time.");
            return;
        }
        if ($scope.selectedPlayers.length === 0) {
            alert("Please select at least one player.");
            return;
        }

        // Format date and time properly for the backend
        const dateObj = new Date($scope.sessionDate);
        const timeObj = new Date($scope.sessionTime);

        const formattedDate = dateObj.toLocaleDateString('en-CA'); // "YYYY-MM-DD"
        const formattedTime = timeObj.toTimeString().split(' ')[0].substring(0, 5); // "HH:mm"

        const sessionData = {
            SessionName: $scope.sessiongroup,
            PlayerIds: $scope.selectedPlayers.join(','),
            sessiondate: formattedDate,
            sessiontime: formattedTime
        };

        appService.postData($rootScope.path + '/Coach/CreateSessionGroup', sessionData)
            .then(res => {
                if (res.data.success) {
                    alertify.success("Session created successfully!");
                    $scope.sessiongroup = '';
                    $scope.sessionDate = '';
                    $scope.sessionTime = '';
                    $scope.selectedPlayers = [];
                    $scope.FetchPlayerdata($scope.paraSessionid || 0);
                    $('#exampleModal').modal('hide');
                } else {
                    alert(res.data.message);
                }
            })
            .catch(err => {
                console.error('Error creating session:', err);
            });
    };


    $scope.openAssignPlayersModal = function () {
        if ($('.modal.show').length > 0) return;
        $scope.sessiongroup = '';
        $scope.selectedPlayers = [];
        $('#exampleModal').modal('show');
    };

    $scope.openuploadvideomodal = function () {
        $scope.sessiongroup = '';
        $scope.selectedPlayers = [];
        $scope.selectedCoachs = [];
        $scope.FetchPlayerdata($scope.paraSessionid || 0);
        $('#videouploadmodal').modal('show');
    };

    $scope.OpenShareModal = function () {
        $scope.selectedCoachs = [];
        $('#Sharemodal').modal('show');
    }

    $scope.Sharetocoach = function () {

        let shareList = []; // <-- FIXED

        // 1. Add selected coaches (IsCoach = 1)
        $scope.selectedCoachs.forEach(function (cid) {
            shareList.push({
                VideoId: $scope.selectedVideo.VideoId,
                Shared_To: cid,
                IsCoach: 1,
                IsPlayer: 0
            });
        });

        // 2. Add selected player (if checkbox checked)
        if ($scope.Isplayerchck && $scope.selectedVideo?.PlayerId) {
            shareList.push({
                VideoId: $scope.selectedVideo.VideoId,
                Shared_To: $scope.selectedVideo.PlayerId,
                IsCoach: 0,
                IsPlayer: 1
            });
        }

        // 3. Call API
        $http({
            method: "POST",
            url: $rootScope.path + "/Coach/ShareVideotoPlayer",
            data: JSON.stringify(shareList),
            headers: {
                "Content-Type": "application/json"
            }
        }).then(res => {
            if (res.data.success) {
                alertify.success("Shared successfully!");
                $scope.Isplayerchck = false;
                $("#Isplayerchck").checked = false;
                $scope.selectedCoachs = [];
                $('#Sharemodal').modal('hide');
            } else {
                alert(res.data.message);
            }
        }).catch(err => {
            console.error('Error creating session:', err);
        });
    };


    $scope.PlayVideo = function (url) {
        var video = document.getElementById('videoPlayer');
        video.src = url;
        video.play();
    };

    $scope.handleFiles = function (files) {
        if (!$scope.videos) $scope.videos = [];  // ✅ safety check
        Array.from(files).forEach(file => {
            $scope.videos.push({
                name: file.name,
                size: file.size,
                file: file,
                displayName: file.name,
                category: "",
                battingType: "",
                bowlingType: "",
                tags: "",
                description: "",
                editing: ($scope.videos.length === 0 && files.length <= 1) ? true : false
            });
        });
        $scope.$apply(); // update UI
    };


    $scope.toggleEdit = function(i) {
        $scope.videos[i].editing = !$scope.videos[i].editing;
    }

    $scope.removeVideo = function(i) {
        $scope.videos.splice(i, 1);
    }

    $scope.uploadVideosSequentially = async function () {
        //if (!$scope.selectedplayer) {
        //    alert("Please select the player!");
        //    return;
        //}

        if (!$scope.videos || $scope.videos.length === 0) {
            alert("No videos selected!");
            return;
        }

        for (let i = 0; i < $scope.videos.length; i++) {
            let video = $scope.videos[i];
            let formData = new FormData();
            video.status = "Uploading...";
            formData.append("files", video.file);
            formData.append("DisplayName", video.displayName || "");
            formData.append("GroupId", $scope.groupmodel || "");
            formData.append("View", video.Viewselect || "");
            formData.append("category", video.Category || "");
            formData.append("PlayerId", $scope.selectedplayer || "");
            // --- Collect tags ---
            let tags = {
                BatterId: video.selectedbatter?.PlayerId || "",
                BatterName: video.selectedbatter?.PlayerName || "",
                BowlerId: video.selectedbowler?.PlayerId || "",
                BowlerName: video.selectedbowler?.PlayerName || "",
                BattingType: video.BattingType || "",
                CreaseMoment: video.CreaseMoment || "",
                Stroke: video.Stroke || "",
                ShotConnection: video.ShotConnection || "",
                Speed: video.Speed || "",
                Length: video.Length || "",
                Line: video.Line || "",
                Beehive: video.Beehive || ""
            };

            formData.append("tags", JSON.stringify(tags));

            try {
                let response = await fetch($rootScope.path + "/Coach/videouploadMulti", {
                    method: "POST",
                    body: formData
                });

                let result = await response.json();

                if (result.success) {
                    video.status = "Uploaded";
                } else {
                    video.status = "Failed";
                    return;
                }
            } catch (err) {
                console.error(`⚠️ Error uploading video ${i + 1}:`, err);
                break;
            }
        }

        alertify.success("All uploads completed!");
        $('#videouploadmodal').modal('hide'); $scope.videoInput = null;
        $scope.selectedplayer = ""; $scope.groupmodel = "0";
        $scope.videos = [];
        $scope.loadUploadedVideos();
    };

    $scope.isLoading = true;

    $scope.filter = {};   // initialize empty

    $scope.loadUploadedVideos = function () {
        var url = $rootScope.path + "/Coach/getUploadedVideos";

        // Always return a promise
        return $q(function (resolve, reject) {
            appService.getData(url).then(function (res) {
                $scope.isLoading = false;
                $scope.uploadedVideos = res.data.map(function (v) {
                    const match = /\/Date\((\d+)\)\//.exec(v.UploadedDate);
                    if (match) {
                        const date = new Date(parseInt(match[1]));
                        v.UploadedDate = date; // Store as real JS Date
                    }
                    return v;
                });
                resolve(res);
            }, function (err) {
                reject(err);
            });
        });
    };


    $scope.loadSessionVideos = function (sessionid, playerid) {
        var url = `${$rootScope.path}/Coach/getUploadedVideos?sessionid=${sessionid}&playerid=${playerid}`;

        // Always return a promise
        return $q(function (resolve, reject) {
            appService.getData(url).then(function (res) {
                $scope.isLoading = false;
                $scope.uploadedVideos = res.data.map(function (v) {
                    const match = /\/Date\((\d+)\)\//.exec(v.UploadedDate);
                    if (match) {
                        const date = new Date(parseInt(match[1]));
                        v.UploadedDate = date; // Store as real JS Date
                    }
                    return v;
                });
                resolve(res);

                $scope.TblSessionVideos = res.data || [];
                $scope.filteredVideos = $scope.TblSessionVideos;
                $scope.extractFilters();

                $scope.applyFilter();

            }, function (err) {
                reject(err);
            });
        });
    };

    $scope.playVideo = function (video) {
        const player = document.createElement('video');
        player.src = video.VideoURL;
        player.controls = true;
        player.autoplay = true;
        player.style.width = '80%';
        player.style.borderRadius = '8px';
        const modal = document.createElement('div');
        modal.classList.add('video-modal');
        modal.appendChild(player);
        modal.onclick = () => modal.remove();
        document.body.appendChild(modal);
    };

    $scope.deleteVideo = function (video) {
        if (confirm("Delete " + video.Name + "?")) {
            var url = $rootScope.path + '/api/videos/delete/' + video.ID;
            appService.postData(url).then(() => {
                $scope.loadUploadedVideos();
            });
        }
    };

    $scope.selectedVideo = null;

    $scope.openVideoModal = function (video) {
        if (ctx && canvas) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        $scope.isDrawingMode = false;
        $scope.selectedVideo = video;
        $scope.comments = [];
        $scope.Existingcomments = [];
        $scope.ExistingcommentsCopy = [];
        $scope.getaudioandtextcomments($scope.selectedVideo.VideoId);
        $('#videoModal').modal('show');
    };

    $scope.closevideomodal = function () {
        $('#videoModal').modal('hide');
        $scope.IsVideoScreen = false; $scope.selectExistFrame = false;
        var videoElement = document.querySelector('.main-video');
        if (videoElement) {
            videoElement.pause(); 
            videoElement.currentTime = 0;
        }
        $scope.selectedVideo = null;
        $scope.selectedFrame = null;
        $scope.frameDrawings = {}; $scope.frameHistory = {};
        $scope.comments = [];
        $scope.Existingcomments = [];
        $scope.ExistingcommentsCopy = [];
        $scope.GetVideoFramesmaster('can');
    };

    $scope.showTabNav = false;


    $scope.selectVideo = function (video, index) {
        video._index = index;
        $scope.selectedVideo = video;
        $scope.IsVideoScreen = true;
        $scope.isDrawingMode = false;
        $scope.isFrameGrid = false;
        $scope.getaudioandtextcomments(video.VideoId);
        $scope.NonselectVideos = $scope.uploadedVideos.filter(v => v.VideoId !== video.VideoId);

        //window.scrollTo(0, 0);

        const canvas = document.getElementById('can');
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);

        $scope.updateTabsHighlight();

        $timeout(() => $scope.scrollTabToStart(index || 0), 0); // <-- FIX
    };

    $scope.updateTabsHighlight = function () {
        const tabs = document.querySelectorAll('.tab');
        tabs.forEach(tab => {
            if (parseInt(tab.dataset.id) === $scope.selectedVideo.VideoId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }

    $scope.scrollTabToEnd = function(index) {
        const container = document.getElementById('tabsContainer');
        const tabs = container.querySelectorAll('.tab');
        $scope.showTabNav = container.scrollWidth > container.clientWidth;
        if (tabs[index]) {
            const tab = tabs[index];
            const tabRect = tab.offsetLeft;
            const tabWidth = tab.offsetWidth;

            const scrollOffset = tabRect + tabWidth - container.clientWidth;
            container.scrollTo({ left: scrollOffset, behavior: 'smooth' });
        }
    }


    $scope.scrollTabToStart = function(index) {
        $timeout(function () {
            const container = document.getElementById('tabsContainer');
            const tabs = container.querySelectorAll('.tab');
            $scope.showTabNav = container.scrollWidth > container.clientWidth;
            if (tabs[index]) {
                const tab = tabs[index];
                const containerRect = container.getBoundingClientRect();
                const tabRect = tab.getBoundingClientRect();

                const scrollOffset = tabRect.left - containerRect.left + container.scrollLeft;
                container.scrollTo({ left: scrollOffset, behavior: 'smooth' });
            }
        }, 100);
    }


    $scope.editingType = null;
    $scope.editableTags = {};

    $scope.openTagEditor = function () {
        // Copy current tag values into editable object
        $scope.editableTags = angular.copy($scope.selectedVideo);
        $('#editTagsModal').modal('show');
    };


    $scope.editvideodetails = function (detail) {
        $scope.VideodetailforEdit = detail;
        $('#editdetailModal').modal('show');
    }

    $scope.saveTags = function () {
        let updateData = {
            VideoId: $scope.selectedVideo.VideoId,
            BatType: $scope.editableTags.BatType,
            Batter: $scope.editableTags.StrikerId,
            Bowler: $scope.editableTags.BowlerId,
            CreaseMoment: $scope.editableTags.CreaseMoment,
            Stroke: $scope.editableTags.Stroke,
            ShotConnection: $scope.editableTags.ShotConnection,
            Speed: $scope.editableTags.Speed,
            Length: $scope.editableTags.Length,
            Line: $scope.editableTags.Line,
            Beehive: $scope.editableTags.Beehive,
            type: "tags"
        };

        // ✅ API call to backend
        var url = $rootScope.path + "/Coach/UpdateVideoTags";
        appService.postData(url, updateData).then(function (res) {
            if (res.data.success) {
                alertify.success("Tags updated successfully!");
                $('#editTagsModal').modal('hide');
                $scope.isLoading = false;
                $scope.loadSessionVideos($scope.paraSessionid, $scope.UID).then(function () {
                    // ✅ After reload, reselect the updated video safely
                    let updatedVideo = $scope.uploadedVideos.find(
                        v => v.VideoId === $scope.selectedVideo.VideoId
                    );
                    if (updatedVideo) {
                        updatedVideo._index = $scope.selectedVideo._index;
                        //$scope.selectVideo(updatedVideo);
                        $scope.selectedVideo = updatedVideo;
                    }
                });
            } else {
                alert("Failed to update tags.");
                return;
            }
        });
    };

    $scope.saveVideoediteddetails = function () {
        let updateData = {
            VideoId: $scope.VideodetailforEdit.VideoId,
            Name: $scope.VideodetailforEdit.VideoName,
            View: $scope.VideodetailforEdit.View,
            Category: $scope.VideodetailforEdit.Category,
            type: "videos"
        };

        // ✅ API call to backend
        var url = $rootScope.path + "/Coach/UpdateVideoTags";
        appService.postData(url, updateData).then(function (res) {
            if (res.data.success) {
                alertify.success("Details updated successfully!");
                $scope.loadSessionVideos($scope.paraSessionid, $scope.UID);
                $('#editdetailModal').modal('hide');
            } else {
                alert("Failed to update details.");
                return;
            }
        });
    };

    ///Comments Section
    $scope.openComments = function () {
        $('#commentsModal').modal('show');
    }

    $scope.recordingDuration = 0;
    $scope.newComment = '';
    $scope.comments = [];

    // --- TEXT COMMENT ---
    $scope.checkEnter = function (e, newCommentpara,commentidpara) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            $scope.sendTextComment(newCommentpara, commentidpara);
        }
    };

    $scope.sendTextComment = function (newCommentpara, commentidpara) {
        if (!newCommentpara.trim()) return;
        $scope.addComment({
            commentid: commentidpara ? commentidpara : 0,
            type: 'text',
            content: newCommentpara
        });
    };

    // --- ADD COMMENT ---
    $scope.addComment = function (commentData) {
        $scope.$applyAsync(() => {
            const timestamp = Date.now();
            const newComment = {
                id: commentData.commentid,
                type: commentData.type,
                content: commentData.content,
                frameid: $scope.selectedFrame ? $scope.selectedFrame.FrameId : null,
                commentfor: $scope.selectedFrame ? 'frame' : 'video',
                timestamp: timestamp,
                duration: commentData.duration || 0,
                currentTime: 0,
                progress: 0
            };

            // Add to both arrays
            $scope.comments.push(angular.copy(newComment));
            if ($scope.comments && $scope.comments.length > 0 && commentData.type == 'text') {
                $scope.saveComments();
            }
        });
    };


    $scope.removeComment = function (comment,table) {
        if (confirm("Are you sure you want to delete this comment?")) {
            if (!comment) {
                alert("No comment received!!");
                return;
            }
            var payload = {
                Type: table,
                CommentId: comment.id,
                fileUrl: comment.content
            };
            var url = $rootScope.path + "/Coach/DeleteComment"
            $http.post(url, payload)
                .then(function (res) {
                    if (res.data.Success) {
                        $scope.getaudioandtextcomments($scope.selectedVideo.VideoId);
                        if (table == 'audio') {
                            $http.post($rootScope.path + "/Coach/DeleteFilefrompath?fileUrl=" + comment.content)
                                .then(function (res) {
                                    if (res.data.Success) {
                                    }
                                    else {
                                        console.log(res.data.Message);
                                    }
                                }, function (err) {
                                    console.log(err);
                                });
                        }
                    }
                    else {
                        alert(res.data.Message);
                    }
                }, function (err) {
                    alert(err);
                });
        }
    };

    // Start editing
    $scope.editComment = function (comment) {
        comment.isEditing = true;
        comment.editedContent = comment.content; // keep original content
    };
    // Cancel edit
    $scope.cancelEdit = function (comment) {
        comment.isEditing = false;
        comment.editedContent = '';
    };

    $scope.toggleAudio = function (event, comment) {
        let audioElement = event.target.closest('.audio-player').querySelector('audio');

        // Step 1: Validate and fix audio URL if it's a local path
        if (comment && comment.url) {
            const audioUrl = comment.url;

            // Example: detect invalid local file paths like D:\Source\...
            if (audioUrl.match(/^[A-Z]:\\/i)) {
                // Construct corrected path using your app root
                const rootPath = window.location.origin; // e.g. https://yourdomain.com
                const fileName = audioUrl.split('\\').pop(); // extract audio_6389...mp3
                comment.url = `${rootPath}/audio/${fileName}`;
                audioElement.src = comment.url;
                console.log("Fixed audio URL:", comment.url);
            }
        }

        const audio = audioElement;

        // Stop all other audios
        document.querySelectorAll('.audio-player audio').forEach(a => {
            if (a !== audio) {
                a.pause();
                a.currentTime = 0;
            }
        });

        // Toggle playback
        if (audio.paused) {
            audio.play();
            comment.isPlaying = true;

            // Update progress bar
            audio.ontimeupdate = function () {
                $scope.$applyAsync(() => {
                    comment.currentTime = audio.currentTime;
                    comment.progress = (audio.currentTime / audio.duration) * 100;
                    comment.duration = audio.duration;
                });
            };

            // Reset when ended
            audio.onended = function () {
                $scope.$applyAsync(() => {
                    comment.isPlaying = false;
                    comment.progress = 0;
                    comment.currentTime = 0;
                });
            };
        } else {
            // Pause (keep current position)
            audio.pause();
            comment.isPlaying = false;
        }
    };


    $scope.getInitials = function (name) {
        if (!name) return '';
        return name.split(' ').map(function (n) { return n[0]; }).join('');
    };


    // --- TIME FORMATTING ---
    $scope.formatTime = function (seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    $scope.formatTimeAgo = function (timestamp) {
        if (!timestamp) return '';

        // 🟢 Handle .NET-style date format: /Date(1762553021220)/
        if (typeof timestamp === 'string' && timestamp.startsWith('/Date')) {
            const match = /\/Date\((\d+)\)\//.exec(timestamp);
            if (match) timestamp = parseInt(match[1]);
        }

        // 🟢 Convert to number if string
        if (typeof timestamp === 'string') {
            timestamp = Date.parse(timestamp);
        }

        const diff = (Date.now() - timestamp) / 1000;
        if (diff < 60) return 'Just now';
        if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
        if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
        return Math.floor(diff / 86400) + 'd ago';
    };

    $scope.uploadAllFramesToServer = function () {
        if (!$scope.frameDrawings || Object.keys($scope.frameDrawings).length === 0) {
            alert("No frame drawings to upload!");
            return;
        }
        $scope.saveCurrentDrawing();

        const formData = new FormData();

        // 🔹 Loop through each saved drawing
        Object.entries($scope.frameDrawings).forEach(([frameId, base64]) => {
            formData.append("frames[" + frameId + "][frameId]", frameId);
            formData.append("frames[" + frameId + "][videoId]", $scope.selectedVideo.VideoId);
            formData.append("frames[" + frameId + "][frameTime]", $scope.videoframes.find(v => v.FrameId == frameId)?.FrameTime || 0);
            formData.append("frames[" + frameId + "][framebase64]", base64);
        });

        const url = $rootScope.path + "/Coach/UploadMultipleFrames";

        $http.post(url, formData, {
            headers: { 'Content-Type': undefined }
        }).then(function (res) {
            if (res.data.Success) {
                if ($scope.copiedcomments.length > 0) {
                    $scope.saveComments('frames');
                } else {
                    alertify.success("✅ Frames uploaded successfully!");
                    $scope.closevideomodal();
                }
                $scope.GetVideoFramesmaster('can');
            } else {
                alert("❌ Upload failed: " + res.data.Message);
            }
        }, function (err) {
            console.error(err);
            alert("❌ Network or server error.");
        });
    };

    $scope.saveCurrentDrawing = function () {
        const canvas = document.getElementById('can');
        if (!canvas) return;

        const frameId = $scope.selectedFrame?.FrameId;
        if (!frameId) return;

        // Get the full canvas (base frame + drawing) as base64
        const finalBase64 = canvas.toDataURL('image/png');

        // Update the frameDrawings entry
        if (!$scope.frameDrawings) $scope.frameDrawings = {};
        $scope.frameDrawings[frameId] = finalBase64;
    };


    $scope.uploadFrameToServer = function (insertframe) {
        const formData = new FormData();
        formData.append("videoId", insertframe.VideoId);
        //formData.append("frameid", insertframe.FrameId);
        formData.append("frameTime", insertframe.FrameTime);
        formData.append("framebase64", insertframe.FrameImageUrl);

        const url = $rootScope.path + "/Coach/UploadFrame";

        $http.post(url, formData, {
            headers: { 'Content-Type': undefined }
        }).then(function (res) {
            if (res.data.Success) {
                //alertify.success("Frame uploaded successfully!");
                $scope.GetVideoFramesmaster('can');
            } else {
                alert("❌ Upload failed: " + res.data.Message);
            }
        }, function (err) {
            console.error(err);
            alert("❌ Network or server error.");
        });
    };

    $scope.uploaddrawFrame = function (formparadata) {
        const formData = new FormData();
        if ($scope.selectedFrame.FrameImageUrl && $scope.selectedFrame.FrameImageUrl.includes("data:image")) {
            return false;
        }
        const framebase64 = formparadata.history[formparadata.historyStep];
        formData.append("videoId", $scope.selectedVideo.VideoId);
        formData.append("framenum", $scope.selectedFrame.FrameId);
        formData.append("fileurl", $scope.selectedFrame.FrameImageUrl);
        formData.append("framebase64", framebase64);

        const url = $rootScope.path + "/Coach/UploadEditedFrame";

        $http.post(url, formData, {
            headers: { 'Content-Type': undefined }
        }).then(function (res) {
            $scope.getaudioandtextcomments($scope.selectedVideo.VideoId);

            //if (res.data.Success) {
            //    //$scope.selectedFrame.FrameImageUrl = res.data.Data;
            //} else {
            //    $scope.getaudioandtextcomments($scope.selectedVideo.VideoId);
            //    //alert("Upload failed: " + res.data.Message);
            //}
        }, function (err) {
            console.error(err);
            //alert("❌ Network or server error.");
        });
    };

    $scope.DeleteFrame = function (selframe) {
        if (!confirm("Are you sure you want to delete this frame?")) return;

        const formData = new FormData();
        formData.append("frameId", selframe.FrameId);
        formData.append("frameimageurl", selframe.FrameImageUrl);

        const url = $rootScope.path + "/Coach/DeleteFrameFile";

        $http.post(url, formData, {
            headers: { 'Content-Type': undefined }
        }).then(function (res) {
            if (res.data.Success) {
                $scope.GetVideoFramesmaster('existcan');
                //if (res.data.Data && res.data.Data.length > 0) {
                //    res.data.Data.forEach(c => {
                //        $http.post($rootScope.path + "/Coach/DeleteFilefrompath?fileUrl=" + c.AudioUrl)
                //    });
                //}
            } else {
                alert("Delete failed: " + res.data.Message);
            }

        }, function (err) {
            console.error("DeleteFrame ERROR:", err);
        });
    };

    $scope.DeleteFrameFromGrid = function (selframe, $event) {
        $event.stopPropagation();     // stop bubbling
        $event.preventDefault();      // stop default click

        if (!confirm("Are you sure you want to delete this frame?")) return;

        const formData = new FormData();
        formData.append("frameId", selframe.FrameId);
        formData.append("frameimageurl", selframe.FrameImageUrl);

        const url = $rootScope.path + "/Coach/DeleteFrameFile";

        $http.post(url, formData, {
            headers: { 'Content-Type': undefined }
        }).then(function (res) {
            if (res.data.Success) {
                appService.getData($rootScope.path + '/Coach/GetVideoFramesBYVideoId?videoId=' + selframe.VideoId).then(res => {
                    $scope.videoframes = res.data || [];
                });
                //if (res.data.Data && res.data.Data.length > 0) {
                //    res.data.Data.forEach(c => {
                //        $http.post($rootScope.path + "/Coach/DeleteFilefrompath?fileUrl=" + c.AudioUrl)
                //    });
                //}
            } else {
                alert("Delete failed: " + res.data.Message);
            }

        }, function (err) {
            console.error("DeleteFrame ERROR:", err);
        });
    };

    $scope.saveComments = function (mode) {
        if (!$scope.comments || $scope.comments.length == 0) {
            alert("No comments received!!");
            return;
        }
        var payload = {
            VideoId: $scope.selectedVideo.VideoId,
            Comments: $scope.comments
        };
        var url = $rootScope.path + "/Coach/SaveComments"
        $http.post(url, payload)
            .then(function (res) {
                if (res.data.Success) {
                    $scope.getaudioandtextcomments($scope.selectedVideo.VideoId);
                    alertify.success("Comment saved!!");
                    $scope.comments = [];
                    sendTextMessage();
                }
                else {
                    alert('Error' + res.data.Message);
                }
            }, function (err) {
                alert('Error:', err);
            });
    };

    $scope.getaudioandtextcomments = function (videoId) {
        var url = $rootScope.path + '/Coach/getcomments?videoId=' + videoId;
        appService.getData(url).then(res => {
            let textComments = res.data[0] || [];
            let audioComments = res.data[1] || [];
            $scope.videoframes = res.data[2] || [];

            // 🟢 Normalize both arrays to same structure
            textComments = textComments.map(c => ({
                id: c.TextCommentId,
                type: 'text',
                content: c.CommentText,
                duration: null,
                createdAt: c.CreatedAt,
                userName: c.UserName,
                frameid: c.FrameId,
                userid: c.UserId,
                commentfor: c.commentfor,
                isPlaying: false
            }));

            audioComments = audioComments.map(c => ({
                id: c.AudioCommentId,
                type: 'audio',
                content: c.AudioUrl,
                currentTime: 0,
                duration: c.Duration,
                createdAt: c.CreatedAt,
                userName: c.UserName,
                frameid: c.FrameId,
                userid: c.UserId,
                commentfor: c.commentfor,
                isPlaying: false
            }));

            // 🟢 Merge both and sort by CreatedAt (newest first)
            $scope.Existingcomments = [...textComments, ...audioComments];
            if ($scope.Existingcomments && $scope.Existingcomments.length > 0) {
                $scope.ExistingcommentsCopy = $scope.Existingcomments ? $scope.Existingcomments.filter(c => c.commentfor === 'video') : [];
            }
            if ($scope.selectedFrame) {
                if ($scope.Existingcomments && $scope.Existingcomments.length > 0) {
                    $scope.ExistingcommentsCopy = $scope.Existingcomments.filter(c => c.frameid === $scope.selectedFrame.FrameId);
                }
            }
            $scope.$applyAsync();
        });
    };

    // Open frame modal for that video
    $scope.openFramesModal = function (video, index) {
        video._index = index;
        $scope.selectedVideo = video;
        $scope.IsVideoScreen = true;
        $scope.isDrawingMode = true;
        $scope.isFrameGrid = false; $scope.selectExistFrame = true;
        $scope.getaudioandtextcomments(video.VideoId);
        $timeout(() => {
            angular.element(document.querySelectorAll('video')).each(function (index, vid) {
                vid.pause();
            });
        }, 1000);
        $scope.videoframes = $scope.VideoFramemastertbl.filter(f => f.VideoId === video.VideoId);
        $scope.selectedFrame = $scope.videoframes[0];
        $scope.selectedFrame._index = 1;
        $scope.selectFrame($scope.selectedFrame, 'can', $scope.selectedFrame._index);
        //$('#framesModal').modal('show');
        $timeout(() => {
            if ($scope.Existingcomments && $scope.Existingcomments.length > 0) {
                $scope.ExistingcommentsCopy = $scope.Existingcomments.filter(c => c.frameid === $scope.selectedFrame.FrameId);
            }
            $scope.$applyAsync();

        }, 1000);
        const container = document.getElementById('tabsContainer');
        $scope.showTabNav = container.scrollWidth > container.clientWidth;
        $scope.$applyAsync();
    };

    $scope.selectExistingFrame = function (frame, id,index) {
        if (!frame) return;

        frame._index = index;
        $scope.selectedFrame = frame;
        if ($scope.Existingcomments && $scope.Existingcomments.length > 0) {
            $scope.ExistingcommentsCopy = $scope.Existingcomments.filter(c => c.frameid === frame.FrameId);
        }
        const canvas = document.getElementById(id);
        const ctx = canvas.getContext('2d');

        if (!frame || !frame.FrameImageUrl) return;

        let imgSrc = frame.FrameImageUrl.trim();
        if (imgSrc.startsWith('data:image')) {
            // Already base64
            loadImageToCanvas(imgSrc, canvas, ctx);
        }
        else if (imgSrc.match(/^[a-zA-Z]:\\|^\//)) {
            const imageRelativePath = imgSrc
                .replace(/^.*?(Screenshot[\\\/].*)$/, '$1')
                .replace(/\\/g, '/');

            const baseUrl = $rootScope.path;
            const fullUrl = `${baseUrl}/${imageRelativePath}`;
            loadImageToCanvas(fullUrl, canvas, ctx);
        }
        else {
            loadImageToCanvas(imgSrc, canvas, ctx);
        }
    }

    $scope.openFrameComments = function () {
        $('#commentsModal').modal('show');
    }

    $scope.closecommentmodal = function () {
        document.querySelectorAll('.audio-player audio').forEach(a => {
            a.pause();
            a.currentTime = 0;
        });

        // Also reset the state of audio objects in your Angular scope
        $scope.comments?.forEach(c => c.isPlaying = false);
        $scope.textComments?.forEach(c => { c.isPlaying = false; });
        $scope.audioComments?.forEach(c => { c.isPlaying = false; });
        $scope.ExistingcommentsCopy?.forEach(c => { c.isPlaying = false; });
        $scope.newComment = '';
        micBtn.classList.remove('hidden');
        sendTextBtn.classList.add('hidden');
    }

    ////record session

    let recordingState = 'idle'; // idle, recording, paused, stopped
    let recordingTime = 0;
    let audioBlob = null;
    let audioChunks = [];
    let timerInterval = null;
    let animationFrame = null;
    let audioContext = null;
    let analyser = null;
    let mediaRecorder = null;

    // Elements
    const normalInput = document.getElementById('normalInput');
    const recordingInput = document.getElementById('recordingInput');
    const messageInput = document.getElementById('messageInput');
    const micBtn = document.getElementById('micBtn');
    const sendTextBtn = document.getElementById('sendTextBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const stopMicBtn = document.getElementById('stopMicBtn');
    const sendAudioBtn = document.getElementById('sendAudioBtn');
    const timer = document.getElementById('timer');
    const waveform = document.getElementById('waveform');
    const pauseIcon = document.getElementById('pauseIcon');
    const playIcon = document.getElementById('playIcon');
    const pulseRing = document.getElementById('pulseRing');

    if (messageInput) {
        messageInput.addEventListener('input', () => {
            autoResizeTextarea();

            if (messageInput.value.trim()) {
                micBtn?.classList.add('hidden');
                sendTextBtn?.classList.remove('hidden');
            } else {
                micBtn?.classList.remove('hidden');
                sendTextBtn?.classList.add('hidden');
            }
        });

        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendTextMessage();
            }
        });
    }

    micBtn?.addEventListener('click', startRecording);
    deleteBtn?.addEventListener('click', deleteRecording);
    sendTextBtn?.addEventListener('click', sendTextMessage);
    sendAudioBtn?.addEventListener('click', sendAudio);

    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (recordingState === 'recording') {
                pauseRecording();
            } else if (recordingState === 'paused') {
                resumeRecording();
            }
        });
    }

    stopMicBtn?.addEventListener('click', stopRecording);

    // Create waveform bars
    for (let i = 0; i < 30; i++) {
        const bar = document.createElement('div');
        bar.className = 'waveform-bar';
        bar.style.height = '4px';
        if (waveform)
            waveform.appendChild(bar);
    }
    const waveformBars = waveform?.querySelectorAll('.waveform-bar');

    // Format time
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Timer functions
    function startTimer() {
        timerInterval = setInterval(() => {
            $scope.recordingDuration++;
            recordingTime++;
            timer.textContent = formatTime(recordingTime);
        }, 1000);
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function resetTimer() {
        stopTimer();
        $scope.recordingDuration = 0;
        recordingTime = 0;
        timer.textContent = '0:00';
    }

    // Waveform visualization
    function updateWaveform() {
        if (!analyser || recordingState !== 'recording') return;

        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        function animate() {
            if (recordingState !== 'recording') return;

            analyser.getByteFrequencyData(dataArray);

            const step = Math.floor(bufferLength / 30);
            waveformBars.forEach((bar, i) => {
                const value = dataArray[i * step] || 0;
                const height = (value / 255) * 100;
                bar.style.height = `${Math.max(4, height * 0.4)}px`;
                bar.style.opacity = 0.7 + (height / 100) * 0.3;
            });

            animationFrame = requestAnimationFrame(animate);
        }

        animate();
    }
    // Start recording
    async function startRecording() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            audioContext = new AudioContext();
            analyser = audioContext.createAnalyser();
            const source = audioContext.createMediaStreamSource(stream);
            source.connect(analyser);
            analyser.fftSize = 64;

            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunks.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/mp3' });

                // Convert blob to Base64 before adding comment
                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64Audio = reader.result; // e.g. "data:audio/webm;base64,AAAA..."
                    $scope.$apply(() => {
                        $scope.addComment({
                            type: 'audio',
                            content: base64Audio,   // ✅ send this to backend
                            duration: $scope.recordingDuration
                        });
                        stream.getTracks().forEach(t => t.stop());
                        $scope.recordingDuration = 0;
                    });
                };
                reader.readAsDataURL(audioBlob); // convert to base64
            };

            mediaRecorder.start();
            recordingState = 'recording';
            // Switch UI
            normalInput.classList.add('hidden');
            recordingInput.classList.remove('hidden');

            startTimer();
            updateWaveform();

        } catch (error) {
            console.error('Error accessing microphone:', error);
            alert('Could not access microphone. Please grant permission.');
        }
    }
    // Pause recording
    function pauseRecording() {
        if (mediaRecorder && recordingState === 'recording') {
            mediaRecorder.pause();
            recordingState = 'paused';
            stopTimer();

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            // Update UI
            pauseIcon.classList.add('hidden');
            playIcon.classList.remove('hidden');
            pulseRing.style.display = 'none';

            waveformBars.forEach(bar => {
                bar.classList.add('paused');
            });
        }
    }

    // Resume recording
    function resumeRecording() {
        if (mediaRecorder && recordingState === 'paused') {
            mediaRecorder.resume();
            recordingState = 'recording';
            startTimer();
            updateWaveform();

            // Update UI
            pauseIcon.classList.remove('hidden');
            playIcon.classList.add('hidden');
            pulseRing.style.display = 'block';

            waveformBars.forEach(bar => {
                bar.classList.remove('paused');
            });
        }
    }

    // Stop recording
    function stopRecording() {
        if (mediaRecorder) {
            mediaRecorder.stop();
            recordingState = 'stopped';
            stopTimer();

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            // Update UI
            stopMicBtn.classList.add('hidden');
            sendAudioBtn.classList.remove('hidden');
            pulseRing.style.display = 'none';

            waveformBars.forEach(bar => {
                bar.classList.add('paused');
            });
        }
    }

    // Delete recording
    function deleteRecording() {
        if (mediaRecorder && recordingState !== 'idle') {
            mediaRecorder.stop();
        }

        recordingState = 'idle';
        audioBlob = null;
        resetTimer();

        // Reset waveform
        waveformBars.forEach(bar => {
            bar.style.height = '4px';
            bar.classList.remove('paused');
        });

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        // Reset UI
        pauseIcon.classList.remove('hidden');
        playIcon.classList.add('hidden');
        stopMicBtn.classList.remove('hidden');
        sendAudioBtn.classList.add('hidden');

        // Switch back to normal input
        normalInput.classList.remove('hidden');
        recordingInput.classList.add('hidden');
    }

    // Send audio
    function sendAudio() {
        deleteRecording();
    }

    // Send text message
    function sendTextMessage() {
        const message = messageInput.value.trim();
        if (message) {
            messageInput.value = '';
            messageInput.style.height = 'auto';
            micBtn.classList.remove('hidden');
            sendTextBtn.classList.add('hidden');
        }
    }

    // Auto-resize textarea
    function autoResizeTextarea() {
        messageInput.style.height = 'auto';
        messageInput.style.height = messageInput.scrollHeight + 'px';
    }


    $scope.clearCurrentFrameDrawing = function () {
        if (!confirm('Do you want to clear the drawing?')) return;

        const canvas = document.getElementById('can');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!$scope.selectedFrame || !$scope.selectedFrame.FrameId) return;

        const frameId = $scope.selectedFrame.FrameId;

        // 🔹 1️⃣ Get the ORIGINAL base frame image from history[0]
        const frameHist = $scope.frameHistory && $scope.frameHistory[frameId];
        const baseImage = frameHist && frameHist.history && frameHist.history.length > 0
            ? frameHist.history[0]
            : null;

        if (!baseImage) {
            alert('⚠️ No base image found for this frame.');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        // 🔹 2️⃣ Clear the canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 🔹 3️⃣ Redraw the original base frame image only
        const img = new Image();
        img.onload = function () {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            // 🔹 4️⃣ Reset frame’s history AFTER restoring the base
            if (!$scope.frameHistory) $scope.frameHistory = {};
            $scope.frameHistory[frameId] = { history: [], historyStep: -1 };

            // Save cleared (base) state back to history
            const clearedState = canvas.toDataURL('image/png');
            $scope.frameHistory[frameId].history.push(clearedState);
            $scope.frameHistory[frameId].historyStep = 0;

            // 🔹 5️⃣ Upload the cleared image to the server
            if (typeof $scope.uploaddrawFrame === 'function') {
                $scope.uploaddrawFrame($scope.frameHistory[frameId]);
            }
        };
        img.src = baseImage;
    };


    $scope.toggleDrawingMode = function (e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation(); // 🔹 Prevent spacebar or double trigger
            e.target.blur();     // 🔹 Remove focus from button to avoid re-click on space
        }
        $scope.isDrawingMode = !$scope.isDrawingMode;
        $scope.ExistingcommentsCopy = [];
        $scope.selectExistFrame = false;
        $timeout(function () {
            const videoElement = document.querySelector('.main-video');
            canvas = document.getElementById('can');
            ctx = canvas.getContext('2d');

            if ($scope.isDrawingMode) {
                $scope.isFrameGrid = false;
                videoElement.pause();
                $scope.FrameExtractTime = videoElement.currentTime;

                canvas.width = videoElement.videoWidth;
                canvas.height = videoElement.videoHeight;

                // 🔹 Capture the current video frame as image
                ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
                const frameImageUrl = canvas.toDataURL('image/png');

                // 🔹 Generate a new FrameId
                const newFrameId = ($scope.VideoFramemastertbl && $scope.VideoFramemastertbl.length > 0) ? ($scope.VideoFramemastertbl[$scope.VideoFramemastertbl.length - 1].FrameId + 1) : 1;

                // 🔹 Create a new frame object
                const newFrame = {
                    FrameId: newFrameId,
                    VideoId: $scope.selectedVideo.VideoId,
                    FrameTime: $scope.FrameExtractTime.toFixed(2),
                    FrameImageUrl: frameImageUrl,
                    Description: null,
                    CreatedAt: new Date().toISOString()
                };
                $scope.selectedFrame = newFrame;
                // 🔹 Initialize frameDrawings map if missing
                if (!$scope.frameDrawings) $scope.frameDrawings = {};

                // 🔹 Store this captured frame’s base image in frameDrawings
                $scope.frameDrawings[newFrameId] = frameImageUrl;
                // 🔹 Start drawing mode
                if ($scope.selectedFrame) {
                    $scope.uploadFrameToServer($scope.selectedFrame);
                    selectColor('#FFFF00');
                    setupEventListeners();
                    startDrawing();
                }
                let newIndex = $scope.videoframes.length;
                const container = document.getElementById('tabsContainer');
                if (!container) return;
                const tabs = container.querySelectorAll('.tab');
                $scope.showTabNav = container.scrollWidth > container.clientWidth;
                $timeout(() => {
                    if (tabs[newIndex]) {
                        const tab = tabs[newIndex];
                        const scrollOffset = container.clientWidth + 52;
                        container.scrollTo({ left: scrollOffset, behavior: 'smooth' });
                    }
                },100);
                $scope.$applyAsync();
            } else {
                videoElement.play();
                if ($scope.Existingcomments && $scope.Existingcomments.length > 0) {
                    $scope.ExistingcommentsCopy = $scope.Existingcomments ? $scope.Existingcomments.filter(c => c.commentfor === 'video') : [];
                }
                $scope.selectedFrame = null;
            }
        }, 100);
    };

    $scope.selectFrame = function (frame, id , index) {
        if (!frame) return;
        if ($scope.Existingcomments && $scope.Existingcomments.length > 0) {
            $scope.ExistingcommentsCopy = $scope.Existingcomments.filter(c => c.frameid === frame.FrameId);
        }
        $scope.isDrawingMode = true;
        $scope.isFrameGrid = false;
        //window.scrollTo(0, 0);

        const canvas = document.getElementById(id);
        const ctx = canvas.getContext('2d');

 
        // 1️ Save current drawing before switching
        if ($scope.selectedFrame && $scope.selectedFrame.FrameId) {
            try {
                $scope.frameDrawings[$scope.selectedFrame.FrameId] = canvas.toDataURL();
            } catch (e) {
                console.warn('Failed to save drawing for frame', e);
            }
        }
        frame._index = index;
        $scope.selectedFrame = frame;

        let newIndex = $scope.videoframes.length;
        $timeout(() => $scope.scrollTabToEnd(newIndex || 0), 100);

        const frameId = frame.FrameId;

        if ($scope.frameHistory && $scope.frameHistory[frameId]) {
            const historyData = $scope.frameHistory[frameId];
            if (historyData.history.length > 0) {
                const lastImage = historyData.history[historyData.historyStep];
                if (lastImage) {
                    loadImageToCanvas(lastImage, canvas, ctx);
                    return; // Loaded from history; skip FrameImageUrl
                }
            }
        }
        //4️ Check if we already have a saved drawing for this frame
        //if ($scope.frameDrawings[frame.FrameId]) {
        //    loadImageToCanvas($scope.frameDrawings[frame.FrameId], canvas, ctx);
        //    return; // Restore previous drawing instead of reloading base FrameImageUrl
        //}

        // 5️ Otherwise, draw base frame image (FrameImageUrl)
        if (!frame.FrameImageUrl) return;

        let imgSrc = frame.FrameImageUrl.trim();
        if (imgSrc.startsWith('data:image')) {
            // Already base64
            loadImageToCanvas(imgSrc, canvas, ctx);
        } else if (imgSrc.match(/^[a-zA-Z]:\\|^\//)) {
            // Local path
            const imageRelativePath = imgSrc
                .replace(/^.*?(Screenshot[\\\/].*)$/, '$1')
                .replace(/\\/g, '/');
            const baseUrl = $rootScope.path;
            const fullUrl = `${baseUrl}/${imageRelativePath}`;
            loadImageToCanvas(fullUrl, canvas, ctx);
        } else {
            // Already web URL
            loadImageToCanvas(imgSrc, canvas, ctx);
        }
    };

    function loadImageToCanvas(src, canvas, ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function () {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = src;
    }

    $scope.playThumbnail = function (event) {
        var video = event.target;
        if (video && video.tagName === 'VIDEO') {
            video.play().catch(function (err) {
                // Auto-play was prevented, ignore
            });
        }
    };

    $scope.pauseThumbnail = function (event) {
        var video = event.target;
        if (video && video.tagName === 'VIDEO') {
            video.pause();
            video.currentTime = 0;
        }
    };
    $scope.isFrameGrid = false;

    $scope.Swithtoframegrid = function () {
        $scope.isFrameGrid = !$scope.isFrameGrid;
        appService.getData($rootScope.path + '/Coach/GetVideoFramesBYVideoId?videoId=' + $scope.selectedVideo.VideoId).then(res => {
            $scope.videoframes = [];
            $scope.videoframes = res.data || [];
            if (!$scope.isFrameGrid) {
                $scope.selectFrame($scope.videoframes[$scope.videoframes.length - 1], 'can', $scope.videoframes.length);
            }
        });
        $scope.$applyAsync();
    }

    $scope.ViewFrames = function(){
        $scope.isDrawingMode = !$scope.isDrawingMode;
        $scope.isFrameGrid = true;
    }

    function setupEventListeners() {

        const addListener = (id, event, handler) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener(event, handler);
        };

        // Drawing tools
        addListener('penTool', 'click', () => setTool('pen'));
        addListener('rectangleTool', 'click', () => setTool('rectangle'));
        addListener('circleTool', 'click', () => setTool('circle'));
        addListener('arrowTool', 'click', () => setTool('arrow'));
        addListener('textTool', 'click', () => setTool('text'));
        addListener('colorTool', 'click', toggleColorPanel);
        addListener('brushSizeTool', 'click', toggleWidthPanel);
        // addListener('closeTool', 'click', closeDrawingMode);

        // Color options
        const colorOptions = document.querySelectorAll('.color-option');
        if (colorOptions.length > 0) {
            colorOptions.forEach(option => {
                option.addEventListener('click', function () {
                    selectColor(this.getAttribute('data-color'));
                });
            });
        }

        addListener('customColor', 'change', function () {
            selectColor(this.value);
        });

        // Width slider
        addListener('widthSlider', 'input', function () {
            updateWidth(this.value);
        });

        // Text controls
        addListener('textSizeSlider', 'input', function () {
            updateTextSize(this.value);
        });
        addListener('boldBtn', 'click', toggleBold);
        addListener('italicBtn', 'click', toggleItalic);
        addListener('applyTextBtn', 'click', applyText);
        addListener('cancelTextBtn', 'click', cancelText);

        // History
        addListener('undoBtn', 'click', undo);
        addListener('redoBtn', 'click', redo);

        // Close panels when clicking outside
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.color-panel') && !e.target.closest('#colorTool')) {
                const colorPanel = document.getElementById('colorPanel');
                if (colorPanel) colorPanel.classList.remove('active');
            }
            if (!e.target.closest('.width-panel') && !e.target.closest('#brushSizeTool')) {
                const widthPanel = document.getElementById('widthPanel');
                if (widthPanel) widthPanel.classList.remove('active');
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', function (e) {
            if (typeof drawingMode !== 'undefined' && drawingMode) {
                if (e.ctrlKey || e.metaKey) {
                    if (e.key === 'z') {
                        e.preventDefault();
                        e.shiftKey ? redo() : undo();
                    } else if (e.key === 'y') {
                        e.preventDefault();
                        redo();
                    }
                } else if (e.key === 'Escape') {
                    closeAllPanels();
                }
            }
        });
    }


    function startDrawing() {

        const videoelement = document.getElementById('videoPlayer');
        const canvas = document.getElementById('can');
        const ctx = canvas.getContext('2d');

        if (!videoelement || !canvas || !ctx) {
            console.warn("Required drawing elements missing.");
            return;
        }

        drawingMode = true;

        // Pause video safely
        if (!videoelement.paused) videoelement.pause();

        // Ensure video metadata is loaded (width/height)
        const videoWidth = videoelement.videoWidth || videoelement.offsetWidth;
        const videoHeight = videoelement.videoHeight || videoelement.offsetHeight;

        // Canvas resize
        canvas.width = videoWidth;
        canvas.height = videoHeight;

        // Draw current video frame
        try {
            ctx.drawImage(videoelement, 0, 0, canvas.width, canvas.height);
        } catch (err) {
            console.warn("Unable to draw frame:", err);
            return;
        }

        // Show canvas
        canvas.classList.add('active');

        // Set default tool
        if (typeof setTool === "function") setTool("pen");

        // Safely attach listeners only if functions exist
        if (typeof handleMouseDown === "function")
            canvas.addEventListener('mousedown', handleMouseDown);

        if (typeof handleMouseMove === "function")
            canvas.addEventListener('mousemove', handleMouseMove);

        if (typeof handleMouseUp === "function") {
            canvas.addEventListener('mouseup', handleMouseUp);
            canvas.addEventListener('mouseout', handleMouseUp);
        }
    }


    // Set tool
    function setTool(tool) {
        currentTool = tool;
        closeAllPanels();

        // Update active state
        document.querySelectorAll('.drawing-tools .tool-button').forEach(btn => {
            btn.classList.remove('active');
        });

        // Set active tool
        const toolMap = {
            'pen': 'penTool',
            'rectangle': 'rectangleTool',
            'circle': 'circleTool',
            'arrow': 'arrowTool',
            'text': 'textTool'
        };

        if (toolMap[tool]) {
            document.getElementById(toolMap[tool]).classList.add('active');
        }

        if (tool === 'text') {
            document.getElementById('textPanel').classList.add('active');
            textMode = true;
            canvas.style.cursor = 'text';
        } else {
            textMode = false;
            canvas.style.cursor = 'crosshair';
        }
    }

    // Color panel
    function toggleColorPanel() {
        const panel = document.getElementById('colorPanel');
        const widthPanel = document.getElementById('widthPanel');
        const textPanel = document.getElementById('textPanel');

        widthPanel.classList.remove('active');
        textPanel.classList.remove('active');
        panel.classList.toggle('active');
    }

    function selectColor(color) {
        currentColor = color;
        document.getElementById('colorPreview').style.background = color;
        document.getElementById('customColor').value = color;

        // Update active color option
        document.querySelectorAll('.color-option').forEach(opt => {
            opt.classList.remove('active');
            if (opt.getAttribute('data-color') === color) {
                opt.classList.add('active');
            }
        });
    }

    // Width panel
    function toggleWidthPanel() {
        const panel = document.getElementById('widthPanel');
        const colorPanel = document.getElementById('colorPanel');
        const textPanel = document.getElementById('textPanel');

        colorPanel.classList.remove('active');
        textPanel.classList.remove('active');
        panel.classList.toggle('active');
    }

    function updateWidth(value) {
        lineWidth = parseInt(value);
        document.getElementById('widthValue').textContent = value;
        document.getElementById('widthDot').style.width = (value * 2) + 'px';
        document.getElementById('widthDot').style.height = (value * 2) + 'px';
    }

    function closeAllPanels() {
        document.getElementById('colorPanel').classList.remove('active');
        document.getElementById('widthPanel').classList.remove('active');
        document.getElementById('textPanel').classList.remove('active');
    }

    // Text functions
    function updateTextSize(value) {
        textSize = parseInt(value);
        document.getElementById('textSizeValue').textContent = value;
    }

    function toggleBold() {
        textBold = !textBold;
        document.getElementById('boldBtn').classList.toggle('active');
    }

    function toggleItalic() {
        textItalic = !textItalic;
        document.getElementById('italicBtn').classList.toggle('active');
    }

    function applyText() {
        const text = document.getElementById('textInput').value;
        if (text) {
            // Text will be added on next click
            textMode = true;
            canvas.dataset.pendingText = text;
            document.getElementById('textPanel').classList.remove('active');
            canvas.style.cursor = 'text';
        }
    }

    function cancelText() {
        textMode = false;
        delete canvas.dataset.pendingText;
        document.getElementById('textPanel').classList.remove('active');
        document.getElementById('textInput').value = '';
        textBold = false;
        textItalic = false;
        document.getElementById('boldBtn').classList.remove('active');
        document.getElementById('italicBtn').classList.remove('active');
        document.getElementById('textOutline').checked = false;
        canvas.style.cursor = 'crosshair';
    }

    // Mouse handlers
    function handleMouseDown(e) {
        if (textMode && canvas.dataset.pendingText) {
            const pos = getCanvasPosition(e);

            // Build font string with bold and italic
            let fontStyle = '';
            if (textItalic) fontStyle += 'italic ';
            if (textBold) fontStyle += 'bold ';
            ctx.font = `${fontStyle}${textSize}px Arial`;

            // Check if outline is enabled
            const hasOutline = document.getElementById('textOutline').checked;

            if (hasOutline) {
                // Draw text with outline (stroke)
                ctx.strokeStyle = currentColor === '#FFFFFF' ? '#000000' : '#FFFFFF';
                ctx.lineWidth = 3;
                ctx.strokeText(canvas.dataset.pendingText, pos.x, pos.y);
            }

            // Draw filled text
            ctx.fillStyle = currentColor;
            ctx.fillText(canvas.dataset.pendingText, pos.x, pos.y);

            saveState();

            document.getElementById('textInput').value = '';
            delete canvas.dataset.pendingText;
            textMode = false;
            textBold = false;
            textItalic = false;
            document.getElementById('boldBtn').classList.remove('active');
            document.getElementById('italicBtn').classList.remove('active');
            document.getElementById('textOutline').checked = false;
            canvas.style.cursor = 'crosshair';
            return;
        }

        if (textMode) return;

        isDrawing = true;
        const pos = getCanvasPosition(e);
        startX = pos.x;
        startY = pos.y;

        if (currentTool === 'pen') {
            ctx.beginPath();
            ctx.moveTo(startX, startY);
        } else {
            backgroundImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
        }
    }

    function handleMouseMove(e) {
        if (!isDrawing || textMode) return;

        const pos = getCanvasPosition(e);

        ctx.strokeStyle = currentColor;
        ctx.fillStyle = currentColor;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (currentTool === 'pen') {
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        } else {
            // For shapes, restore snapshot and draw preview
            ctx.putImageData(backgroundImage, 0, 0);

            if (currentTool === 'rectangle') {
                ctx.strokeRect(startX, startY, pos.x - startX, pos.y - startY);
            } else if (currentTool === 'circle') {
                const radius = Math.sqrt(Math.pow(pos.x - startX, 2) + Math.pow(pos.y - startY, 2));
                ctx.beginPath();
                ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
                ctx.stroke();
            } else if (currentTool === 'arrow') {
                drawArrow(startX, startY, pos.x, pos.y);
            }
        }
    }

    function handleMouseUp(e) {
        if (isDrawing && !textMode) {
            isDrawing = false;
            saveState();
        }
    }

    function getCanvasPosition(e) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left) * (canvas.width / rect.width),
            y: (e.clientY - rect.top) * (canvas.height / rect.height)
        };
    }

    function drawArrow(x1, y1, x2, y2) {
        const headLength = 20;
        const angle = Math.atan2(y2 - y1, x2 - x1);

        // Draw line
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Draw arrow head
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - headLength * Math.cos(angle - Math.PI / 6), y2 - headLength * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(x2 - headLength * Math.cos(angle + Math.PI / 6), y2 - headLength * Math.sin(angle + Math.PI / 6));
        ctx.lineTo(x2, y2);
        ctx.fillStyle = currentColor;
        ctx.fill();
    }

    function saveState() {
        if (!$scope.selectedFrame || !$scope.selectedFrame.FrameId) return;

        const frameId = $scope.selectedFrame.FrameId;
        if (!$scope.frameHistory) $scope.frameHistory = {};
        if (!$scope.frameHistory[frameId]) {
            $scope.frameHistory[frameId] = { history: [], historyStep: -1 };
        }

        const frameData = $scope.frameHistory[frameId];

        frameData.historyStep++;
        if (frameData.historyStep < frameData.history.length) {
            frameData.history.length = frameData.historyStep;
        }

        // push snapshot
        try {
            frameData.history.push(canvas.toDataURL());
            $scope.uploaddrawFrame(frameData);
        } catch (err) {
            console.warn('saveState: unable to save canvas dataURL', err);
        }
    }

    function undo() {
        if (!$scope.selectedFrame || !$scope.selectedFrame.FrameId) return;
        const frameId = $scope.selectedFrame.FrameId;
        const frameData = $scope.frameHistory?.[frameId];
        if (!frameData || frameData.historyStep <= 0) return;
        if (frameData.historyStep > 0) {
            frameData.historyStep--;
            restoreState(frameData.history[frameData.historyStep]);
        } else {
            // If at 0, restore the original base (if you saved it in frameDrawings)
            if (frameData.history.length > 0) {
                restoreState(frameData.history[0]);
            } else if ($scope.frameDrawings[frameId]) {
                restoreState($scope.frameDrawings[frameId]);
            }
        }
        try {
            frameData.history.push(canvas.toDataURL());
            $scope.uploaddrawFrame(frameData);
        } catch (err) {
            console.warn('saveState: unable to save canvas dataURL', err);
        }
    }

    function redo() {
        if (!$scope.selectedFrame || !$scope.selectedFrame.FrameId) return;
        const frameId = $scope.selectedFrame.FrameId;
        const frameData = $scope.frameHistory && $scope.frameHistory[frameId];
        if (!frameData) return;

        if (frameData.historyStep < frameData.history.length - 1) {
            frameData.historyStep++;
            restoreState(frameData.history[frameData.historyStep]);
        }
        try {
            frameData.history.push(canvas.toDataURL());
            $scope.uploaddrawFrame(frameData);
        } catch (err) {
            console.warn('saveState: unable to save canvas dataURL', err);
        }
    }

    function restoreState(dataUrl) {
        const img = new Image();
        img.onload = function () {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
        };
        img.src = dataUrl;
    }

    $scope.downloadCanvasImage = function () {
        const canvas = document.getElementById('can');
        if (!canvas) {
            alert('❌ Canvas not found.');
            return;
        }

        // Convert canvas to image data (PNG)
        const imageData = canvas.toDataURL('image/png');

        // Create a temporary download link
        const link = document.createElement('a');
        link.href = imageData;
        link.download = 'video-frame-' + Date.now() + '.png';

        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    document.addEventListener('keydown', function (e) {

        const active = document.activeElement;
        if (!active) return;

        const tag = active.tagName?.toLowerCase() || "";
        const isTyping =
            tag === 'input' ||
            tag === 'textarea' ||
            active.isContentEditable;

        // If user is typing → ALLOW everything
        if (isTyping) return;

        // Otherwise block everything except function keys
        if (
            e.key !== "F12" &&    // allow dev tools
            e.key !== "Shift" &&
            e.key !== "Control" &&
            e.key !== "Alt" &&
            e.key !== "Meta"
        ) {
            e.preventDefault();
            e.stopPropagation();
        }
    });

    $scope.scrollForward = function() {
        const container = document.getElementById('tabsContainer');
        container.scrollLeft += 1200;
    }

    $scope.scrollBackward = function() {
        const container = document.getElementById('tabsContainer');
        container.scrollLeft -= 1200;
    }

    $scope.scrollForwardFrame = function () {
        const framecontainer = document.getElementById('frametabsContainer');
        framecontainer.scrollLeft += 1200;
    }

    $scope.scrollBackwardFrame = function () {
        const framecontainer = document.getElementById('frametabsContainer');
        framecontainer.scrollLeft -= 1200;
    }


    /***Session Analysis page****/

    const uniq = (arr, key) =>
        [...new Set(arr.map(x => x[key]).filter(v => v != null && v !== ""))];

    const uniqObj = (arr, keyId, keyName) => {
        const map = new Map();
        arr.forEach(x => {
            const id = x[keyId];
            const name = x[keyName];

            if (id != null && id !== "" && name != null && name !== "") {
                map.set(id, { id: id, name: name });
            }
        });
        return [...map.values()];
    };


    $scope.extractFilters = function () {
        const data = $scope.TblSessionVideos || [];

        $scope.filterOptions = {
            View: uniq(data, "View"),
            Players: uniqObj(data, "PlayerId", "PlayerName"),
            Batters: uniqObj(data, "StrikerId", "StrikerName"),
            Bowlers: uniqObj(data, "BowlerId", "BowlerName"),
            BatType: uniq(data, "BatType"),
            Stroke: uniq(data, "Stroke"),
            ShotConnection: uniq(data, "ShotConnection"),
            Line: uniq(data, "Line"),
            Length: uniq(data, "Length"),
            Beehive: uniq(data, "Beehive"),
            Category: uniq(data, "Category"),
            CreaseMoment: uniq(data, "CreaseMoment")
        };
    };


    $scope.resetFilter = function () {
        $scope.filter = {};
        $scope.filteredVideos = $scope.TblSessionVideos;
        $scope.plotPitchMap($scope.TblSessionVideos);
        $scope.plotBeeHive($scope.TblSessionVideos);
        $scope.plotWW($scope.TblSessionVideos);
    };

    $scope.applyFilter = function () {

        let filtered = $scope.TblSessionVideos;

        Object.keys($scope.filter).forEach(key => {

            const value = $scope.filter[key];

            if (!value || value.length === 0) return;

            // If array → OR filtering
            if (Array.isArray(value)) {

                // Example: BatType = ["RHB","LHB"]
                filtered = filtered.filter(x => value.includes(x[key]));

            } else {
                // Single filter
                filtered = filtered.filter(x => x[key] == value);
            }

        });

        $scope.filteredVideos = filtered;

        $scope.plotPitchMap(filtered);
        $scope.plotBeeHive(filtered);
        $scope.plotWW(filtered);
        $("#filterModal").modal("hide");
    };

    $scope.Filterbyplayer = function () {
        if (!$scope.selectedplayer) {
            $scope.filteredVideos = $scope.TblSessionVideos;
        } else {
            $scope.filteredVideos = $scope.TblSessionVideos.filter(x => x.PlayerId == $scope.selectedplayer);
        }

        $scope.applyFilter();
    }

    $scope.changeSession = function () {
        if (!$scope.groupmodel || $scope.groupmodel == "0") {
            $scope.filteredVideos = $scope.TblSessionVideos;
        } else {
            $scope.filteredVideos = $scope.TblSessionVideos.filter(x => x.GroupID == $scope.groupmodel);
        }
        $scope.filter = {};
        $scope.plotPitchMap($scope.filteredVideos);
        $scope.plotBeeHive($scope.filteredVideos);
        $scope.plotWW($scope.filteredVideos);
    }

    $scope.createGroupedArrays = function () {

        const data = $scope.TblSessionVideos || [];

        $scope.grouped = {
            Stroke: $scope.groupBy(data, "Stroke"),
            ShotConnection: $scope.groupBy(data, "ShotConnection"),
            Line: $scope.groupBy(data, "Line"),
            BatType: $scope.groupBy(data, "BatType"),
            Beehive: $scope.groupBy(data, "Beehive"),
            Category: $scope.groupBy(data, "Category"),
            CreaseMoment: $scope.groupBy(data, "CreaseMoment"),
        };
    };

    $scope.groupBy = function (array, key) {
        return array.reduce((result, item) => {
            const value = item[key] || "Unknown";
            if (!result[value]) result[value] = [];
            result[value].push(item);
            return result;
        }, {});
    };

    const runColors = {
        "W": "#B7B7B7",
        0: "#000000",
        1: "#E8BF09",
        2: "#1C8EEE",
        3: "#38C500",
        4: "#00068D",
        5: "#DA6E00",
        6: "#DE1623"
    };

    $scope.plotWW = function (data) {

        let regionCount = [0, 0, 0, 0, 0];

        data.forEach(item => {
            let r = item.WWRegion_5;
            if (r >= 1 && r <= 5) regionCount[r - 1]++;
        });

        let total = regionCount.reduce((a, b) => a + b, 0);

        if (total === 0) {
            $scope.regionValues = [0, 0, 0, 0, 0];
            $scope.regionColors = ["gainsboro", "gainsboro", "gainsboro", "gainsboro", "gainsboro"];
            return;
        }

        // Step 1: exact percentages
        let exactPercent = regionCount.map(v => (v / total) * 100);

        // Step 2: floor all of them
        let floored = exactPercent.map(v => Math.floor(v));

        // Step 3: distribute leftover (because floors sum < 100)
        let sumFloor = floored.reduce((a, b) => a + b, 0);
        let leftover = 100 - sumFloor;

        // Step 4: pick highest decimals first
        let decimals = exactPercent.map((v, i) => ({ index: i, dec: v - floored[i] }));
        decimals.sort((a, b) => b.dec - a.dec);

        for (let i = 0; i < leftover; i++) {
            floored[decimals[i].index]++;
        }

        $scope.regionValues = floored;

        // fixed colors
        const colorScale = [
            "rgb(141, 194, 131)",
            "rgb(169, 209, 161)",
            "rgb(194, 222, 188)",
            "rgb(196, 223, 191)",
            "rgb(201, 226, 196)"
        ];

        // Sort for ranking
        let sorted = [...floored].sort((a, b) => b - a);

        $scope.regionColors = floored.map(v => {
            let index = sorted.indexOf(v);
            sorted[index] = -1;
            return v === 0 ? "gainsboro" : colorScale[index];
        });
    };



    $scope.plotPitchMap = function (ballbyballdata) {

        if (!ballbyballdata || ballbyballdata.length === 0) return;

        $scope.pm_width = 276;   // your fixed width
        $scope.pm_height = 594;  // your fixed height

        const svg = document.getElementById("pitchmapSVG");
        if (!svg) return;
        $scope.pitchWidth = 264;
        $scope.pitchLength = 1400;
        svg.setAttribute("width", $scope.pm_width);
        svg.setAttribute("height", $scope.pm_height);
        svg.setAttribute("viewBox", `-158 -20.79 297 594`);

        while (svg.firstChild) svg.removeChild(svg.firstChild);
        //ballbyballdata = ballbyballdata[0];
        ballbyballdata.forEach(v => {

            // SCALE FACTORS
            const scaling_x = $scope.pm_width / $scope.pitchWidth;
            const scaling_y = $scope.pm_height / $scope.pitchLength;

            // CALCULATE COORDINATES
            const pitchReg_x = v.LengthX_CM * scaling_x;
            let pitchReg_y = v.LengthY_CM * scaling_y;

            const ballRun = v.Runs;
            const ballColor = runColors[ballRun] || "#000";

            // Small up-adjustment (optional)
            //pitchReg_y -= 5;

            // Prevent negative Y
            if (pitchReg_y < 0) pitchReg_y = 0;

            // CREATE CIRCLE
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("lengthx", v.LengthX_CM);
            circle.setAttribute("lengthy", v.LengthY_CM);
            circle.setAttribute("cx", pitchReg_x.toFixed(2));
            circle.setAttribute("cy", pitchReg_y.toFixed(2));
            circle.setAttribute("r", 5);
            circle.setAttribute("fill", ballColor);
            circle.setAttribute("stroke", "#fff");
            circle.setAttribute("stroke-width", "0.5");
            circle.style.cursor = "pointer";

            circle.addEventListener("click", function () {
                $scope.openVideoModal(v);
            });

            // Append ONLY to SVG (not to both!)
            svg.appendChild(circle);
        });
    };

    $scope.plotBeeHive = function (filtered_balls) {
        $scope.bh_Width = 494;
        $scope.bh_Height = 459.9;

        const width = $scope.bh_Width;
        const height = $scope.bh_Height;

        // Pitch dimension in CM
        const beehive_width = 173;
        const beehive_height = 200;

        // Scaling ratio
        const scaling_x = width / beehive_width;
        const scaling_y = height / beehive_height;

        const svg = document.getElementById("svg_beehive");
        if (!svg) return;
        const beehiveContainer = svg.querySelector("#beehiveContainer");

        const colors = ["#000", "#38C500", "#1C8EEE", "#E8BF09", "#DE1623", "#DA6E00"];
        beehiveContainer.innerHTML = "";
        //filtered_balls = [filtered_balls[0]]
        filtered_balls.forEach(ball => {

            if (ball.HeightX_CM !== 0 && ball.HeightY_CM !== 0) {
                //if (true) {

                let cx = ball.HeightX_CM * scaling_x;
                let cy = -(ball.HeightY_CM * scaling_y); // flip Y

                // ViewBox clamp range
                //const MIN_X = -120, MAX_X = 120;
                //const MIN_Y = -470, MAX_Y = 50;

                // Keep ball inside viewbox
                //cx = Math.max(MIN_X, Math.min(MAX_X, cx));
                //cy = Math.max(MIN_Y, Math.min(MAX_Y, cy));

                const ballRun = ball.Runs;
                const ballColor = runColors[ballRun] || "#000";

                // Create ⭕ circle
                const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                c.setAttribute("cx", cx);
                c.setAttribute("cy", cy);
                c.setAttribute("r", 5);
                c.setAttribute("fill", ballColor);
                c.setAttribute("stroke", "#fff");
                c.setAttribute("stroke-width", "0.5");
                c.style.cursor = "pointer";
                c.addEventListener("click", function () {
                    $scope.openVideoModal(ball);
                });
                svg.appendChild(c);
                beehiveContainer.appendChild(c);
            }
        });
    };

    $scope.OpenFilterModal = function () {
        $('#filterModal').modal('show');
    }

    $scope.gotoPlayers = function (id) {
        window.location.href = "/Player/Info?uid=" + id;
    };

    $scope.gotoSessionPlayers = function (id) {
        window.location.href = "/Coach/SessionPlayers?sessionid=" + id;
    };

    $scope.gotoVideos = function (id) {
        window.location.href = "/Coach/VideoAnalysis?sessionid=" + id;
    };

});

app.controller("SessionPlayersController", function ($scope, $rootScope, $http, $linq, appService, $timeout, $sessionStorage, $q, $interval) {

    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActiveCoach = classA;
        if (classA == 'CH-SessionPlayers') {
            const urlParams = new URLSearchParams(window.location.search);
            const sessionid = urlParams.get('sessionid') || 0;
            var url = $rootScope.path + '/Coach/GetCoachPlayerMapping?sessionid=' + sessionid;
            appService.getData(url).then(res => {
                $scope.CoachSessionGroups = res.data[0] || [];
                $scope.CoachGroupPlayers = res.data[1] || [];
                $scope.CoachPlayerMappingMaster = res.data[1] || [];
                $scope.CoachMaster = res.data[2] || [];
                $scope.isLoading = false;
                // 1. Get session row
                $scope.selectedSession = $scope.CoachSessionGroups.find(x => x.SessionId == sessionid);

                // 2. If session has group players (CSV string)
                if ($scope.selectedSession && $scope.selectedSession.GroupPlayers) {

                    $scope.GroupSessionPlayers = $scope.selectedSession.GroupPlayers.split(',').map(Number);

                    // 3. Filter only players inside this group
                    $scope.CoachGroupPlayers = $scope.CoachGroupPlayers.filter(c =>
                        $scope.GroupSessionPlayers.includes(c.PlayerId)
                    );
                };
            });
        }
    }
});


