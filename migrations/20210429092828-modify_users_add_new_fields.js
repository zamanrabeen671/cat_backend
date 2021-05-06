'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {

      await queryInterface.createTable('testtest', { id: Sequelize.JSON });
     
  },

  down: async (queryInterface, Sequelize) => {
   
     await queryInterface.dropTable('testtest');
     
  }
};
