// app_api/controllers/diseaseCases.js
const mongoose = require('mongoose');
const DiseaseCase = mongoose.model('DiseaseCase');

// Create a new disease case
const casesCreate = async (req, res) => {
  try {
    const diseaseCase = new DiseaseCase({
      ...req.body,
      createdBy: req.user.id
    });
    
    await diseaseCase.save();
    res.status(201).json(diseaseCase);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create case', error: err.message });
  }
};

// Get all disease cases with optional filtering
const casesList = async (req, res) => {
  try {
    const { diseaseName, status, severity } = req.query;
    const filter = {};
    
    if (diseaseName) filter.diseaseName = diseaseName;
    if (status) filter.status = status;
    if (severity) filter.severity = severity;

    const cases = await DiseaseCase.find(filter)
      .sort({ reportedDate: -1 })
      .populate('createdBy', 'name email');
    
    res.json(cases);
  } catch (err) {
    res.status(400).json({ message: 'Failed to retrieve cases', error: err.message });
  }
};

// Get a single disease case by ID
const casesReadOne = async (req, res) => {
  try {
    const diseaseCase = await DiseaseCase.findById(req.params.caseid)
      .populate('createdBy', 'name email');
    
    if (!diseaseCase) {
      return res.status(404).json({ message: 'Case not found' });
    }
    
    res.json(diseaseCase);
  } catch (err) {
    res.status(400).json({ message: 'Failed to retrieve case', error: err.message });
  }
};

// Update a disease case
const casesUpdateOne = async (req, res) => {
  try {
    const diseaseCase = await DiseaseCase.findByIdAndUpdate(
      req.params.caseid,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!diseaseCase) {
      return res.status(404).json({ message: 'Case not found' });
    }
    
    res.json(diseaseCase);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update case', error: err.message });
  }
};

// Delete a disease case
const casesDeleteOne = async (req, res) => {
  try {
    const diseaseCase = await DiseaseCase.findByIdAndDelete(req.params.caseid);
    
    if (!diseaseCase) {
      return res.status(404).json({ message: 'Case not found' });
    }
    
    res.json({ message: 'Case deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete case', error: err.message });
  }
};

// Aggregation Pipeline: Get total cases by disease name
const casesByDisease = async (req, res) => {
  try {
    const aggregation = await DiseaseCase.aggregate([
      {
        $group: {
          _id: '$diseaseName',
          totalCases: { $sum: 1 },
          activeCases: {
            $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] }
          },
          recoveredCases: {
            $sum: { $cond: [{ $eq: ['$status', 'Recovered'] }, 1, 0] }
          },
          fatalCases: {
            $sum: { $cond: [{ $eq: ['$status', 'Fatal'] }, 1, 0] }
          },
          criticalCases: {
            $sum: { $cond: [{ $eq: ['$severity', 'Critical'] }, 1, 0] }
          }
        }
      },
      {
        $sort: { totalCases: -1 }
      },
      {
        $project: {
          _id: 0,
          diseaseName: '$_id',
          totalCases: 1,
          activeCases: 1,
          recoveredCases: 1,
          fatalCases: 1,
          criticalCases: 1
        }
      }
    ]);
    
    res.json(aggregation);
  } catch (err) {
    res.status(400).json({ message: 'Failed to aggregate data', error: err.message });
  }
};

// Aggregation Pipeline: Get trends over time
const casesTrends = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const trends = await DiseaseCase.aggregate([
      {
        $match: {
          reportedDate: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$reportedDate' } },
            disease: '$diseaseName'
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.date': 1 }
      },
      {
        $project: {
          _id: 0,
          date: '$_id.date',
          disease: '$_id.disease',
          count: 1
        }
      }
    ]);
    
    res.json(trends);
  } catch (err) {
    res.status(400).json({ message: 'Failed to retrieve trends', error: err.message });
  }
};

// Geospatial Query: Find nearby cases
const casesNearby = async (req, res) => {
  try {
    const { lng, lat, maxDistance = 5000 } = req.query; // maxDistance in meters (default 5km)
    
    if (!lng || !lat) {
      return res.status(400).json({ message: 'Longitude and latitude are required' });
    }

    const cases = await DiseaseCase.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(maxDistance)
        }
      }
    }).populate('createdBy', 'name email');
    
    res.json(cases);
  } catch (err) {
    res.status(400).json({ message: 'Failed to find nearby cases', error: err.message });
  }
};

// Get statistics dashboard data
const casesStats = async (req, res) => {
  try {
    const totalCases = await DiseaseCase.countDocuments();
    const activeCases = await DiseaseCase.countDocuments({ status: 'Active' });
    const recoveredCases = await DiseaseCase.countDocuments({ status: 'Recovered' });
    const fatalCases = await DiseaseCase.countDocuments({ status: 'Fatal' });
    
    const severityStats = await DiseaseCase.aggregate([
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      totalCases,
      activeCases,
      recoveredCases,
      fatalCases,
      severityStats
    });
  } catch (err) {
    res.status(400).json({ message: 'Failed to retrieve statistics', error: err.message });
  }
};

module.exports = {
  casesCreate,
  casesList,
  casesReadOne,
  casesUpdateOne,
  casesDeleteOne,
  casesByDisease,
  casesTrends,
  casesNearby,
  casesStats
};
