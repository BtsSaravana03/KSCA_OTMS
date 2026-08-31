app.component('videoModal', {
    bindings: {
        showPopup: '<',
        videoList: '<',
        currentStatView: '<',
        onHidePopup: '&',
    },
    template: `
         <div class="modal fade" id="video-modal" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false">
            <div class="modal-dialog modal-dialog-centered modal-xl">
                <div class="modal-content" style="position:relative">
                    <button type="button" class="btn-close" ng-click="$ctrl.onHidePopup({data:false})" style="position: absolute;right: 12px;top: 9px;z-index: 10;"> </button>
                    <div ng-show='$ctrl.videoList.length>0'>
                        <div class='d-flex align-items-center gap-3' style='padding-left: 15px; padding-top: 15px; margin: 0px;'>
                            <div>
                                <h5 class="video_player_heading">
                                    <span ng-if="$ctrl.currentStatView==='Bowl'">{{$ctrl.CurrentVideoPlay.BowlerName}}</span>
                                    <span ng-if="$ctrl.currentStatView==='Bat'">{{$ctrl.CurrentVideoPlay.StrikerName}}</span>
                                </h5>
                            </div>
                            <div style='margin-right:20px'>
                                <div class='d-flex gap-3 align-items-center'>
                                    <div>
                                        <label class="switch">
                                            <input type="checkbox" ng-model='$ctrl.trim'>
                                            <span class="slider round"></span>
                                        </label>
                                    </div>
                                    <div><label>Trim</label></div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-body pt-0">
                            <div class="row">
                                <div class="col-xl-9 col-lg-9 col-md-9 col-sm-12 pr-1">
                                    <div class="mb-0 p-0 mission-statement">
                                        <video ng-show="$ctrl.activePlayer==='A'" id="videoplayer" style="width:100%;height:500px" src="" type="video/mp4" class="video-fluid z-depth-1" controls></video>
                                        <video ng-show="$ctrl.activePlayer==='B'" id="standbyplayer" style="width:100%;height:500px" src="" type="video/mp4" class="video-fluid z-depth-1" controls></video>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-lg-3 col-md-3 col-sm-12 pl-0" style="padding-right: 13px;">
                                    <div class="table-responsive " style="height: 505px; overflow-x: auto;scrollbar-color: var(--table-scroll-color) transparent;">
                                        <table class="table  table-hover videoTable">
                                            <thead>
                                                <tr class="HeaderFont" id="custom_th">
                                                    <th scope="col">Innings</th>
                                                    <th scope="col" ng-if="$ctrl.currentStatView==='Bowl'">Batsman</th>
                                                    <th scope="col" ng-if="$ctrl.currentStatView==='Bat'">Bowler</th>
                                                    <th scope="col">Runs</th>
                                                </tr>
                                            </thead>
                                            <tbody ng-repeat="m in $ctrl.videoList track by $index">
                                                <tr id="custom_td" ng-class="{'currentvideo': $ctrl.CurrentVideoPlay === m}" ng-click="$ctrl.playNextVideo($index)">
                                                    <td scope="row" class="">{{m.Inningsid}}</td>
                                                    <td scope="row" class="" ng-if="$ctrl.currentStatView==='Bowl'">{{m.StrikerName}}</td>
                                                    <td scope="row" class="" ng-if="$ctrl.currentStatView==='Bat'">{{m.BowlerName}}</td>
                                                    <td scope="row" class="">{{m.Runs}}</td>
                                                </tr>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div  ng-show='!$ctrl.videoList || $ctrl.videoList.length===0'>
                        <div class="empty_state">
                            <i class="fa-solid fa-video-slash"></i>
                            <h3 class="">No videos available</h3>
                            <p>We couldn't find any videos at this time.</p>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    controller: function ($timeout) {
        let ctrl = this;
        const video = document.getElementById('videoplayer');
        const standby = document.getElementById('standbyplayer');
        const modal = new bootstrap.Modal(document.getElementById('video-modal'));
        const agent = window.navigator.userAgent.toLowerCase();
        let isFirefox = agent.includes('firefox') || agent.includes('fxios') ? true : false;
        ctrl.videoIndex = 0;
        ctrl.videoSource = 'HDVOD';
        ctrl.CurrentVideoPlay = null;
        ctrl.trim = true;
        ctrl.$onChanges = function (changes) {
            if (changes.showPopup) {
                if (changes.showPopup.currentValue) {
                    modal.show();
                    if (ctrl.videoList && ctrl.videoList.length > 0) {
                        ctrl.initialize();
                    }
                } else if (changes.showPopup.currentValue === false) {
                    modal.hide();
                    ctrl.videoIndex = 0;
                    ctrl.videoList = [];
                    getCurrentElement().pause();
                }
            }
        }
        function getCurrentElement() {
            if (ctrl.activePlayer === 'A')
                return video;
            else
                return standby;
        }

        ctrl.initialize = function () {
            $timeout(() => { ctrl.playNextVideo(0) }, 0);
        }
        function getStartTime(index) {
            let currentTime = 0;
            if (ctrl.trim && ctrl.videoList[index]['StartTimeTrim']) {
                currentTime = ctrl.videoList[index]['StartTimeTrim'];
            }
            return currentTime;
        }
        function loadStandby() {
            let currentIndex = ctrl.videoIndex;
            let nextIndex = currentIndex + 1;
            let nextActive = nextIndex % 2 === 0 ? 'A' : 'B';
            if (ctrl.videoList[nextIndex]) {
                if (nextActive === 'B') {
                    standby.src = ctrl.videoList[nextIndex][ctrl.videoSource];
                    standby.currentTime = getStartTime(nextIndex);
                    standby.load();
                }
                else if (nextActive === 'A') {
                    video.src = ctrl.videoList[nextIndex][ctrl.videoSource];
                    video.currentTime = getStartTime(nextIndex);;
                    video.load();
                }
            }
        }
        ctrl.playNextVideo = function (index) {
            getCurrentElement().pause();
            if (index !== undefined)
                ctrl.videoIndex = index;
            else
                ctrl.videoIndex++;
            ctrl.CurrentVideoPlay = ctrl.videoList[ctrl.videoIndex];
            ctrl.activePlayer = ctrl.videoIndex % 2 === 0 ? 'A' : 'B';
            if (ctrl.videoList[ctrl.videoIndex]) {
                this.EndTimeTrim = ctrl.videoList[ctrl.videoIndex]['EndTimeTrim'];
                let videoDiff = ctrl.videoList[ctrl.videoIndex]['VideoDiff'] ?? 0;
                if (ctrl.activePlayer === 'B') {
                    standby.src = ctrl.videoList[ctrl.videoIndex][ctrl.videoSource];
                    let startTimeTrim = getStartTime(ctrl.videoIndex);
                    if (isFirefox && ctrl.videoSource === "HDVOD") {
                        const diff = standby.duration - (videoDiff);
                        if (Number.isFinite(diff) && Number.isFinite(this.StartTimeTrim)) {
                            standby.currentTime = startTimeTrim + Number(diff.toFixed(2));
                            this.EndTimeTrim = this.EndTimeTrim + Number(diff.toFixed(2));
                        }
                    } else {
                        standby.currentTime = startTimeTrim;
                    }
                    standby.load();
                    $timeout(() => { standby.play() }, 0);
                }
                else if (ctrl.activePlayer === 'A') {
                    video.src = ctrl.videoList[ctrl.videoIndex][ctrl.videoSource];
                    let startTimeTrim = getStartTime(ctrl.videoIndex);
                    if (isFirefox && ctrl.videoSource === "HDVOD") {
                        const diff = video.duration - (videoDiff ?? 0);
                        if (Number.isFinite(diff) && Number.isFinite(this.StartTimeTrim)) {
                            video.currentTime = startTimeTrim + Number(diff.toFixed(2));
                            this.EndTimeTrim = this.EndTimeTrim + Number(diff.toFixed(2));
                        }
                    } else {
                        video.currentTime = startTimeTrim;
                    }
                    video.load();
                    $timeout(() => { video.play() }, 0);
                }
            }
            if (ctrl.CurrentVideoPlay) {
                video.src = ctrl.CurrentVideoPlay[ctrl.videoSource];
                loadStandby();
            }
        }
        video.addEventListener('timeupdate', function (e) {
            if (ctrl.EndTimeTrim != null && (video.currentTime >= ctrl.EndTimeTrim)) {
                video.pause();
                ctrl.playNextVideo();
            }
        }, false);
        standby.addEventListener('timeupdate', function (e) {
            if (ctrl.EndTimeTrim != null && (standby.currentTime >= ctrl.EndTimeTrim)) {
                standby.pause();
                ctrl.playNextVideo();
            }
        }, false);
        video.addEventListener('ended', (e) => {
            ctrl.playNextVideo();
        })
        standby.addEventListener('ended', (e) => {
            ctrl.playNextVideo();
        })
    }
})