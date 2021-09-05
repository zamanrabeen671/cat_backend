'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    const Role = sequelize.define('Role', {
        name: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        parentId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        }
    }, {});

    Role.associate = function (models) {
        models.Role.hasMany(models.Role, { as: 'ChildRoles', foreignKey: 'parentId' });
        models.Role.belongsTo(models.Role, { foreignKey: 'parentId', as: 'Parent' });


        models.Role.belongsTo(models.User, { as: 'client', foreignKey: 'clientId' });
        models.User.hasMany(models.Role, { as: 'clientRoles', foreignKey: 'clientId' });
    }

    return Role;
};