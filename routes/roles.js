var express = require('express');
var router = express.Router();
let RoleModel = require('../schemas/roles');

// Get all roles
router.get('/', async function(req, res, next) {
    try {
        let roles = await RoleModel.find({ isDeleted: false });
        res.status(200).send({
            success: true,
            data: roles
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Get role by ID
router.get('/:id', async function(req, res, next) {
    try {
        let role = await RoleModel.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) {
            return res.status(404).send({
                success: false,
                message: "Role not found"
            });
        }
        res.status(200).send({
            success: true,
            data: role
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Create role
router.post('/', async function(req, res, next) {
    try {
        let newRole = new RoleModel({
            name: req.body.name,
            description: req.body.description
        });
        await newRole.save();
        res.status(201).send({
            success: true,
            data: newRole
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Update role (soft delete not applicable here, just regular update)
router.put('/:id', async function(req, res, next) {
    try {
        let updatedRole = await RoleModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).send({
            success: true,
            data: updatedRole
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Soft Delete role
router.delete('/:id', async function(req, res, next) {
    try {
        let role = await RoleModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        res.status(200).send({
            success: true,
            message: "Role deleted (softly)",
            data: role
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
