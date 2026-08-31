app.controller("MealPlannerController", function ($scope, $rootScope, appService, $sessionStorage, $timeout, $q, $http) {
    $scope.PageLoad = function (classA) {
        $scope.$parent.toggleActivePlayer = classA;
        $scope.currentDate = new Date();
        $scope.deformDate();
        $scope.resetValues();
        $scope.nutriValuePer = 100;
        onDateChange();

    }
    function onDateChange() {
        
        let mealPlanner = new MealPlanner($scope, $rootScope, $http, $q, $scope.currentDate);
        mealPlanner.getMeals();
        
    }
    $scope.deformDate = function () {
        let date = $scope.currentDate;
        if (!date || !(date instanceof Date)) {
            return ''; // Return an empty string if date is not set or not a valid Date object
        }
        const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const dayIndex = date.getDay();
        $scope.displayDate = daysOfWeek[dayIndex];
    };
    $scope.dateAdd = function (increment) {
        let currentDate = $scope.currentDate;
        if (increment == '+') {
            currentDate.setDate(currentDate.getDate() + 1);
        } else if (increment == '-') {
            currentDate.setDate(currentDate.getDate() - 1);
        }
        $scope.currentDate = currentDate;
        $scope.deformDate();
        onDateChange();
    }
    $scope.resetValues = function () {
        $scope.TotalCalories = 0;
        $scope.TotalProtein = 0;
        $scope.TotalFat = 0;
        $scope.TotalCarbs = 0;
    }
    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    class MealPlanner {
        constructor($scope, $rootScope, $http, $q, date) {
            this.$scope = $scope;
            this.$rootScope = $rootScope;
            this.$http = $http;
            this.$q = $q;
            this.date = formatDate(date);
            $scope.Breakfast = [];
            $scope.Lunch = [];
            $scope.Snacks = [];
            $scope.Dinner = [];
            this.meals = [];
            this.calculateTotalNutrition();
        }

        addMeal(meal) {
            this.meals.push(meal);
            this.calculateTotalNutrition();
        }

        getMeals() {
            $scope.$parent.loaderCss = true;
            var deferred = this.$q.defer();
            this.$http.get(this.$rootScope.path + 'Player/getDietMeal?date=' + this.date)
                .then((response) => { // Use arrow function here
                    this.meals = response.data;
                    this.calculateTotalNutrition();
                    $scope.Breakfast = this.filterMeals('Breakfast');
                    $scope.Lunch = this.filterMeals('Lunch');
                    $scope.Snacks = this.filterMeals('Snack');
                    $scope.Dinner = this.filterMeals('Dinner');
                    deferred.resolve();
                    $scope.$parent.loaderCss = false;
                })
                .catch((error) => {
                    deferred.reject(error);
                    $scope.$parent.loaderCss = false;
                });
            return deferred.promise;
        }


        clearMeal() {
            this.meals = [];
        }

        filterMeals(type) {
            let d = Array.isArray(this.meals) ? [...this.meals] : [];
            d = d.filter(i => {
                return i.Type === type
            })
            return d;
        }

        calculateTotalNutrition() {
            let d = Array.isArray(this.meals) ? [...this.meals] : [];
            $scope.CaloriesTotal = 0;
            $scope.ProteinTotal = 0;
            $scope.CarbsTotal = 0;
            $scope.FatTotal = 0;
            d.forEach(r => {
                const servings = typeof r.Serving === 'number' && !isNaN(r.Serving) ? r.Serving : 1; // Default to 1 serving if undefined

                if (typeof r.Calories === 'number' && !isNaN(r.Calories)) {
                    this.$scope.CaloriesTotal += (r.Calories / r.NutritionalValuesPer) * servings * r.NutritionalValuesPer; // Assuming r.Calories is per 100g
                }
                if (typeof r.Protein === 'number' && !isNaN(r.Protein)) {
                    this.$scope.ProteinTotal += (r.Protein / r.NutritionalValuesPer) * servings * r.NutritionalValuesPer; // Assuming r.Protein is per 100g
                }
                if (typeof r.Carbs === 'number' && !isNaN(r.Carbs)) {
                    this.$scope.CarbsTotal += (r.Carbs / r.NutritionalValuesPer) * servings * r.NutritionalValuesPer; // Assuming r.Carbs is per 100g
                }
                if (typeof r.Fats === 'number' && !isNaN(r.Fats)) {
                    this.$scope.FatTotal += (r.Fats / r.NutritionalValuesPer) * servings * r.NutritionalValuesPer; // Assuming r.Fats is per 100g
                }
            })
        }
    }
    $scope.createNewRecipie = function () {
        if (!$scope.foodName || !$scope.foodCategory || !$scope.nutriValuePer || !$scope.foodCalories || !$scope.foodProtein || !$scope.foodCarbs || !$scope.foodFats) {
            alertify.error("Mandatory Fields are Empty");
            return;
        }
        let data = new FormData();
        data.append('name', $scope.foodName);
        data.append('category', $scope.foodCategory);
        data.append('nutriPer', $scope.nutriValuePer);
        data.append('Cal', $scope.foodCalories);
        data.append('Pro', $scope.foodProtein);
        data.append('Carbs', $scope.foodCarbs);
        data.append('Fats', $scope.foodFats);
        data.append('Type', $scope.foodType);
        appService.postAppend($rootScope.path + 'Player/CreateRecipie', data).then(res => {
            if (res.data === 'Success') {
                alertify.success("Recipie Created Successfully");
                $scope.foodName = '';
                $scope.foodCategory = '';
                $scope.nutriValuePer = 100;
                $scope.foodCalories = '';
                $scope.foodProtein = '';
                $scope.foodCarbs = '';
                $scope.foodFats = '';
                $scope.foodType = '';
            } else {
                alertify.error("Error Creating Recipie");
            }
        })
    }
    $scope.getFoodItems = function (id) {
        if (id === 'Breakfast') {
            $scope.breakfast = true;
        }
        else if (id === 'Snack') {
            $scope.snack = true;
        }
        else if (id === 'Lunch') {
            $scope.lunch = true;
        }
        else if (id === 'Dinner') {
            $scope.dinner = true;
        }
        $scope.$parent.loaderCss = true;
        let formattedDate = formatDate($scope.currentDate);
        let url = $rootScope.path + 'Player/getAllFoodItems?date=' + formattedDate;
        appService.getData(url).then(res => {
            var modalElement = document.getElementById('FoodDietModel');
            var bootstrapModal = new bootstrap.Modal(modalElement);
            bootstrapModal.show();
            $scope.FoodItems = res.data;
            $scope.$parent.loaderCss = false;
        })
    }
    $scope.resetCheckboxes = function () {
        $scope.breakfast = false;
        $scope.lunch = false;
        $scope.snack = false;
        $scope.dinner = false;
    }
    $scope.resetCheckboxes();
    $scope.addFoodToList = function (id) {
        let Serving = $('#serving-' + id).val();
        if (!Serving) {
            alertify.error("Serving Count is Mandatory");
            return;
        }
        let selectedItems = [];
        if ($scope.breakfast) selectedItems.push("Breakfast");
        if ($scope.lunch) selectedItems.push("Lunch");
        if ($scope.snack) selectedItems.push("Snack");
        if ($scope.dinner) selectedItems.push("Dinner");
        if (selectedItems.length === 0) {
            alertify.error("Please select at least one item");
            return;
        }
        selectedItems = selectedItems.join(',');
        let formattedDate = formatDate($scope.currentDate);
        let data = new FormData();
        data.append('type', selectedItems);
        data.append('date', formattedDate);
        data.append('foodId', id);
        data.append('serving', Serving);
        appService.postAppend($rootScope.path + 'Player/AddFoodToPlan', data).then(res => {
            if (res.data === "Success") {
                alertify.success("Food Item Added to " + selectedItems);
                onDateChange();
                $('#serving-' + id).val('');
            }
            else if (res.data.includes("Exist")) {
                alertify.error("Item Already " + res.data)
            }
        })
    }
    $scope.removeItemsFromList = function (id) {
        let data = new FormData();
        data.append('Id', id);
        appService.postAppend($rootScope.path + 'Player/RemoveFoodFromList', data).then(res => {
            if (res.data === "Success") {
                alertify.success("Food Item Removed Successful");
                onDateChange();
            } else {
                alertify.error("Error Removing Item");
            }
        })
    }

})