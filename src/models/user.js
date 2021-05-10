'use strict';
const { Model } = require('sequelize');
// import BusinessUnit from './businessunit';


module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        surname: DataTypes.STRING,
        firstName: DataTypes.STRING,
        fullName: DataTypes.STRING,
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isEmail: {
                    msg: "incorrect email format"
                }
            },
            unique: {
                args: true,
                msg: 'Email address already in use!'
            }
        },
        password: DataTypes.STRING,
        companyName: DataTypes.STRING,
        location: DataTypes.STRING,
        isManagedService: DataTypes.BOOLEAN,
        customerAdminName: DataTypes.TEXT,
        description: DataTypes.TEXT,
        status: DataTypes.BOOLEAN,
        isSuperAdmin: DataTypes.BOOLEAN,
        isCustomerAdmin: DataTypes.BOOLEAN,
        industry: DataTypes.STRING,
        lastLoggedInAt: DataTypes.DATE,
        businessUnitId: {
            allowNull: true,
            type: DataTypes.INTEGER
        },
        // customerAdminId: DataTypes.INTEGER
    }, {});

    User.associate = function (models) {
        models.User.belongsTo(models.BusinessUnit, { as: 'businessUnit' }); // Will add businessUnitId to user
        models.User.belongsTo(models.User, { as: 'customerAdmin', foreignKey: 'customerAdminId' }) //use the option foreignKey and useJunctionTable as false to create oneToMany relation
    }

    return User;
};