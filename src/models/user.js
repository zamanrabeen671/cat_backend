'use strict';
const { Model } = require('sequelize');
// import BusinessUnit from './businessunit';


module.exports = (sequelize, DataTypes) => {
    // class User extends Model {
    //     /**
    //      * Helper method for defining associations.
    //      * This method is not a part of Sequelize lifecycle.
    //      * The `models/index` file will call this method automatically.
    //      */
    //     static associate(models) {
    //         // define association here
    //         User.belongsTo(models.BusinessUnit, { as: 'businessUnit' }); // Will add businessUnitId to user
    //         models.BusinessUnit.hasMany(models.BusinessUnit, { as: 'customerAdmin', foreignKey: 'customerAdminID', useJunctionTable: false }) //use the option foreignKey and useJunctionTable as false to create oneToMany relation
    //     }
    // };
    // User.init({
    //     surname: DataTypes.STRING,
    //     firstName: DataTypes.STRING,
    //     fullName: DataTypes.STRING,
    //     email: DataTypes.STRING,
    //     password: DataTypes.STRING,
    //     description: DataTypes.TEXT,
    //     status: DataTypes.BOOLEAN
    // }, {
    //     sequelize,
    //     modelName: 'User',
    // });
    // return User;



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
        businessUnitId: {
            allowNull: true,
            type: DataTypes.INTEGER
        },
        // customerAdminId: DataTypes.INTEGER
    }, {});

    User.associate = function (models) {
        User.belongsTo(models.BusinessUnit, { as: 'businessUnit' }); // Will add businessUnitId to user
        User.belongsTo(User, { as: 'customerAdmin', foreignKey: 'customerAdminId' }) //use the option foreignKey and useJunctionTable as false to create oneToMany relation
    }

    return User;
};