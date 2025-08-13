const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const agentSchema = new mongoose.Schema({
  // Personal Information
  agentId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: String
  },
  
  // Professional Information
  licenseNumber: {
    type: String,
    required: true,
    unique: true
  },
  licenseExpiryDate: {
    type: Date,
    required: true
  },
  joiningDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'terminated'],
    default: 'active'
  },
  designation: {
    type: String,
    enum: ['Junior Agent', 'Senior Agent', 'Team Leader', 'Branch Manager'],
    default: 'Junior Agent'
  },
  
  // Performance Metrics
  totalPolicies: {
    type: Number,
    default: 0
  },
  totalPremium: {
    type: Number,
    default: 0
  },
  totalCommission: {
    type: Number,
    default: 0
  },
  monthlyTarget: {
    type: Number,
    default: 0
  },
  monthlyAchievement: {
    type: Number,
    default: 0
  },
  
  // Banking Information
  bankDetails: {
    accountNumber: String,
    ifscCode: String,
    bankName: String,
    branchName: String
  },
  
  // Documents
  documents: [{
    type: {
      type: String,
      enum: ['PAN Card', 'Aadhar Card', 'License Copy', 'Bank Passbook', 'Photo']
    },
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Authentication
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Virtual for full name
agentSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for age
agentSchema.virtual('age').get(function() {
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
});

// Hash password before saving
agentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
agentSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get performance summary
agentSchema.methods.getPerformanceSummary = function() {
  return {
    agentId: this.agentId,
    name: this.fullName,
    totalPolicies: this.totalPolicies,
    totalPremium: this.totalPremium,
    totalCommission: this.totalCommission,
    monthlyTarget: this.monthlyTarget,
    monthlyAchievement: this.monthlyAchievement,
    achievementPercentage: this.monthlyTarget > 0 ? 
      ((this.monthlyAchievement / this.monthlyTarget) * 100).toFixed(2) : 0
  };
};

module.exports = mongoose.model('Agent', agentSchema);
