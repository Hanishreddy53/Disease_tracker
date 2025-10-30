// app_client/controllers/caseFormCtrl.js
(function() {
  angular
    .module('diseaseTrackerApp')
    .controller('caseFormCtrl', ['$scope', '$location', '$routeParams', 'authService', 'diseaseCasesService',
      function($scope, $location, $routeParams, authService, diseaseCasesService) {
        
        $scope.isEdit = false;
        $scope.caseData = {
          location: {
            type: 'Point',
            coordinates: [0, 0]
          }
        };
        $scope.message = '';

        // Check if editing existing case
        if ($routeParams.caseid) {
          $scope.isEdit = true;
          diseaseCasesService.getCase($routeParams.caseid).then(
            function(response) {
              $scope.caseData = response.data;
            },
            function(err) {
              $scope.message = 'Failed to load case';
            }
          );
        }

        $scope.submitCase = function() {
          if (!authService.isAuthenticated()) {
            alert('You must be logged in to submit a case');
            $location.path('/signin');
            return;
          }

          // Ensure coordinates are numbers and in correct order [lng, lat]
          $scope.caseData.location.coordinates = [
            parseFloat($scope.caseData.lng),
            parseFloat($scope.caseData.lat)
          ];

          const serviceCall = $scope.isEdit
            ? diseaseCasesService.updateCase($routeParams.caseid, $scope.caseData)
            : diseaseCasesService.createCase($scope.caseData);

          serviceCall.then(
            function() {
              alert($scope.isEdit ? 'Case updated successfully' : 'Case created successfully');
              $location.path('/cases');
            },
            function(err) {
              $scope.message = err.data.message || 'Failed to submit case';
            }
          );
        };
      }
    ]);
})();
