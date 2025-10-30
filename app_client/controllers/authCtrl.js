// app_client/controllers/authCtrl.js
(function() {
  angular
    .module('diseaseTrackerApp')
    .controller('authCtrl', ['$scope', '$location', 'authService', function($scope, $location, authService) {
      $scope.user = {};
      $scope.message = '';

      $scope.register = function() {
        if (!$scope.user.name || !$scope.user.email || !$scope.user.password) {
          $scope.message = 'All fields are required';
          return;
        }

        authService.register($scope.user).then(
          function() {
            alert('Registration successful! Please login.');
            $location.path('/signin');
          },
          function(err) {
            $scope.message = err.data.message || 'Registration failed';
          }
        );
      };

      $scope.login = function() {
        if (!$scope.user.email || !$scope.user.password) {
          $scope.message = 'Email and password are required';
          return;
        }

        authService.login($scope.user).then(
          function() {
            $location.path('/dashboard');
          },
          function(err) {
            $scope.message = err.data.message || 'Invalid credentials';
          }
        );
      };

      $scope.logout = function() {
        authService.logout();
        $location.path('/signin');
      };
    }]);
})();
