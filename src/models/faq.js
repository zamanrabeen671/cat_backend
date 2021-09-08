'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const Faq = sequelize.define('Faq', {
        question: DataTypes.STRING,
        answer: DataTypes.TEXT,
    });

    Faq.associate = function (models) {

    }

    return Faq;
};