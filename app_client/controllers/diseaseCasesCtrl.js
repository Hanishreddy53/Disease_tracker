// app_client/controllers/diseaseCasesCtrl.js
(function() {
  angular
    .module('diseaseTrackerApp')
    .controller('diseaseCasesCtrl', ['$scope', '$location', '$routeParams', 'authService', 'diseaseCasesService', 
      function($scope, $location, $routeParams, authService, diseaseCasesService) {
        
        $scope.authService = authService;
        $scope.cases = [];
        $scope.stats = {};
        $scope.diseaseAggregation = [];
        $scope.trends = [];
        $scope.nearbyCases = [];
        $scope.message = '';

        // Load all cases
        $scope.loadCases = function() {
          diseaseCasesService.getCases().then(
            function(response) {
              $scope.cases = response.data;
            },
            function(err) {
              $scope.message = 'Failed to load cases';
            }
          );
        };

        // Load statistics
        $scope.loadStats = function() {
          diseaseCasesService.getStats().then(
            function(response) {
              $scope.stats = response.data;
            },
            function(err) {
              $scope.message = 'Failed to load statistics';
            }
          );
        };

        // Load disease aggregation
        $scope.loadDiseaseAggregation = function() {
          diseaseCasesService.getCasesByDisease().then(
            function(response) {
              $scope.diseaseAggregation = response.data;
            },
            function(err) {
              $scope.message = 'Failed to load disease aggregation';
            }
          );
        };

        // Load trends
        $scope.loadTrends = function(days) {
          diseaseCasesService.getTrends(days || 30).then(
            function(response) {
              $scope.trends = response.data;
            },
            function(err) {
              $scope.message = 'Failed to load trends';
            }
          );
        };

        // Find nearby cases
        $scope.findNearbyCases = function() {
          if ($scope.searchLocation && $scope.searchLocation.lng && $scope.searchLocation.lat) {
            $scope.searchLocation.searched = true;
            diseaseCasesService.getNearbyCases(
              $scope.searchLocation.lng,
              $scope.searchLocation.lat,
              $scope.searchLocation.maxDistance || 5000
            ).then(
              function(response) {
                $scope.nearbyCases = response.data;
                if (response.data.length === 0) {
                  $scope.message = 'No cases found within ' + ($scope.searchLocation.maxDistance || 5000) + ' meters';
                } else {
                  $scope.message = '';
                }
              },
              function(err) {
                $scope.message = 'Failed to find nearby cases: ' + (err.data ? err.data.message : 'Unknown error');
                $scope.nearbyCases = [];
              }
            );
          } else {
            $scope.message = 'Please enter longitude, latitude, and max distance';
          }
        };

        // Delete a case
        $scope.deleteCase = function(caseId) {
          if (confirm('Are you sure you want to delete this case?')) {
            diseaseCasesService.deleteCase(caseId).then(
              function() {
                alert('Case deleted successfully');
                $scope.loadCases();
              },
              function(err) {
                alert('Failed to delete case: ' + (err.data.message || 'Unknown error'));
              }
            );
          }
        };

        // Initialize dashboard view
        if ($location.path() === '/' || $location.path() === '/dashboard') {
          $scope.loadStats();
          $scope.loadDiseaseAggregation();
          $scope.loadTrends(30);
        }

        // Initialize cases list view
        if ($location.path() === '/cases') {
          $scope.loadCases();
        }

        // Initialize nearby search
        $scope.searchLocation = {
          lng: '',
          lat: '',
          maxDistance: 10000,
          searched: false
        };
      }
    ]);
})();
