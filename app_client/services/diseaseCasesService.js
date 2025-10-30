// app_client/services/diseaseCasesService.js
(function() {
  angular
    .module('diseaseTrackerApp')
    .service('diseaseCasesService', ['$http', 'authService', function($http, authService) {
      const apiBase = '/api/cases';

      const getAuthHeaders = function() {
        const token = authService.getToken();
        return token ? { Authorization: `Bearer ${token}` } : {};
      };

      this.getCases = function(params) {
        return $http.get(apiBase, { params: params });
      };

      this.getCase = function(caseId) {
        return $http.get(`${apiBase}/${caseId}`);
      };

      this.createCase = function(caseData) {
        return $http.post(apiBase, caseData, {
          headers: getAuthHeaders()
        });
      };

      this.updateCase = function(caseId, caseData) {
        return $http.put(`${apiBase}/${caseId}`, caseData, {
          headers: getAuthHeaders()
        });
      };

      this.deleteCase = function(caseId) {
        return $http.delete(`${apiBase}/${caseId}`, {
          headers: getAuthHeaders()
        });
      };

      this.getStats = function() {
        return $http.get(`${apiBase}/stats`);
      };

      this.getCasesByDisease = function() {
        return $http.get(`${apiBase}/by-disease`);
      };

      this.getTrends = function(days) {
        return $http.get(`${apiBase}/trends`, {
          params: { days: days || 30 }
        });
      };

      this.getNearbyCases = function(lng, lat, maxDistance) {
        return $http.get(`${apiBase}/nearby`, {
          params: {
            lng: lng,
            lat: lat,
            maxDistance: maxDistance || 5000
          }
        });
      };
    }]);
})();
