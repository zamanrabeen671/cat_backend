'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const UserLoginActivity = sequelize.define('UserLoginActivity');

    UserLoginActivity.associate = function (models) {
        models.UserLoginActivity.belongsTo(models.User, { as: 'user' })
        models.User.hasMany(models.UserLoginActivity, { as: 'userLoginActivities', foreignKey: 'userId' })
    }

    return UserLoginActivity;
};