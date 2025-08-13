const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
  // Policy Information
  policyNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  policyType: {
    type: String,
    required: true,
    enum: ['Term Life', 'Whole Life', 'Endowment', 'Money Back', 'ULIP', 'Child Plan', 'Pension Plan']
  },
  policyName: {
    type: String,
    required: true,
    trim: true
  },
  
  // Customer Information
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  customerPhone: {
    type: String,
    required: true,
    trim: true
  },
  customerEmail: {
    type: String,
    trim: true
  },
  
  // Agent Information
  agentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent',
    required: true
  },
  agentName: {
    type: String,
    required: true,
    trim: true
  },
  
  // Policy Details
  sumAssured: {
    type: Number,
    required: true,
    min: 0
  },
  premiumAmount: {
    type: Number,
    required: true,
    min: 0
  },
  premiumFrequency: {
    type: String,
    required: true,
    enum: ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly', 'Single Premium']
  },
  policyTerm: {
    type: Number,
    required: true,
    min: 1
  },
  premiumTerm: {
    type: Number,
    required: true,
    min: 1
  },
  
  // Dates
  startDate: {
    type: Date,
    required: true
  },
  maturityDate: {
    type: Date,
    required: true
  },
  nextPremiumDate: {
    type: Date,
    required: true
  },
  
  // Status and Payments
  status: {
    type: String,
    enum: ['Active', 'Lapsed', 'Surrendered', 'Matured', 'Death Claim', 'Discontinued'],
    default: 'Active'
  },
  totalPremiumsPaid: {
    type: Number,
    default: 0
  },
  lastPremiumPaid: {
    type: Date
  },
  gracePeriod: {
    type: Number,
    default: 30 // days
  },
  
  // Nominee Information
  nominee: {
    name: String,
    relationship: String,
    phone: String,
    address: String
  },
  
  // Medical Information
  medicalDetails: {
    medicalTestRequired: {
      type: Boolean,
      default: false
    },
    medicalTestCompleted: {
      type: Boolean,
      default: false
    },
    medicalTestDate: Date,
    medicalTestResult: String
  },
  
  // Commission Details
  commissionRate: {
    type: Number,
    default: 0
  },
  totalCommission: {
    type: Number,
    default: 0
  },
  commissionPaid: {
    type: Number,
    default: 0
  },
  
  // Documents
  documents: [{
    type: {
      type: String,
      enum: ['Policy Document', 'Premium Receipt', 'Medical Report', 'KYC Documents', 'Other']
    },
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Notes and Remarks
  notes: [{
    text: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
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

// Virtual for policy age
policySchema.virtual('policyAge').get(function() {
  const today = new Date();
  const start = new Date(this.startDate);
  const diffTime = Math.abs(today - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for next premium due
policySchema.virtual('nextPremiumDue').get(function() {
  if (!this.nextPremiumDate) return null;
  const today = new Date();
  const nextPremium = new Date(this.nextPremiumDate);
  const diffTime = nextPremium - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for premium status
policySchema.virtual('premiumStatus').get(function() {
  if (this.status !== 'Active') return this.status;
  
  const daysUntilPremium = this.nextPremiumDue;
  if (daysUntilPremium <= 0) return 'Overdue';
  if (daysUntilPremium <= this.gracePeriod) return 'Due Soon';
  return 'Up to Date';
});

// Index for better query performance
policySchema.index({ agentId: 1, status: 1 });
policySchema.index({ customerId: 1 });
policySchema.index({ policyNumber: 1 });
policySchema.index({ nextPremiumDate: 1 });

// Method to calculate commission
policySchema.methods.calculateCommission = function() {
  return (this.premiumAmount * this.commissionRate) / 100;
};

// Method to update next premium date
policySchema.methods.updateNextPremiumDate = function() {
  const currentDate = new Date(this.nextPremiumDate);
  let nextDate;
  
  switch (this.premiumFrequency) {
    case 'Monthly':
      nextDate = new Date(currentDate.setMonth(currentDate.getMonth() + 1));
      break;
    case 'Quarterly':
      nextDate = new Date(currentDate.setMonth(currentDate.getMonth() + 3));
      break;
    case 'Half Yearly':
      nextDate = new Date(currentDate.setMonth(currentDate.getMonth() + 6));
      break;
    case 'Yearly':
      nextDate = new Date(currentDate.setFullYear(currentDate.getFullYear() + 1));
      break;
    default:
      return;
  }
  
  this.nextPremiumDate = nextDate;
  return this.save();
};

module.exports = mongoose.model('Policy', policySchema);
