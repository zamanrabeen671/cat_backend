'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    // class BusinessUnit extends Model {
    //     /**
    //      * Helper method for defining associations.
    //      * This method is not a part of Sequelize lifecycle.
    //      * The `models/index` file will call this method automatically.
    //      */
    //     static associate(models) {
    //         // define association here

    //         // Since v1.5.0 you can also reference the same Model without creating a junction
    //         // table (but only if each object will have just one 'parent'). If you need that,
    //         // use the option foreignKey and useJunctionTable:


    //         BusinessUnit.hasMany(BusinessUnit, { as: 'Parent', foreignKey: 'parentBusinessUnitId', useJunctionTable: true })
    //         // BusinessUnit.hasMany(BusinessUnit, { as: 'Sub', foreignKey: 'subBusinessUnitId', useJunctionTable: true })
    //     }
    // };
    // BusinessUnit.init({
    //     name: DataTypes.STRING,
    //     geography: DataTypes.STRING,
    //     fte: DataTypes.STRING,
    //     description: DataTypes.TEXT,
    //     status: DataTypes.BOOLEAN
    // }, {
    //     sequelize,
    //     modelName: 'BusinessUnit',
    // });
    // return BusinessUnit;


    const BusinessUnit = sequelize.define('BusinessUnit', {
        name: DataTypes.STRING,
        geography: DataTypes.STRING,
        fte: DataTypes.INTEGER,
        description: DataTypes.TEXT,
        status: DataTypes.BOOLEAN
    }, {
        paranoid: true
    });

    BusinessUnit.associate = function (models) {
        models.BusinessUnit.belongsTo(models.BusinessUnit, { as: 'parentBusinessUnit', foreignKey: 'parentBusinessUnitId'})
    }

    return BusinessUnit;
};