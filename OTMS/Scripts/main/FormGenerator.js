app.controller('FormGeneratorController', function ($scope, $rootScope, appService, $timeout) {
    var table = document.getElementById('Table');
    var rows, column, FormObject;
    $scope.pageLoadForms = function (classA) {
        $scope.$parent.toggleActiveMedic = classA;
        $scope.getUserDetails();
        $scope.GetForms();
        $scope.formName = "0";
        $scope.showTest = 'false';

    }
    $scope.getUserDetails = function () {
        var url = $rootScope.path + "Login/GetUserDetails";
        appService.getData(url).then(function mySuccess(response) {
            if (response.data.ERROR) {
                return window.location.href = $rootScope.path + '/';
            }
            $scope.CurrentUserID = response.data.UserId;
            $scope.CurrentRoleID = response.data.Role;
        }, function myError(response) {
            console.log(url + " : ERROR on Post !!!");
            return "Error";
        });
    }
    $scope.getTests = function () {
        var url = $rootScope.path + "MedicCouncil/GetTests?campid=" + $scope.CampName_selected;
        appService.getData(url).then(res => {
            $scope.formNames = res.data;
        })
    }
    $scope.GetForms = function () {
        var url = $rootScope.path + "MedicCouncil/GetTestForms";
        appService.getData(url).then(res => {
            $scope.CampName = res.data[1];
            $scope.dupes_CampName = getUniqueListBy(res.data[1], 'CampId')
            $scope.SessionName = res.data[2];

        })
    }
    
    $scope.getDisabledColumns = function (id) {
        let url = $rootScope.path + 'Admin/getDisabledColumns?testId=' + id;
        appService.getData(url).then(res => {
            $scope.DisabledCols = res.data;
            $scope.formName = id;
            FormObject = [...$scope.formNames];
            FormObject = FormObject.filter((i) => {
                return i.FormId == id;
            })
            $scope.FormNameDisplay = FormObject[0].Formname;
            rows = FormObject[0].Parameters.toUpperCase();
            if (FormObject[0].DerivativeColumns !== null && FormObject[0].Formula !== null) {
                rows += "," + FormObject[0].DerivativeColumns;
                $scope.Derivative = FormObject[0].DerivativeColumns;
                $scope.Formula = FormObject[0].Formula;
            }
            rows = rows.split(',');
            rows.splice(0, 0, 'Date');

            $scope.getValuesBind();
            $scope.getComments(id);
        })
    }
    $scope.onFormClick = function (id) {
        $scope.$parent.loaderCss = true;
        $scope.showTest = 'true';
        //$scope.getAllUsersTests(id);
        $scope.getDisabledColumns(id);
    }

    $scope.getComments = function (id) {
        $scope.LoadComments = [];
        var url = $rootScope.path + 'MedicCouncil/TestComments?cid=' + $scope.CampName_selected + '&sid=' + $scope.SessionName_selected + "&tid=" + id;
        appService.getData(url).then(res => {

            $scope.PlayerArrComments.forEach(i => {
                $scope.LoadComments.push({ PLAYERNAME: i.PlayerName, UID: i.UID, Campid: $scope.CampName_selected, Sessionid: $scope.SessionName_selected, Comment: '', TestId: id, OtherComment: '' });
            })
            if (res.data.length !== 0) {
                res.data.forEach(itm => {
                    $scope.LoadComments.forEach(itm2 => {
                        if (itm.UID === itm2.UID) {
                            itm2.Comment = itm.Comment;
                            itm2.OtherComment = itm.OtherComment;
                        }
                    })
                })
            }

        });
    }
    $scope.onCampNameChange = function () {
        $scope.formName = '';
        $scope.SessionName_selected = '';
        var data = [...$scope.SessionName];
        data = data.filter(i => {
            return i.Camp_ID == $scope.CampName_selected && i.Assign_User.includes($scope.$parent.UserID);;
        })
        $scope.dupes_SessionName = getUniqueListBy(data, 'SessionId')
        $scope.getTests();
    }
    $scope.onSessionNameChange = function () {
        $scope.formName = '';
        var data = [...$scope.SessionName];
        data = data.filter(i => {
            return i.SessionId == $scope.SessionName_selected && i.Camp_ID == $scope.CampName_selected;
        })
        var playerarr = [];

        data = data.forEach(i => {
            var obj = { PlayerName: i.PlayerName, UID: i.Player_UID }
            playerarr.push(obj);

        })

        column = playerarr;
        $scope.PlayerArrComments = [...playerarr];
        //$scope.showTest = 'true';
    }

    //GET UNIQUE ARRAY VALUES
    function getUniqueListBy(arr, key) {
        return [...new Map(arr.map(item => [item[key], item])).values()]
    }


    //Generate Table
    function generateTable(rows, column) {
        if ($scope.formName == '10') {
            rows.push("PROFICIENCY");
        }
        var data = [...$scope.formNames];
        data = data.filter(i => {
            return i.FormId == $scope.formName;
        })


        angular.element('#Table > tr').remove();
        const headerRow = document.createElement('tr');
        headerRow.classList.add('stickyRow');
        const groupRow = document.createElement('tr');
        groupRow.classList.add('ignore-sort');
        var groupNames;
        var Unchangedrows = [];
        $scope.isGroup = false
        //console.log(data);
        if (data[0].IsGroup === true) {
            $scope.isGroup = true;
            groupNames = data[0].GroupName;
            groupNames = groupNames.split(',');
            groupNames.splice(0, 0, '');
        }
        //const keys = Object.keys(data[0]);
        //rows.forEach(key => {
        //    const headerCell = document.createElement('th');
        //    headerCell.textContent = key;
        //    headerRow.appendChild(headerCell);
        //});
        for (let i = 0; i < rows.length; i++) {

            if ($scope.isGroup) {
                const headerCell = document.createElement('th');
                if (i === 0) {
                    headerCell.setAttribute('onclick', 'sortBy()');
                }
                if (rows[i] === "PLAYER NAME") {
                    headerCell.innerHTML = 'PLAYER NAME <i class="fa-solid fa-sort"></i>';
                } else {
                    headerCell.textContent = rows[i];
                }
                Unchangedrows.push(rows[i]);
                headerCell.setAttribute('rowspan', '2');
                headerCell.setAttribute('Parent', rows[i])
                headerCell.setAttribute('isParent', true)
                if (groupNames[i] && groupNames[i] != '') {
                    if (groupNames[i].includes('|')) {
                        var split = groupNames[i].split('|');
                        headerCell.removeAttribute('rowspan');
                        headerCell.setAttribute('colspan', split.length);
                        split.forEach((key, index) => {
                            const groupCell = document.createElement('th');
                            groupCell.textContent = key;
                            groupCell.setAttribute('Group', key);
                            groupCell.setAttribute('SiblingsCount', split.length)
                            groupCell.setAttribute('GroupIndex', index)
                            groupCell.setAttribute('Parent', rows[i])
                            groupCell.setAttribute('isGroup', true)
                            groupRow.appendChild(groupCell);
                        })
                        if (headerCell.textContent === rows[i]) {
                            var index = rows.indexOf(rows[i]);
                            var UnchangedSplit = split.map(item => item = rows[i]);
                            var arrSplit = split.map(item => item = rows[i] + "" + item);
                            rows.splice(index, 1, arrSplit)
                            Unchangedrows.splice(index, 1, UnchangedSplit)
                        }


                    } else {
                        headerCell.removeAttribute('rowspan');
                        const groupCell = document.createElement('th');
                        groupCell.textContent = groupNames[i];
                        groupRow.appendChild(groupCell);
                        if (headerCell.textContent === rows[i]) {
                            var index = rows.indexOf(rows[i]);
                            rows.splice(index, 1, rows[i] + "" + groupNames[i])
                            Unchangedrows.splice(index, 1, rows[i]);
                        }
                    }
                }

                headerRow.appendChild(headerCell);
            } else {
                const headerCell = document.createElement('th');
                if (i === 0) {
                    headerCell.setAttribute('onclick', 'sortBy()');
                }
                if (rows[i] === "PLAYER NAME") {
                    headerCell.innerHTML = 'PLAYER NAME <i class="fa-solid fa-sort"></i>';
                } else {
                    headerCell.textContent = rows[i];
                }
                Unchangedrows.push(rows[i]);
                headerRow.appendChild(headerCell);
            }

        }

        rows = flatten(rows);
        var order = data[0].IsOrder;
        var colX = data[0].DbColumns;
        if (order) {
            if (colX.includes('|')) {
                colX = colX.replaceAll('|', ',');
            }
            colX = colX.split(',');
            colX.splice(0, 0, 'Formdate');
            if (colX.length === rows.length) {
                console.log('Count Matched')
            }
            else {
                console.error("Count Didn't Matched");
            }
        }
        Unchangedrows = flatten(Unchangedrows);
        table.appendChild(headerRow);
        table.appendChild(groupRow);

        for (const obj of column) {
            const dataRow = document.createElement('tr');
            dataRow.classList.add('stickyRow');
            for (let i = 0; i < rows.length; i++) {
                const dataCell = document.createElement('td');
                dataCell.setAttribute('bind-kscaid', obj['UID']);
                dataCell.setAttribute('kscaid', obj['UID']);
                dataCell.setAttribute('playername', obj['PlayerName']);
                var col = order ? colX[i] : i;
                dataCell.setAttribute('db-column', 'Test_Desc_V' + col)
                dataCell.setAttribute('header-name', rows[i].toUpperCase());
                dataCell.setAttribute('unchangedHeader', Unchangedrows[i].toUpperCase());
                dataCell.setAttribute('bindIcon', true);
                if (rows[i].toLowerCase() == 'player name') {
                    dataCell.textContent = obj['PlayerName'];
                    dataCell.setAttribute('ignore-cell', '');
                    dataCell.setAttribute('bindIcon', false);
                }
                else if (rows[i].toLowerCase() == 'date') {
                    dataCell.setAttribute('date-cell', '');
                    dataCell.setAttribute('db-column', 'FormDate')
                    dataCell.setAttribute('bindIcon', false);
                }
                else if ($scope.formName.toString() === '10' && rows[i].toUpperCase() === 'PROFICIENCY') {
                    dataCell.setAttribute('ignore-cell', '');
                    dataCell.setAttribute('bindIcon', false);
                    dataCell.setAttribute('bindProficiency', true);
                }
                else if ($scope.Derivative && $scope.Formula) {

                    var data = $scope.Derivative;
                    var formula = $scope.Formula;
                    if (data.includes(',') && formula.includes(',')) {
                        data = data.split(',');
                        formula = formula.split(',');
                        for (let d = 0; d < data.length; d++) {
                            if (rows[i].toUpperCase() == data[d].toUpperCase()) {
                                dataCell.removeAttribute("kscaid");
                                dataCell.setAttribute('der-formula', formula[d]);
                                dataCell.setAttribute('der-kscaid', obj['UID']);
                                dataCell.setAttribute('derivative', true);
                                dataCell.setAttribute('ignore-cell', '');
                                dataCell.setAttribute('bindIcon', false);
                            }
                        }
                    } else if (rows[i].toUpperCase() == data.toUpperCase()) {
                        dataCell.removeAttribute("kscaid");
                        dataCell.setAttribute('der-formula', formula)
                        dataCell.setAttribute('der-kscaid', obj['UID']);
                        dataCell.setAttribute('derivative', true);
                        dataCell.setAttribute('ignore-cell', '');
                        dataCell.setAttribute('bindIcon', false);
                    }

                }
                else {
                    dataCell.textContent = '';
                    dataCell.style.backgroundColor = '#fff';
                }

                dataRow.appendChild(dataCell);
            }
            table.appendChild(dataRow);
        }

        insertTextBox();
        bindData();
        $timeout(getModalDivs, 0);

        //$scope.calculateDerivative();
        table.style.textAlign = 'left';
        if (rows.length > 5) {
            table.style.width = '100%';
        } else {
            table.style.width = '50%';
        }
    }
    function getModalDivs() {
        let url = $rootScope.path + 'MedicCouncil/getDropdowns';
        let data = new FormData();
        data.append('Formid', $scope.formName);
        appService.postAppend(url, data).then(res => {
            if (res.data.length > 0) {
                var i = res.data;
                i.forEach(k => {
                    var elements = document.querySelectorAll("[header-name='" + k.ColumnWithGroup + "']");
                    elements.forEach(e => {
                        e.setAttribute("dbl-click", true);
                    })
                })
                insertIcon();
            }
            $timeout(interchangeCols, 0)
        })

    }
    function bindData() {
        var bdata = $scope.BindValue;
        for (let i = 0; i < bdata.length; i++) {
            var elements = document.querySelectorAll("[bind-kscaid='" + bdata[i].KSCA_ID + "']");
            if (elements.length > 0) {
                elements[0].textContent = bdata[i]["Date"];
                for (let j = 1; j < elements.length; j++) {
                    var column = elements[j].getAttribute('db-column');
                    elements[j].textContent = bdata[i][column];
                }
            }
            

        }
        if ($scope.formName.toString() === '10') {
            bindProficiency();
        }

    }

    function interchangeCols() {
        for (var i = 0; i < table.rows.length; i++) {
            var cells = table.rows[i].getElementsByTagName("td");
            var headerCells = table.rows[i].getElementsByTagName("th");

            if (!table.rows[i].classList.contains('ignore-sort')) {
                if (headerCells.length >= 2) {
                    var tempHeader = headerCells[0].innerHTML;
                    headerCells[0].innerHTML = headerCells[1].innerHTML;
                    headerCells[1].innerHTML = tempHeader;
                }
                if (cells.length >= 2) {
                    var atts = ['db-column', 'header-name', 'unchangedheader'];
                    for (var j = 0; j < atts.length; j++) {
                        var tempDataAttr = cells[0].getAttribute(atts[j]);
                        cells[0].setAttribute(atts[j], cells[1].getAttribute(atts[j]));
                        cells[1].setAttribute(atts[j], tempDataAttr);
                    }
                    cells[0].removeAttribute('date-cell');
                    cells[1].removeAttribute('ignore-cell');
                    var tempData = cells[0].innerHTML;
                    cells[0].innerHTML = cells[1].innerHTML;
                    cells[1].innerHTML = tempData;
                    cells[1].setAttribute('date-cell', '');
                    cells[0].setAttribute('ignore-cell', '');
                    $scope.$parent.loaderCss = false;
                }
            }

        }
        $timeout(hideDisabled, 0);
    }
    function insertTextBox() {
        var cells = table.getElementsByTagName('td');
        for (let i = 0; i < cells.length; i++) {
            cells[i].onclick = function (e) {
                if (e.target.classList.contains('colIcon')) {
                    $scope.modalColumn = this.getAttribute('db-column');
                    $scope.modalUID = this.getAttribute('kscaid');
                    $scope.modalPlayer = this.getAttribute('playername');
                    $scope.modalHeader = this.getAttribute('unchangedHeader');
                    $scope.modalHeaderWG = this.getAttribute('header-name');
                    $scope.modalPlayerName = this.getAttribute('playername');
                    var value = cells[i].textContent;
                    $scope.modalValue = value;
                    $scope.getDropdownValues();
                    return;
                }
                else {

                    if ((this.hasAttribute('data-clicked') || this.hasAttribute('ignore-cell'))) {
                        return;
                    }
                    if (this.childElementCount !== 0) {
                        removeIconByElement(this);
                    }
                    this.setAttribute('data-clicked', 'yes');
                    this.setAttribute('data-text', this.innerHTML);
                    var input = document.createElement('input');
                    if (this.hasAttribute('date-cell')) {
                        input.setAttribute('type', 'date');
                    }
                    else {
                        input.setAttribute('type', 'number');
                    }
                    input.setAttribute('autocomplete', 'off');
                    input.value = this.innerHTML;
                    input.style.width = this.offsetWidth - (this.clientLeft * 2) + "px";
                    input.style.height = this.offsetHeight - (this.clientTop * 2) + "px";
                    input.style.border = "0px";
                    input.style.fontFamily = "inherit";
                    input.style.fontSize = "inherit";
                    input.style.textAlign = "inherit";

                    input.onblur = function () {
                        var td = input.parentElement;
                        var orig_text = input.parentElement.getAttribute('data-text');
                        var current_text = this.value;

                        if (orig_text != current_text) {
                            td.removeAttribute('data-clicked');
                            td.removeAttribute('data-text');
                            td.innerHTML = current_text;
                            td.style.cssText = 'padding: 5px';
                            var colName = td.getAttribute('db-column');
                            var ksca = td.getAttribute('kscaid');
                            var player = td.getAttribute('playername');
                            $scope.updateValuesDB(current_text, colName, ksca, player)
                            if ($scope.Derivative && $scope.Formula) {
                                $scope.calculateDerivative(ksca);
                            }
                            setTimeout(insertIcon, 0);

                        } else {
                            td.removeAttribute('data-clicked');
                            td.removeAttribute('data-text');
                            td.innerHTML = orig_text;
                            td.style.cssText = 'padding: 5px';
                            setTimeout(insertIcon, 0);
                        }
                    }
                    input.onkeydown = (e) => {
                        if (e.keyCode === 13) {
                            this.blur();
                            if (this.nextElementSibling === null || this.nextElementSibling.hasAttribute('derivative')) {
                                if (this.parentElement.nextElementSibling !== null) {
                                    this.parentElement.nextElementSibling.children[1].click();
                                }

                            } else {
                                this.nextElementSibling.click();
                            }

                        }
                    }
                    input.onkeypress = function () {
                        if ((event.which != 8 && event.which != 0 && event.which != 46 && event.which < 48 || event.which > 57)) {
                            event.preventDefault();
                        }

                    }
                    this.innerHTML = '';
                    this.style.cssText = 'padding:0px 0px';
                    this.append(input);
                    this.firstElementChild.select();
                    setTimeout(insertIcon, 0);

                }
            }
            cells[i].onmouseover = function (e) {
                if (this.hasAttribute('ignore-cell') || !this.hasAttribute('dbl-click')) {
                    return;
                }
                var UID = this.getAttribute('kscaid')
                var Col = this.getAttribute('db-column')
                var data = new FormData();
                data.append('campid', $scope.CampName_selected)
                data.append('sessionid', $scope.SessionName_selected)
                data.append('UID', UID)
                data.append('Testcol', Col)
                data.append('Formid', $scope.formName);
                tippy(cells[i], {
                    content: '<i class="fa-duotone fa-hourglass fa-spin fa-spin-reverse fa-flip-vertical"></i>',
                    arrow: true,
                    animation: 'fade',
                    followCursor: true,
                    allowHTML: true,
                    onShow(instance) {
                        if (cells[i].hasAttribute('data-fetch')) {
                            instance.setContent(cells[i].getAttribute('data-fetch'));
                        } else {
                            appService.postAppend($rootScope.path + "MedicCouncil/GetTooltipData", data).then(res => {
                                if (res.data.length > 0) {
                                    if (res.data.includes(",")) {

                                        var d = res.data.split(",");
                                        var c = "";
                                        for (let i = 0; i < d.length; i++) {
                                            c += '<i class="fa-solid fa-circle-small me-2"></i>' + d[i] + "<br/>";
                                        }
                                        instance.setContent(c);
                                        cells[i].setAttribute('data-fetch', c);
                                    } else {
                                        instance.setContent(res.data);
                                        cells[i].setAttribute('data-fetch', res.data);
                                    }



                                }
                                else {
                                    instance.setContent('Empty!');
                                    cells[i].setAttribute('data-fetch', 'Empty!');
                                }

                            })
                        }


                    }
                });
            }
        }
    }
    function insertIcon() {
        var e = document.querySelectorAll('[dbl-click="true"]');
        for (let i = 0; i < e.length; i++) {
            if (e[i].childElementCount !== 0) {
                continue;
            }
            e[i].style.position = "relative";
            var icon = document.createElement('i');
            icon.classList.add('colIcon');
            icon.classList.add('fa-duotone');
            icon.classList.add('fa-comment-lines');
            icon.classList.add('fa-flip-horizontal');
            icon.classList.add('fa-lg');
            e[i].appendChild(icon);
        }
    }
    function insertFinalValue(uid, column, value) {
        var e = document.querySelectorAll("[db-column=" + column + "][bind-kscaid='" + uid + "']")[0];
        if (e) {
            removeIconByElement(e);
            e.textContent = value;
            insertIcon();
        }
    }
    function removeIconByElement(ele) {
        ele.querySelector('i').remove();
    }
    $scope.getDropdownValues = function () {
        var response = "";
        $scope.Checkbox = [];
        $scope.PlaceHolder = "Trial";
        $scope.TrialCount = 0;
        let url = $rootScope.path + 'MedicCouncil/getDropdownParams';
        let data = new FormData();
        data.append('Formid', $scope.formName);
        data.append('Column', $scope.modalHeaderWG);
        data.append('session', $scope.SessionName_selected);
        data.append('camp', $scope.CampName_selected);
        data.append('UID', $scope.modalUID);
        data.append('TestCol', $scope.modalColumn);
        appService.postAppend(url, data).then(res => {
            response = res.data[0];
            if (res.data[0].length > 0) {
               
                if (response[0].Trials) {
                    if (!response[0].Action) {
                        response[0].Action = "MAX";
                    }
                    document.getElementById(response[0].Action).checked = true;
                    $scope.Action = response[0].Action;
                    $scope.ShowTrials = response[0].Trials;
                    $scope.TrialCount = response[0].TrialCount;
                } else if (response[0].Lap) {
                    if (!response[0].Action) {
                        response[0].Action = "MAX";
                    }
                    $scope.PlaceHolder = "Lap";
                    $scope.Action = response[0].Action;
                    document.getElementById(response[0].Action).checked = true;
                    $scope.ShowTrials = response[0].Lap;
                    $scope.TrialCount = response[0].TrialCount;
                }
                else {
                    $scope.Action = false;
                    $("input:radio[name='radio-Action']").each(function (i) {
                        this.checked = false;
                    });
                    $scope.ShowTrials = false;
                }

                if (response[0].Value && response[0].Value.includes(',')) {
                    $scope.Checkbox = response[0].Value.split(',');
                } else if (response[0].Value) {
                    $scope.Checkbox.push(response[0].Value);
                }
            }
            if (res.data[1].length > 0) {
                var d = res.data[1][0];
                $scope.Trial1 = parseFloat(d.Trail1);
                $scope.Trial2 = parseFloat(d.Trail2);
                $scope.Trial3 = parseFloat(d.Trail3);
                $scope.Trial4 = parseFloat(d.Trail4);
                $scope.Trial5 = parseFloat(d.Trail5);
                $scope.Trial6 = parseFloat(d.Trail6);
                $scope.Trial7 = parseFloat(d.Trail7);
                $scope.Trial8 = parseFloat(d.Trail8);
                $scope.Trial9 = parseFloat(d.Trail9);
                $scope.Trial10 = parseFloat(d.Trail10);
                $scope.Trial11 = parseFloat(d.Trail11);
                $scope.Trial12 = parseFloat(d.Trail12);
                $scope.Trial13 = parseFloat(d.Trail13);
                $scope.Trial14 = parseFloat(d.Trail14);
                $scope.Trial15 = parseFloat(d.Trail15);
                $scope.modalComments = d.Comments;
                $scope.DDValue = d.SelectedValue;
            } else {
                $scope.Trial1 = '';
                $scope.Trial2 = '';
                $scope.Trial3 = ''
                $scope.Trial4 = ''
                $scope.Trial5 = ''
                $scope.Trial6 = ''
                $scope.Trial7 = ''
                $scope.Trial8 = ''
                $scope.Trial9 = ''
                $scope.Trial10 = ''
                $scope.Trial11 = ''
                $scope.Trial12 = ''
                $scope.Trial13 = ''
                $scope.Trial14 = ''
                $scope.Trial15 = ''
                $scope.modalComments = '';
                $scope.DDValue = '';
                $scope.Action = '';
            }
            document.getElementById('modalTrigger').click();
            if (!$scope.ShowTrials) {
                document.getElementById('FinalVal').value = $scope.modalValue;
            } else {
                document.getElementById('FinalVal').value = $scope.modalValue;
            }
            if (document.querySelector('input[name="radio-Action"]:checked')) {
                $scope.Action = document.querySelector('input[name="radio-Action"]:checked').value
            }

        })

    }
    $scope.saveTrail = function () {
        var url = $rootScope.path + 'MedicCouncil/SaveTestModal';
        var selected = new Array();
        angular.element("input[name='SelectBox']:checked").each(function () {
            selected.push(this.value);
        });
        if (selected.length > 0) {
            selected = selected.join(",");
        } else {
            selected = "";
        }
        var data = new FormData();
        data.append('Camp', $scope.CampName_selected);
        data.append('Session', $scope.SessionName_selected);
        data.append('UID', $scope.modalUID);
        data.append('FormId', $scope.formName);
        data.append('TestCol', $scope.modalColumn);
        data.append('SelectedValue', selected ? selected : "");
        data.append('Comments', $scope.modalComments ? $scope.modalComments : "");
        data.append('Trial1', $scope.Trial1 ? $scope.Trial1 : "");
        data.append('Trial2', $scope.Trial2 ? $scope.Trial2 : "");
        data.append('Trial3', $scope.Trial3 ? $scope.Trial3 : "");
        data.append('Trial4', $scope.Trial4 ? $scope.Trial4 : "");
        data.append('Trial5', $scope.Trial5 ? $scope.Trial5 : "");
        data.append('Trial6', $scope.Trial6 ? $scope.Trial6 : "");
        data.append('Trial7', $scope.Trial7 ? $scope.Trial7 : "");
        data.append('Trial8', $scope.Trial8 ? $scope.Trial8 : "");
        data.append('Trial9', $scope.Trial9 ? $scope.Trial9 : "");
        data.append('Trial10', $scope.Trial10 ? $scope.Trial10 : "");
        data.append('Trial11', $scope.Trial11 ? $scope.Trial11 : "");
        data.append('Trial12', $scope.Trial12 ? $scope.Trial12 : "");
        data.append('Trial13', $scope.Trial13 ? $scope.Trial13 : "");
        data.append('Trial14', $scope.Trial14 ? $scope.Trial14 : "");
        data.append('Trial15', $scope.Trial15 ? $scope.Trial15 : "");
        appService.postAppend(url, data).then(res => {
            document.getElementById('modalClose').click();
            if (res.data == "Success") {
                let FinalValue = document.getElementById('FinalVal').value;
                if (FinalValue) {
                    if ($scope.formName == "9" && ($scope.modalColumn == "Test_Desc_V6" || $scope.modalColumn == "Test_Desc_V7")) {
                        var selector1 = document.querySelectorAll("[db-column='Test_Desc_V6'][kscaid='" + $scope.modalUID + "']");
                        var selector2 = document.querySelectorAll("[db-column='Test_Desc_V7'][kscaid='" + $scope.modalUID + "']");
                        selector1.length > 0 ? selector1[0].removeAttribute('data-fetch') : false;
                        selector2.length > 0 ? selector2[0].removeAttribute('data-fetch') : false;
                        if ($scope.modalColumn == "Test_Desc_V6") {
                            let value = parseFloat(getValue('AVG'));
                            insertFinalValue($scope.modalUID, "Test_Desc_V7", value)
                            $scope.updateValuesDB(value, "Test_Desc_V7", $scope.modalUID, $scope.modalPlayerName);
                        } else if ($scope.modalColumn == "Test_Desc_V7") {
                            let value = parseFloat(getValue('MIN'));
                            insertFinalValue($scope.modalUID, "Test_Desc_V6", value)
                            $scope.updateValuesDB(value,"Test_Desc_V6", $scope.modalUID, $scope.modalPlayerName);
                        }
                    } else {
                        let e = document.querySelectorAll("[db-column='" + $scope.modalColumn + "'][kscaid='" + $scope.modalUID + "']");
                        if (e.length > 0) {
                            e[0].removeAttribute('data-fetch');
                        }
                    }

                    $scope.updateValuesDB(FinalValue, $scope.modalColumn, $scope.modalUID, $scope.modalPlayerName);
                    insertFinalValue($scope.modalUID, $scope.modalColumn, FinalValue)
                }
                alertify.success("Updated Successfully");
            } else {
                alertify.error("Error Updating");
            }
        })
    }
    //DYNAMIC FORMULA CALCULATION
    $scope.calculateDerivative = function (ksca) {
        var derElements = document.querySelectorAll("[derivative=true][der-kscaid='" + ksca + "']");
        let check;
        if (derElements.length > 0) {
            derElements.forEach((item, i) => {
                var derItem = item;
                var ksca = item.getAttribute('der-kscaid');
                var der_formula = item.getAttribute('der-formula');
                var e = getVar(der_formula);
                e.forEach(dy => {
                    var attr_true;
                    var cond = document.querySelectorAll(`[derivative="true"][header-name="${dy}"]`);
                    if (cond.length > 0) {
                        attr_true = document.querySelectorAll(`[der-kscaid="${ksca}"][header-name="${dy}"]`)
                    } else {
                        attr_true = document.querySelectorAll(`[kscaid="${ksca}"][header-name="${dy}"]`)
                    }

                    if (attr_true.length > 0) {

                        if (attr_true[0].innerText.length > 0) {
                            check = parseFloat(attr_true[0].innerText);
                            nerdamer.setConstant(dy, parseFloat(attr_true[0].innerText));
                        } else {
                            check = null;
                            nerdamer.setConstant(dy, null);
                        }

                    }
                })
                let calc, calcFinal;
                if (check !== null) {
                    calc = nerdamer(der_formula).evaluate().text();
                    calcFinal = parseFloat(calc).toFixed(4);
                } else {
                    calc = '';
                    calcFinal = calc;
                }

                e.forEach(k => {
                    nerdamer.setConstant(k, 'delete');
                })

                item.innerHTML = calcFinal;
                var columnDb = item.getAttribute('db-column');
                var Player = item.getAttribute('playername');
                $scope.updateValuesDB(calcFinal, columnDb, ksca, Player);
                //console.log(calc);
            })
        }
    }


    function getVar(f) {
        var formula = nerdamer(f).variables();
        return formula;
    }
    $scope.updateValuesDB = function (currValue, column, uid, player) {
        if (currValue != "") {
            var data = new FormData();
            data.append('value', currValue);
            data.append('column', column);
            data.append('UID', uid);
            data.append('player', player);
            data.append('formid', $scope.formName);
            data.append('campid', $scope.CampName_selected);
            data.append('session', $scope.SessionName_selected);
            var url = $rootScope.path + "/MedicCouncil/TestValuesUpdate";
            appService.postAppend(url, data).then(res => {
                if (res.data == 'Success') {
                    alertify.success("Updated");
                } else {
                    alertify.error("Error");
                }
            })
        }

    }

    $scope.getValuesBind = function () {
       
        var data = new FormData();
        data.append('formid', $scope.formName);
        data.append('campid', $scope.CampName_selected);
        data.append('session', $scope.SessionName_selected);
        var url = $rootScope.path + "/MedicCouncil/GetTestFormsBind";
        appService.postAppend(url, data).then(res => {
            $scope.BindValue = res.data;
            //console.log(res.data);
            generateTable(rows, column);
        })
    }

    $scope.searchPlayers = function () {
        var input, filter, tr, td, i, txtValue;
        input = document.getElementById("myInput");
        filter = input.value.trim().toUpperCase();
        tr = table.getElementsByTagName("tr");
        for (i = 0; i < tr.length; i++) {
            td = tr[i].getElementsByTagName("td")[0];
            if (td) {
                txtValue = td.textContent || td.innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    tr[i].style.display = "";
                } else {
                    tr[i].style.display = "none";
                }
            }
        }
    }
    function flatten(arr) {
        return arr.reduce(function (flat, toFlatten) {
            return flat.concat(Array.isArray(toFlatten) ? flatten(toFlatten) : toFlatten);
        }, []);
    }

    $scope.changeSpanToInput = function (event, index, uid) {
        var span, input, text;
        event = event || window.event;
        span = event.target || event.srcElement;
        if (span && span.tagName.toUpperCase() === "TD") {
            span.style.display = "none";
            text = span.innerHTML;
            input = document.createElement("input");
            input.type = "text";
            input.value = text;
            input.autocomplete = "off";
            input.style.width = "100%";
            span.parentNode.insertBefore(input, span);
            input.focus();
            input.onblur = function () {
                span.parentNode.removeChild(input);
                span.innerHTML = input.value == "" ? "" : input.value;
                span.style.display = "";
                $scope.tdUpdateToArr(index, uid);
            };
        }
    }
    $scope.changeSpanToInputNew = function (event, index, uid) {
        var span, input, text;
        event = event || window.event;
        span = event.target || event.srcElement;
        if (span && span.tagName.toUpperCase() === "TD") {
            span.style.display = "none";
            text = span.innerHTML;
            input = document.createElement("input");
            input.type = "text";
            input.value = text;
            input.autocomplete = "off";
            input.style.width = "100%";
            span.parentNode.insertBefore(input, span);
            input.focus();
            input.onblur = function () {
                span.parentNode.removeChild(input);
                span.innerHTML = input.value == "" ? "" : input.value;
                span.style.display = "";
                $scope.tdUpdateToArrNew(index, uid);
            };
        }
    }
    $scope.tdUpdateToArr = function (i, uid) {
        var val = document.getElementById('tdComment-' + i).innerHTML;
        $scope.LoadComments[i].Comment = val;
        $scope.updateCommentToDb(val, uid, 'old');
    }
    $scope.tdUpdateToArrNew = function (i, uid) {
        var val = document.getElementById('tdCommentNew-' + i).innerHTML;
        $scope.LoadComments[i].OtherComment = val;
        $scope.updateCommentToDb(val, uid, 'new');
    }
    $scope.updateCommentToDb = function (comment, uid, des) {
        var url;
        if (des === 'old') {
            url = $rootScope.path + 'MedicCouncil/UpdateCommentToDb';
        } else {
            url = $rootScope.path + 'MedicCouncil/UpdateCommentToDbNew';
        }
        var data = new FormData();
        data.append('campid', $scope.CampName_selected);
        data.append('sessionid', $scope.SessionName_selected);
        data.append('comment', comment);
        data.append('testid', $scope.formName);
        data.append('UID', uid);
        appService.postAppend(url, data).then(res => {
            if (res.data == "Success") {
                //console.log('SUCCESS');
            } else {
                //console.log('FAILED');
            }
        })
    }

    //Array-Avg Function
    const average = arr => arr.reduce((p, c) => p + c, 0) / arr.length;
    var sumArr = (array) => (array.length === 0) ? 0 : array[0] + sumArr(array.slice(1));
    function removeElementsWithValue(arr, val) {
        var i = arr.length;
        while (i--) {
            if (arr[i] === val) {
                arr.splice(i, 1);
            }
        }
        return arr;
    }
    var Action = function () {
        var v = [];
        var a = document.querySelector('input[name="radio-Action"]:checked').value;
        Array.from(elements).forEach(function (i) {
            let n = Number($(i).val())
            v.push(n);
        });
        if (a) {
            setValue(a, v);
        }
    }
    var elements = document.getElementsByClassName('trialinput');
    Array.from(elements).forEach(function (element) {
        element.addEventListener('change', Action);
    });
    function setValue(action, arr) {
        let fvalue = 0;
        if (action === "MAX") {
            fvalue = Math.max(...arr);
        }
        else if (action === "MIN") {
            let arrN = [...arr]
            let filteredArr = arrN.filter(num => num !== 0);
            fvalue = Math.min(...filteredArr);
        }
        else if (action === "AVG") {
            var d = [...arr]
            d = removeElementsWithValue(d, 0);
            if (d.length > 0) {
                fvalue = average(d);
                fvalue = fvalue.toFixed(2);
            }
        }
        else if (action === "OVERALL") {
            var d = [...arr]
            fvalue = sumArr(d);
            fvalue = fvalue.toFixed(2);
        }
        document.getElementById("FinalVal").value = fvalue;
    }
    function getValue(action) {
        let arr = [];
        let elements = document.getElementsByClassName('trialinput');
        let fvalue = 0;
        Array.from(elements).forEach(function (i) {
            let n = Number($(i).val())
            arr.push(n);
        });
        if (action === "MAX") {
            fvalue = Math.max(...arr);
        }
        else if (action === "MIN") {
            let arrN = [...arr]
            let filteredArr = arrN.filter(num => num !== 0);
            fvalue = Math.min(...filteredArr);
        }
        else if (action === "AVG") {
            var d = [...arr]
            d = removeElementsWithValue(d, 0);
            if (d.length > 0) {
                fvalue = average(d);
                fvalue = fvalue.toFixed(2);
            }
        }
        else if (action === "OVERALL") {
            var d = [...arr]
            fvalue = sumArr(d);
            fvalue = fvalue.toFixed(2);
        }
        return fvalue;
    }
    function bindProficiency() {

        var e = document.querySelectorAll("[bindProficiency='true']");
        for (let i = 0; i < e.length; i++) {
            let ksca = e[i].getAttribute('kscaid');
            let url = $rootScope.path + 'MedicCouncil/getPrficiency?ksca=' + ksca;
            appService.getData(url).then(res => {
                if (res.data.length > 0) {
                    e[i].textContent = res.data;
                } else {
                    e[i].textContent = '-';
                }
            })
            $timeout(() => {
                $scope.$parent.loaderCss = false;
            })
        }
    }
    function hideDisabled() {
        var data = [...$scope.DisabledCols];
        for (let i = 0; i < data.length; i++) {
            let column = data[i].ColumnName;
            let colCount = countDuplicates(data, column);
            let GroupCount = 0;
            if (data[i].GroupName != null && data[i].GroupName != '') {
                let parentCol = document.querySelectorAll(`[parent="${column}"][isparent=true]`)[0];
                let groupColumn = document.querySelectorAll(`[parent="${column}"][isgroup=true][group="${data[i].GroupName}"]`)[0];
                let sCount = parseInt(groupColumn.getAttribute('siblingscount'));
                if (sCount !== NaN && sCount > 0) {
                    let s = document.querySelectorAll(`[parent="${column}"][isgroup=true]`);
                    let a = document.querySelectorAll(`[header-name="${column}${data[i].GroupName}"]`)
                    let c = parseInt(s[0].getAttribute('siblingscount'));
                    c = c - 1;
                    if (c === 1) {
                        parentCol.setAttribute('rowspan', 2);
                        parentCol.removeAttribute('colspan');
                        s.forEach(e => {
                            e.setAttribute('siblingscount', c);
                            e.classList.add('d-none');
                        })
                        a.forEach(e => {
                            e.classList.add('d-none');
                        })
                    }
                    else if (c === 0) {
                        s.forEach(e => {
                            e.setAttribute('siblingscount', c);
                        })
                        parentCol.classList.add('d-none');
                        a.forEach(e => {
                            e.classList.add('d-none');
                        })
                    }
                    else if (c > 1) {
                        s.forEach(e => {
                            e.setAttribute('siblingscount', c);
                        })
                        groupColumn.classList.add('d-none');
                        parentCol.setAttribute('colspan', c);
                        a.forEach(e => {
                            e.classList.add('d-none');
                        })
                    }
                }
            }
            else if ((document.querySelectorAll(`[parent="${column}"][isparent=true]`)) && (document.querySelectorAll(`[parent="${column}"][isparent=true]`).length > 0)) {
                let a = document.querySelectorAll(`[header-name="${column}"]`);
                let parentCol = document.querySelectorAll(`[parent="${column}"][isparent=true]`)[0];
                parentCol.classList.add('d-none');
                a.forEach(e => {
                    e.classList.add('d-none');
                })
            }
        }
        //$timeout(insertSerialNo, 0);
    }
    function countDuplicates(inputArray, propertyValue) {
        const filteredArray = inputArray.filter(obj => obj.name === propertyValue);
        return filteredArray.length;
    }
    function insertSerialNo() {
        var trows = table.getElementsByTagName("tr");
        var headerRow = table.rows[0];
        var headerCell = document.createElement("th");
        headerCell.classList.add('serial-column');
        headerCell.textContent = "Sl No";
        headerCell.setAttribute('rowspan','2');
        headerRow.insertBefore(headerCell, headerRow.firstChild);

        // Start adding serial numbers from 1 to the remaining cells
        var serialNo = 1;
        for (var i = 2; i < trows.length; i++) {
            var cell = trows[i].insertCell(0);
            cell.setAttribute('ignore-cell', '');
            cell.classList.add('serial-column')
            cell.textContent = serialNo++;

        }
    }
    //$scope.getAllUsersTests = function (id) {
    //    let url = $rootScope.path + 'MedicCouncil/getUsersTest';
    //    let data = new FormData();
    //    data.append('formid', id);
    //    data.append('campid', $scope.CampName_selected);
    //    data.append('session', $scope.SessionName_selected);
    //    appService.postAppend(url, data).then(res => {
    //        $scope.getDisabledColumns(id);
    //        $scope.allUsers = res.data;
    //    })
    //}
});


