app.controller("VideoAnalystController", function ($scope, $http, appService, $rootScope, $timeout) {

    $scope.getAuthB2 = function () {
        let url = $rootScope.path + '/VideoAnalyst/GetB2AuthTokenJSON';
        appService.getData(url).then(res => {
            console.log(res.data);
        })
    }


    $scope.PageLoadCampdetails = function (classA) {
        $scope.$parent.loaderCss = false;
        $scope.$parent.toggleActiveVidAnalyst = classA;
        $scope.VidCategory = 'NET SESSION';
        $scope.playerarr = [];
        $scope.VideoSpeed = 1;
        $scope.getBookmarks();
        $scope.getBookmarkVideos();
    }
    $scope.getBookmarks = function () {
        let url = $rootScope.path + '/VideoAnalyst/GetBookmarks';
        appService.getData(url).then(res => {
            $scope.Bookmarkcolorlist = res.data;
        })
    };
    $scope.getBookmarkVideos = function () {
        let url = $rootScope.path + '/VideoAnalyst/GetBookmarkVideos';
        appService.getData(url).then(res => {
            //console.log(res.data);
            $scope.BookmarkVideos = res.data;
        })
    };
    $scope.onCampNameChange = function () {
        $scope.Sessionselect = '';
        $scope.Category = '';
        var url = $rootScope.path + 'VideoAnalyst/getSessions?campid=' + $scope.campselect + '&UID=' + $scope.PlayerSelected;
        appService.getData(url).then(res => {
            $scope.SessionName = res.data;
            $scope.onPlayerChange();
            
        })
    }
    $scope.onSessionNameChange = function () {
        $scope.getCoachForShare();
        $scope.onPlayerChange();
    }

    //GET UNIQUE ARRAY VALUES
    function getUniqueListBy(arr, key) {
        return [...new Map(arr.map(item => [item[key], item])).values()]
    }

    function uploadFileToUrl(progressCB) {
        let videos = document.getElementById("videofile").files;
        var data = new FormData();
        for (let i = 0; i < videos.length; i++) {
            data.append('files', videos[i]);
        }
        data.append('camp', $scope.campselect);
        data.append('session', $scope.Sessionselect);
        data.append('category', $scope.VidCategory);
        data.append('UID', $scope.PlayerSelected);
        data.append('Displayname', $scope.DisplayName);
        data.append('Category_Player', $scope.Category);
        data.append('view', $scope.Viewselect);
        var url = $rootScope.path + '/VideoAnalyst/videoupload';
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
                alertify.error('Upload Failed!');
            } else if (response.data == 'File Uploaded Successfully!') {
                $scope.$parent.loaderCss = false;
                alertify.success('File Uploaded Successfully!');
                $scope.onPlayerChange();
                $scope.loaderState = false;
                $scope.DisplayName = '';
                $timeout(function () { document.getElementById("EditModal_close").click() }, 0);
                angular.element("#videofile").val('');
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
                console.log(progressBar);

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
                }
            }
        });
    };
    $scope.loadAllVideo = function () {
        let url = $rootScope.path + '/VideoAnalyst/GetVideos';
        appService.getData(url).then(res => {
            $scope.vidDatas = res.data[0];
            //console.log(res.data);
        })
    }
    $scope.onPlayerChange = function () {
        $scope.$parent.loaderCss = true;
        let data = new FormData();
        //data.append('VideoCategory', $scope.VidCategory);
        if ($scope.PlayerSelected) {
            data.append('UID', $scope.PlayerSelected);
            data.append('Category', $scope.Category);
            data.append('camp', $scope.campselect);
            data.append('session', $scope.Sessionselect);
            let url = $rootScope.path + '/VideoAnalyst/GetVideos';
            appService.postAppend(url, data).then(res => {
                $scope.vidDatas = res.data[0];
                res.data[1].forEach(i => {
                    $scope.vidDatas.push(i);
                })
                $scope.VidCategory_Change($scope.VidCategory)
                //console.log(res.data);
                $scope.$parent.loaderCss = false;
            })
        } else {
            $scope.$parent.loaderCss = false;
            alertify.error('Please select Player');
        }

    }
    $scope.VidCategory_Change = function (category) {
       
        $scope.VidCategory = category;
        if (category != "BOOKMARK") {
            if ($scope.vidDatas) {
                var data = [...$scope.vidDatas];
                data = data.filter(i => {
                    return i.VideoCategory === category;
                });
                $scope.vidDatas_Filtered = data;
            } else {
                $scope.vidDatas_Filtered = '';
            }
           
        }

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
            if ($scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl) {

                filename = $scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl;
                $scope.CurrentVideoPlay = $scope.PlayingVideolist[$scope.VideoPlayingIndex];

            }

            document.getElementById("VideoPlayernew").src = null;
            //document.getElementById("videoModalnew").style.display = "block";
            videoModal.show();
            document.getElementById("VideoPlayernew").src = filename;
            $scope.pdfData = true;

            InitializeVideoEvents();
            var video = document.getElementById("VideoPlayernew");
            video.playbackRate = $scope.VideoSpeed;



            $scope.BallTrackvisable = false;

        });
    }



    $scope.ScorecardPlay = function (id, color, trim) {

        $scope.videotype = "LoadVideo";
        if ($scope.VidCategory != 'BOOKMARK') {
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
        } else if ($scope.VidCategory == 'BOOKMARK') {
            var LibraryBallvideo = [...$scope.BookmarkVideos];
            LibraryBallvideo = LibraryBallvideo.filter(i => {
                return i.BMColour === color;
            })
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
    $scope.BookMarkUpdate = function (Color) {
        var jsonObj = angular.copy($scope.vidDatas);
        var ball = $scope.CurrentVideoPlay;
        var videolist = angular.copy($scope.PlayingVideolist);
        var ColorName = null, eventtype = null;
        if (ball) {
            var i = jsonObj.findIndex(function (item, i) {
                return item.Videoid === ball.Videoid && item.trim == ball.trim;
            });
            var BookMarkColorList = angular.copy($scope.Bookmarkcolorlist);
            var ColorINdex = BookMarkColorList.findIndex(function (item, i) {
                return item.ColorCode.trim() === Color.trim();
            });

            if ((i > -1) && (ColorINdex > -1)) {
                if (jsonObj[i].WebCode == Color) {
                    eventtype = 'delete';
                    ColorName = jsonObj[i].BMColour;
                    Legend = jsonObj[i].BMLegend;
                    ball.WebCode = '#000';
                    jsonObj[i].BMColour = null;
                    jsonObj[i].WebCode = '#000';

                    videolist[$scope.VideoPlayingIndex].WebCode = '#000';
                    ColorCodeID = BookMarkColorList[ColorINdex].ID;
                }
                else {
                    jsonObj[i].WebCode = BookMarkColorList[ColorINdex].ColorCode;
                    jsonObj[i].BMColour = '';// BookMarkColorList[ColorINdex].BMColour;
                    videolist[$scope.VideoPlayingIndex].WebCode = Color;
                    ball.WebCode = Color;
                    ColorName = 'NANA';// BookMarkColorList[ColorINdex].BMColour;
                    Legend = BookMarkColorList[ColorINdex].Legend;
                    ColorCodeID = BookMarkColorList[ColorINdex].ID;
                }
                let id = jsonObj[i].Videoid;
                var data = { Videoid: id, Color: Color.trim(), trim: jsonObj[i].trim };
                appService.postData($rootScope.path + "/VideoAnalyst/BookmarkloadNew", data).then(function (response) {
                    if (response.data == "Success") {
                        alertify.success("Bookmark Updated");

                    }

                    $scope.vidDatas = jsonObj;
                    $scope.CurrentVideoPlay = ball;
                    $scope.PlayingVideolist = videolist;
                    $scope.getBookmarkVideos();
                });
            }
        }
    }
    $scope.getColor = function (color) {
        $scope.currentColor = color;
    }
    $scope.ShareToCoach = function (user) {
        let formdata = new FormData();
        let data = [...$scope.BookmarkVideos];
        data = data.filter(i => {
            return i.BMColour == $scope.currentColor;
        })
        if (data) {
            let Json = JSON.stringify(data);
            //console.log(Json);
            formdata.append('json', Json);
            formdata.append('color', $scope.currentColor);
            formdata.append('user', user);
            appService.postAppend($rootScope.path + '/VideoAnalyst/ShareVideos', formdata).then(res => {
                if (res.data === "Success") {
                    alertify.success("Video Shared Successfully");
                    $scope.Select_User = '';
                    document.getElementById('sharePopup').click();
                }
            })
        }
    }
    $scope.getCoachForShare = function () {
        var url = $rootScope.path + "/VideoAnalyst/GetCoachUsers?id=" + $scope.Sessionselect;
        $http.get(url).then(function mySuccess(response) {

            $scope.Assignusers = response.data;

        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }

    $scope.removeBookmark = function (id, color) {
        $timeout(function () { $scope.CloseVideonew() }, 0);
        var data = new FormData();
        data.append('id', id);
        data.append('color', color);
        let url = $rootScope.path + '/VideoAnalyst/RemoveBookmark';
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                alertify.success("Bookmark Removed");
                $scope.getBookmarkVideos();
                $scope.onPlayerChange();
            } else {
                alertify.error("Error");
            }
        })
    }
    $scope.deleteUploadedVideo = function (id) {
        if (confirm("Are you sure, You want to delete this video?")) {
            $timeout(function () { $scope.CloseVideonew() }, 0);
            var data = new FormData();
            data.append('id', id);
            let url = $rootScope.path + '/VideoAnalyst/deleteVideoFromUpload';
            appService.postAppend(url, data).then(res => {
                if (res.data == "Success") {
                    alertify.success("Video Deleted Successfully");
                    $scope.getBookmarkVideos();
                    $scope.onPlayerChange();
                } else {
                    alertify.error("Error");
                }
            })
        }

    }
    $scope.selectedItem = null;

    angular.element('#mySelect').select2({
        ajax: {
            url: $rootScope.path +'VideoAnalyst/searchPlayers',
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
    }).on('change',async function (e) {
        $scope.campselect = '';
        $scope.Sessionselect = '';
        $scope.Category = '';
        $scope.PlayerSelected = e.target.value;
        await getCampsByPlayer($scope.PlayerSelected);
        $scope.onPlayerChange();
    });


    function getCampsByPlayer(uid) {
        const url = $rootScope.path + 'VideoAnalyst/getCampsByPlayer?uid=' + uid;
        appService.getData(url).then(res => {
            $scope.CampName = res.data;
            //return true;
        }).catch(err => {
            console.error($rootScope.path + 'VideoAnalyst/getCampsByPlayer', err)
        })
    }
});

app.controller("VideoAnalystControllerIndex", function ($scope, $http, appService, $rootScope) {

    $scope.PageLoadIndex = function (classA) {
        $scope.$parent.toggleActiveVidAnalyst = classA;
    }
});

app.controller("previousUploadsController", function ($scope, appService, $rootScope) {

    $scope.pageLoad = function (classA) {
        $scope.$parent.toggleActiveVidAnalyst = classA;
        $scope.sortCriteria = 'DisplayName';
        $scope.sortOrder = 'asc';
        $scope.updateSortOrder();
    }

    angular.element('#mySelect').select2({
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
        $scope.onPlayerChange();
    });

    $scope.onPlayerChange = function () {
        $scope.$parent.loaderCss = true;
        let data = new FormData();
        if ($scope.PlayerSelected) {
            data.append('UID', $scope.PlayerSelected);
            let url = $rootScope.path + '/VideoAnalyst/GetVideos';
            appService.postAppend(url, data).then(res => {
                $scope.vidDatas = res.data[0];
                console.log(res.data);
                $scope.VidCategory_Change('Batting');
                $scope.$parent.loaderCss = false;
            })
        } else {
            $scope.$parent.loaderCss = false;
            alertify.error('Please select Player');
        }

    }

    
    $scope.updateSortOrder = function () {
        $scope.sortFunction = function (video) {
            let value = video[$scope.sortCriteria];
            if ($scope.sortCriteria === 'UploadedTime') {
                value = $scope.$parent.parseDate(value);
            }
            if (value === null) {
                return $scope.sortOrder === 'asc' ? Infinity : -Infinity;
            }
            return value;
        };
        if ($scope.sortOrder === 'desc') {
            $scope.sortFunction = function (video) {
                let value = video[$scope.sortCriteria];
                if ($scope.sortCriteria === 'UploadedTime') {
                    value = $scope.$parent.parseDate(value);
                }
                if (value === null) {
                    return $scope.sortOrder === 'desc' ? Infinity : -Infinity;
                }
                return -value;
            };
        }
    };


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
            if ($scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl) {

                filename = $scope.PlayingVideolist[$scope.VideoPlayingIndex].VideoUrl;
                $scope.CurrentVideoPlay = $scope.PlayingVideolist[$scope.VideoPlayingIndex];

            }

            document.getElementById("VideoPlayernew").src = null;
            //document.getElementById("videoModalnew").style.display = "block";
            videoModal.show();
            document.getElementById("VideoPlayernew").src = filename;
            $scope.pdfData = true;

            InitializeVideoEvents();
            var video = document.getElementById("VideoPlayernew");
            video.playbackRate = $scope.VideoSpeed;



            $scope.BallTrackvisable = false;

        });
    }



    $scope.ScorecardPlay = function (id, color, trim) {

        $scope.videotype = "LoadVideo";
        if ($scope.VidCategory != 'BOOKMARK') {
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
        } else if ($scope.VidCategory == 'BOOKMARK') {
            var LibraryBallvideo = [...$scope.BookmarkVideos];
            LibraryBallvideo = LibraryBallvideo.filter(i => {
                return i.BMColour === color;
            })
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

    $scope.VidCategory_Change = function (category) {

        $scope.VidCategory = category;
        if (category != "BOOKMARK") {
            if ($scope.vidDatas) {
                var data = [...$scope.vidDatas];
                data = data.filter(i => {
                    return i.Category === category;
                });
                $scope.vidDatas_Filtered = data;
            } else {
                $scope.vidDatas_Filtered = '';
            }

        }

    }
});