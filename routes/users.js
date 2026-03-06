var express = require('express');
var router = express.Router();
let UserModel = require('../schemas/users');

// Get all users
router.get('/', async function(req, res, next) {
    try {
        let users = await UserModel.find({ isDeleted: false });
        res.status(200).send({
            success: true,
            data: users
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Get user by ID
router.get('/:id', async function(req, res, next) {
    try {
        let user = await UserModel.findOne({ _id: req.params.id, isDeleted: false });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).send({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Create user
router.post('/', async function(req, res, next) {
    try {
        let newUser = new UserModel({
            username: req.body.username,
            password: req.body.password,
            email: req.body.email,
            fullName: req.body.fullName,
            avatarUrl: req.body.avatarUrl,
            status: req.body.status,
            role: req.body.role
        });
        await newUser.save();
        res.status(201).send({
            success: true,
            data: newUser
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Update user
router.put('/:id', async function(req, res, next) {
    try {
        let updatedUser = await UserModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).send({
            success: true,
            data: updatedUser
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

// Soft Delete user
router.delete('/:id', async function(req, res, next) {
    try {
        let user = await UserModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        res.status(200).send({
            success: true,
            message: "User deleted (softly)",
            data: user
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
});

router.post('/enable', async function (req, res, next) {
	try {
		let { email, username } = req.body;
		if (!email || !username) {
			return res.status(400).send({
				success: false,
				message: "Email and username are required"
			});
		}

		let user = await UserModel.findOne({ email, username, isDeleted: false });

		if (!user) {
			return res.status(404).send({
				success: false,
				message: "Email and username do not match any user"
			});
		}

		user.status = true;
		await user.save();

		res.status(200).send({
			success: true,
			message: "User enabled successfully",
			data: user
		});

	} catch (error) {
		res.status(500).send({
			success: false,
			message: error.message
		});
	}
});

router.post('/disable', async function (req, res, next) {
	try {
		let { email, username } = req.body;
		if (!email || !username) {
			return res.status(400).send({
				success: false,
				message: "Email and username are required"
			});
		}

		let user = await UserModel.findOne({ email, username, isDeleted: false });

		if (!user) {
			return res.status(404).send({
				success: false,
				message: "Email and username do not match any user"
			});
		}

		user.status = false;
		await user.save();

		res.status(200).send({
			success: true,
			message: "User disabled successfully",
			data: user
		});

	} catch (error) {
		res.status(500).send({
			success: false,
			message: error.message
		});
	}
});

module.exports = router;
