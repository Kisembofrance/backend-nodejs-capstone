const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');
router.get('/', async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection('secondChanceItems');
        const secondChanceItems = await collection.find({}).toArray();
        res.json(secondChanceItems);
    } catch (e) { next(e); }
});
router.get('/:id', async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection('secondChanceItems');
        const secondChanceItem = await collection.findOne({ id: req.params.id });
        if (!secondChanceItem) { return res.status(404).send("secondChanceItem not found"); }
        res.json(secondChanceItem);
    } catch (e) { next(e); }
});
router.put("/:id", async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection("secondChanceItems");
        const secondChanceItem = await collection.findOne({ id: req.params.id });
        if (!secondChanceItem) { return res.status(404).send("secondChanceItem not found"); }
        secondChanceItem.category = req.body.category;
        secondChanceItem.condition = req.body.condition;
        secondChanceItem.age_days = req.body.age_days;
        secondChanceItem.description = req.body.description;
        secondChanceItem.age_years = Number((secondChanceItem.age_days / 365).toFixed(1));
        secondChanceItem.updatedAt = new Date();
        const updatepreloveItem = await collection.findOneAndUpdate({ id: req.params.id }, { $set: secondChanceItem }, { returnDocument: "after" });
        if (updatepreloveItem) { res.json({ uploaded: "success" }); } else { res.json({ uploaded: "failed" }); }
    } catch (e) { next(e); }
});
router.delete("/:id", async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection("secondChanceItems");
        const secondChanceItem = await collection.findOne({ id: req.params.id });
        if (!secondChanceItem) { return res.status(404).send("secondChanceItem not found"); }
        await collection.deleteOne({ id: req.params.id });
        res.json({ deleted: "success" });
    } catch (e) { next(e); }
});
router.post("/", async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection("secondChanceItems");
        const secondChanceItem = req.body;
        const result = await collection.insertOne(secondChanceItem);
        res.status(201).json(secondChanceItem);
    } catch (e) { next(e); }
});
module.exports = router;
