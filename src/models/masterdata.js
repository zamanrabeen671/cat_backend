'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const MasterData = sequelize.define('MasterData', {
        name: DataTypes.STRING,
        type: DataTypes.STRING,
    });

    MasterData.associate = function (models) {
    }

    return MasterData;
};