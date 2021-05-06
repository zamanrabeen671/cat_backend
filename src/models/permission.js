'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    const Permission = sequelize.define('Permission', {
        name: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        resource: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        action: {
            type: DataTypes.JSON,
            allowNull: false,
        },
        allow: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
            defaultValue: 1
        }
    }, {});

    Permission.associate = function (models) {
        // Permission.hasMany(Permission, { as: 'ChildRoles', foreignKey: 'parentId' });
        // Permission.belongsTo(Permission, { foreignKey: 'parentId', as: 'Parent' });
    }

    return Permission;
};