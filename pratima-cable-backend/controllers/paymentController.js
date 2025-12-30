// controllers/paymentController.js
const Payment = require('../models/Payment');
const Customer = require('../models/Customer');

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
exports.getAllPayments = async (req, res) => {
  try {
    const {
      startDate,
      endDate,
      connectionType,
      paymentType,
      month,
      year,
      customerId,
      sortBy = '-paymentDate'
    } = req.query;

    // Build query
    let query = {};

    if (startDate || endDate) {
      query.paymentDate = {};
      if (startDate) query.paymentDate.$gte = new Date(startDate);
      if (endDate) query.paymentDate.$lte = new Date(endDate);
    }

    if (connectionType) query.connectionType = connectionType;
    if (paymentType) query.paymentType = paymentType;
    if (month) query.month = month;
    if (year) query.year = parseInt(year);
    if (customerId) query.customer = customerId;

    const payments = await Payment.find(query)
      .populate('customer', 'name phone address')
      .sort(sortBy);

    // Calculate statistics
    const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
    const totalPending = payments.reduce((sum, p) => sum + p.pendingAmount, 0);

    res.status(200).json({
      success: true,
      count: payments.length,
      statistics: {
        totalAmount,
        totalPending,
        totalCollected: totalAmount - totalPending
      },
      data: payments
    });
  } catch (error) {
    console.error('Get payments error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payments',
      error: error.message
    });
  }
};

// @desc    Get single payment
// @route   GET /api/payments/:id
// @access  Private
exports.getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('customer', 'name phone address connectionType');

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    res.status(200).json({
      success: true,
      data: payment
    });
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payment',
      error: error.message
    });
  }
};

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private
exports.createPayment = async (req, res) => {
  try {
    const { customerName, amount, pendingAmount, amountPaying, totalAmount, ...paymentData } = req.body;

    // Find or create customer
    let customer = await Customer.findOne({ name: customerName });

    if (!customer) {
      // Create new customer WITHOUT running validators that might fail
      customer = await Customer.create({
        name: customerName,
        phone: req.body.phone || '',
        address: req.body.address || '',
        connectionType: paymentData.connectionType,
        pendingAmount: pendingAmount || 0,
        createdBy: req.user.id
      });
    } else {
      // Calculate new pending amount
      const previousPending = customer.pendingAmount || 0;
      const bill = totalAmount || amount;
      const paying = amountPaying || amount;
      customer.pendingAmount = previousPending + bill - paying;

      // Save WITHOUT validators
      await customer.save({ validateBeforeSave: false });
    }

    // Create payment record
    const payment = await Payment.create({
      ...paymentData,
      customer: customer._id,
      customerName,
      amount: amountPaying || amount, // Store actual amount paid
      pendingAmount: customer.pendingAmount,
      recordedBy: req.user.id
    });

    // Populate customer details
    await payment.populate('customer', 'name phone address');

    res.status(201).json({
      success: true,
      message: 'Payment recorded successfully',
      data: payment
    });
  } catch (error) {
    console.error('Create payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating payment',
      error: error.message
    });
  }
};

// @desc    Update payment
// @route   PUT /api/payments/:id
// @access  Private
exports.updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('customer', 'name phone address');

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Payment updated successfully',
      data: payment
    });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating payment',
      error: error.message
    });
  }
};

// @desc    Delete payment
// @route   DELETE /api/payments/:id
// @access  Private
exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Payment deleted successfully',
      data: {}
    });
  } catch (error) {
    console.error('Delete payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting payment',
      error: error.message
    });
  }
};

// @desc    Get monthly statistics
// @route   GET /api/payments/stats/monthly
// @access  Private
exports.getMonthlyStats = async (req, res) => {
  try {
    const { year } = req.query;
    const targetYear = year ? parseInt(year) : new Date().getFullYear();

    const stats = await Payment.aggregate([
      {
        $match: {
          year: targetYear
        }
      },
      {
        $group: {
          _id: '$month',
          totalCollection: { $sum: '$amount' },
          totalPending: { $sum: '$pendingAmount' },
          paymentCount: { $sum: 1 },
          cablePayments: {
            $sum: { $cond: [{ $eq: ['$connectionType', 'cable'] }, '$amount', 0] }
          },
          wifiPayments: {
            $sum: { $cond: [{ $eq: ['$connectionType', 'wifi'] }, '$amount', 0] }
          }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.status(200).json({
      success: true,
      year: targetYear,
      data: stats
    });
  } catch (error) {
    console.error('Get monthly stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching monthly statistics',
      error: error.message
    });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/payments/stats/dashboard
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    // Monthly collection
    const monthlyPayments = await Payment.find({ month: currentMonth });
    const monthlyCollection = monthlyPayments.reduce((sum, p) => sum + p.amount, 0);

    // Total collection
    const totalPayments = await Payment.find({});
    const totalCollection = totalPayments.reduce((sum, p) => sum + p.amount, 0);

    // Customer statistics
    const totalCustomers = await Customer.countDocuments({ isActive: true });
    const pendingCustomers = await Customer.find({ pendingAmount: { $gt: 0 }, isActive: true });
    const totalPending = pendingCustomers.reduce((sum, c) => sum + c.pendingAmount, 0);

    // Connection type breakdown
    const cableCount = await Customer.countDocuments({ connectionType: 'cable', isActive: true });
    const wifiCount = await Customer.countDocuments({ connectionType: 'wifi', isActive: true });

    res.status(200).json({
      success: true,
      data: {
        monthlyCollection,
        totalCollection,
        totalCustomers,
        totalPending,
        pendingCustomersCount: pendingCustomers.length,
        cableCustomers: cableCount,
        wifiCustomers: wifiCount,
        pendingCustomers: pendingCustomers.map(c => ({
          id: c._id,
          name: c.name,
          phone: c.phone,
          connectionType: c.connectionType,
          pendingAmount: c.pendingAmount
        }))
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics',
      error: error.message
    });
  }
};