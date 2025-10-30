// app_client/app.js - Main Angular Application
(function() {
  angular
    .module('diseaseTrackerApp', ['ngRoute'])
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      
      $routeProvider
        .when('/', {
          templateUrl: 'views/signin.html',
          controller: 'authCtrl'
        })
        .when('/dashboard', {
          templateUrl: 'views/dashboard.html',
          controller: 'diseaseCasesCtrl',
          requiresAuth: true
        })
        .when('/cases', {
          templateUrl: 'views/cases-list.html',
          controller: 'diseaseCasesCtrl',
          requiresAuth: true
        })
        .when('/add-case', {
          templateUrl: 'views/case-form.html',
          controller: 'caseFormCtrl',
          requiresAuth: true
        })
        .when('/edit-case/:caseid', {
          templateUrl: 'views/case-form.html',
          controller: 'caseFormCtrl',
          requiresAuth: true
        })
        .when('/signin', {
          templateUrl: 'views/signin.html',
          controller: 'authCtrl'
        })
        .when('/register', {
          templateUrl: 'views/register.html',
          controller: 'authCtrl'
        })
        .otherwise({
          redirectTo: '/signin'
        });

      // Use hash-based routing
      $locationProvider.hashPrefix('!');
    }])
    .run(['$rootScope', '$location', 'authService', function($rootScope, $location, authService) {
      // Make authService available globally
      $rootScope.authService = authService;
      
      // Route change listener - check authentication
      $rootScope.$on('$routeChangeStart', function(event, next, current) {
        // Check if route requires authentication
        if (next.$$route && next.$$route.requiresAuth) {
          if (!authService.isAuthenticated()) {
            event.preventDefault();
            $location.path('/signin');
          }
        }
        
        // If user is authenticated and tries to access signin/register, redirect to dashboard
        if (authService.isAuthenticated() && (next.$$route.originalPath === '/signin' || next.$$route.originalPath === '/register' || next.$$route.originalPath === '/')) {
          event.preventDefault();
          $location.path('/dashboard');
        }
      });
    }]);
})();
