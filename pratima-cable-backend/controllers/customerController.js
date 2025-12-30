// controllers/customerController.js
const Customer = require('../models/Customer');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
exports.getAllCustomers = async (req, res) => {
    try {
        const { search, connectionType, isActive, sortBy = '-createdAt' } = req.query;

        // Build query
        let query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } }
            ];
        }

        if (connectionType) {
            query.connectionType = connectionType;
        }

        if (isActive !== undefined) {
            query.isActive = isActive === 'true';
        }

        const customers = await Customer.find(query).sort(sortBy);

        // Calculate statistics
        const totalCustomers = customers.length;
        const cableCustomers = customers.filter(c => c.connectionType === 'cable').length;
        const wifiCustomers = customers.filter(c => c.connectionType === 'wifi').length;
        const totalPending = customers.reduce((sum, c) => sum + c.pendingAmount, 0);

        res.status(200).json({
            success: true,
            count: customers.length,
            statistics: {
                totalCustomers,
                cableCustomers,
                wifiCustomers,
                totalPending
            },
            data: customers
        });
    } catch (error) {
        console.error('Get customers error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching customers',
            error: error.message
        });
    }
};

// @desc    Get single customer
// @route   GET /api/customers/:id
// @access  Private
exports.getCustomer = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            success: true,
            data: customer
        });
    } catch (error) {
        console.error('Get customer error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching customer',
            error: error.message
        });
    }
};

// @desc    Create new customer
// @route   POST /api/customers
// @access  Private
exports.createCustomer = async (req, res) => {
    try {
        const customerData = {
            ...req.body,
            createdBy: req.user.id
        };

        const customer = await Customer.create(customerData);

        res.status(201).json({
            success: true,
            message: 'Customer created successfully',
            data: customer
        });
    } catch (error) {
        console.error('Create customer error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating customer',
            error: error.message
        });
    }
};

// @desc    Update customer
// @route   PUT /api/customers/:id
// @access  Private
exports.updateCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Customer updated successfully',
            data: customer
        });
    } catch (error) {
        console.error('Update customer error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating customer',
            error: error.message
        });
    }
};

// @desc    Delete customer
// @route   DELETE /api/customers/:id
// @access  Private
exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Customer deleted successfully',
            data: {}
        });
    } catch (error) {
        console.error('Delete customer error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting customer',
            error: error.message
        });
    }
};

// @desc    Get customers with pending payments
// @route   GET /api/customers/pending/list
// @access  Private
exports.getPendingCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({
            pendingAmount: { $gt: 0 },
            isActive: true
        }).sort('-pendingAmount');

        const totalPending = customers.reduce((sum, c) => sum + c.pendingAmount, 0);

        res.status(200).json({
            success: true,
            count: customers.length,
            totalPending,
            data: customers
        });
    } catch (error) {
        console.error('Get pending customers error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching pending customers',
            error: error.message
        });
    }
};

// @desc    Update customer pending amount
// @route   PUT /api/customers/:id/pending
// @access  Private
exports.updatePendingAmount = async (req, res) => {
    try {
        const { amount, operation } = req.body; // operation: 'add' or 'subtract'

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: 'Customer not found'
            });
        }

        if (operation === 'add') {
            customer.pendingAmount += amount;
        } else if (operation === 'subtract') {
            customer.pendingAmount = Math.max(0, customer.pendingAmount - amount);
        } else {
            customer.pendingAmount = amount;
        }

        await customer.save();

        res.status(200).json({
            success: true,
            message: 'Pending amount updated successfully',
            data: customer
        });
    } catch (error) {
        console.error('Update pending amount error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating pending amount',
            error: error.message
        });
    }
};