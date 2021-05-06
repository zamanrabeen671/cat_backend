'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    const RolePermission = sequelize.define('RolePermission', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        roleId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Role',
                key: 'id',
            },
        },
        permissionId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Permission',
                key: 'id',
            },
        },
    },
        {
            timestamps: false,
            tableName: 'RolePermission',
            indexes: [
                {
                    unique: true,
                    fields: ['roleId', 'permissionId'],
                },
            ],
        }
    );

    RolePermission.associate = function (models) {
        models.Permission.belongsToMany(models.Role, {
            through: models.RolePermission,
            as: 'roles',
            foreignKey: 'permissionId',
        });
        models.Role.belongsToMany(models.Permission, {
            through: models.RolePermission,
            as: 'permissions',
            foreignKey: 'roleId',
        });
    }

    return RolePermission;
};