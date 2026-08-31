var app = angular.module("Login", [])
    .run(function ($rootScope) {
        if (window.location.hostname.toLowerCase().includes('localhost') || window.location.hostname.toLowerCase().includes('ksca-otms.cricket-21.com')) {
            $rootScope.path = window.location.origin + '/';
            $rootScope.server = '';
        } else if (window.location.hostname.toLowerCase().includes('cloud.cricket-21.com') && window.location.pathname.toLowerCase().includes('/ams')) {
            $rootScope.path = window.location.origin + '/AMS/';
            $rootScope.server = '/AMS/';
        } else if (window.location.hostname.toLowerCase().includes('cloud.cricket-21.com') && window.location.pathname.toLowerCase().includes('/tms23')) {
            $rootScope.path = window.location.origin + '/tms23/';
            $rootScope.server = '/tms23/';
        } else {
            $rootScope.path = window.location.origin + '/tms23/';
            $rootScope.server = '/tms23/';
        }
    })

app.controller("LoginController", function ($scope, $rootScope, $http) {
    $scope.pageLoad = function () {
        var url = new URL(window.location.href);
        $scope.username = url.searchParams.get("u");
        $scope.password = url.searchParams.get("p");
        if ($scope.username && $scope.password) {
            $scope.login();
        } else {
            document.querySelector('body').classList.remove('d-none');
        }
    }

    $scope.login = function () {
        var formData = new FormData();
        var uname = $scope.username.toLowerCase();
        var pwd = $scope.password.toLowerCase();
        formData.append('User', uname);
        formData.append('pass', pwd);
        var url = $rootScope.path + '/Login/ValidateUser';
        var result = $http.post(
            url,
            formData, {
            transformRequest: angular.identity,
            headers: {
                'Content-Type': undefined
            }
        }).then(function mySuccess(response) {
            console.log(response.data);
            $scope.loginStatus = response.data;
            if (response.data.result == "Success") {
                if (response.data.Role == '2') {
                    window.location.href = $rootScope.path + "Admin/AllCategory";
                }
                else if (response.data.Role == '3') {
                    window.location.href = $rootScope.path + "Coach/CoachCalendar";
                }
                else if (response.data.Role == '4') {
                    window.location.href = $rootScope.path + "Player/Dashboard";
                }
                else if (response.data.Role == '5') {
                    window.location.href = $rootScope.path + "Selector/SelectorInterface";
                }
                else if (response.data.Role == '6') {
                    window.location.href = $rootScope.path + "Selector/SelectorInterface";
                }
                else if (response.data.Role == '7') {
                    window.location.href = $rootScope.path + "Selector/SelectorCategories";
                }
                else if (response.data.Role == '8') {
                    window.location.href = $rootScope.path + "Selector/SelectorCategories";
                }
               
                else if (response.data.Role == '9'||response.data.Role == '10' || response.data.Role == '11') {
                    window.location.href = $rootScope.path + "MedicCouncil/Dashboard";
                }
                else if (response.data.Role == '12') {
                    window.location.href = $rootScope.path + "VideoAnalyst/Index";
                }
            }
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    var input = document.getElementById("password");

    // Execute a function when the user presses a key on the keyboard
    input.addEventListener("keypress", function (event) {
        // If the user presses the "Enter" key on the keyboard
        if (event.key == "Enter") {
            // Trigger the button element with a click
            $scope.login();
        }
    });

});