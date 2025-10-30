// app_client/services/authService.js
(function() {
  angular
    .module('diseaseTrackerApp')
    .service('authService', ['$http', '$window', function($http, $window) {
      const apiBase = '/api/auth';
      let token = $window.localStorage.getItem('jwt') || null;
      let currentUser = JSON.parse($window.localStorage.getItem('user') || 'null');

      this.register = function(data) {
        return $http.post(`${apiBase}/register`, data);
      };

      this.login = function(data) {
        return $http.post(`${apiBase}/login`, data)
          .then(function(res) {
            token = res.data.token;
            currentUser = res.data.user;
            $window.localStorage.setItem('jwt', token);
            $window.localStorage.setItem('user', JSON.stringify(currentUser));
            return res;
          });
      };

      this.logout = function() {
        token = null;
        currentUser = null;
        $window.localStorage.removeItem('jwt');
        $window.localStorage.removeItem('user');
      };

      this.getToken = function() {
        return token;
      };

      this.isAuthenticated = function() {
        return !!token;
      };

      this.getCurrentUser = function() {
        return currentUser;
      };
    }]);
})();
