app.controller('AdminReportsController', function ($scope, $rootScope, $http, appService, $sessionStorage) {
    $scope.PageLoad = function () {
        $scope.getDateDD();
    }
    $scope.getDateDD = function () {
        var url = $rootScope.path + 'Admin/GetDatesInjuryReport';
        appService.getData(url).then(res => {
            $scope.monthDD = res.data;
            $scope.month = res.data[0].Month;
            $scope.onDateChange();
        });
    }
    $scope.onDateChange = function () {
        var url = $rootScope.path + 'Admin/GetSummaryInjuryReport?month=' + $scope.month;
        appService.getData(url).then(res => {
            $scope.SummaryReport = res.data;
        });
    }

    /* VIEW CAMPS START*/
    $scope.loadCamps = function () {
        var url = $rootScope.path + "/Admin/getAllCamps";
        appService.getData(url)
            .then(function mySuccess(response) {
                //console.log(response.data);
                $scope.CreateCamps_Admin = response.data;
                $scope.CreateCamps_Unchanged = response.data;
                $scope.CampFilter();
                if (!$scope.dttable) {
                    initTable();
                }
            })
            .catch(function myError(error) {
                console.log(url + " : ERROR on Post !!!");
                return "Error";
            });
    }
    $scope.CampFilter = function () {
        var url = $rootScope.path + 'Admin/GetCampFilters';
        appService.getData(url).then(res => {
            $scope.CampsFilter = res.data[0];
            $scope.UserFilter = res.data[1];
            $scope._uFilter = res.data[1];
            $scope.CategoryFilter = res.data[2];
        })
    }
    $scope.applyCampFilter = function () {
        var data = [...$scope.CreateCamps_Unchanged];
        if ($scope.zoneSelected) {
            data = data.filter(i => {
                return i.Zone == $scope.zoneSelected;
            });
            var userd = [...$scope._uFilter];
            const supportStaffIds = new Set(data.flatMap(item => item.SupportStaff.split(',')));
            $scope.UserFilter = userd.filter(i => {
                const userIds = i.USERID.toString().split(',');
                return userIds.some(id => supportStaffIds.has(id));
            });
            getZoneBreakup($scope.zoneSelected);
        } else {
            $scope.UserFilter = [...$scope._uFilter];
        }
        if ($scope.userSelected) {
            data = data.filter(i => {
                return i.SupportStaff.includes($scope.userSelected);
            })
        }
        if ($scope.categorySelected) {
            data = data.filter(i => {
                return i.AgeCategory.includes($scope.categorySelected);

            })
        }
        if ($scope.genderSelected) {
            data = data.filter(i => {
                return i.Gender == $scope.genderSelected;

            })
        }
        $scope.CreateCamps_Admin = data;
        if ($scope.dttable) {
            $scope.dttable.clear().rows.add($scope.CreateCamps_Admin).draw();
        } else {
            initTable();
        }
    }
    function getZoneBreakup(zone) {
        var url = $rootScope.path + '/Admin/DivisionBreakup?z=' + zone;
        appService.getData(url).then(res => {
            $scope.filterData = res.data;
        })
    }
    function initTable() {
        angular.element(function () {
            $scope.dttable = $('#dataTable').DataTable({
                "data": $scope.CreateCamps_Admin,
                "order": [],
                "columns": [
                    {
                        "data": null,
                        "render": function (data, type, row) {
                            // Custom rendering for Camp_Name column
                            return '<i class="fa-solid fa-caret-right details-control text-primary me-2" style="cursor: pointer;"></i> ' + data.Camp_Name;
                        },
                        "className": "details-control",
                        "orderable": false // Disable sorting for this column
                    },
                    { "data": "SupportStaff_Full" },
                    { "data": "AgeCategory" },
                    { "data": "GenderFull" },
                    { "data": "ZoneName" }
                ]

            });

            // Add event listener for opening and closing details
            $('#dataTable tbody').on('click', 'td.details-control', function () {
                var tr = $(this).closest('tr');
                var row = $scope.dttable.row(tr);
                var iconCell = $(this).find('i');
                if (row.child.isShown()) {
                    // This row is already open - close it
                    row.child.hide();
                    tr.removeClass('shown');
                    iconCell.removeClass('fa-caret-down').addClass('fa-caret-right');
                }
                else {
                    // Open this row
                    var virtual_task_id = row.data().CampId;
                    var subtable_id = "subtable-" + virtual_task_id;
                    row.child(format(subtable_id)).show(); /* HERE I format the new table */
                    tr.addClass('shown');
                    iconCell.removeClass('fa-caret-right').addClass('fa-caret-down');
                    sub_DataTable(virtual_task_id, subtable_id); /*HERE I was expecting to load data*/
                }
            });
        });
    }

    function format(table_id) {
        return '<table id="' + table_id + '" class="table table-dark table-hover text-center" border="0" style="width:50%!important;margin:20px auto">' +
            '<thead>' +
            '<th class="text-center">Sessions Done</th>' +
            '<th class="text-center">Players Paricipated</th>' +
            '<th class="text-center">Reports Filed</th>' +
            '</thead>' +
            '</table>';
    }
    function sub_DataTable(vtask_id, table_id) {
        var subtable = $('table#' + table_id).DataTable({
            "ajax": {
                "type": "GET",
                "url": $rootScope.path + '/Admin/getSessionBreakupl?c=' + vtask_id,
                "dataSrc": function (json) {
                    if (json.length === 0) {
                        console.log('No data found');
                    }
                    return json;
                }
            },
            "columns": [
                { "data": "SessionCount" },
                { "data": "Players" },
                { "data": "Report" }
            ],
            "paging": false,
            "info": false,
            "searching": false,
            "ordering": false
        });
    }
    /* VIEW CAMPS END*/
})

app.controller('ExportPdfController', function ($scope, $rootScope, appService, $sessionStorage, $sce, $window) {
    $scope.PageLoad = function () {
        $scope.htmlContent = $sce.trustAsHtml($window.localStorage.getItem('PrintHTML'));
        $scope.Print();
    }
    $scope.Print = function () {
        window.onafterprint = window.close;
        window.print();
    }
})