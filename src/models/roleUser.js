'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    const RoleUser = sequelize.define('RoleUser', {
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
            onDelete: 'RESTRICT',
        },
        userId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'User',
                key: 'id',
            },
            onDelete: 'RESTRICT',
        },
    },
        {
            timestamps: false,
            tableName: 'RoleUser',
            indexes: [
                {
                    unique: true,
                    fields: ['roleId', 'userId'],
                },
            ],
        }
    );

    RoleUser.associate = function (models) {
        models.Role.belongsToMany(models.User, {
            through: models.RoleUser,
            as: 'users',
            foreignKey: 'roleId',
        });
        models.User.belongsToMany(models.Role, {
            through: models.RoleUser,
            as: 'roles',
            foreignKey: 'userId',
        });
    }

    return RoleUser;
};